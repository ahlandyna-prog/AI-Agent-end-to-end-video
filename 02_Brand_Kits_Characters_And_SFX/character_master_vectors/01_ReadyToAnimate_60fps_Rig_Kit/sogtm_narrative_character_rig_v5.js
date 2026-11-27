/* ============================================================================
   TC-032 LEVEL 3 · SHARED 2D/2.5D NARRATIVE STORYTELLING ENGINE v5.0
   ("Kok Bisa × SOGTM Animasi" — True Show, Don't Tell Workplace World)
   ----------------------------------------------------------------------------
   1. 100% Pure 2D/2.5D Flat-Layered Style (ZERO 3D, Authentic #tpl-girl-normal
      & #tpl-boy-normal 0.255 Vector Heads, ZERO Character Stroke, ZERO Floating
      Browser Windows, ZERO Floor-Stilt Slide Whiteboards Blocking Hallways!)
   2. Unified torsoG Anatomy Lock v5.0:
      - Exact Neck-Locked _throatNotchClip (±15.4px) + Continuous Inner Shirt
        Collar Bed -> 100% clean #FDFEFE porcelain neck at ALL turn angles
        WITHOUT chopping bites out of Rani's bob hair wings!
      - Graceful SOGTM Pashmina Hijab for Bu Laras: sleek temple-fitted hood +
        continuous outward A-line shoulder & chest khimar shawl (ZERO round
        space-helmet ring!) + full-length proportional arms!
      - Contoured 5-Finger Chibi Hands + Tapered Buttoned Cuffs + Genuine Pen
        Pinch Grip in 90° Top-Down POV + Realistic Upright Hand-Held Props!
      - Natural Rear-Bob-Over-Shoulders 50mm OTS Silhouette + Monitor Planted
        Firmly ON TOP of Foreground Oak Desk!
   3. 11 Genuinely Distinct Architectural Environments (Not Cloned Corridors!):
      - Open-Plan Honey-Oak B2B Studio, Glass Huddle Pod with Built-In Feature
        Wall, Warm Loyalty Design Studio, Walnut Container-View Ops Office,
        Terracotta Procurement Office, Grounded Loading Dock Warehouse,
        B2B Tools Factory Floor, Terrazzo Compliance Lobby, Through-the-Glass
        Voyeur Boardroom, 2-Floor Cutaway, Irrigation Canal & Saung Sawah, and
        Golden-Hour Courtyard Finale!
   ============================================================================ */

(function (global) {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';

  const PAL = {
    NAVY_DARKEST: '#081126',
    NAVY_DEEP:    '#0E1A38',
    NAVY_PRIMARY: '#15254E',
    NAVY_MID:     '#1F2855',
    SLATE_COOL:   '#6E8198',
    TEAL_DARK:    '#035457',
    TEAL_PRIMARY: '#057A7C',
    TEAL_MID:     '#128C94',
    TEAL_BRIGHT:  '#2796A3',
    TEAL_LUM:     '#2EB3C0',
    CYAN_ELEC:    '#5CE1E6',
    MIST_A:       '#EBF3F5',
    MIST_B:       '#F3F8FA',
    MIST_C:       '#E5EEF6',
    WHITE:        '#FDFEFE',
    CREAM_PAPER:  '#FFFDF7',
    SAND_WARM:    '#F5EFE4',
    SAND_MID:     '#E8DFCF',
    OAK_LIGHT:    '#D69E66',
    OAK_MID:      '#B87D46',
    OAK_DARK:     '#8A582C',
    WALNUT_MID:   '#784B2A',
    WALNUT_DARK:  '#523119',
    GOLD_ACCENT:  '#FFD166',
    AMBER_WARM:   '#F2992E',
    MINT_OK:      '#2EB3C0',
    MINT_DARK:    '#035457',
    CORAL_WARN:   '#E85D56',
    CORAL_DARK:   '#9E2F2B'
  };

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeInOutCubic(u) {
    const x = clamp01(u);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
  function easeOutCubic(u) {
    const x = clamp01(u);
    return 1 - Math.pow(1 - x, 3);
  }
  function easeOutBackSoft(u) {
    const x = clamp01(u);
    const c1 = 0.88, c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }

  // Zero-washout constant-underlay cross-dissolve helper (Rule #2)
  function applySmoothSubActDissolve(actOut, actIn, uRaw) {
    const u = easeInOutCubic(clamp01(uRaw));
    if (u <= 0.001) {
      actOut.setAttribute('display', 'block');
      actOut.setAttribute('opacity', '1');
      actIn.setAttribute('display', 'none');
      actIn.setAttribute('opacity', '0');
    } else if (u < 0.999) {
      // Keep outgoing scene 100% opaque underneath while incoming fades 0 -> 1 (ZERO background washout!)
      actOut.setAttribute('display', 'block');
      actOut.setAttribute('opacity', '1');
      actIn.setAttribute('display', 'block');
      actIn.setAttribute('opacity', u.toFixed(3));
    } else {
      actOut.setAttribute('display', 'none');
      actOut.setAttribute('opacity', '0');
      actIn.setAttribute('display', 'block');
      actIn.setAttribute('opacity', '1');
    }
    return u;
  }

  function setA(el, attrs) {
    if (!attrs) return el;
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) el.setAttribute(k, String(v));
    }
    return el;
  }
  function sN(tag, attrs = {}, parent = null) {
    const el = document.createElementNS(NS, tag);
    setA(el, attrs);
    if (parent) parent.appendChild(el);
    return el;
  }
  const sG = (attrs = {}, p = null) => sN('g', attrs, p);
  const sR = (x, y, w, h, fill, rx = 0, p = null, ex = {}) =>
    sN('rect', { x: (+x).toFixed(2), y: (+y).toFixed(2), width: Math.max(0, w).toFixed(2), height: Math.max(0, h).toFixed(2), fill, rx, ry: rx, ...ex }, p);
  const sCI = (cx, cy, r, fill, p = null, ex = {}) =>
    sN('circle', { cx: (+cx).toFixed(2), cy: (+cy).toFixed(2), r: Math.max(0, r).toFixed(2), fill, ...ex }, p);
  const sEL = (cx, cy, rx, ry, fill, p = null, ex = {}) =>
    sN('ellipse', { cx: (+cx).toFixed(2), cy: (+cy).toFixed(2), rx: Math.max(0, rx).toFixed(2), ry: Math.max(0, ry).toFixed(2), fill, ...ex }, p);
  const sPA = (d, fill, p = null, ex = {}) =>
    sN('path', { d, fill, ...ex }, p);
  const sLN = (d, stroke, sw = 2, p = null, ex = {}) =>
    sN('path', { d, fill: 'none', stroke, 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...ex }, p);
  const sTX = (x, y, str, size = 16, fill = PAL.WHITE, p = null, opts = {}) => {
    const el = sN('text', {
      x: (+x).toFixed(2),
      y: (+y).toFixed(2),
      fill,
      'font-family': 'Poppins, -apple-system, sans-serif',
      'font-size': size,
      'font-weight': opts.weight || 600,
      'font-style': opts.italic ? 'italic' : 'normal',
      'text-anchor': opts.anchor || 'middle',
      'letter-spacing': opts.spacing || (opts.allCaps ? '0.066em' : '0.036em')
    }, p);
    el.textContent = str;
    return el;
  };

  function addGrad(defs, id, type, coords, stops) {
    if (document.getElementById(id)) return document.getElementById(id);
    const g = sN(type === 'radial' ? 'radialGradient' : 'linearGradient', { id, ...coords }, defs);
    for (const [off, col, op] of stops) {
      sN('stop', { offset: off, 'stop-color': col, 'stop-opacity': op === undefined ? '1' : String(op) }, g);
    }
    return g;
  }

  // ===========================================================================
  // 1. TRUE ZERO-STROKE 1-PIECE FILLED QUADRATIC BEZIER LIMB RIBBON
  // ===========================================================================
  function filledQuadRibbonD(x0, y0, cx, cy, x2, y2, r0, r2, steps = 9) {
    const leftPts = [];
    const rightPts = [];
    let nStart = [1, 0];
    let nEnd = [1, 0];

    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const mu = 1 - u;
      const px = mu * mu * x0 + 2 * mu * u * cx + u * u * x2;
      const py = mu * mu * y0 + 2 * mu * u * cy + u * u * y2;
      let tx = 2 * mu * (cx - x0) + 2 * u * (x2 - cx);
      let ty = 2 * mu * (cy - y0) + 2 * u * (y2 - cy);
      let len = Math.hypot(tx, ty);
      if (len < 1e-4) {
        tx = x2 - x0; ty = y2 - y0;
        len = Math.max(1e-4, Math.hypot(tx, ty));
      }
      const nx = -ty / len;
      const ny = tx / len;
      if (i === 0) nStart = [nx, ny];
      if (i === steps) nEnd = [nx, ny];
      const r = r0 + (r2 - r0) * u;
      leftPts.push([(px + nx * r).toFixed(1), (py + ny * r).toFixed(1)]);
      rightPts.push([(px - nx * r).toFixed(1), (py - ny * r).toFixed(1)]);
    }

    const tEndX = nEnd[1], tEndY = -nEnd[0];
    const cap2MidX = (x2 + tEndX * r2).toFixed(1);
    const cap2MidY = (y2 + tEndY * r2).toFixed(1);
    const tStartX = -nStart[1], tStartY = nStart[0];
    const cap0MidX = (x0 + tStartX * r0).toFixed(1);
    const cap0MidY = (y0 + tStartY * r0).toFixed(1);

    let d = `M ${leftPts[0][0]} ${leftPts[0][1]}`;
    for (let i = 1; i < leftPts.length; i++) d += ` L ${leftPts[i][0]} ${leftPts[i][1]}`;
    const LEnd = leftPts[steps], REnd = rightPts[steps];
    d += ` Q ${(x2 + (nEnd[0] + tEndX) * r2 * 0.92).toFixed(1)} ${(y2 + (nEnd[1] + tEndY) * r2 * 0.92).toFixed(1)} ${cap2MidX} ${cap2MidY}`;
    d += ` Q ${(x2 + (-nEnd[0] + tEndX) * r2 * 0.92).toFixed(1)} ${(y2 + (-nEnd[1] + tEndY) * r2 * 0.92).toFixed(1)} ${REnd[0]} ${REnd[1]}`;
    for (let i = steps - 1; i >= 0; i--) d += ` L ${rightPts[i][0]} ${rightPts[i][1]}`;
    const R0 = rightPts[0], L0 = leftPts[0];
    d += ` Q ${(x0 + (-nStart[0] + tStartX) * r0 * 0.92).toFixed(1)} ${(y0 + (-nStart[1] + tStartY) * r0 * 0.92).toFixed(1)} ${cap0MidX} ${cap0MidY}`;
    d += ` Q ${(x0 + (nStart[0] + tStartX) * r0 * 0.92).toFixed(1)} ${(y0 + (nStart[1] + tStartY) * r0 * 0.92).toFixed(1)} ${L0[0]} ${L0[1]} Z`;
    return d;
  }

  // Exact Rigid-Bone 2D Analytic IK Solver (100% Constant Bone Lengths L1 & L2 -> ZERO Rubber-Hose Stretching!)
  function solve2BoneIK2D(x0, y0, tx, ty, L1, L2, bendSide = 1) {
    let dx = tx - x0;
    let dy = ty - y0;
    let rawDist = Math.hypot(dx, dy);
    if (rawDist < 1e-4) { dx = 0; dy = -1; rawDist = 1; }
    const minD = Math.abs(L1 - L2) + 8;
    const maxD = L1 + L2 - 6;
    const d = clamp(rawDist, minD, maxD);
    const ux = dx / rawDist;
    const uy = dy / rawDist;
    const wx = x0 + ux * d;
    const wy = y0 + uy * d;
    const cosA = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
    const aLen = L1 * cosA;
    const h = Math.sqrt(Math.max(0, L1 * L1 - aLen * aLen));
    const nx = -uy * bendSide;
    const ny = ux * bendSide;
    return {
      ex: x0 + ux * aLen + nx * h,
      ey: y0 + uy * aLen + ny * h,
      wx,
      wy,
      ux,
      uy
    };
  }

  // Pure Calm Office Walk Helper (Gentle Trapezoidal Cruise + Unhurried Cadence -> ZERO Running/Sprinting! Note #28)
  function evalEasyEaseWalk(lt, t0, dur, x0, x1, cycles = null) {
    const safeDur = Math.max(0.35, dur);
    const dist = Math.abs(x1 - x0);
    // Calm human office cadence (~0.75..0.88 full cycles/sec = ~1.5..1.75 footsteps/sec, never sprinting!)
    const autoCyc = Math.min(safeDur * 0.86, Math.max(0.85, dist / 185));
    const nCyc = cycles || autoCyc;
    if (lt <= t0) {
      return { x: x0, walkAmt: 0, phase: 0, active: false, done: false };
    }
    if (lt >= t0 + safeDur) {
      return { x: x1, walkAmt: 0, phase: nCyc * Math.PI * 2, active: false, done: true };
    }
    const dt = lt - t0;
    const rem = (t0 + safeDur) - lt;
    const ramp = Math.min(0.46, safeDur * 0.28);
    const walkAmt = easeInOutCubic(clamp01(dt / ramp)) * easeInOutCubic(clamp01(rem / ramp));
    // Smooth blend of linear & cubic (35% easeInOutCubic + 65% steady smoothstep) avoids 1.5x midpoint sprint!
    const uRaw = clamp01(dt / safeDur);
    const uSmooth = uRaw * uRaw * (3 - 2 * uRaw);
    const uPos = lerp(uRaw, uSmooth, 0.72);
    const x = lerp(x0, x1, uPos);
    const phase = uPos * nCyc * Math.PI * 2;
    return { x, walkAmt, phase, active: true, done: false };
  }

  function roundedRectSubpath(x, y, w, h, r) {
    const rr = Math.max(0, Math.min(r, w / 2, h / 2));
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
  function filledFrameRectD(x, y, w, h, rx, thick) {
    const outer = roundedRectSubpath(x, y, w, h, rx);
    const inner = roundedRectSubpath(x + thick, y + thick, Math.max(2, w - 2 * thick), Math.max(2, h - 2 * thick), Math.max(1, rx - thick));
    return outer + ' ' + inner;
  }

  // ===========================================================================
  // 2. PROJECTIVE PERSPECTIVE WALL SIGNAGE (Always Paired with a Real Door!)
  // ===========================================================================
  function solveHomographyMatrix3d() { return 'none'; }

  function mountPerspectiveWallSign(parentSvgG, sceneIdx, quadPts, titleStr, subStr, opts = {}) {
    const W0 = opts.w || 320;
    const H0 = opts.h || 76;
    const [TL, TR, BR, BL] = quadPts;
    const x0 = TL[0], x1 = TR[0];
    const h0 = Math.max(8, BL[1] - TL[1]);
    const h1 = Math.max(8, BR[1] - TR[1]);
    const dxTotal = x1 - x0;
    const depthDx = opts.depthDx !== undefined ? opts.depthDx : (x0 > 960 ? 6 : -6);
    const accent = opts.accent || PAL.CYAN_ELEC;
    const bgCol = opts.bg || PAL.NAVY_DEEP;

    const signG = sG({ 'data-persp-sign': '1', 'data-bg-fixed': '1' }, parentSvgG);
    sPA(`M ${TL[0]+depthDx} ${TL[1]+5} L ${TR[0]+depthDx} ${TR[1]+5} L ${BR[0]+depthDx} ${BR[1]+5} L ${BL[0]+depthDx} ${BL[1]+5} Z`, 'rgba(8,17,38,0.22)', signG);
    if (depthDx > 0) {
      sPA(`M ${TR[0]} ${TR[1]} L ${TR[0]+depthDx} ${TR[1]+2} L ${BR[0]+depthDx} ${BR[1]+2} L ${BR[0]} ${BR[1]} Z`, '#081126', signG);
    } else {
      sPA(`M ${TL[0]+depthDx} ${TL[1]+2} L ${TL[0]} ${TL[1]} L ${BL[0]} ${BL[1]} L ${BL[0]+depthDx} ${BL[1]+2} Z`, '#081126', signG);
    }
    sPA(`M ${TL[0]} ${TL[1]} L ${TR[0]} ${TR[1]} L ${BR[0]} ${BR[1]} L ${BL[0]} ${BL[1]} Z`, bgCol, signG, { stroke: PAL.TEAL_BRIGHT, 'stroke-width': '1.8' });

    const mapU = (u) => (u * h0) / Math.max(1e-5, (1 - u) * h1 + u * h0);
    const mapPt = (u, v) => {
      const f = mapU(u);
      const x = lerp(x0, x1, f);
      const yt = lerp(TL[1], TR[1], f);
      const yb = lerp(BL[1], BR[1], f);
      return [x, lerp(yt, yb, v)];
    };

    const bA = mapPt(0.045, 0.16), bB = mapPt(0.072, 0.16), bC = mapPt(0.072, 0.84), bD = mapPt(0.045, 0.84);
    sPA(`M ${bA[0].toFixed(1)} ${bA[1].toFixed(1)} L ${bB[0].toFixed(1)} ${bB[1].toFixed(1)} L ${bC[0].toFixed(1)} ${bC[1].toFixed(1)} L ${bD[0].toFixed(1)} ${bD[1].toFixed(1)} Z`, accent, signG);

    const GLYPH_W = {
      I: 0.42, J: 0.56, L: 0.62, T: 0.68, F: 0.66, E: 0.68, P: 0.70, R: 0.74, B: 0.74, S: 0.70,
      C: 0.76, D: 0.78, G: 0.80, H: 0.78, K: 0.74, N: 0.78, O: 0.82, Q: 0.82, U: 0.78, A: 0.76,
      V: 0.76, X: 0.74, Y: 0.72, Z: 0.68, M: 0.98, W: 1.06,
      ' ': 0.46, '·': 0.42, '.': 0.34, ':': 0.34, '-': 0.48, '&': 0.84, '/': 0.48,
      '0': 0.72, '1': 0.52, '2': 0.70, '3': 0.70, '4': 0.72, '5': 0.70, '6': 0.72, '7': 0.66, '8': 0.72, '9': 0.72
    };

    function renderPerspLine(str, vBase, fontSize, fillCol, weight) {
      const chars = Array.from(String(str || ''));
      const weights = chars.map((ch) => GLYPH_W[ch.toUpperCase()] || 0.74);
      const totalW = weights.reduce((acc, v) => acc + v, 0);
      const maxU = 0.95, startU = 0.105;
      const unitU = Math.min(0.052, (maxU - startU) / Math.max(1, totalW));
      let cumW = 0;
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        const wCh = weights[i];
        const u = startU + (cumW + 0.5 * wCh) * unitU;
        cumW += wCh;
        if (ch === ' ') continue;
        const fL = mapU(Math.max(0, u - 0.01)), fR = mapU(Math.min(1, u + 0.01));
        const pC = mapPt(u, vBase);
        const pL = mapPt(Math.max(0, u - 0.01), vBase);
        const pR = mapPt(Math.min(1, u + 0.01), vBase);
        const f = mapU(u);
        const locH = lerp(h0, h1, f);
        const sy = locH / H0;
        const dfDu = (fR - fL) / 0.02;
        const sx = Math.max(0.12, (Math.abs(dxTotal) * dfDu) / W0);
        const slope = (pR[1] - pL[1]) / Math.max(0.5, pR[0] - pL[0]);
        const mStr = `matrix(${sx.toFixed(4)}, ${(slope * sx).toFixed(4)}, 0, ${sy.toFixed(4)}, ${pC[0].toFixed(2)}, ${pC[1].toFixed(2)})`;
        const gCh = sG({ transform: mStr }, signG);
        sTX(0, 0, ch, fontSize, fillCol, gCh, { weight, spacing: '0em' });
      }
    }

    renderPerspLine(titleStr, subStr ? 0.46 : 0.60, 19.5, PAL.WHITE, 700);
    if (subStr) renderPerspLine(subStr, 0.78, 12.8, accent, 600);
    return signG;
  }

  function syncPerspectiveSigns() {}

  // ===========================================================================
  // 3. METRIC SCALE SYSTEM (Horizon Eye-Level H_CAM = 152 cm)
  // ===========================================================================
  const CANON_CHAR_PX_AT_SC1 = 524;
  function pxPerCmAt(groundY, horizonY = 468) {
    return Math.max(0.45, (groundY - horizonY) / 152);
  }
  function charScaleAt(groundY, horizonY = 468, heightCm = 167) {
    const targetPx = pxPerCmAt(groundY, horizonY) * heightCm;
    return +(targetPx / CANON_CHAR_PX_AT_SC1).toFixed(4);
  }

  // ===========================================================================
  // 4. EXTRACT EXACT VECTOR HEAD PATHS FROM #tpl-girl-normal & #tpl-boy-normal
  // ===========================================================================
  let CACHED_HEADS = null;
  function getExactHeadPaths() {
    if (CACHED_HEADS) return CACHED_HEADS;
    const gTpl = document.getElementById('tpl-girl-normal');
    const bTpl = document.getElementById('tpl-boy-normal');
    const gP = gTpl ? Array.from(gTpl.querySelectorAll('path')) : [];
    const bP = bTpl ? Array.from(bTpl.querySelectorAll('path')) : [];
    CACHED_HEADS = {
      girl: {
        backHairD:   gP[0] ? gP[0].getAttribute('d') : '',
        faceSkinD:   gP[1] ? gP[1].getAttribute('d') : '',
        frontBangsD: gP[2] ? gP[2].getAttribute('d') : '',
        browLD:      gP[3] ? gP[3].getAttribute('d') : '',
        browRD:      gP[4] ? gP[4].getAttribute('d') : ''
      },
      boy: {
        backHairD:   bP[0] ? bP[0].getAttribute('d') : '',
        faceSkinD:   bP[1] ? bP[1].getAttribute('d') : '',
        browLD:      bP[2] ? bP[2].getAttribute('d') : '',
        browRD:      bP[3] ? bP[3].getAttribute('d') : '',
        frontBangsD: bP[4] ? bP[4].getAttribute('d') : ''
      }
    };
    return CACHED_HEADS;
  }

  // ===========================================================================
  // 5. RECURRING ENSEMBLE CAST DEFINITIONS
  // ===========================================================================
  const CAST_PROFILES = {
    rani: {
      gender: 'girl', heightCm: 166, glasses: '#364B88',
      jacketA: '#2495A3', jacketB: '#166F7B', sleeveNear: '#24919E', sleeveFar: '#176E7A', cuff: '#125B65',
      inner: '#F9FCFE', lapel: '#17737F', lanyard: '#2EB3C0',
      pantsNear: '#233870', pantsFar: '#182752', shoe: '#0E1634', hair: '#1F2855'
    },
    nadia: {
      gender: 'girl', heightCm: 167, glasses: null,
      jacketA: '#213D78', jacketB: '#162A57', sleeveNear: '#244280', sleeveFar: '#172C59', cuff: '#102045',
      inner: '#F6FAFD', lapel: '#172B59', pocketGold: true,
      pantsNear: '#1B2B56', pantsFar: '#131F40', shoe: '#0E1634', hair: '#1A224A'
    },
    laras: {
      gender: 'girl', heightCm: 166, glasses: null,
      hijab: '#6CC6CD', hijabShade: '#459BA3', hijabLight: '#A2E3E8',
      jacketA: '#D99B26', jacketB: '#B57C14', sleeveNear: '#D99B26', sleeveFar: '#B47B15', cuff: '#8F600D',
      inner: '#FDFEFE', lapel: '#FFE08A',
      pantsNear: '#1F2855', pantsFar: '#151D40', shoe: '#0E1634', hair: '#1F2855'
    },
    wulan: {
      gender: 'girl', heightCm: 165, glasses: null, hairBun: true,
      jacketA: '#BA4F3E', jacketB: '#943A2C', sleeveNear: '#BA4F3E', sleeveFar: '#8F3729', cuff: '#732A1F',
      inner: '#FDFEFE', lapel: '#963A2C',
      pantsNear: '#1F2855', pantsFar: '#151D40', shoe: '#0E1634', hair: '#1B2248'
    },
    sinta: {
      gender: 'girl', heightCm: 164, glasses: null,
      jacketA: '#2B7A88', jacketB: '#1E5B66', sleeveNear: '#2B7A88', sleeveFar: '#1D5863', cuff: '#15444D',
      inner: '#F4FBFD', lapel: '#1E5C67',
      pantsNear: '#223466', pantsFar: '#17244A', shoe: '#0E1634', hair: '#1F2855'
    },
    darma: {
      gender: 'boy', heightCm: 172, glasses: '#15254E', mustache: true, batik: true,
      jacketA: '#1A3A73', jacketB: '#112752', sleeveNear: '#1C3E7A', sleeveFar: '#122954', cuff: '#0D1F42',
      inner: '#EBF5FA', tie: '#FFD166',
      pantsNear: '#1A274D', pantsFar: '#121B38', shoe: '#0B122B', hair: '#1B244B'
    },
    joko: {
      gender: 'boy', heightCm: 171, glasses: null, safetyVest: true,
      jacketA: '#EE8B26', jacketB: '#C96D12', sleeveNear: '#4E637E', sleeveFar: '#3A4B61', cuff: '#2D3B4E',
      inner: '#4E637E',
      pantsNear: '#233254', pantsFar: '#18233D', shoe: '#0E1634', hair: '#1F2855'
    },
    petugas_air: {
      gender: 'boy', heightCm: 170, glasses: null, fieldCap: true,
      jacketA: '#127D84', jacketB: '#0B5A60', sleeveNear: '#16878F', sleeveFar: '#0E666C', cuff: '#08484D',
      inner: '#F5FAFC', lapel: '#FFD166',
      pantsNear: '#223556', pantsFar: '#17243D', shoe: '#0E1634', hair: '#1F2855'
    },
    pak_tani: {
      gender: 'boy', heightCm: 166, glasses: null, capingHat: true,
      jacketA: '#2D8A7E', jacketB: '#1E665D', sleeveNear: '#2D8A7E', sleeveFar: '#1E665D', cuff: '#154D46',
      inner: '#F7F3E6',
      pantsNear: '#1E2C4A', pantsFar: '#141E34', shoe: '#3B2818', hair: '#1F2855'
    },
    riko: {
      gender: 'boy', heightCm: 170, glasses: '#2796A3',
      jacketA: '#2D588A', jacketB: '#1F3F66', sleeveNear: '#DCEAF5', sleeveFar: '#BFD4E6', cuff: '#9FBAD1',
      inner: '#F5FAFD', tie: '#057A7C', lanyard: '#FFD166',
      pantsNear: '#20315C', pantsFar: '#162242', shoe: '#0E1634', hair: '#1F2855'
    },
    bram: {
      gender: 'boy', heightCm: 173, glasses: null,
      jacketA: '#364563', jacketB: '#253047', sleeveNear: '#364563', sleeveFar: '#253047', cuff: '#1B2336',
      inner: '#FDFEFE', tie: '#057A7C',
      pantsNear: '#222B40', pantsFar: '#171E2E', shoe: '#0B122B', hair: '#1F2855'
    },
    figuran: {
      gender: 'boy', heightCm: 169, glasses: null,
      jacketA: '#4B6582', jacketB: '#374C63', sleeveNear: '#4B6582', sleeveFar: '#374C63', cuff: '#2A3B4E',
      inner: '#EBF3F8',
      pantsNear: '#233252', pantsFar: '#18233B', shoe: '#0E1634', hair: '#1F2855'
    }
  };

  function evalBlinkOpen(tSec, seedOffset = 0, extraCenters = []) {
    let open = 1.0;
    const period = 2.65;
    const localP = ((tSec + seedOffset * 0.73) % period + period) % period;
    const dtPeriodic = Math.abs(localP - 1.15);
    if (dtPeriodic < 0.085) {
      const u = dtPeriodic / 0.085;
      open = Math.min(open, 0.08 + 0.92 * (u * u));
    }
    for (const c of extraCenters) {
      const dt = Math.abs(tSec - c);
      if (dt < 0.085) {
        const u = dt / 0.085;
        open = Math.min(open, 0.08 + 0.92 * (u * u));
      }
    }
    return open;
  }

  // ===========================================================================
  // 6. UNIFIED SEAMLESS CHARACTER RIG v5.0
  //    - Neck-Locked _throatNotchClip (±15.4px) -> ZERO hair wing bites!
  //    - Continuous Pashmina/Khimar Hijab for Bu Laras -> ZERO space-helmet!
  //    - Upright World-Readable Hand-Held Props & Clean Chibi Hands (0% Stroke!)
  // ===========================================================================
  let __actorUid = 0;
  function createNarrativeActor(parent, defs, role = 'rani', x = 500, y = 800, sc = 0.85, opts = {}) {
    const uid = 'nact_' + (++__actorUid);
    const prof = CAST_PROFILES[role] || CAST_PROFILES.rani;
    const heads = getExactHeadPaths();
    const hp = prof.gender === 'boy' ? heads.boy : heads.girl;
    const NAT_TF = 'scale(0.255) translate(-3435.8,-856.87)';
    const mode = opts.mode || 'front34';

    addGrad(defs, uid + '_garment', 'linear', { x1: '0.2', y1: '0', x2: '0.8', y2: '1' }, [
      ['0%', prof.jacketA],
      ['100%', prof.jacketB]
    ]);
    addGrad(defs, uid + '_rearHair', 'linear', { x1: '0.5', y1: '0', x2: '0.5', y2: '1' }, [
      ['0%', '#283669'],
      ['30%', prof.hair],
      ['100%', '#121836']
    ]);
    if (prof.hijab) {
      addGrad(defs, uid + '_hijabShawl', 'linear', { x1: '0.15', y1: '0', x2: '0.85', y2: '1' }, [
        ['0%', prof.hijabLight || '#A2E3E8'],
        ['48%', prof.hijab],
        ['100%', prof.hijabShade]
      ]);
    }

    const holder = sG({
      'data-is-char': '1',
      transform: `translate(${x.toFixed(2)}, ${y.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    const shadowEl = sEL(0, 4.5, 48, 5.5, 'rgba(8, 17, 38, 0.22)', holder);
    const chairBackG = sG({ display: 'none' }, holder);
    sR(-58, -310, 116, 134, '#182952', 22, chairBackG);
    sR(-48, -298, 96, 110, '#22386E', 16, chairBackG);
    sR(-7, -178, 14, 164, '#101C3B', 4, chairBackG);
    sPA('M -48 -5 L -8 -18 L 8 -18 L 48 -5 L 48 0 L 8 -11 L -8 -11 L -48 0 Z', '#101C3B', chairBackG);
    sCI(-46, -1.5, 6.0, '#081126', chairBackG);
    sCI(  0, -1.5, 5.5, '#081126', chairBackG);
    sCI( 46, -1.5, 6.0, '#081126', chairBackG);
    sR(-62, -172, 124, 22, '#1D3161', 10, chairBackG);

    const bodyG = sG({}, holder);

    function buildSeamlessLeg(host, isNear, isRearMode = false) {
      const g = sG({}, host);
      const pFill = isNear ? prof.pantsNear : prof.pantsFar;
      const shoeEl = isRearMode
        ? sPA('', prof.shoe, g)
        : sPA('', prof.shoe, g);
      const rearSoleEl = isRearMode ? sPA('', '#080F24', g) : null;
      const thighRibbon = sPA('', pFill, g);
      const kneeCapEl = sCI(0, -108, 26.6, pFill, g);
      const legRibbon = sPA('', pFill, g);
      return { g, thighRibbon, kneeCapEl, legRibbon, shoeEl, rearSoleEl };
    }

    function buildSeamlessArm(host, isNear) {
      const g = sG({}, host);
      const handShadow = sPA('', 'rgba(14, 26, 56, 0.16)', g);
      const handRibbon = sPA('', PAL.WHITE, g);
      // Articulated 0%-stroke Chibi fingers & thumb with subtle finger cleft shading + light-wall readability rim
      const palmPivot = sG({}, g);
      sEL(0, 4.5, 13.0, 13.8, '#B8C8D8', palmPivot);
      sR(-10.5, 7.0, 6.3, 12.8, '#B8C8D8', 3.1, palmPivot);
      sR( -5.1, 8.0, 6.3, 14.2, '#B8C8D8', 3.1, palmPivot);
      sR(  0.3, 8.0, 6.3, 13.6, '#B8C8D8', 3.1, palmPivot);
      sR(  5.5, 6.4, 6.0, 11.6, '#B8C8D8', 3.0, palmPivot);
      sEL(-11.5, 2, 5.4, 8.1, '#B8C8D8', palmPivot, { transform: 'rotate(-28, -11.5, 2)' });
      sEL(0, 4.0, 11.8, 12.6, PAL.WHITE, palmPivot);
      const f1 = sR(-9.6, 7.8, 4.5, 11.2, PAL.WHITE, 2.2, palmPivot);
      const f2 = sR(-4.2, 8.8, 4.5, 12.6, PAL.WHITE, 2.2, palmPivot);
      const f3 = sR( 1.2, 8.8, 4.5, 12.0, PAL.WHITE, 2.2, palmPivot);
      const f4 = sR( 6.4, 7.2, 4.2, 10.0, PAL.WHITE, 2.1, palmPivot);
      const thumbCap = sEL(-11.5, 2, 4.5, 7.2, PAL.WHITE, palmPivot, { transform: 'rotate(-28, -11.5, 2)' });
      const sleeveRibbon = sPA('', isNear ? prof.sleeveNear : prof.sleeveFar, g);
      const cuffRibbon = sPA('', prof.cuff, g);
      const propSlot = sG({}, g);
      return {
        g, sleeveRibbon, cuffRibbon, handRibbon, handShadow, palmPivot, thumbCap, f1, f2, f3, f4, propSlot,
        setNear(near) {
          sleeveRibbon.setAttribute('fill', near ? prof.sleeveNear : prof.sleeveFar);
        }
      };
    }

    // World-Upright / Natural-Angle Hand-Held Props + Chibi Finger Grips (0% Stroke!)
    function buildHeldProp(propSlot, kind) {
      propSlot.innerHTML = '';
      if (!kind) return;
      if (kind === 'phone') {
        const pg = sG({}, propSlot);
        sR(-12, -26, 24, 44, '#0E1A38', 5.5, pg);
        sR(-9.5, -21, 19, 34, '#5CE1E6', 3.5, pg);
        sR(-6.5, -16, 13, 4.5, PAL.WHITE, 2, pg);
        sR(-6.5, -8, 9, 3.5, PAL.TEAL_PRIMARY, 1.5, pg);
        sEL(-11.5, -6, 4.8, 3.6, PAL.WHITE, pg);
        sEL(-11.5,  2, 4.8, 3.6, PAL.WHITE, pg);
        sEL(-11.5, 10, 4.5, 3.4, PAL.WHITE, pg);
        sEL( 11.2,  0, 4.6, 5.8, PAL.WHITE, pg);
      } else if (kind === 'folder' || kind === 'guideBook') {
        // Upright readable A4 portfolio / guidebook cradled naturally against chest-waist!
        const fg = sG({ transform: 'translate(8, -18) rotate(-8)' }, propSlot);
        sR(-30, -38, 64, 80, 'rgba(8,17,38,0.18)', 8, fg);
        sR(-32, -40, 64, 80, kind === 'guideBook' ? PAL.TEAL_PRIMARY : '#E5A93B', 7, fg);
        sR(-32, -40, 12, 80, kind === 'guideBook' ? PAL.TEAL_DARK : '#B87D14', 4, fg);
        sR(-16, -31, 41, 62, PAL.CREAM_PAPER, 4, fg);
        sR(-10, -21, 29, 5, PAL.NAVY_PRIMARY, 2.5, fg);
        sR(-10, -11, 23, 4.5, PAL.TEAL_BRIGHT, 2, fg);
        sCI(4, 9, 10.5, PAL.MINT_OK, fg);
        sPA('M -0.5 9 L 3 13 L 9.5 5 L 7.5 3.2 L 3 8.8 L 1.2 6.8 Z', PAL.NAVY_DARKEST, fg);
        // 3 rounded chibi fingers gripping outer spine edge cleanly
        sR(-36, -12, 13, 7.5, '#CBD9E6', 3.7, fg);
        sR(-35, -11.5, 12, 6.8, PAL.WHITE, 3.4, fg);
        sR(-36, -2, 13, 7.5, '#CBD9E6', 3.7, fg);
        sR(-35, -1.5, 12, 6.8, PAL.WHITE, 3.4, fg);
        sR(-35, 8, 12, 7.0, PAL.WHITE, 3.5, fg);
      } else if (kind === 'clipboard') {
        const cg = sG({ transform: 'translate(6, -18) rotate(-6)' }, propSlot);
        sR(-28, -36, 58, 74, 'rgba(8,17,38,0.18)', 7, cg);
        sR(-30, -38, 58, 74, PAL.OAK_DARK, 7, cg);
        sR(-24, -29, 46, 58, PAL.WHITE, 4, cg);
        sR(-12, -43, 24, 10, '#8C9FB3', 3.5, cg);
        sR(-17, -18, 32, 5, PAL.TEAL_PRIMARY, 2.5, cg);
        sR(-17, -7,  26, 4.5, PAL.SLATE_COOL, 2, cg);
        sR(-17,  4,  29, 4.5, PAL.MINT_DARK, 2, cg);
        sR(-17, 15,  22, 4.5, PAL.CORAL_WARN, 2, cg);
        sR(-34, -8, 12, 7.2, PAL.WHITE, 3.6, cg);
        sR(-34,  2, 12, 7.2, PAL.WHITE, 3.6, cg);
      } else if (kind === 'mug') {
        // Upright warm ceramic coffee mug held at chest height!
        const mg = sG({ transform: 'translate(4, -14)' }, propSlot);
        sR(-15, -18, 30, 34, PAL.AMBER_WARM, 6, mg);
        sR(12, -10, 9, 17, PAL.AMBER_WARM, 4.5, mg);
        sR(13, -6, 4.5, 9, PAL.MIST_B, 2, mg);
        sR(-12, -15, 24, 5, '#FFF5DC', 2.5, mg);
        // Gentle rising steam wisps (filled zero-stroke crescents!)
        sPA('M -5 -23 C -8 -30 -2 -34 -4 -40 C 0 -34 -4 -29 -1 -23 Z', PAL.WHITE, mg, { opacity: '0.65' });
        sPA('M 5 -21 C 2 -28 8 -32 6 -38 C 10 -32 6 -27 9 -21 Z', PAL.WHITE, mg, { opacity: '0.55' });
        sR(-19, -4, 12, 7.5, PAL.WHITE, 3.7, mg);
        sR(-19,  5, 12, 7.5, PAL.WHITE, 3.7, mg);
      } else if (kind === 'pen') {
        const pg = sG({ transform: 'rotate(-28)' }, propSlot);
        sR(-3.5, -28, 7, 42, PAL.NAVY_PRIMARY, 3.5, pg);
        sR(-3.5, -18, 7, 4.5, PAL.CYAN_ELEC, 1, pg);
        sPA('M -3.2 -28 L 0 -38 L 3.2 -28 Z', PAL.GOLD_ACCENT, pg);
        sEL(0, 0, 7.2, 6.2, PAL.WHITE, pg);
      } else if (kind === 'giftBox') {
        // Upright luxury ribboned parcel box cradled in front of hands!
        const gg = sG({ transform: 'translate(-12, -22)' }, propSlot);
        sR(-34, -30, 68, 52, 'rgba(8,17,38,0.18)', 8, gg);
        sR(-36, -32, 68, 52, PAL.AMBER_WARM, 7, gg);
        sR(-39, -37, 74, 14, PAL.CORAL_WARN, 5, gg);
        sR(-8, -37, 12, 57, PAL.GOLD_ACCENT, 2, gg);
        sR(-36, -10, 68, 9, PAL.GOLD_ACCENT, 1, gg);
        sEL(-12, -42, 11, 6.5, PAL.CORAL_WARN, gg, { transform: 'rotate(-18, -12, -42)' });
        sEL(  8, -42, 11, 6.5, PAL.CORAL_WARN, gg, { transform: 'rotate(18, 8, -42)' });
        sCI(-2, -40, 5.0, PAL.GOLD_ACCENT, gg);
        // Supporting chibi hand underneath box
        sR(-18, 17, 32, 9.5, PAL.WHITE, 4.7, gg);
      }
    }

    // =========================================================================
    // REAR VIEW RIG (180° Walking Away / Rear Portal)
    // =========================================================================
    if (mode === 'rear') {
      const legsG = sG({}, bodyG);
      sR(-55, -230, 110, 68, prof.pantsNear, 28, legsG);
      const legL = buildSeamlessLeg(legsG, false, true);
      const legR = buildSeamlessLeg(legsG, true, true);
      sEL(0, -163, 55, 7.5, 'rgba(8,17,38,0.18)', legsG);

      const torsoG = sG({ transform: 'translate(0, -192)' }, bodyG);
      const armL = buildSeamlessArm(torsoG, false);
      const armR = buildSeamlessArm(torsoG, true);

      // Short clean #FDFEFE nape ABOVE arched collar rim (Exact Official Sheets #2 & #3!)
      if (!prof.hijab) {
        sPA('M -13.5 -148 L 13.5 -148 L 15.0 -129 L -15.0 -129 Z', PAL.WHITE, torsoG);
      }

      const rearGarmentD = 'M -17 -131.5 C -34 -129.5 -46 -122 -55 -111 C -63 -96 -67 -60 -71 -28 L -75 17 C -75 24 -66 27 -52 27 L 52 27 C 66 27 75 24 75 17 L 71 -28 C 67 -60 63 -96 55 -111 C 46 -122 34 -129.5 17 -131.5 Q 0 -134.2 -17 -131.5 Z';
      const rClipId = uid + '_rClip';
      const rClip = sN('clipPath', { id: rClipId }, defs);
      sPA(rearGarmentD, '#000', rClip);
      const rCardG = sG({ 'clip-path': `url(#${rClipId})` }, torsoG);
      sPA(rearGarmentD, `url(#${uid}_garment)`, rCardG);
      if (prof.hijab) {
        sPA('M -66 -134 L 66 -134 L 70 -44 Q 0 -22 -70 -44 Z', `url(#${uid}_hijabShawl)`, rCardG);
      } else {
        sPA('M -19 -131 Q 0 -134.5 19 -131 L 21 -126.5 Q 0 -130 -21 -126.5 Z', prof.jacketB, rCardG, { opacity: '0.68' });
      }
      if (prof.safetyVest) {
        sR(-64, -68, 128, 10, '#DDF6F8', 0, rCardG);
        sR(-68, -32, 136, 10, '#DDF6F8', 0, rCardG);
      }
      const rearHairShadow = sEL(0, -124, 68, 8, 'rgba(8,17,38,0.18)', rCardG);

      const headG = sG({ transform: 'translate(0, -141.5)' }, torsoG);
      sR(-92, -190, 184, 198, 'none', 0, headG, { 'data-char-head-box': '1' });
      if (prof.hijab) {
        sPA('M 0 -174 C -46 -174 -80 -142 -83 -82 C -85 -30 -84 8 -80 34 Q 0 52 80 34 C 84 8 85 -30 83 -82 C 80 -142 46 -174 0 -174 Z', `url(#${uid}_hijabShawl)`, headG);
        sPA('M -68 16 Q 0 38 68 16 L 62 29 Q 0 48 -62 29 Z', prof.hijabShade, headG, { opacity: '0.52' });
      } else if (prof.gender === 'boy') {
        // Boy rear head: subtle white lower-cheek crescent rim + 2 center nape tufts (Exact Official Sheet #3!)
        sEL(0, -61, 75.5, 61.5, PAL.WHITE, headG);
        const boyRearD = 'M 0 -178 C -52 -178 -86 -142 -84 -82 C -83 -46 -65 -19 -34 -6 L -13 -1.5 L -8 -7.5 L -1 -1.5 L 6 -7.2 L 11 -1.5 L 34 -6 C 65 -19 83 -46 84 -82 C 86 -142 52 -178 0 -178 Z';
        sPA(boyRearD, `url(#${uid}_rearHair)`, headG);
      } else {
        const rearBobD = 'M 0 -182 C -22 -185 -62 -178 -84 -144 C -100 -114 -105 -56 -101 -2 C -100 3 -92 5 -76 5.5 C -34 6.5 34 6.5 76 5.5 C 92 5 100 3 101 -2 C 105 -56 100 -114 84 -144 C 62 -178 22 -185 0 -182 Z';
        sPA(rearBobD, `url(#${uid}_rearHair)`, headG);
        sPA('M -52 -170 C -22 -183 22 -183 52 -170 C 24 -176 -24 -176 -52 -170 Z', PAL.CYAN_ELEC, headG, { opacity: '0.14' });
        if (prof.hairBun) sCI(0, -142, 30, '#141B3D', headG);
      }

      function updateRear(phase, walkAmt = 1.0) {
        const bobY = 4.2 * Math.cos(2 * phase) * walkAmt;
        const swayX = -3.0 * Math.sin(phase) * walkAmt;
        const tilt = 1.5 * Math.sin(phase) * walkAmt;
        bodyG.setAttribute('transform', `translate(${swayX.toFixed(2)}, ${bobY.toFixed(2)})`);
        setA(shadowEl, { cx: (swayX * 0.6).toFixed(1), cy: '4.5', rx: (50 - 4 * Math.cos(2 * phase) * walkAmt).toFixed(1), ry: '6.2' });
        torsoG.setAttribute('transform', `translate(0, -192) rotate(${tilt.toFixed(2)})`);
        const hairLagY = 1.1 * Math.cos(2 * phase - 0.65) * walkAmt;
        const hairLagRot = -tilt * 0.45 + 0.9 * Math.sin(phase - 0.55) * walkAmt;
        headG.setAttribute('transform', `translate(0, ${(-141.5 + hairLagY).toFixed(2)}) rotate(${hairLagRot.toFixed(2)}, 0, -60)`);
        rearHairShadow.setAttribute('cy', (-124 + hairLagY * 0.8).toFixed(2));

        function poseRearLeg(leg, p, sideSign) {
          const lift = Math.max(0, Math.sin(p)) * walkAmt;
          const hipX = sideSign * 27, hipY = -195;
          const ankleX = hipX + sideSign * (2.5 * lift);
          const groundedRearY = -15.5 - bobY;
          const ankleY = groundedRearY - 18 * Math.pow(lift, 1.20);
          const kneeX = hipX + sideSign * (4.2 * lift);
          const kneeY = (hipY + ankleY) * 0.5 + 3 * lift;
          leg.thighRibbon.setAttribute('d', filledQuadRibbonD(hipX, hipY, (hipX + kneeX) * 0.5, (hipY + kneeY) * 0.5, kneeX, kneeY, 20.5, 21.5, 5));
          setA(leg.kneeCapEl, { cx: kneeX.toFixed(1), cy: kneeY.toFixed(1), r: '21.5' });
          leg.legRibbon.setAttribute('d', filledQuadRibbonD(kneeX, kneeY, (kneeX + ankleX) * 0.5, (kneeY + ankleY - 9.5) * 0.5, ankleX, ankleY - 9.5, 21.2, 22.0, 5));
          leg.shoeEl.setAttribute('d', 'M -24 -12 L 24 -12 C 26 7 19 20 0 20 C -19 20 -26 7 -24 -12 Z');
          leg.shoeEl.setAttribute('transform', `translate(${ankleX.toFixed(1)}, ${ankleY.toFixed(1)})`);
          if (leg.rearSoleEl) {
            leg.rearSoleEl.setAttribute('d', 'M -30 4 L 30 4 C 31 18 20 23 0 23 C -20 23 -31 18 -30 4 Z');
            leg.rearSoleEl.setAttribute('transform', `translate(${ankleX.toFixed(1)}, ${ankleY.toFixed(1)})`);
          }
        }
        poseRearLeg(legL, phase, -1);
        poseRearLeg(legR, phase + Math.PI, +1);

        function poseRearArm(arm, p, sideSign) {
          const swing = -Math.sin(p) * walkAmt;
          const shX = sideSign * 45, shY = -108;
          const wrX = sideSign * (68 - 4 * Math.max(0, swing));
          const wrY = 4 - 19 * swing;
          const elX = sideSign * (74 + 3 * Math.max(0, -swing));
          const elY = -54 - 8 * swing;
          const tx = wrX - elX, ty = wrY - elY;
          const tl = Math.max(1, Math.hypot(tx, ty));
          const hx = wrX + (tx / tl) * 16, hy = wrY + (ty / tl) * 16;
          const cx0 = wrX - (tx / tl) * 5, cy0 = wrY - (ty / tl) * 5;
          arm.sleeveRibbon.setAttribute('d', filledQuadRibbonD(shX, shY, elX, elY, wrX, wrY, 18.4, 15.2));
          arm.cuffRibbon.setAttribute('d', ''); void (filledQuadRibbonD(cx0, cy0, (cx0 + wrX) * 0.5, (cy0 + wrY) * 0.5, wrX, wrY, 16.0, 16.0, 3));
          const hd = filledQuadRibbonD(wrX, wrY, (wrX + hx) * 0.5, (wrY + hy) * 0.5, hx, hy, 12.0, 11.2, 4);
          arm.handRibbon.setAttribute('d', hd);
          arm.handShadow.setAttribute('d', hd);
          const angDeg = Math.atan2(ty, tx) * 180 / Math.PI - 90;
          arm.palmPivot.setAttribute('transform', `translate(${hx.toFixed(1)}, ${hy.toFixed(1)}) rotate(${angDeg.toFixed(1)}) scale(${sideSign < 0 ? 0.85 : -0.85}, 0.85)`);
        }
        poseRearArm(armL, phase, -1);
        poseRearArm(armR, phase + Math.PI, +1);
      }
      updateRear(0, 0);

      return {
        holder, role, prof, mode: 'rear',
        setPlace(nx, ny, nsc = sc, op = 1) {
          holder.setAttribute('opacity', clamp01(op).toFixed(3));
          holder.setAttribute('transform', `translate(${nx.toFixed(2)}, ${ny.toFixed(2)}) scale(${nsc.toFixed(4)})`);
        },
        updateRear
      };
    }

    // =========================================================================
    // FRONT / 3-4 / SIDE / SEATED UNIFIED 1-RIG v7.0 (Golden TC002 LU3 Canon!)
    //   - Flared Trousers (thigh 49->52px, shin 51->61px) + Chunky 66px Shoes!
    //   - 32px Seamless Garment-Over-Pelvis Overlap -> ZERO Torso/Leg Gap!
    //   - boyNoBeardClip (y=-220..-24) -> 0% Dark Chin-Strap / 0% Beard!
    // =========================================================================
    const pelvisYoke       = sR(-56, -230, 112, 68, prof.pantsNear, 28, bodyG);
    const legsSlot         = sG({}, bodyG);
    const hemShadowEl      = sEL(0, -163, 56, 7.5, 'rgba(8, 16, 44, 0.16)', bodyG);
    const torsoG           = sG({ transform: 'translate(0, -192)' }, bodyG);
    const backHairBackSlot = sG({}, torsoG);
    const armBackSlot      = sG({}, torsoG);
    const torsoGarment     = sG({}, torsoG);
    const vNeckHost        = sG({}, torsoG);
    // Hijab outer shoulder-shawl overlay sits ON TOP OF mustard shoulders (not pinched inside!)
    const hijabDrapeSlot   = prof.hijab ? sG({}, torsoG) : null;
    const armFrontSlot     = sG({}, torsoG);
    const headSlot         = sG({}, torsoG);

    const legFar  = buildSeamlessLeg(legsSlot, false, false);
    const legNear = buildSeamlessLeg(legsSlot, true, false);
    const armL = buildSeamlessArm(armBackSlot, false);
    const armR = buildSeamlessArm(armFrontSlot, true);

    const torsoClipId = uid + '_tClip';
    const tClip = sN('clipPath', { id: torsoClipId }, defs);
    const torsoShapeD = 'M -12 -131.5 C -27 -130 -44 -123 -52 -112 C -60 -96 -65 -60 -70 -28 L -75 17 C -75 24 -66 27 -52 27 L 52 27 C 66 27 75 24 75 17 L 70 -28 C 65 -60 60 -96 52 -112 C 44 -123 27 -130 12 -131.5 L 0 -121.5 Z';
    sPA(torsoShapeD, '#000', tClip);

    const torsoInner = sG({ 'clip-path': `url(#${torsoClipId})` }, torsoGarment);
    sPA(torsoShapeD, `url(#${uid}_garment)`, torsoInner);
    sPA('M -75 -140 L -44 -140 L -48 28 L -75 28 Z', 'rgba(8,20,44,0.10)', torsoInner);

    // Permanent Collar Bed so white inner shirt NEVER slides out from under the V-neck!
    if (!prof.safetyVest && !prof.batik && !prof.hijab) {
      sPA('M -20 -134 L 20 -134 L 16 -106 L -16 -106 Z', prof.inner, torsoInner);
    }

    const placketG = sG({}, torsoInner);
    if (prof.safetyVest) {
      sPA('M -20 -134 L 20 -134 L 16 -72 L -16 -72 Z', prof.inner, placketG);
      sR(-72, -64, 144, 11, '#E3F8FA', 0, placketG);
      sR(-72, -26, 144, 11, '#E3F8FA', 0, placketG);
      sR(-6, -134, 12, 158, '#1E2C4C', 0, placketG);
    } else if (prof.batik) {
      sPA('M -18 -134 L 0 -106 L 18 -134 Z', prof.inner, placketG);
      for (let by = -102; by <= 6; by += 26) {
        for (let bx = -44; bx <= 44; bx += 28) {
          sPA(`M ${bx} ${by-8} L ${bx+8} ${by} L ${bx} ${by+8} L ${bx-8} ${by} Z`, PAL.GOLD_ACCENT, placketG, { opacity: '0.26' });
          sCI(bx, by, 2.5, PAL.CYAN_ELEC, placketG, { opacity: '0.32' });
        }
      }
    } else if (prof.hijab) {
      // Warm cream inner blouse panel below hijab khimar
      sPA('M -17 -100 L 17 -100 L 16 26 L -16 26 Z', prof.inner, placketG);
    } else {
      sPA('M -19 -134 L 19 -134 L 19 26 L -19 26 Z', prof.inner, placketG);
      if (prof.lapel) {
        sPA('M -22 -130 L -16 -125 L -16 26 L -22 26 Z', prof.lapel, placketG, { opacity: '1' });
        sPA('M 16 -125 L 22 -130 L 22 26 L 16 26 Z', prof.lapel, placketG, { opacity: '1' });
      }
      if (prof.tie) {
        sPA('M -5.5 -121.5 L 5.5 -121.5 L 8.5 -42 L 0 -28 L -8.5 -42 Z', prof.tie, placketG);
      }
      if (prof.lanyard) {
        sPA('M -13 -112 L -3 -66 L 0 -66 L -9.5 -112 Z', prof.lanyard, placketG, { opacity: '0.88' });
        sPA('M 13 -112 L 3 -66 L 0 -66 L 9.5 -112 Z', prof.lanyard, placketG, { opacity: '0.88' });
        sR(-12, -68, 24, 30, PAL.WHITE, 4, placketG);
        sR(-12, -68, 24, 8, PAL.TEAL_PRIMARY, 3, placketG);
      }
      if (prof.pocketGold || prof.tie) {
        sCI(30, -88, 3, PAL.GOLD_ACCENT, placketG);
      }
    }

    // Bu Laras's Graceful Continuous A-Line Shoulder & Chest Pashmina Shawl (Draped Smoothly OVER Mustard Shoulders!)
    let hijabChestG = null;
    if (prof.hijab && hijabDrapeSlot) {
      hijabChestG = sG({}, hijabDrapeSlot);
      sPA(
        'M -80 -132 C -85 -114 -82 -88 -70 -66 C -52 -36 -18 -24 10 -26 C 38 -28 62 -46 72 -72 C 81 -92 85 -114 80 -132 Z',
        `url(#${uid}_hijabShawl)`,
        hijabChestG
      );
      sPA('M -68 -108 C -26 -68 20 -60 66 -94 L 60 -82 C 16 -48 -28 -56 -70 -96 Z', prof.hijabShade, hijabChestG, { opacity: '0.46' });
      sPA('M -54 -84 C -16 -52 24 -48 56 -72 L 50 -62 C 20 -40 -18 -44 -56 -74 Z', PAL.WHITE, hijabChestG, { opacity: '0.22' });
      sCI(24, -72, 5.6, PAL.GOLD_ACCENT, hijabChestG);
      sCI(24, -72, 2.4, PAL.WHITE, hijabChestG);
    }

    // Keep hair cast shadows strictly on outer shoulders (|x| >= 32) so zero dark shadow touches the white V-neck!
    const shCastL = sEL(-50, -120, 22, 6.0, 'rgba(8,18,44,0.15)', torsoInner);
    const shCastR = sEL( 50, -120, 22, 6.0, 'rgba(8,18,44,0.15)', torsoInner);

    // 1. BACK HAIR LAYER (Sits BEHIND Sloped Torso Shoulders -> Unstretched 1.000 NAT_TF, ZERO Notch, ZERO Boy Chin-Strap!)
    const backHairHeadTrackG = sG({ transform: 'translate(0, -130)' }, backHairBackSlot);
    const backHairMoveG = sG({}, backHairHeadTrackG);
    let boySideEarEl = null;
    if (prof.hijab) {
      sPA(
        'M 0 -174 C -46 -174 -80 -142 -83 -82 C -85 -34 -84 2 -82 22 L 82 22 C 84 2 85 -34 83 -82 C 80 -142 46 -174 0 -174 Z',
        `url(#${uid}_hijabShawl)`,
        backHairMoveG
      );
    } else if (prof.gender === 'girl') {
      sPA(hp.backHairD, prof.hair, sG({ transform: NAT_TF }, backHairMoveG));
      if (prof.hairBun) {
        sCI(0, -162, 29, prof.hair, backHairMoveG);
        sR(-18, -166, 36, 4.5, PAL.GOLD_ACCENT, 2.2, backHairMoveG, { transform: 'rotate(-12)' });
      }
    } else {
      // Clip out #tpl-boy-normal bottom jaw dark arc below y = -24 (and upper left crown bulge if wearing a structured fieldCap) so 0% dark chin-strap / cap lump ever appears!
      const boyNoBeardClipId = uid + '_boyNoBeardClip';
      const boyNoBeardClip = sN('clipPath', { id: boyNoBeardClipId, 'data-boy-nobeard': '1' }, defs);
      if (prof.fieldCap || prof.capingHat) {
        sR(-78, -124, 156, 100, '#000', 0, boyNoBeardClip);
      } else {
        sR(-120, -220, 240, 196, '#000', 0, boyNoBeardClip);
      }
      const boyHairHost = sG({ 'clip-path': `url(#${boyNoBeardClipId})` }, backHairMoveG);
      sPA(hp.backHairD, prof.hair, sG({ transform: NAT_TF }, boyHairHost));
      boySideEarEl = sEL(-68, -54, 9.5, 13.5, PAL.WHITE, backHairMoveG, { opacity: '0' });
    }

    // 2. CANONICAL HIGH-ANCHORED #FDFEFE V-NECK SKIN TRIANGLE (y = -146..-121.5 -> ZERO dark hair under chin!)
    const vNeckSkinEl = prof.hijab
      ? null
      : sPA('M -12.0 -146 L 12.0 -146 L 11.2 -131.2 L 0 -121.5 L -11.2 -131.2 Z', PAL.WHITE, vNeckHost);

    // 3. HEAD FACE + FEATURES + FRONT BANGS ANCHORED AT y = -130 (Exact Official Sheets #1 & #4!)
    const headG = sG({ transform: 'translate(0, -130)' }, headSlot);
    sR(-88, -182, 176, 186, 'none', 0, headG, { 'data-char-head-box': '1' });

    const hairClipId = uid + '_hairClip';
    const hairClip = sN('clipPath', { id: hairClipId }, defs);
    const hairClipPathEl = sPA(hp.backHairD, '#000', hairClip, { transform: NAT_TF });

    const faceClipId = uid + '_faceClip';
    const faceClip = sN('clipPath', { id: faceClipId }, defs);
    const faceClipPathEl = sPA(hp.faceSkinD, '#000', faceClip, { transform: NAT_TF });

    const neckUnitG = sG({}, headG);
    let chinSepEl = null;
    if (prof.hijab) {
      sPA('M -68 -8 L 68 -8 L 76 14 Q 0 24 -76 14 Z', prof.hijab, neckUnitG);
      sPA('M -54 0 Q 0 14 54 0 L 50 8 Q 0 20 -50 8 Z', prof.hijabShade, neckUnitG, { opacity: '0.52' });
    } else {
      // Soft pastel sky-blue neck separation ONLY — ZERO dark chin-strap / beard line!
      chinSepEl = sEL(0, 1.8, 9.5, 1.8, '#D2E2EE', neckUnitG);
    }

    // Canonical #FDFEFE Face Skin Bowl (0.255 scale, 100% pure clean white chin!)
    const faceBaseMoveG = sG({}, headG);
    sPA(hp.faceSkinD, PAL.WHITE, sG({ transform: NAT_TF }, faceBaseMoveG));

    // Sub-layer 4d: Clipped Facial Features
    const faceClippedHost = sG({ 'clip-path': `url(#${faceClipId})` }, headG);
    addGrad(defs, uid + '_gloom', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
      ['0%', '#15254E', '0.38'],
      ['100%', '#15254E', '0']
    ]);
    const gloomRect = sR(-95, -165, 190, 92, `url(#${uid}_gloom)`, 0, faceClippedHost, { opacity: '0' });
    const sideCheekShade = sPA('M -76 -140 L -46 -140 C -54 -75 -50 -25 -34 4 L -76 4 Z', 'rgba(21,37,78,0.06)', faceClippedHost);
    const cheekL = sEL(-34, -36, 9.2, 5.0, '#F4978E', faceClippedHost, { opacity: '0.24' });
    const cheekR = sEL( 34, -36, 9.2, 5.0, '#F4978E', faceClippedHost, { opacity: '0.24' });

    const browLPivot = sG({}, faceClippedHost);
    sPA(hp.browLD, prof.hair, sG({ transform: 'translate(31.0, 71.9) ' + NAT_TF }, browLPivot));
    const browRPivot = sG({}, faceClippedHost);
    sPA(hp.browRD, prof.hair, sG({ transform: 'translate(-29.9, 71.9) ' + NAT_TF }, browRPivot));

    const eyeLSocket = sG({}, faceClippedHost);
    sEL(0, 0, 6.5, 9.6, '#1F2855', eyeLSocket);
    const eyeLglint = sCI(2.2, -3.2, 2.1, PAL.WHITE, eyeLSocket);

    const eyeRSocket = sG({}, faceClippedHost);
    sEL(0, 0, 6.5, 9.6, '#1F2855', eyeRSocket);
    const eyeRglint = sCI(2.2, -3.2, 2.1, PAL.WHITE, eyeRSocket);

    const mustacheEl = prof.mustache ? sPA('M -13 -32 Q 0 -37 13 -32 Q 11 -28 0 -30 Q -11 -28 -13 -32 Z', prof.hair, faceClippedHost) : null;
    const mouthPivot = sG({}, faceClippedHost);
    const mouthPath = sPA('', '#1F2855', mouthPivot);

    const sweatG = sG({ opacity: '0', transform: 'translate(52, -82)' }, headG);
    sPA('M 0 -11 C 6 -2 8 6 0 10 C -8 6 -6 -2 0 -11 Z', PAL.CYAN_ELEC, sweatG);
    sCI(-1.8, 2, 2.0, PAL.WHITE, sweatG, { opacity: '0.8' });

    // Sub-layer 4e: Zero-Stroke 2.5D Eyeglasses
    const glassesG = prof.glasses ? sG({}, headG) : null;
    const templeArm  = glassesG ? sPA('', prof.glasses, glassesG) : null;
    const lensLGlass = glassesG ? sR(0, 0, 30, 20, 'rgba(255,255,255,0.14)', 6, glassesG) : null;
    const lensLFrame = glassesG ? sPA('', prof.glasses, glassesG, { 'fill-rule': 'evenodd' }) : null;
    const lensRGlass = glassesG ? sR(0, 0, 30, 20, 'rgba(255,255,255,0.14)', 6, glassesG) : null;
    const lensRFrame = glassesG ? sPA('', prof.glasses, glassesG, { 'fill-rule': 'evenodd' }) : null;
    const bridgeBar  = glassesG ? sPA('', prof.glasses, glassesG) : null;

    // Sub-layer 4f: Front Bangs / Sleek Hijab Face-Framing Arch / Optional Field Cap or Caping Hat!
    const bangsHost = prof.hijab
      ? sG({}, headG)
      : sG({ 'clip-path': `url(#${hairClipId})` }, headG);
    const frontBangsMoveG = sG({}, bangsHost);
    if (prof.hijab) {
      // Soft cream-white inner ciput band + full-stature sleek A-line hijab face frame (-174 crown matching Rani/Nadia height, flaring OUTWARD ±82 over shoulders!)
      sPA('M -62 -100 C -54 -132 -28 -142 0 -142 C 28 -142 54 -132 62 -100 C 34 -116 -34 -116 -62 -100 Z', '#F2FAFC', frontBangsMoveG);
      const hijabArchD =
        'M 0 -174 C -46 -174 -80 -142 -83 -82 C -85 -34 -84 2 -82 22 C -36 28 36 28 82 22 C 84 2 85 -34 83 -82 C 80 -142 46 -174 0 -174 Z ' +
        'M 0 -124 C 39 -124 62 -92 60 -46 C 58 -10 37 2 0 2 C -37 2 -58 -10 -60 -46 C -62 -92 -39 -124 0 -124 Z';
      sPA(hijabArchD, prof.hijab, frontBangsMoveG, { 'fill-rule': 'evenodd' });
      // Subtle top crown sheen + soft side cheek-to-shoulder drape folds
      sPA('M -46 -156 C -20 -168 20 -168 46 -156 C 22 -162 -22 -162 -46 -156 Z', PAL.WHITE, frontBangsMoveG, { opacity: '0.32' });
      sPA('M -76 -48 C -79 -14 -80 6 -80 20 L -72 21 C -72 7 -71 -14 -68 -48 Z', prof.hijabShade, frontBangsMoveG, { opacity: '0.42' });
      sPA('M  76 -48 C  79 -14  80 6  80 20 L  72 21 C  72 7  71 -14  68 -48 Z', prof.hijabShade, frontBangsMoveG, { opacity: '0.42' });
    } else {
      sPA(hp.frontBangsD, prof.hair, sG({ transform: NAT_TF }, frontBangsMoveG));
    }

    // Optional Indonesian Field Hats (Irrigation Officer Cap & Farmer Caping!)
    if (prof.fieldCap) {
      const capG = sG({}, headG);
      sPA('M -82 -112 C -82 -168 -46 -190 2 -190 C 50 -190 82 -166 82 -112 Q 0 -104 -82 -112 Z', '#0B5A60', capG);
      sPA('M -52 -170 C -20 -183 24 -183 56 -170 C 26 -177 -22 -177 -52 -170 Z', '#2EB3C0', capG, { opacity: '0.24' });
      sPA('M -34 -118 Q 36 -124 98 -108 C 102 -101 82 -95 44 -100 L -38 -110 Z', '#073B3F', capG);
      sR(-18, -154, 36, 11, PAL.GOLD_ACCENT, 4, capG);
    } else if (prof.capingHat) {
      const hatG = sG({}, headG);
      sPA('M -126 -110 L 0 -198 L 126 -110 Q 0 -94 -126 -110 Z', '#D9A05B', hatG);
      sPA('M -84 -112 L 0 -198 L 18 -110 Z', '#C28742', hatG, { opacity: '0.55' });
      sPA('M -126 -110 Q 0 -94 126 -110 L 120 -104 Q 0 -88 -120 -104 Z', '#8A582C', hatG);
    }

    let curPropL = null, curPropR = null;

    function update(state = {}) {
      const tSec      = state.t || 0;
      const walkAmt   = clamp01(state.walkAmt || 0);
      const phase     = state.phase !== undefined ? state.phase : (tSec * Math.PI * 2 * 1.12);
      const sitAmt    = clamp01(state.sitAmt || 0);
      const uBodyDir  = clamp(state.uBodyDir !== undefined ? state.uBodyDir : 0.25, -1, 1);
      const uHeadDir  = clamp(state.uHeadDir !== undefined ? state.uHeadDir : uBodyDir, -1, 1);
      const uGaze     = clamp(state.uGaze !== undefined ? state.uGaze : uHeadDir, -1, 1);
      const uBangs    = clamp(state.uBangs !== undefined ? state.uBangs : uHeadDir, -1, 1);
      const uBackHair = clamp(state.uBackHair !== undefined ? state.uBackHair : uHeadDir, -1, 1);
      const mood      = state.mood || 'neutral';
      const gesture   = state.gesture || 'idle';

      const phoneEarSide = uHeadDir > 0.15 ? -1 : 1;
      let propL = state.propL || null;
      let propR = state.propR || null;
      if (gesture === 'phoneEar' && (propL === 'phone' || propR === 'phone')) {
        propL = phoneEarSide < 0 ? 'phone' : null;
        propR = phoneEarSide > 0 ? 'phone' : null;
      }

      if (propL !== curPropL) { buildHeldProp(armL.propSlot, propL); curPropL = propL; }
      if (propR !== curPropR) { buildHeldProp(armR.propSlot, propR); curPropR = propR; }

      chairBackG.setAttribute('display', (sitAmt > 0.15 && state.showChair !== false) ? 'block' : 'none');

      const absBody = Math.abs(uBodyDir);
      const frontBody = 1 - absBody;
      const absHead = Math.abs(uHeadDir);
      const breath = Math.sin(tSec * 2.1 + __actorUid) * (1 - walkAmt * 0.7);

      const smileWarm = (mood === 'smile' || mood === 'relieved' || mood === 'proud') ? 0.92
        : (mood === 'concerned' || mood === 'frustrated' ? -0.65 : 0.32);
      gloomRect.setAttribute('opacity', (mood === 'concerned' ? 0.65 : (mood === 'frustrated' ? 0.80 : 0)).toFixed(2));
      sweatG.setAttribute('opacity', (state.sweat ? 0.92 : 0).toFixed(2));

      const blinkOpen = state.blinkOpen !== undefined
        ? state.blinkOpen
        : evalBlinkOpen(tSec, __actorUid, state.extraBlinks || []);

      // Two-stage sitting biomechanics (Notes #30 & #31):
      // Phase 1 (sitAmt 0.00..0.62): knees bend & hips lower onto chair while BOTH FEET STAY 100% PLANTED ON FLOOR!
      // Phase 2 (sitAmt 0.62..1.00): once seated on the chair cushion, chibi feet gently lift slightly off the floor!
      const uSitLower = sitAmt >= 0.999 ? 1 : easeInOutCubic(clamp01(sitAmt / 0.62));
      const uSeatLift = sitAmt <= 0.62 ? 0 : easeInOutCubic(clamp01((sitAmt - 0.62) / 0.38));
      const sitDropY = 38 * uSitLower;
      const sitForwardLean = 4.0 * Math.sin(Math.PI * uSitLower) * (uBodyDir >= 0 ? 1 : -1) * (1 - uSeatLift * 0.5);
      const sighDrop = state.sighAmt ? (5.2 * state.sighAmt) : 0;
      const slouchRot = mood === 'concerned' ? ((3.0 + (state.sighAmt ? 1.8 * state.sighAmt : 0)) * (uBodyDir >= 0 ? 1 : -1)) : 0;
      const bobY = 2.2 * Math.cos(2 * phase) * walkAmt * (1 - uSitLower) + breath * 1.4 + sitDropY + sighDrop;
      const swayX = 2.0 * Math.sin(phase) * frontBody * walkAmt * (1 - uSitLower);
      const contraTilt = -1.1 * Math.sin(phase) * frontBody * walkAmt * (1 - uSitLower) + 0.9 * uBodyDir * walkAmt * (1 - uSitLower) + slouchRot + sitForwardLean;

      bodyG.setAttribute('transform', `translate(${swayX.toFixed(2)}, ${bobY.toFixed(2)})`);

      const tScaleX = 1 - 0.06 * absBody;
      torsoG.setAttribute('transform', `translate(0, -192) rotate(${contraTilt.toFixed(2)})`);
      torsoGarment.setAttribute('transform', `scale(${tScaleX.toFixed(3)}, 1)`);
      const placketShiftX = prof.hijab ? (uBodyDir * 8) : (uBodyDir * 15);
      placketG.setAttribute('transform', `translate(${placketShiftX.toFixed(2)}, 0)`);
      if (hijabChestG) {
        hijabChestG.setAttribute('transform', `translate(${(uBodyDir * 5).toFixed(1)}, 0) scale(${tScaleX.toFixed(3)}, 1)`);
      }

      if (vNeckSkinEl) {
        const neckX = 2.4 * uHeadDir;
        vNeckSkinEl.setAttribute(
          'd',
          `M ${(neckX - 12.0).toFixed(1)} -146 L ${(neckX + 12.0).toFixed(1)} -146 L ${(neckX + 11.2).toFixed(1)} -131.2 L ${neckX.toFixed(1)} -121.5 L ${(neckX - 11.2).toFixed(1)} -131.2 Z`
        );
      }

      const pW = 112 - 14 * absBody;
      setA(pelvisYoke, { x: (-pW / 2).toFixed(1), width: pW.toFixed(1) });
      setA(hemShadowEl, { rx: (58 - 6 * absBody).toFixed(1), opacity: (0.16 * (1 - sitAmt * 0.4)).toFixed(2) });

      const nodAdd = state.nodAmt ? Math.sin(tSec * 5.2) * state.nodAmt : 0;
      const shakeX = state.headShake ? (Math.sin(tSec * 11.5) * 6.5 * state.headShake) : 0;
      const headNodY = 1.0 * Math.cos(2 * phase - 0.55) * walkAmt + breath * 0.7 + nodAdd + sighDrop * 0.45;
      const headTilt = -contraTilt * 0.35 + 1.0 * Math.sin(phase - 0.35) * uBodyDir * walkAmt + (mood === 'concerned' ? 2.2 : 0) + (state.headShake ? Math.sin(tSec * 11.5) * 2.8 * state.headShake : 0);
      const headTf = `translate(${shakeX.toFixed(2)}, ${(-130 + headNodY).toFixed(2)}) rotate(${headTilt.toFixed(2)}, 0, 2)`;
      headG.setAttribute('transform', headTf);
      backHairHeadTrackG.setAttribute('transform', headTf);
      if (chinSepEl) {
        setA(chinSepEl, { cx: (2.4 * uHeadDir).toFixed(1), cy: '1.8' });
      } else {
        neckUnitG.setAttribute('transform', `translate(${(1.4 * uBodyDir).toFixed(1)}, 0) rotate(${(-headTilt * 0.60).toFixed(2)}, 0, 6)`);
      }

      const hairBounceY = 1.1 * Math.cos(2 * phase - 0.85) * walkAmt;
      const hairSwingRot = -1.1 * uBackHair + 0.9 * Math.sin(phase - 0.75) * walkAmt;
      const backHairTf = `translate(${((prof.hijab ? -1.8 : -4.8) * uBackHair).toFixed(2)}, ${hairBounceY.toFixed(2)}) rotate(${(hairSwingRot * (prof.hijab ? 0.35 : 1)).toFixed(2)}, 0, -110)`;
      backHairMoveG.setAttribute('transform', backHairTf);
      hairClipPathEl.setAttribute('transform', backHairTf + ' ' + NAT_TF);
      if (boySideEarEl) {
        const earOp = clamp((absHead - 0.35) / 0.25, 0, 1);
        setA(boySideEarEl, {
          cx: (uHeadDir >= 0 ? -68 : 68).toFixed(1),
          cy: '-54',
          opacity: earOp.toFixed(2)
        });
      }
      setA(shCastL, { cx: (-50 - 3.5 * uBackHair).toFixed(1), cy: (-120 + hairBounceY * 0.7).toFixed(1) });
      setA(shCastR, { cx: ( 50 - 3.5 * uBackHair).toFixed(1), cy: (-120 + hairBounceY * 0.7).toFixed(1) });

      const faceScaleX = 1 - 0.04 * absHead;
      const faceTf = `translate(${(4.2 * uHeadDir).toFixed(2)}, 0) scale(${faceScaleX.toFixed(3)}, 1)`;
      faceBaseMoveG.setAttribute('transform', faceTf);
      faceClipPathEl.setAttribute('transform', faceTf + ' ' + NAT_TF);

      sideCheekShade.setAttribute('opacity', (0.07 * absHead).toFixed(3));
      sideCheekShade.setAttribute('transform', uHeadDir >= 0 ? 'translate(4,0) scale(1,1)' : 'translate(-4,0) scale(-1,1)');

      const bangsBounceY = 1.4 * Math.cos(2 * phase - 0.45) * walkAmt;
      frontBangsMoveG.setAttribute('transform', `translate(${((prof.hijab ? 4.2 : 15.5) * uBangs).toFixed(2)}, ${(bangsBounceY * (prof.hijab ? 0.35 : 1)).toFixed(2)})`);

      const faceShiftX = 18.5 * uHeadDir;
      const scaleL = uHeadDir >= 0 ? (1 - 0.04 * absHead) : (1 - 0.24 * absHead);
      const scaleR = uHeadDir >= 0 ? (1 - 0.24 * absHead) : (1 - 0.04 * absHead);
      const sockLX = -25.4 * (uHeadDir >= 0 ? (1 - 0.09 * absHead) : (1 - 0.24 * absHead)) + faceShiftX;
      const sockRX = +25.4 * (uHeadDir >= 0 ? (1 - 0.24 * absHead) : (1 - 0.09 * absHead)) + faceShiftX;
      const sockY = -53.2 + (state.lookDown ? 3.2 * state.lookDown : 0);

      if (glassesG) {
        const lw = 30.8 * scaleL, lh = 20.4;
        const rw = 30.8 * scaleR, rh = 20.4;
        setA(lensLGlass, { x: (sockLX - lw / 2).toFixed(2), y: (sockY - lh / 2).toFixed(2), width: lw.toFixed(2), height: lh.toFixed(2) });
        lensLFrame.setAttribute('d', filledFrameRectD(sockLX - lw / 2, sockY - lh / 2, lw, lh, 6, 2.8));
        setA(lensRGlass, { x: (sockRX - rw / 2).toFixed(2), y: (sockY - rh / 2).toFixed(2), width: rw.toFixed(2), height: rh.toFixed(2) });
        lensRFrame.setAttribute('d', filledFrameRectD(sockRX - rw / 2, sockY - rh / 2, rw, rh, 6, 2.8));
        const bx0 = sockLX + lw / 2 - 1, bx1 = sockRX - rw / 2 + 1;
        bridgeBar.setAttribute('d', `M ${bx0.toFixed(1)} ${(sockY - 3.2).toFixed(1)} L ${bx1.toFixed(1)} ${(sockY - 3.2).toFixed(1)} L ${bx1.toFixed(1)} ${(sockY - 0.4).toFixed(1)} L ${bx0.toFixed(1)} ${(sockY - 0.4).toFixed(1)} Z`);
        if (absHead > 0.16) {
          templeArm.setAttribute('opacity', clamp((absHead - 0.16) / 0.35, 0, 0.92).toFixed(2));
          if (uHeadDir > 0) {
            const tx0 = sockLX - lw / 2, tx1 = tx0 - 25 * absHead;
            templeArm.setAttribute('d', `M ${tx1.toFixed(1)} ${(sockY - 4.6).toFixed(1)} L ${tx0.toFixed(1)} ${(sockY - 2.6).toFixed(1)} L ${tx0.toFixed(1)} ${(sockY + 0.2).toFixed(1)} L ${tx1.toFixed(1)} ${(sockY - 1.8).toFixed(1)} Z`);
          } else {
            const tx0 = sockRX + rw / 2, tx1 = tx0 + 25 * absHead;
            templeArm.setAttribute('d', `M ${tx0.toFixed(1)} ${(sockY - 2.6).toFixed(1)} L ${tx1.toFixed(1)} ${(sockY - 4.6).toFixed(1)} L ${tx1.toFixed(1)} ${(sockY - 1.8).toFixed(1)} L ${tx0.toFixed(1)} ${(sockY + 0.2).toFixed(1)} Z`);
          }
        } else {
          templeArm.setAttribute('opacity', '0');
        }
      }

      const gazeShiftX = 5.6 * uGaze;
      const gazeShiftY = 0.7 * Math.abs(uGaze) + (state.lookDown ? 2.4 * state.lookDown : 0);
      const eyeScaleY = Math.max(0.08, blinkOpen);
      eyeLSocket.setAttribute('transform', `translate(${(sockLX + gazeShiftX * scaleL).toFixed(2)}, ${(sockY + gazeShiftY).toFixed(2)}) scale(${scaleL.toFixed(3)}, ${eyeScaleY.toFixed(3)})`);
      eyeRSocket.setAttribute('transform', `translate(${(sockRX + gazeShiftX * scaleR).toFixed(2)}, ${(sockY + gazeShiftY).toFixed(2)}) scale(${scaleR.toFixed(3)}, ${eyeScaleY.toFixed(3)})`);
      const glintX = 2.1 * (Math.abs(uGaze) > 0.15 ? Math.sign(uGaze) : 1);
      setA(eyeLglint, { cx: glintX.toFixed(2), cy: '-3.6', opacity: blinkOpen < 0.35 ? '0' : '1' });
      setA(eyeRglint, { cx: glintX.toFixed(2), cy: '-3.6', opacity: blinkOpen < 0.35 ? '0' : '1' });

      let browMoodLift = 0, browMoodAng = 0;
      if (mood === 'smile' || mood === 'proud' || mood === 'relieved') { browMoodLift = -2.4; browMoodAng = -3.0; }
      else if (mood === 'concerned') { browMoodLift = -1.5; browMoodAng = +7.5; }
      else if (mood === 'frustrated') { browMoodLift = +2.2; browMoodAng = -9.5; }
      else if (mood === 'focused') { browMoodLift = +1.0; browMoodAng = -3.5; }

      const browLX = sockLX - 4.2 * scaleL + 1.5 * uGaze;
      const browRX = sockRX + 3.8 * scaleR + 1.5 * uGaze;
      browLPivot.setAttribute('transform', `translate(${browLX.toFixed(2)}, ${(-72.2 + browMoodLift).toFixed(2)}) rotate(${(browMoodAng - 1.8 * uHeadDir).toFixed(1)}) scale(${scaleL.toFixed(3)}, 1)`);
      browRPivot.setAttribute('transform', `translate(${browRX.toFixed(2)}, ${(-72.2 + browMoodLift).toFixed(2)}) rotate(${(-browMoodAng - 1.8 * uHeadDir).toFixed(1)}) scale(${scaleR.toFixed(3)}, 1)`);

      setA(cheekL, { cx: (sockLX - 8 * scaleL).toFixed(1), cy: '-35.5', rx: (9.2 * scaleL).toFixed(1) });
      setA(cheekR, { cx: (sockRX + 8 * scaleR).toFixed(1), cy: '-35.5', rx: (9.2 * scaleR).toFixed(1) });

      const mouthX = 22.5 * uHeadDir;
      const mouthY = -25.8 + 0.8 * absHead;
      if (mustacheEl) {
        mustacheEl.setAttribute('transform', `translate(${mouthX.toFixed(1)}, 0) scale(${(1 - 0.12 * absHead).toFixed(2)}, 1)`);
      }

      if (state.talkOpen && state.talkOpen > 0.08) {
        const rxM = 7.2 * (1 - 0.12 * absHead);
        const ryM = 3.2 + 4.8 * clamp01(state.talkOpen);
        mouthPath.setAttribute('d', `M ${(-rxM).toFixed(1)} 0 C ${(-rxM).toFixed(1)} ${(-ryM).toFixed(1)} ${rxM.toFixed(1)} ${(-ryM).toFixed(1)} ${rxM.toFixed(1)} 0 C ${rxM.toFixed(1)} ${ryM.toFixed(1)} ${(-rxM).toFixed(1)} ${ryM.toFixed(1)} ${(-rxM).toFixed(1)} 0 Z`);
      } else if (smileWarm < -0.2) {
        const mw = 7.6;
        mouthPath.setAttribute('d', `M ${-mw} 2.2 Q 0 -3.2 ${mw} 2.2 Q ${mw - 1.2} 4.2 0 0.2 Q ${-mw + 1.2} 4.2 ${-mw} 2.2 Z`);
      } else {
        const mw = 7.8 + 1.8 * Math.max(0, smileWarm);
        const md = 5.0 + 2.5 * Math.max(0, smileWarm);
        mouthPath.setAttribute('d', `M ${(-mw).toFixed(1)} -1.8 Q 0 ${md.toFixed(1)} ${mw.toFixed(1)} -1.8 C ${(mw + 0.9).toFixed(1)} -0.3 ${(mw - 0.2).toFixed(1)} 1.4 ${(mw - 1.6).toFixed(1)} 2.0 Q 0 ${(md + 2.0).toFixed(1)} ${(-mw + 1.6).toFixed(1)} 2.0 C ${(-mw + 0.2).toFixed(1)} 1.4 ${(-mw - 0.9).toFixed(1)} -0.3 ${(-mw).toFixed(1)} -1.8 Z`);
      }
      mouthPivot.setAttribute('transform', `translate(${mouthX.toFixed(2)}, ${mouthY.toFixed(2)}) rotate(${(-5.2 * uHeadDir).toFixed(1)}) scale(${(1 - 0.14 * absHead).toFixed(3)}, 1)`);

      // Legs (Golden TC002 LU3 Flared Trousers + Floor-Locked Grounded Shoes & 2-Stage Sit Lift — Notes #30 & #31!)
      let footSumX = 0;
      function evalLeg(leg, p, frontSideSign) {
        const walkAct = walkAmt * (1 - uSitLower);
        const stepFwd = Math.sin(p) * walkAct;
        const passLift = Math.max(0, Math.cos(p)) * walkAct;

        const hipX = frontSideSign * (27 * frontBody + 10.5 * absBody);
        const hipY = -195;

        // Exact floor-locked ankle Y in bodyG space: bobY + groundedAnkleY + 20 === +4.5 (0.0px float on stance!)
        const groundedAnkleY = -15.5 - bobY;
        const swingLift = 7.2 * Math.pow(passLift, 1.35);

        const standAnkleX = hipX + (23 * stepFwd) * uBodyDir;
        const standAnkleY = groundedAnkleY - swingLift;

        const sitKneeX = hipX + 54 * uBodyDir;
        const sitKneeY = -180;
        const sitAnkleX = sitKneeX + 5 * uBodyDir;
        // Phase 1 (uSeatLift === 0): both feet stay 100% planted flat on floor (groundedAnkleY)!
        // Phase 2 (uSeatLift 0->1): once seated in chair, chibi feet lift slightly (~16 units ≈ 12px clear above floor)!
        const seatLiftY = (16.2 + 1.4 * frontSideSign * uBodyDir) * uSeatLift;
        const sitAnkleY = groundedAnkleY - seatLiftY;

        const standKneeX = (hipX + standAnkleX) * 0.5 + (11 * passLift + 3 * Math.max(0, -stepFwd)) * uBodyDir;
        const standKneeY = (hipY + standAnkleY) * 0.5 - 3 * passLift * absBody;

        const kneeX = lerp(standKneeX, sitKneeX, uSitLower);
        const kneeY = lerp(standKneeY, sitKneeY, uSitLower);
        const ankleX = lerp(standAnkleX, sitAnkleX, uSitLower);
        const ankleY = lerp(standAnkleY, sitAnkleY, uSitLower);

        leg.thighRibbon.setAttribute('d', filledQuadRibbonD(hipX, hipY, (hipX + kneeX) * 0.5, (hipY + kneeY) * 0.5, kneeX, kneeY, 20.5, 21.5, 5));
        setA(leg.kneeCapEl, { cx: kneeX.toFixed(1), cy: kneeY.toFixed(1), r: '21.5' });
        leg.legRibbon.setAttribute('d', filledQuadRibbonD(kneeX, kneeY, (kneeX + ankleX) * 0.5, (kneeY + ankleY - 9.5) * 0.5, ankleX, ankleY - 9.5, 21.2, 22.0, 5));

        const walkFootAng = (-8.5 * stepFwd + 10.5 * passLift) * uBodyDir * (1 - uSitLower);
        const sitFootAng = 5.5 * uSeatLift * uBodyDir;
        const footAng = walkFootAng + sitFootAng;
        const sx = ankleX + 4.5 * uBodyDir;
        const sy = ankleY;
        footSumX += sx;
        leg.shoeEl.setAttribute('d', 'M -24 -12 L 24 -12 C 26 7 19 20 0 20 C -19 20 -26 7 -24 -12 Z');
        leg.shoeEl.setAttribute('transform', `translate(${sx.toFixed(1)}, ${sy.toFixed(1)}) rotate(${footAng.toFixed(1)})`);
      }

      legsSlot.appendChild(legFar.g);
      legsSlot.appendChild(legNear.g);
      if (uBodyDir >= 0) {
        evalLeg(legFar,  phase + Math.PI, +1);
        evalLeg(legNear, phase,           -1);
      } else {
        evalLeg(legFar,  phase + Math.PI, -1);
        evalLeg(legNear, phase,           +1);
      }
      const footMidX = swayX + footSumX * 0.5;
      setA(shadowEl, {
        cx: (footMidX * 0.72).toFixed(1),
        cy: '4.5',
        rx: (46 - 3 * Math.cos(2 * phase) * walkAmt * (1 - uSitLower) - 6 * uSeatLift).toFixed(1),
        ry: (5.2 - 1.0 * uSeatLift).toFixed(1),
        opacity: (0.22 - 0.09 * uSeatLift).toFixed(2)
      });

      // Arms (Proportional Full-Length Kinematics — NEVER stubby!)
      if (gesture === 'phoneEar' || gesture === 'wave' || gesture === 'chinPonder') {
        torsoG.appendChild(armFrontSlot);
      } else {
        torsoG.insertBefore(armFrontSlot, headSlot);
      }

      if (absBody < 0.22 || gesture === 'politeRefuse') {
        armFrontSlot.appendChild(armL.g);
        armFrontSlot.appendChild(armR.g);
        armL.setNear(true); armR.setNear(true);
      } else if (uBodyDir > 0) {
        armBackSlot.appendChild(armR.g);
        armFrontSlot.appendChild(armL.g);
        armL.setNear(true); armR.setNear(false);
        if (gesture === 'wave' || gesture === 'chinPonder' || (gesture === 'phoneEar' && phoneEarSide > 0)) {
          armFrontSlot.appendChild(armR.g);
          armR.setNear(true);
        }
      } else {
        armBackSlot.appendChild(armL.g);
        armFrontSlot.appendChild(armR.g);
        armR.setNear(true); armL.setNear(false);
        if (gesture === 'phoneEar' && phoneEarSide < 0) {
          armFrontSlot.appendChild(armL.g);
          armL.setNear(true);
        }
      }

      function evalArm(arm, legP, screenSideSign) {
        const armSwing = -Math.sin(legP) * walkAmt;
        const lagSwing = -Math.sin(legP - 0.65) * walkAmt;
        const isNearArm = (uBodyDir >= 0 && screenSideSign < 0) || (uBodyDir < 0 && screenSideSign > 0);
        const sideShX = screenSideSign * (isNearArm ? 35 : 40);
        const shX = (screenSideSign * 45) * frontBody + sideShX * absBody;
        const shY = -106;
        const dirSign = uBodyDir >= 0 ? 1 : -1;

        let wrX = shX + screenSideSign * (24 * frontBody + 14 * absBody) + (18 * armSwing + 4 * Math.max(0, lagSwing)) * uBodyDir + (isNearArm ? 8 : 14) * uBodyDir;
        let wrY = 6 - 5.5 * Math.abs(armSwing) * absBody - 7 * armSwing * frontBody + breath * 1.5;
        let elX = (shX + wrX) * 0.5 + screenSideSign * (13 * frontBody + 8 * absBody) - 4 * uBodyDir;
        let elY = (shY + wrY) * 0.5 + 5;

        const gWave = Math.sin(tSec * 4.2);
        const heldKind = screenSideSign < 0 ? propL : propR;

        if (gesture === 'phoneEar' && screenSideSign === phoneEarSide) {
          wrX = phoneEarSide * 80;
          wrY = -158 + breath * 0.8;
          elX = phoneEarSide * 102;
          elY = -98;
        } else if (gesture === 'typeDesk' || (sitAmt > 0.6 && (gesture === 'idle' || gesture === 'phoneEar'))) {
          const typ = Math.sin(tSec * 9.5 + (screenSideSign > 0 ? 0 : 1.8)) * (gesture === 'phoneEar' ? 0.6 : 3.5);
          wrX = shX + dirSign * (48 + (screenSideSign > 0 ? 8 : 0));
          wrY = -26 + typ;
          elX = shX + dirSign * 16;
          elY = -22;
        } else if (gesture === 'writeDesk') {
          if (screenSideSign > 0) {
            wrX = shX + dirSign * 50 + Math.sin(tSec * 5.4) * 6;
            wrY = -26 + Math.cos(tSec * 5.4) * 2.5;
            elX = shX + dirSign * 18; elY = -22;
          } else {
            wrX = shX + dirSign * 40; wrY = -24;
            elX = shX + dirSign * 12; elY = -22;
          }
        } else if (gesture === 'phoneLook' && screenSideSign > 0) {
          wrX = shX + dirSign * 52;
          wrY = -66 + Math.sin(tSec * 14) * 1.2;
          elX = shX + dirSign * 22;
          elY = -30;
        } else if (gesture === 'pointR' && screenSideSign > 0) {
          wrX = shX + 78;
          wrY = -86 + Math.sin(tSec * 2.6) * 3;
          elX = shX + 38;
          elY = -52;
        } else if (gesture === 'pointL' && screenSideSign < 0) {
          wrX = shX - 78;
          wrY = -86 + Math.sin(tSec * 2.6) * 3;
          elX = shX - 38;
          elY = -52;
        } else if (gesture === 'crankWheel' && screenSideSign > 0) {
          wrX = shX + 68 + Math.cos(tSec * 5.2) * 8;
          wrY = -64 + Math.sin(tSec * 5.2) * 8;
          elX = shX + 34;
          elY = -34;
        } else if (gesture === 'politeRefuse') {
          // Respectful separated palms at chest height (never merging into a blob!)
          wrX = screenSideSign * 22 + uBodyDir * 6;
          wrY = -66 + breath * 1.2;
          elX = screenSideSign * 58;
          elY = -24;
        } else if (gesture === 'explain') {
          const isLeadArm = (uBodyDir >= 0 && screenSideSign > 0) || (uBodyDir < 0 && screenSideSign < 0);
          if (heldKind) {
            wrX = shX + screenSideSign * 18 + dirSign * 24;
            wrY = -38 + breath * 1.2;
            elX = shX + screenSideSign * 28;
            elY = -36;
          } else if (isLeadArm) {
            wrX = shX + dirSign * 66;
            wrY = -54 + Math.sin(tSec * 3.2) * 4;
            elX = shX + dirSign * 28;
            elY = -26;
          } else {
            wrX = shX + screenSideSign * 28 + dirSign * 14;
            wrY = -8 + Math.cos(tSec * 3.0) * 3;
            elX = shX + screenSideSign * 24;
            elY = -48;
          }
        } else if (heldKind && walkAmt < 0.25 && sitAmt < 0.25) {
          wrX = shX + screenSideSign * 18 + dirSign * 24;
          wrY = -38 + breath * 1.2;
          elX = shX + screenSideSign * 28;
          elY = -36;
        } else if (gesture === 'chinPonder') {
          if (screenSideSign > 0) {
            wrX = 12 + 12 * uHeadDir;
            wrY = -124;
            elX = shX + 26;
            elY = -50;
          } else if (sitAmt > 0.5) {
            const tapY = state.fingerTap ? (Math.max(0, Math.sin(tSec * 7.8)) * -4.2) : 0;
            wrX = shX + dirSign * 44;
            wrY = -24 + tapY;
            elX = shX + dirSign * 14;
            elY = -22;
          }
        } else if (gesture === 'feedShredder' && screenSideSign > 0) {
          wrX = shX + dirSign * 64;
          wrY = -42 + Math.sin(tSec * 4.5) * 3;
          elX = shX + dirSign * 30;
          elY = -46;
        } else if (gesture === 'celebrate') {
          const pump = Math.sin(tSec * 5.8 + (screenSideSign > 0 ? 0 : 0.7)) * 5.5;
          wrX = shX + screenSideSign * 54;
          wrY = -138 + pump;
          elX = shX + screenSideSign * 46;
          elY = -78 + pump * 0.4;
        } else if (gesture === 'wave' && screenSideSign > 0) {
          wrX = shX + 102 + gWave * 11;
          wrY = -148 + Math.abs(gWave) * 4;
          elX = shX + 78;
          elY = -86;
        }

        const tx = wrX - elX, ty = wrY - elY;
        const tl = Math.max(1, Math.hypot(tx, ty));
        const hx = wrX + (tx / tl) * 16;
        const hy = wrY + (ty / tl) * 16;
        const cx0 = wrX - (tx / tl) * 5.5;
        const cy0 = wrY - (ty / tl) * 5.5;

        arm.sleeveRibbon.setAttribute('d', filledQuadRibbonD(shX, shY, elX, elY, wrX, wrY, 18.4, 15.2));
        arm.cuffRibbon.setAttribute('d', ''); void (filledQuadRibbonD(cx0, cy0, (cx0 + wrX) * 0.5, (cy0 + wrY) * 0.5, wrX, wrY, 16.0, 16.0, 3));
        const hd = filledQuadRibbonD(wrX, wrY, (wrX + hx) * 0.5, (wrY + hy) * 0.5, hx, hy, 12.0, 11.0, 4);
        arm.handRibbon.setAttribute('d', hd);
        arm.handShadow.setAttribute('d', hd);

        const angDeg = Math.atan2(ty, tx) * 180 / Math.PI - 90;
        const handFlip = screenSideSign < 0 ? 0.86 : -0.86;
        arm.palmPivot.setAttribute('transform', `translate(${hx.toFixed(1)}, ${hy.toFixed(1)}) rotate(${angDeg.toFixed(1)}) scale(${handFlip}, 0.86)`);

        // Keep mugs, folders, clipboards, and giftBoxes WORLD-UPRIGHT (only phoneEar rotates with ear angle!)
        const isWorldUprightProp = heldKind && heldKind !== 'phone' && heldKind !== 'pen';
        const propAng = isWorldUprightProp ? (-contraTilt) : (Math.atan2(ty, tx) * 180 / Math.PI + 90);
        arm.propSlot.setAttribute('transform', `translate(${hx.toFixed(1)}, ${hy.toFixed(1)}) rotate(${propAng.toFixed(1)})`);
      }

      evalArm(armL, phase, -1);
      evalArm(armR, phase + Math.PI, +1);
    }

    update({ t: 0, uBodyDir: opts.initDir !== undefined ? opts.initDir : 0.25 });

    return {
      holder, role, prof, mode: 'front34',
      setPlace(nx, ny, nsc = sc, op = 1) {
        holder.setAttribute('opacity', clamp01(op).toFixed(3));
        holder.setAttribute('transform', `translate(${nx.toFixed(2)}, ${ny.toFixed(2)}) scale(${nsc.toFixed(4)})`);
      },
      evalStaggeredTurn(t, tTurnStart, dur, dirFrom, dirTo) {
        const evalAt = (offset, softBack = false) => {
          const u = clamp01((t - (tTurnStart + offset)) / Math.max(0.25, dur));
          const ez = softBack ? easeOutBackSoft(u) : easeInOutCubic(u);
          return lerp(dirFrom, dirTo, ez);
        };
        return {
          uGaze:     clamp(evalAt(-0.15, false) * 1.04, -1, 1),
          uHeadDir:  evalAt(-0.07, false),
          uBangs:    evalAt(-0.02, true),
          uBodyDir:  evalAt(+0.05, false),
          uBackHair: evalAt(+0.11, true)
        };
      },
      update
    };
  }

  // ===========================================================================
  // 7. 11 DISTINCT WARMLY TEXTURED REAL-WORLD 2D / 2.5D ENVIRONMENTS
  // ===========================================================================
  function drawPerspectiveSideDoor(bgMid, proj, doorSideX, isRightWall, sDoorA, sDoorB, opts = {}) {
    const dTL = proj(doorSideX, 215, isRightWall ? sDoorA : sDoorB);
    const dTR = proj(doorSideX, 215, isRightWall ? sDoorB : sDoorA);
    const dBR = proj(doorSideX, 0,   isRightWall ? sDoorB : sDoorA);
    const dBL = proj(doorSideX, 0,   isRightWall ? sDoorA : sDoorB);

    const doorG = sG({ 'data-arch-door': '1', 'data-bg-fixed': '1' }, bgMid);
    const frameCol = opts.industrial ? '#1F3459' : '#5E3B1E';
    const leafCol  = opts.industrial ? '#4E6787' : (opts.walnut ? '#7A4C2A' : '#A97444');
    const glassCol = opts.industrial ? '#D6EEF6' : '#D5EFF7';

    const fTL = proj(doorSideX, 221, isRightWall ? (sDoorA - 0.04) : (sDoorB + 0.05));
    const fTR = proj(doorSideX, 221, isRightWall ? (sDoorB + 0.05) : (sDoorA - 0.04));
    const fBR = proj(doorSideX, 0,   isRightWall ? (sDoorB + 0.05) : (sDoorA - 0.04));
    const fBL = proj(doorSideX, 0,   isRightWall ? (sDoorA - 0.04) : (sDoorB + 0.05));
    sPA(`M ${fTL[0]} ${fTL[1]} L ${fTR[0]} ${fTR[1]} L ${fBR[0]} ${fBR[1]} L ${fBL[0]} ${fBL[1]} Z`, frameCol, doorG);
    sPA(`M ${dTL[0]} ${dTL[1]} L ${dTR[0]} ${dTR[1]} L ${dBR[0]} ${dBR[1]} L ${dBL[0]} ${dBL[1]} Z`, leafCol, doorG);

    const gTL = proj(doorSideX, 190, isRightWall ? (sDoorA + 0.10) : (sDoorB - 0.12));
    const gTR = proj(doorSideX, 190, isRightWall ? (sDoorB - 0.12) : (sDoorA + 0.10));
    const gBR = proj(doorSideX, 112, isRightWall ? (sDoorB - 0.12) : (sDoorA + 0.10));
    const gBL = proj(doorSideX, 112, isRightWall ? (sDoorA + 0.10) : (sDoorB - 0.12));
    sPA(`M ${gTL[0]} ${gTL[1]} L ${gTR[0]} ${gTR[1]} L ${gBR[0]} ${gBR[1]} L ${gBL[0]} ${gBL[1]} Z`, glassCol, doorG);

    if (opts.industrial) {
      const kTL = proj(doorSideX, 34, isRightWall ? (sDoorA + 0.04) : (sDoorB - 0.05));
      const kTR = proj(doorSideX, 34, isRightWall ? (sDoorB - 0.05) : (sDoorA + 0.04));
      const kBR = proj(doorSideX, 4,  isRightWall ? (sDoorB - 0.05) : (sDoorA + 0.04));
      const kBL = proj(doorSideX, 4,  isRightWall ? (sDoorA + 0.04) : (sDoorB - 0.05));
      sPA(`M ${kTL[0]} ${kTL[1]} L ${kTR[0]} ${kTR[1]} L ${kBR[0]} ${kBR[1]} L ${kBL[0]} ${kBL[1]} Z`, PAL.GOLD_ACCENT, doorG);
      const pA = proj(doorSideX, 100, isRightWall ? (sDoorA + 0.08) : (sDoorB - 0.08));
      const pB = proj(doorSideX, 100, isRightWall ? (sDoorB - 0.08) : (sDoorA + 0.08));
      sLN(`M ${pA[0]} ${pA[1]} L ${pB[0]} ${pB[1]}`, '#DCE8F2', 5, doorG);
    } else {
      const hnd = proj(doorSideX, 102, isRightWall ? (sDoorA + 0.09) : (sDoorB - 0.11));
      sCI(hnd[0], hnd[1], 5.5, PAL.GOLD_ACCENT, doorG);
    }
    return doorG;
  }

  // Grounded Delivery Box Truck helper (fixes floating dark wheel circles & keeps head-height zone 100% text-clutter-free!)
  function drawGroundedDeliveryTruck(parent, x, groundY, sc = 1.0) {
    const g = sG({ transform: `translate(${x.toFixed(1)}, ${groundY.toFixed(1)}) scale(${sc.toFixed(3)})` }, parent);
    // Dark contact shadow + dock bumper pad
    sEL(0, 0, 108, 9, 'rgba(8, 17, 38, 0.28)', g);
    // Solid steel chassis & rear underride bumper connecting both wheels!
    sR(-94, -36, 188, 18, '#1B2B4B', 4, g);
    sR(-98, -26, 196, 8, '#0E1830', 3, g);
    sR(-92, -25, 22, 5, PAL.GOLD_ACCENT, 1.5, g);
    sR( 70, -25, 22, 5, PAL.GOLD_ACCENT, 1.5, g);
    // Truck cargo body + clean graphic logistics livery band (no text clutter behind characters' faces!)
    sR(-92, -162, 184, 128, '#F6FAFC', 9, g, { stroke: '#BFD1DF', 'stroke-width': '2' });
    sR(-82, -150, 164, 24, PAL.TEAL_PRIMARY, 5, g);
    sPA('M -22 -144 L 8 -144 L 18 -138 L 8 -132 L -22 -132 L -14 -138 Z', PAL.GOLD_ACCENT, g);
    sPA('M 14 -144 L 26 -144 L 36 -138 L 26 -132 L 14 -132 L 22 -138 Z', PAL.CYAN_ELEC, g);
    // Rear double cargo doors + center lock bar + taillights
    sR(-64, -116, 60, 76, '#E5EFF5', 3, g);
    sR(  4, -116, 60, 76, '#DCE8F0', 3, g);
    sR(-2, -118, 4, 80, '#8CA2B8', 1, g);
    sR(-86, -48, 14, 7, PAL.CORAL_WARN, 2, g);
    sR( 72, -48, 14, 7, PAL.CORAL_WARN, 2, g);
    // Grounded dual rear tires + silver wheel hubs sitting FLUSH on y = 0!
    [-58, 58].forEach((wx) => {
      sR(wx - 22, -38, 44, 20, '#0B1228', 6, g);
      sCI(wx, -19, 19, '#121D3B', g);
      sCI(wx, -19, 9.5, '#9FB4C7', g);
      sCI(wx, -19, 4.0, '#15254E', g);
    });
    return g;
  }

  function buildWorkplaceEnv(hostG, defs, sceneIdx, setKey, opts = {}) {
    const uid = 'env_' + sceneIdx + '_' + Math.random().toString(36).slice(2, 6);
    const bgFar = sG({ 'data-bg-fixed': '1' }, hostG);
    const bgMid = sG({ 'data-bg-fixed': '1' }, hostG);
    const hero  = sG({}, hostG);
    const fgG   = sG({ 'pointer-events': 'none' }, hostG);
    const uiG   = sG({}, hostG);

    const VP = opts.vp || { x: 980, y: 452 };
    const H_CAM = 152;
    const proj = (xCm, yCm, s) => [VP.x + xCm * s, VP.y + (H_CAM - yCm) * s];

    // -------------------------------------------------------------------------
    // LOCATION 1: SCENIC IRRIGATION CANAL, SAUNG SAWAH & SLUICE GATE (KB1_LU3 01A)
    //   True Metric Scale: Mid-ground Saung Sawah (228px = ~295cm) stands ~1.9x
    //   taller than mid-ground Farmer (120px = 166cm), with rich lineless
    //   multi-stop gouache terraces, concrete canal depth & water reflections!
    // -------------------------------------------------------------------------
    if (setKey === 'irrigation_canal') {
      addGrad(defs, uid + '_sky', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#6EC1DE'], ['46%', '#BCE9F1'], ['78%', '#EAF7F4'], ['100%', '#FCF4DC']
      ]);
      addGrad(defs, uid + '_mtnFar', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#98D5D5'], ['100%', '#BEE6E2']
      ]);
      addGrad(defs, uid + '_mtnMid', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#5FBDB2'], ['100%', '#84CFC4']
      ]);
      addGrad(defs, uid + '_valley', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#49AC9C'], ['55%', '#369989'], ['100%', '#287D70']
      ]);
      addGrad(defs, uid + '_saungRoof', 'linear', { x1: '0.2', y1: '0', x2: '0.8', y2: '1' }, [
        ['0%', '#ECA964'], ['55%', '#D68E49'], ['100%', '#B66F2F']
      ]);
      addGrad(defs, uid + '_canalWall', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#8EA7BA'], ['48%', '#6D889D'], ['100%', '#4F697E']
      ]);
      addGrad(defs, uid + '_canalWater', 'linear', { x1: '0', y1: '0', x2: '1', y2: '0.4' }, [
        ['0%', '#0E6E7E'], ['45%', '#158B9D'], ['100%', '#1FA8BA']
      ]);
      addGrad(defs, uid + '_paddyMirror', 'linear', { x1: '0', y1: '0', x2: '1', y2: '0' }, [
        ['0%', '#9EEBED', '0.52'], ['55%', '#D4F8F9', '0.62'], ['100%', '#7BD8DF', '0.42']
      ]);

      sR(-180, -120, 2280, 1320, `url(#${uid}_sky)`, 0, bgFar);
      // Warm layered morning sun halo (lineless gouache glow)
      sCI(1625, 146, 118, 'rgba(255, 245, 198, 0.28)', bgFar);
      sCI(1625, 146, 84, 'rgba(255, 240, 178, 0.44)', bgFar);
      sCI(1625, 146, 54, '#FFF3B8', bgFar);
      // Soft sculpted lineless gouache clouds
      sEL(355, 146, 112, 27, PAL.WHITE, bgFar, { opacity: '0.92' });
      sEL(438, 156, 78, 22, PAL.WHITE, bgFar, { opacity: '0.88' });
      sEL(296, 156, 68, 19, '#F4FBFD', bgFar, { opacity: '0.86' });
      sEL(1115, 122, 130, 30, PAL.WHITE, bgFar, { opacity: '0.88' });
      sEL(1205, 132, 82, 21, '#F4FBFD', bgFar, { opacity: '0.84' });

      // Distant misty mountains & sunlit terraced valley hills (lineless multi-stop gouache)
      sPA('M -120 468 Q 340 288 830 418 Q 1380 282 2040 442 L 2040 1080 L -120 1080 Z', `url(#${uid}_mtnFar)`, bgFar);
      sPA('M -120 518 Q 450 382 1000 474 Q 1520 370 2040 498 L 2040 1080 L -120 1080 Z', `url(#${uid}_mtnMid)`, bgFar);
      sPA('M -120 562 Q 560 496 1180 546 Q 1660 506 2040 558 L 2040 1080 L -120 1080 Z', `url(#${uid}_valley)`, bgMid);

      // Background grove trees on distant ridge (scaled to mid-far horizon depth, stroke="none")
      [[155, 488, 48], [278, 462, 58], [1295, 468, 44], [1825, 482, 54]].forEach(([tx, ty, r]) => {
        sR(tx - 5.5, ty, 11, 52, '#6E4522', 3, bgMid);
        sCI(tx - 6, ty - 12, r, '#247E74', bgMid);
        sCI(tx + 14, ty - 18, r * 0.82, '#3BA397', bgMid);
        sCI(tx + 20, ty - 4, r * 0.62, '#62C4B7', bgMid);
      });

      // Lush sunlit multi-stop terraced rice paddies (y = 552..850) with flooded sky-mirror pools & earthen bunds
      const terraceBands = [
        { y: 556, h: 42, bund: '#358F80', paddy: '#52BA9E' },
        { y: 600, h: 48, bund: '#2E8577', paddy: '#45AE95' },
        { y: 650, h: 54, bund: '#277A6D', paddy: '#3B9F89' },
        { y: 708, h: 62, bund: '#216E62', paddy: '#32917D' },
        { y: 774, h: 72, bund: '#1C6257', paddy: '#2A8270' }
      ];
      terraceBands.forEach((tb, bi) => {
        sPA(`M 780 ${tb.y} Q 1410 ${tb.y - 12} 2020 ${tb.y + 10} L 2020 ${tb.y + tb.h} Q 1410 ${tb.y + tb.h - 8} 780 ${tb.y + tb.h} Z`, tb.paddy, bgMid);
        // Flooded paddy water mirror strip
        sPA(`M 820 ${tb.y + 6} Q 1415 ${tb.y - 4} 2000 ${tb.y + 16} L 2000 ${tb.y + tb.h * 0.56} Q 1415 ${tb.y + tb.h * 0.42} 820 ${tb.y + tb.h * 0.52} Z`, `url(#${uid}_paddyMirror)`, bgMid);
        // Sculpted earthen bund (pematang sawah) lip with sunlit grass crown (stroke="none")
        sPA(`M 780 ${tb.y + tb.h - 9} Q 1410 ${tb.y + tb.h - 20} 2020 ${tb.y + tb.h + 2} L 2020 ${tb.y + tb.h + 6} Q 1410 ${tb.y + tb.h - 12} 780 ${tb.y + tb.h} Z`, tb.bund, bgMid);
        const scRice = 0.72 + bi * 0.12;
        const stepX = Math.round(98 + bi * 12);
        for (let tx = 880 + (bi % 2) * 44; tx <= 1910; tx += stepX) {
          const ry = tb.y + tb.h * 0.52 + ((tx % 3) - 1) * 3;
          sEL(tx, ry + 2, 10 * scRice, 2.6 * scRice, 'rgba(14,68,60,0.25)', bgMid);
          sPA(`M ${tx} ${ry + 2} C ${tx - 9 * scRice} ${ry - 12 * scRice} ${tx - 15 * scRice} ${ry - 18 * scRice} ${tx - 20 * scRice} ${ry - 20 * scRice} C ${tx - 8 * scRice} ${ry - 14 * scRice} ${tx - 3 * scRice} ${ry - 7 * scRice} ${tx} ${ry + 2} Z`, '#14685E', bgMid);
          sPA(`M ${tx} ${ry + 2} C ${tx + 9 * scRice} ${ry - 12 * scRice} ${tx + 15 * scRice} ${ry - 18 * scRice} ${tx + 20 * scRice} ${ry - 20 * scRice} C ${tx + 8 * scRice} ${ry - 14 * scRice} ${tx + 3 * scRice} ${ry - 7 * scRice} ${tx} ${ry + 2} Z`, '#1E8477', bgMid);
          sPA(`M ${tx - 2.2 * scRice} ${ry + 2} L ${tx} ${ry - 24 * scRice} L ${tx + 2.2 * scRice} ${ry + 2} Z`, '#38B59E', bgMid);
        }
      });

      // Metric Wooden Saung Sawah (~295 cm ridge height = 228px tall, y = 327..555, ~1.9x taller than mid-ground Farmer!)
      const sx = 1590, sy = 555;
      // Wide earthen pad & ground contact shadow on pematang
      sEL(sx - 28, sy + 2, 168, 15, '#2A7F70', bgMid);
      sEL(sx, sy + 2, 126, 11, 'rgba(8, 38, 34, 0.26)', bgMid);
      // Rear timber posts (darker depth)
      [-68, 68].forEach((px) => {
        sR(sx + px - 4.5, sy - 142, 9, 136, '#5C381B', 2, bgMid);
      });
      // Stone pier footings + 4 sturdy front timber posts
      [-84, -28, 28, 84].forEach((px) => {
        sR(sx + px - 9, sy - 12, 18, 13, '#6F8596', 3, bgMid);
        sR(sx + px - 6, sy - 145, 12, 135, '#7D4E26', 2, bgMid);
        sR(sx + px - 6, sy - 145, 4.5, 135, '#B07642', 1.5, bgMid);
      });
      // Diagonal timber knee-braces under eaves + bamboo backrest rail
      [-84, 84].forEach((px) => {
        const dir = px < 0 ? 1 : -1;
        sPA(`M ${sx + px} ${sy - 116} L ${sx + px + dir * 26} ${sy - 142} L ${sx + px + dir * 16} ${sy - 142} L ${sx + px} ${sy - 126} Z`, '#5C381B', bgMid);
      });
      sR(sx - 88, sy - 86, 176, 7.5, '#9A6334', 3, bgMid);
      // Raised wooden balai-balai seating platform + woven pandan mat + front wooden steps
      sR(sx - 94, sy - 58, 188, 15, '#8A5629', 4, bgMid);
      sR(sx - 96, sy - 62, 192, 8, '#DFAA6E', 3, bgMid);
      sR(sx - 72, sy - 66, 144, 5, '#F3E1B9', 2, bgMid);
      // 2-step wooden ladder in front center
      sR(sx - 24, sy - 43, 48, 41, '#6B4220', 2, bgMid);
      sR(sx - 22, sy - 32, 44, 7, '#C98F54', 2, bgMid);
      sR(sx - 22, sy - 16, 44, 7, '#C98F54', 2, bgMid);
      // Deep eave overhang shadow + layered gabled roof (y = 327..416)
      sR(sx - 102, sy - 145, 204, 13, 'rgba(24, 14, 6, 0.28)', 3, bgMid);
      sPA(`M ${sx - 134} ${sy - 137} L ${sx} ${sy - 228} L ${sx + 134} ${sy - 137} Z`, '#7A481F', bgMid);
      sPA(`M ${sx - 126} ${sy - 141} L ${sx} ${sy - 225} L ${sx + 126} ${sy - 141} Z`, `url(#${uid}_saungRoof)`, bgMid);
      // Subtle sunlit vs shaded roof slope + layered thatch bands (stroke="none")
      sPA(`M ${sx - 126} ${sy - 141} L ${sx} ${sy - 225} L ${sx - 8} ${sy - 141} Z`, 'rgba(92, 48, 16, 0.14)', bgMid);
      [0.34, 0.62, 0.86].forEach((f) => {
        const ry = lerp(sy - 225, sy - 141, f);
        const hw = 126 * f;
        sR(sx - hw + 6, ry, Math.max(8, (hw - 6) * 2), 3.5, 'rgba(104, 58, 20, 0.20)', 1.5, bgMid);
      });
      // Timber roof ridge cap & warm finial
      sR(sx - 22, sy - 230, 44, 8, '#5C3616', 4, bgMid);
      sPA(`M ${sx - 7} ${sy - 228} L ${sx} ${sy - 238} L ${sx + 7} ${sy - 228} Z`, '#D99B4E', bgMid);

      // Concrete & Stone Masonry Irrigation Canal + Deep Upstream Reservoir Water (lineless gouache depth)
      // Far canal bank coping
      sPA('M -120 656 L 740 594 L 1980 722 L 1980 744 L 740 616 L -120 678 Z', '#A7BCCB', bgMid);
      // Inner shaded concrete canal wall + masonry block texture
      sPA('M -120 672 L 740 610 L 1980 738 L 1980 916 L 710 756 L -120 822 Z', `url(#${uid}_canalWall)`, bgMid);
      for (let stx = -20; stx <= 1860; stx += 108) {
        const sty = stx < 730 ? lerp(676, 614, Math.max(0, stx) / 730) : lerp(614, 740, (stx - 730) / 1220);
        sR(stx, sty, 48, 12, '#536E84', 3, bgMid, { opacity: '0.52' });
        sR(stx + 28, sty + 16, 44, 11, '#617C92', 3, bgMid, { opacity: '0.42' });
      }
      // Wet waterline moss band + deep upstream reservoir water + low downstream channel bed (before gate opens!)
      sPA('M -120 688 L 740 623 L 1980 749 L 1980 760 L 740 634 L -120 699 Z', '#286E6B', bgMid, { opacity: '0.55' });
      sPA('M -120 695 L 744 630 L 744 736 L -120 800 Z', `url(#${uid}_canalWater)`, bgMid);
      sPA('M 744 702 L 1980 832 L 1980 890 L 744 736 Z', '#126F80', bgMid, { opacity: '0.72' });
      // Upstream water surface shimmer ribbons (filled tapered capsules, stroke="none")
      sPA('M 70 742 L 560 703 L 560 708 L 70 747 Z', 'rgba(255,255,255,0.48)', bgMid);
      sPA('M 195 764 L 615 726 L 615 730 L 195 768 Z', 'rgba(92,225,230,0.46)', bgMid);
      // Near canal concrete rim coping on right side
      sPA('M 768 728 L 1980 864 L 1980 882 L 762 744 Z', '#9EB4C4', bgMid);

      // Foreground concrete inspection deck + beveled curb + steel guardrail + multi-stop grassy bank
      sPA('M -120 772 L 862 748 L 924 855 L -120 876 Z', '#E2ECF2', bgMid);
      sPA('M -120 772 L 862 748 L 870 764 L -120 788 Z', '#9AB2C4', bgMid);
      for (let px = 48; px <= 610; px += 184) sR(px, 714, 8, 48, '#4F697E', 3, bgMid);
      sPA('M -80 720 L 628 706 L 628 712 L -80 726 Z', '#748FA4', bgMid);
      sPA('M -120 848 Q 480 822 1040 858 Q 1540 890 2040 855 L 2040 1120 L -120 1120 Z', '#38978A', bgMid);
      sPA('M -120 888 Q 520 865 1120 905 Q 1620 932 2040 898 L 2040 1120 L -120 1120 Z', '#23756A', bgMid);
      return { bgFar, bgMid, hero, fgG, uiG, horizonY: 468, floorY: 804, VP };
    }

    // -------------------------------------------------------------------------
    // LOCATION 2: ARCHITECTURAL GLASS-AND-OAK PERSPECTIVE GALLERY WALKWAY
    //   True Metric Scale: Far double doorway = 215cm (225px tall, y=250..475),
    //   1.45x taller than Rani (~155px) at z_far; lineless multi-stop side-wall
    //   glass partitions (stroke="none"); 80cm side-wall indoor planters!
    // -------------------------------------------------------------------------
    if (setKey === 'perspective_walkway') {
      const cx = 960;
      const farTopY = 204;
      const farFlrY = 475; // 271px back wall (~259cm ceiling), door y=250..475 (225px = 215cm!)
      addGrad(defs, uid + '_corCeil', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#E4EEF4'], ['100%', '#CFDDE8']
      ]);
      addGrad(defs, uid + '_sideGlass', 'linear', { x1: '0', y1: '0', x2: '0.4', y2: '1' }, [
        ['0%', '#B8E0EE'], ['52%', '#DAF1F8'], ['100%', '#EDF9FC']
      ]);
      addGrad(defs, uid + '_doorWood', 'linear', { x1: '0', y1: '0', x2: '1', y2: '1' }, [
        ['0%', '#B57F4E'], ['55%', '#9A673A'], ['100%', '#7D5029']
      ]);
      addGrad(defs, uid + '_walkFlr', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#DCE7EF'], ['55%', '#CEDDE8'], ['100%', '#BCCFDE']
      ]);

      sR(-120, -100, 2160, 1280, '#EBF2F6', 0, bgFar);
      // Warm acoustic timber-baffle ceiling + flush skylight panels (stroke="none")
      sPA(`M -80 -60 L 2000 -60 L ${cx + 300} ${farTopY} L ${cx - 300} ${farTopY} Z`, `url(#${uid}_corCeil)`, bgFar);
      [0.14, 0.34, 0.56, 0.80].forEach((u) => {
        const yB1 = lerp(farTopY + 4, -44, u);
        const yB2 = yB1 + lerp(3.5, 7.5, u);
        const hwB1 = lerp(300, 1020, u);
        const hwB2 = lerp(304, 1032, u);
        sPA(`M ${cx - hwB1} ${yB1} L ${cx + hwB1} ${yB1} L ${cx + hwB2} ${yB2} L ${cx - hwB2} ${yB2} Z`, PAL.OAK_MID, bgFar, { opacity: '0.52' });
      });
      [0.16, 0.44, 0.74].forEach((u) => {
        const y1 = lerp(farTopY + 10, -28, u), y2 = lerp(farTopY + 10, -28, Math.min(1, u + 0.11));
        const hw1 = lerp(68, 240, u), hw2 = lerp(68, 240, Math.min(1, u + 0.11));
        sPA(`M ${cx - hw1} ${y1} L ${cx + hw1} ${y1} L ${cx + hw2} ${y2} L ${cx - hw2} ${y2} Z`, PAL.WHITE, bgFar);
      });

      // Left & Right perspective corridor walls + wainscot + oak chair-rail trim (stroke="none")
      sPA(`M -80 -60 L ${cx - 300} ${farTopY} L ${cx - 300} ${farFlrY} L -80 1040 Z`, '#F4EFE6', bgMid);
      sPA(`M 2000 -60 L ${cx + 300} ${farTopY} L ${cx + 300} ${farFlrY} L 2000 1040 Z`, '#EDE7DC', bgMid);

      // Lineless multi-stop interior glass partition windows along left & right walls (ZERO hard strokes!)
      [[0.12, 0.44], [0.52, 0.88]].forEach(([uA, uB]) => {
        const xLA = lerp(cx - 300, -80, uA), xLB = lerp(cx - 300, -80, uB);
        const yTA = lerp(252, 46, uA),       yTB = lerp(252, 46, uB);
        const yBA = lerp(412, 706, uA),      yBB = lerp(412, 706, uB);
        // Subtle recessed wall reveal + multi-stop glass + frosted band + mullion + diagonal reflection + warm oak sill
        sPA(`M ${xLB} ${yTB - 5} L ${xLA} ${yTA - 3} L ${xLA} ${yBA} L ${xLB} ${yBB} Z`, 'rgba(21,37,78,0.12)', bgMid);
        sPA(`M ${xLB} ${yTB} L ${xLA} ${yTA} L ${xLA} ${yBA} L ${xLB} ${yBB} Z`, `url(#${uid}_sideGlass)`, bgMid);
        const uMid = (uA + uB) * 0.5;
        const xLM = lerp(cx - 300, -80, uMid), yTM = lerp(252, 46, uMid), yBM = lerp(412, 706, uMid);
        sPA(`M ${xLM - 2.5} ${yTM} L ${xLM + 2.5} ${yTM} L ${xLM + 2.5} ${yBM} L ${xLM - 2.5} ${yBM} Z`, 'rgba(135,172,196,0.38)', bgMid);
        const fA1 = lerp(yTA, yBA, 0.68), fB1 = lerp(yTB, yBB, 0.68);
        const fA2 = lerp(yTA, yBA, 0.80), fB2 = lerp(yTB, yBB, 0.80);
        sPA(`M ${xLB} ${fB1} L ${xLA} ${fA1} L ${xLA} ${fA2} L ${xLB} ${fB2} Z`, 'rgba(255,255,255,0.42)', bgMid);
        const rL1 = lerp(xLB, xLA, 0.18), rL2 = lerp(xLB, xLA, 0.36);
        const rL3 = lerp(xLB, xLA, 0.48), rL4 = lerp(xLB, xLA, 0.30);
        sPA(`M ${rL1} ${lerp(yTB, yTA, 0.18)} L ${rL2} ${lerp(yTB, yTA, 0.36)} L ${rL3} ${lerp(yBB, yBA, 0.48)} L ${rL4} ${lerp(yBB, yBA, 0.30)} Z`, 'rgba(255,255,255,0.36)', bgMid);
        sPA(`M ${xLB} ${yBB - 2} L ${xLA} ${yBA - 1} L ${xLA} ${yBA + 5} L ${xLB} ${yBB + 8} Z`, PAL.OAK_MID, bgMid);

        const xRA = lerp(cx + 300, 2000, uA), xRB = lerp(cx + 300, 2000, uB);
        sPA(`M ${xRA} ${yTA - 3} L ${xRB} ${yTB - 5} L ${xRB} ${yBB} L ${xRA} ${yBA} Z`, 'rgba(21,37,78,0.12)', bgMid);
        sPA(`M ${xRA} ${yTA} L ${xRB} ${yTB} L ${xRB} ${yBB} L ${xRA} ${yBA} Z`, `url(#${uid}_sideGlass)`, bgMid);
        const xRM = lerp(cx + 300, 2000, uMid);
        sPA(`M ${xRM - 2.5} ${yTM} L ${xRM + 2.5} ${yTM} L ${xRM + 2.5} ${yBM} L ${xRM - 2.5} ${yBM} Z`, 'rgba(135,172,196,0.38)', bgMid);
        sPA(`M ${xRA} ${fA1} L ${xRB} ${fB1} L ${xRB} ${fB2} L ${xRA} ${fA2} Z`, 'rgba(255,255,255,0.42)', bgMid);
        const rR1 = lerp(xRA, xRB, 0.22), rR2 = lerp(xRA, xRB, 0.40);
        const rR3 = lerp(xRA, xRB, 0.26), rR4 = lerp(xRA, xRB, 0.08);
        sPA(`M ${rR1} ${lerp(yTA, yTB, 0.22)} L ${rR2} ${lerp(yTA, yTB, 0.40)} L ${rR3} ${lerp(yBA, yBB, 0.26)} L ${rR4} ${lerp(yBA, yBB, 0.08)} Z`, 'rgba(255,255,255,0.36)', bgMid);
        sPA(`M ${xRA} ${yBA - 1} L ${xRB} ${yBB - 2} L ${xRB} ${yBB + 8} L ${xRA} ${yBA + 5} Z`, PAL.OAK_MID, bgMid);
      });

      // Lower corridor wainscot + warm honey-oak trim rail (stroke="none")
      sPA(`M -80 736 L ${cx - 300} 420 L ${cx - 300} ${farFlrY} L -80 1040 Z`, opts.wain || PAL.TEAL_PRIMARY, bgMid);
      sPA(`M 2000 736 L ${cx + 300} 420 L ${cx + 300} ${farFlrY} L 2000 1040 Z`, opts.wain || PAL.TEAL_PRIMARY, bgMid);
      sPA(`M -80 732 L ${cx - 300} 418 L ${cx - 300} 423 L -80 740 Z`, PAL.OAK_LIGHT, bgMid);
      sPA(`M ${cx + 300} 418 L 2000 732 L 2000 740 L ${cx + 300} 423 Z`, PAL.OAK_LIGHT, bgMid);

      // Destination Back Wall (x = 660..1260, y = 204..475) + Lineless Sidelights + 215cm Double Door (y = 250..475, 225px tall!)
      sR(cx - 300, farTopY, 600, farFlrY - farTopY, '#D7E4EE', 0, bgMid, { 'data-flat-backwall': '1' });
      // Left & right lineless multi-stop interior glass sidelight windows (stroke="none")
      [cx - 268, cx + 114].forEach((wx) => {
        sR(wx - 2, 252, 158, 164, 'rgba(21,37,78,0.11)', 5, bgMid);
        sR(wx, 254, 154, 160, `url(#${uid}_sideGlass)`, 4, bgMid);
        sR(wx + 75.5, 254, 3, 160, 'rgba(135,172,196,0.40)', 0, bgMid);
        sR(wx, 356, 154, 18, 'rgba(255,255,255,0.44)', 0, bgMid);
        sPA(`M ${wx + 22} 254 L ${wx + 56} 254 L ${wx + 18} 414 L ${wx} 414 L ${wx} 312 Z`, 'rgba(255,255,255,0.36)', bgMid);
        sR(wx - 3, 412, 160, 6, PAL.OAK_MID, 2, bgMid);
      });

      // 215cm Architectural Double Door (y = 250..475 = 225px tall, x = 874..1046 = 172px wide, stroke="none")
      const destDoor = sG({ 'data-arch-door': '1' }, bgMid);
      sR(cx - 92, 244, 184, 231, '#5A381C', 5, destDoor);
      sR(cx - 86, 250, 172, 225, `url(#${uid}_doorWood)`, 3, destDoor);
      sR(cx - 86, 250, 172, 6, 'rgba(8,17,38,0.20)', 0, destDoor);
      // Kickplates at base + center door seam
      sR(cx - 84, 452, 81, 23, '#CFA052', 0, destDoor, { opacity: '0.55' });
      sR(cx + 3,  452, 81, 23, '#CFA052', 0, destDoor, { opacity: '0.55' });
      sR(cx - 1.5, 250, 3, 225, '#3A220F', 0, destDoor);
      // Tall daylight glass vision panels + diagonal reflections + vertical brass handles
      [cx - 68, cx + 16].forEach((gx) => {
        sR(gx - 2, 270, 56, 124, '#6E4523', 4, destDoor);
        sR(gx, 272, 52, 120, `url(#${uid}_sideGlass)`, 3, destDoor);
        sPA(`M ${gx + 10} 272 L ${gx + 30} 272 L ${gx + 8} 392 L ${gx} 392 L ${gx} 302 Z`, 'rgba(255,255,255,0.45)', destDoor);
      });
      sR(cx - 11, 360, 5, 34, PAL.GOLD_ACCENT, 2.5, destDoor);
      sR(cx + 6,  360, 5, 34, PAL.GOLD_ACCENT, 2.5, destDoor);

      if (opts.destLabel) {
        sR(cx - 156, 210, 312, 27, PAL.NAVY_DEEP, 6, bgMid);
        sR(cx - 156, 210, 312, 3, PAL.TEAL_LUM, 1.5, bgMid);
        sTX(cx, 228, opts.destLabel, 11.6, PAL.CYAN_ELEC, bgMid, { weight: 700, allCaps: true });
      }

      // Corridor porcelain floor + central walkway runner + clean longitudinal perspective tile seams (stroke="none" / subtle tile seams)
      sPA(`M ${cx - 300} ${farFlrY} L ${cx + 300} ${farFlrY} L 2040 1080 L -120 1080 Z`, `url(#${uid}_walkFlr)`, bgMid);
      sPA(`M ${cx - 108} ${farFlrY} L ${cx + 108} ${farFlrY} L ${cx + 435} 1080 L ${cx - 435} 1080 Z`, '#EDF5F9', bgMid);
      [[-205, -755], [-108, -435], [108, 435], [205, 755]].forEach(([dxFar, dxNear], si) => {
        sLN(`M ${cx + dxFar} ${farFlrY} L ${cx + dxNear} 1080`, si === 1 || si === 2 ? '#A6BFD1' : 'rgba(130,158,180,0.34)', si === 1 || si === 2 ? 2.5 : 1.6, bgMid);
      });

      const flowLayer = sG({}, bgMid);
      return { bgFar, bgMid, hero, fgG, uiG, flowLayer, horizonY: 466, farFlrY, floorY: 828, VP: { x: cx, y: 325 } };
    }

    // -------------------------------------------------------------------------
    // LOCATION 3: 90° TOP-DOWN OAK DESK ON OFFICE TILE FLOOR (Notes #21, #23, #25!)
    //   - Clear Daylight Office Tile Floor around & below the desk (y=748..1080)
    //   - Physical Honey-Oak Tabletop (x=150..1770, y=52..748) with 3D Bevel Edge & Shadow
    //   - Worksheet & Props sit ON the desk; Rani sits ON her chair ON the floor in front!
    // -------------------------------------------------------------------------
    if (setKey === 'topdown_desk') {
      addGrad(defs, uid + '_flr', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#E2EDF4'], ['68%', '#D5E3ED'], ['100%', '#C6D7E4']
      ]);
      sR(-420, -280, 2760, 1640, `url(#${uid}_flr)`, 0, bgFar);
      // Subtle architectural office floor tile grid (matches Rani's office floor!)
      for (let gx = -320; gx <= 2240; gx += 160) {
        sLN(`M ${gx} -260 L ${gx} 1340`, 'rgba(21, 37, 78, 0.065)', 1.6, bgFar);
      }
      for (let gy = -220; gy <= 1340; gy += 160) {
        sLN(`M -400 ${gy} L 2320 ${gy}`, 'rgba(21, 37, 78, 0.065)', 1.6, bgFar);
      }
      // Subtle ergonomic floor chair mat under Rani's swivel chair (on the floor!)
      sR(650, 762, 620, 290, 'rgba(21, 37, 78, 0.08)', 28, bgFar);

      // Physical Honey-Oak Desk Slab (x=150..1770, y=84..768) + Cast Floor Shadow + 3D Front Bevel Lip
      addGrad(defs, uid + '_oak', 'linear', { x1: '0', y1: '0', x2: '1', y2: '1' }, [
        ['0%', '#DDA46C'], ['52%', '#C78950'], ['100%', '#AE723B']
      ]);
      const deskClip = sN('clipPath', { id: uid + '_dskClip' }, defs);
      sR(150, 84, 1620, 670, '#000', 22, deskClip);

      // Soft cast shadow from desk onto the office floor tiles below (y=768..796)
      sR(162, 108, 1620, 688, 'rgba(8, 17, 38, 0.20)', 26, bgMid);
      sR(154, 98, 1616, 682, 'rgba(8, 17, 38, 0.14)', 25, bgMid);
      // 3D dark-oak front edge thickness (y=754..768)
      sR(150, 92, 1620, 676, '#875326', 23, bgMid);
      // Honey-oak tabletop surface (y=84..754) with clipped wood plank grain
      const oakTopG = sG({ 'clip-path': `url(#${uid}_dskClip)` }, bgMid);
      sR(150, 84, 1620, 670, `url(#${uid}_oak)`, 22, oakTopG);
      for (let gy = 142; gy <= 718; gy += 82) {
        sLN(`M 130 ${gy} Q 960 ${gy + (gy % 2 ? 9 : -9)} 1790 ${gy}`, 'rgba(84, 46, 16, 0.12)', 2.6, oakTopG);
      }
      // Crisp front oak chamfer highlight along the desk edge (y=749..754)
      sR(158, 748, 1604, 5, '#ECC596', 2.5, bgMid, { opacity: '0.58' });

      // Compact blue work pad / clipboard (1100x516) ON the wooden desk with wide oak margins all around
      sR(416, 154, 1100, 516, 'rgba(8,17,38,0.22)', 24, bgMid);
      sR(410, 148, 1100, 516, '#132448', 22, bgMid);
      sR(424, 162, 1072, 488, '#1B315E', 16, bgMid, { stroke: 'rgba(92,225,230,0.22)', 'stroke-width': '2', 'stroke-dasharray': '10 6' });

      // Ceramic coffee mug & coaster ON left oak tabletop margin
      sCI(278, 252, 48, '#A36834', bgMid);
      sCI(278, 252, 41, '#F2F7F9', bgMid);
      sCI(278, 252, 29, '#6B3E1E', bgMid);
      sCI(278, 252, 22, '#8C542C', bgMid);
      sPA('M 267 241 Q 278 232 289 242', 'none', bgMid, { stroke: 'rgba(255,255,255,0.45)', 'stroke-width': '2.5' });
      sR(313, 246, 16, 12, '#F2F7F9', 4, bgMid);
      // Sticky note pad ON lower-left oak tabletop margin
      sR(232, 524, 92, 92, '#FFE17D', 8, bgMid, { transform: 'rotate(-8, 278, 570)' });
      sLN('M 248 555 L 306 547', 'rgba(21,37,78,0.25)', 2.6, bgMid);
      sLN('M 251 574 L 298 568', 'rgba(21,37,78,0.25)', 2.6, bgMid);
      // Succulent plant ON right oak tabletop margin
      sCI(1642, 252, 44, '#E5EFF5', bgMid);
      for (let a = 0; a < 6; a++) {
        const rad = a * Math.PI / 3;
        sEL(1642 + Math.cos(rad) * 16, 252 + Math.sin(rad) * 16, 17, 8.8, a % 2 ? '#2EB3C0' : '#168577', bgMid, {
          transform: `rotate(${(a * 60).toFixed(0)}, ${(1642 + Math.cos(rad) * 16).toFixed(1)}, ${(252 + Math.sin(rad) * 16).toFixed(1)})`
        });
      }
      sCI(1642, 252, 6.8, '#FFD166', bgMid);
      return { bgFar, bgMid, hero, fgG, uiG, horizonY: 450, floorY: 830, VP };
    }

    // -------------------------------------------------------------------------
    // LOCATION 4: 2-FLOOR ARCHITECTURAL CUTAWAY OF PT MITRA LOGISTIK
    // -------------------------------------------------------------------------
    if (setKey === 'mitra_2floor_cutaway') {
      addGrad(defs, uid + '_citySky', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#A9DAEA'], ['65%', '#E4F3F6'], ['100%', '#D4E4EC']
      ]);
      sR(-420, -280, 2760, 1640, `url(#${uid}_citySky)`, 0, bgFar);
      [[48, 210, 102], [164, 155, 116], [1652, 175, 112], [1782, 228, 96]].forEach(([bx, by, bw]) => {
        sR(bx, by, bw, 650, '#98BDD1', 6, bgFar, { opacity: '0.62' });
        for (let wy = by + 24; wy <= 760; wy += 34) {
          sR(bx + 16, wy, bw - 32, 12, 'rgba(255,255,255,0.42)', 2, bgFar);
        }
      });
      sR(-420, 818, 2760, 480, '#B8CAD8', 0, bgFar);
      sR(-420, 845, 2760, 160, '#50647A', 0, bgFar, { opacity: '0.28' });
      [[125, 765, 54], [1805, 762, 58]].forEach(([tx, ty, r]) => {
        sR(tx - 7, ty, 14, 58, PAL.OAK_DARK, 3, bgFar);
        sCI(tx, ty - 10, r, '#3A9B90', bgFar);
        sCI(tx + 16, ty - 2, r * 0.72, '#5BC0B5', bgFar);
      });

      sR(202, 86, 1516, 740, '#15254E', 14, bgMid);
      sR(192, 70, 1536, 30, '#0E1A38', 8, bgMid);
      sR(695, 52, 530, 44, '#057A7C', 11, bgMid);
      sTX(960, 80, 'GEDUNG PT MITRA LOGISTIK', 17.5, PAL.WHITE, bgMid, { weight: 700, allCaps: true });

      const f2Rooms = [
        { x: 222,  w: 478, bg: '#EEF5F8', wain: '#DCE9F2', tag: 'LT. 2 · DIVISI IT & TEKNIS', kind: 'it' },
        { x: 714,  w: 484, bg: '#F6F2EA', wain: '#E9E0D0', tag: 'LT. 2 · DIVISI PENGADAAN',  kind: 'proc' },
        { x: 1212, w: 486, bg: '#E9F1F7', wain: '#D5E3EE', tag: 'LT. 2 · KEPALA OPERASIONAL', kind: 'ops' }
      ];
      f2Rooms.forEach((rm) => {
        sR(rm.x, 118, rm.w, 340, rm.bg, 6, bgMid);
        sR(rm.x, 348, rm.w, 110, rm.wain, 0, bgMid);
        sR(rm.x + 126, 156, rm.w - 154, 134, '#CBE6F0', 6, bgMid);
        sLN(`M ${rm.x + 126 + (rm.w - 154) * 0.5} 156 L ${rm.x + 126 + (rm.w - 154) * 0.5} 290`, '#95B7CB', 2.5, bgMid);
        sR(rm.x + 16, 126, 214, 24, '#15254E', 5, bgMid);
        sTX(rm.x + 123, 143, rm.tag, 10.2, PAL.CYAN_ELEC, bgMid, { weight: 700, allCaps: true });

        if (rm.kind === 'it') {
          sR(rm.x + 24, 246, 82, 212, '#1A2D52', 6, bgMid);
          [268, 304, 340, 376, 412].forEach((sy) => {
            sR(rm.x + 34, sy, 62, 20, '#0E1A38', 3, bgMid);
            sCI(rm.x + 44, sy + 10, 3, PAL.MINT_OK, bgMid);
            sCI(rm.x + 56, sy + 10, 3, PAL.CYAN_ELEC, bgMid);
          });
        } else if (rm.kind === 'proc') {
          sR(rm.x + 24, 258, 92, 200, '#A86E3B', 6, bgMid);
          [278, 338, 398].forEach((sy) => {
            sR(rm.x + 32, sy, 76, 46, '#6E4523', 3, bgMid);
            sR(rm.x + 38, sy + 6, 14, 38, PAL.CORAL_WARN, 2, bgMid);
            sR(rm.x + 56, sy + 8, 14, 36, PAL.GOLD_ACCENT, 2, bgMid);
            sR(rm.x + 74, sy + 6, 14, 38, PAL.TEAL_PRIMARY, 2, bgMid);
          });
        } else {
          sR(rm.x + 24, 172, 88, 72, '#8A582C', 5, bgMid);
          sR(rm.x + 30, 178, 76, 60, '#E7F4F8', 3, bgMid);
          sLN(`M ${rm.x + 38} 222 Q ${rm.x + 68} 192 ${rm.x + 98} 206`, PAL.TEAL_PRIMARY, 3, bgMid);
          sR(rm.x + 24, 338, 88, 120, PAL.WALNUT_MID, 5, bgMid);
        }
      });

      // Floor 1 Left: Warehouse Dock with Grounded Delivery Truck!
      sR(222, 478, 920, 338, '#E2EBF2', 6, bgMid);
      sR(222, 720, 920, 96, '#CBD8E3', 0, bgMid);
      sR(248, 532, 268, 284, '#B9CDDC', 4, bgMid);
      for (let sy = 548; sy <= 614; sy += 20) sLN(`M 254 ${sy} L 510 ${sy}`, '#8FA9BE', 2.5, bgMid);
      drawGroundedDeliveryTruck(bgMid, 382, 814, 0.96, 'MITRA LOGISTIK');

      sR(655, 522, 245, 294, '#2B4268', 4, bgMid);
      [590, 676, 762].forEach((ry) => {
        sR(660, ry, 235, 9, '#15254E', 2, bgMid);
        sR(674, ry - 48, 58, 48, '#D89B5A', 4, bgMid);
        sR(744, ry - 42, 54, 42, '#C48445', 4, bgMid);
        sR(810, ry - 50, 60, 50, '#D89B5A', 4, bgMid);
      });
      sR(932, 796, 146, 16, PAL.AMBER_WARM, 4, bgMid);
      sLN('M 942 796 L 928 732 L 948 732', '#15254E', 6, bgMid);
      sCI(950, 812, 8, '#0E1A38', bgMid);
      sCI(1056, 812, 8, '#0E1A38', bgMid);
      sR(962, 738, 54, 58, '#D89B5A', 4, bgMid);
      sR(1020, 748, 50, 48, '#C48445', 4, bgMid);
      sR(238, 488, 228, 24, '#057A7C', 5, bgMid);
      sTX(352, 505, 'LT. 1 · GUDANG LOGISTIK', 10.5, PAL.WHITE, bgMid, { weight: 700, allCaps: true });

      sR(1156, 478, 542, 338, '#F2F6F9', 6, bgMid);
      sR(1174, 488, 224, 24, '#15254E', 5, bgMid);
      sTX(1286, 505, 'LT. 1 · RESEPSIONIS & AKSES', 10.5, PAL.CYAN_ELEC, bgMid, { weight: 700, allCaps: true });
      sR(1184, 766, 30, 48, '#C48445', 5, bgMid);
      sCI(1199, 744, 26, '#2D968A', bgMid);
      sPA('M 1506 816 L 1676 516 L 1696 516 L 1696 544 L 1534 816 Z', '#3A5173', bgMid);
      for (let st = 0; st < 9; st++) {
        const sx = 1510 + st * 20, sy = 792 - st * 32;
        sR(sx, sy, 28, 9, PAL.OAK_LIGHT, 2, bgMid);
        sR(sx + 20, sy + 9, 8, 25, '#526A8C', 0, bgMid);
      }
      sLN('M 1504 742 L 1682 448', '#057A7C', 4.5, bgMid);
      return { bgFar, bgMid, hero, fgG, uiG, horizonY: 462, floorY: 816, floor2Y: 458, VP };
    }

    // -------------------------------------------------------------------------
    // LOCATION 5: CLIENT WAREHOUSE LOADING DOCK (Grounded Truck + Real Steel Door!)
    // -------------------------------------------------------------------------
    if (setKey === 'client_warehouse') {
      const sFar = 0.96, sNear = 5.2;
      const xL = opts.roomHalfW ? -opts.roomHalfW : -290;
      const xR = opts.roomHalfW ?  opts.roomHalfW :  290;
      const farTL = proj(xL, 325, sFar), farTR = proj(xR, 325, sFar);
      const farBR = proj(xR, 0, sFar),   farBL = proj(xL, 0, sFar);
      const nearTL = proj(xL, 325, sNear), nearTR = proj(xR, 325, sNear);
      const nearBR = proj(xR, 0, sNear),   nearBL = proj(xL, 0, sNear);

      sPA(`M ${nearTL[0]} ${nearTL[1]} L ${nearTR[0]} ${nearTR[1]} L ${farTR[0]} ${farTR[1]} L ${farTL[0]} ${farTL[1]} Z`, '#BDCDDA', bgFar);
      [1.20, 1.68, 2.45].forEach((s) => {
        const L1 = proj(xL, 322, s), R1 = proj(xR, 322, s);
        sLN(`M ${L1[0]} ${L1[1]} L ${R1[0]} ${R1[1]}`, '#6E859C', 5, bgFar);
        const lp = proj(-65, 318, s), rp = proj(65, 318, s);
        sPA(`M ${lp[0]-18} ${lp[1]+14} L ${lp[0]+18} ${lp[1]+14} L ${lp[0]+10} ${lp[1]} L ${lp[0]-10} ${lp[1]} Z`, '#344966', bgFar);
        sEL(lp[0], lp[1] + 15, 16, 4, '#FFF6CC', bgFar);
        sPA(`M ${rp[0]-18} ${rp[1]+14} L ${rp[0]+18} ${rp[1]+14} L ${rp[0]+10} ${rp[1]} L ${rp[0]-10} ${rp[1]} Z`, '#344966', bgFar);
        sEL(rp[0], rp[1] + 15, 16, 4, '#FFF6CC', bgFar);
      });

      sPA(`M ${farBL[0]} ${farBL[1]} L ${farBR[0]} ${farBR[1]} L ${nearBR[0]} ${nearBR[1]} L ${nearBL[0]} ${nearBL[1]} Z`, '#BACAD6', bgFar);
      [1.15, 1.48, 1.95, 2.65, 3.70].forEach((s) => {
        const p1 = proj(xL, 0, s), p2 = proj(xR, 0, s);
        sLN(`M ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]}`, 'rgba(21,37,78,0.11)', 2, bgFar);
      });
      const laneA = proj(-135, 0, sFar), laneB = proj(-135, 0, sNear);
      sLN(`M ${laneA[0]} ${laneA[1]} L ${laneB[0]} ${laneB[1]}`, PAL.GOLD_ACCENT, 5.5, bgMid, { 'stroke-dasharray': '18 12' });

      sPA(`M ${farTL[0]} ${farTL[1]} L ${farTR[0]} ${farTR[1]} L ${farBR[0]} ${farBR[1]} L ${farBL[0]} ${farBL[1]} Z`, '#D5E2EC', bgFar);
      const bayTL = proj(-205, 265, sFar), bayBR = proj(35, 0, sFar);
      const bayW = bayBR[0] - bayTL[0], bayH = bayBR[1] - bayTL[1];
      sR(bayTL[0] - 8, bayTL[1] - 8, bayW + 16, bayH + 8, '#2B3F63', 4, bgFar);
      // Exterior asphalt apron + sky inside loading dock bay so truck is 100% grounded & readable!
      sR(bayTL[0], bayTL[1], bayW, bayH * 0.72, '#BFE1EE', 0, bgFar);
      sR(bayTL[0], bayTL[1] + bayH * 0.72, bayW, bayH * 0.28, '#6B7E91', 0, bgFar);
      sR(bayTL[0], bayTL[1], bayW, 52, '#8CA6BC', 0, bgFar);
      for (let ry = bayTL[1] + 10; ry < bayTL[1] + 50; ry += 11) {
        sLN(`M ${bayTL[0]+2} ${ry} L ${bayBR[0]-2} ${ry}`, '#637C94', 2.5, bgFar);
      }
      drawGroundedDeliveryTruck(bgFar, bayTL[0] + bayW * 0.50, bayBR[1] - 4, 0.90, 'MITRA LOGISTIK');

      const rTL = proj(58, 255, sFar), rBR = proj(Math.min(242, xR - 18), 0, sFar);
      if (rBR[0] - rTL[0] > 70) {
        sR(rTL[0], rTL[1], rBR[0] - rTL[0], rBR[1] - rTL[1], '#263B61', 4, bgMid);
        [0.30, 0.60, 0.88].forEach((f) => {
          const sy = rTL[1] + (rBR[1] - rTL[1]) * f;
          sR(rTL[0] + 4, sy, rBR[0] - rTL[0] - 8, 7, PAL.AMBER_WARM, 2, bgMid);
          sR(rTL[0] + 12, sy - 36, 38, 36, '#D69A58', 3, bgMid);
          if (rBR[0] - rTL[0] > 115) sR(rTL[0] + 58, sy - 32, 36, 32, '#C28242', 3, bgMid);
        });
      }
      const pPt = proj(Math.min(88, xR - 75), 0, 1.32);
      sR(pPt[0] - 44, pPt[1] - 14, 90, 12, PAL.AMBER_WARM, 3, bgMid);
      sR(pPt[0] - 34, pPt[1] - 56, 38, 42, '#D89B5A', 4, bgMid);
      sR(pPt[0] + 8,  pPt[1] - 46, 32, 32, '#C48445', 4, bgMid);

      sPA(`M ${nearTL[0]} ${nearTL[1]} L ${farTL[0]} ${farTL[1]} L ${farBL[0]} ${farBL[1]} L ${nearBL[0]} ${nearBL[1]} Z`, '#D6E2EC', bgMid);
      sPA(`M ${farTR[0]} ${farTR[1]} L ${nearTR[0]} ${nearTR[1]} L ${nearBR[0]} ${nearBR[1]} L ${farBR[0]} ${farBR[1]} Z`, '#CEDCE8', bgMid);
      const wL1 = proj(xL, 92, sNear), wL2 = proj(xL, 92, sFar);
      sPA(`M ${wL1[0]} ${wL1[1]} L ${wL2[0]} ${wL2[1]} L ${farBL[0]} ${farBL[1]} L ${nearBL[0]} ${nearBL[1]} Z`, '#455D7A', bgMid);
      const wR1 = proj(xR, 92, sFar), wR2 = proj(xR, 92, sNear);
      sPA(`M ${wR1[0]} ${wR1[1]} L ${wR2[0]} ${wR2[1]} L ${nearBR[0]} ${nearBR[1]} L ${farBR[0]} ${farBR[1]} Z`, '#455D7A', bgMid);

      if (!opts.noSign) {
        const whSide = opts.signSide || 'R';
        const isR = whSide === 'R';
        const doorX = isR ? xR : xL;
        const sWA = opts.sDoorA || 1.38, sWB = opts.sDoorB || 1.88;
        drawPerspectiveSideDoor(bgMid, proj, doorX, isR, sWA, sWB, { industrial: true });
        const sgnQuad = isR
          ? [proj(xR, 256, sWA), proj(xR, 256, sWB), proj(xR, 224, sWB), proj(xR, 224, sWA)]
          : [proj(xL, 256, sWB), proj(xL, 256, sWA), proj(xL, 224, sWA), proj(xL, 224, sWB)];
        mountPerspectiveWallSign(bgMid, sceneIdx, sgnQuad, opts.signTitle || 'GUDANG LOGISTIK', opts.signSub || 'DOK BONGKAR MUAT · LT. 1', { accent: PAL.GOLD_ACCENT });
      }
      return { bgFar, bgMid, hero, fgG, uiG, horizonY: VP.y, floorY: 825, VP, proj };
    }

    // -------------------------------------------------------------------------
    // LOCATION 6: B2B TOOLS FACTORY SHOWROOM / PLANT (For KB1_LU3 02A Case Study!)
    // -------------------------------------------------------------------------
    if (setKey === 'tools_factory_b2b') {
      const sFar = 0.96, sNear = 5.2;
      const xL = opts.roomHalfW ? -opts.roomHalfW : -195;
      const xR = opts.roomHalfW ?  opts.roomHalfW :  195;
      const farTL = proj(xL, 320, sFar), farTR = proj(xR, 320, sFar);
      const farBR = proj(xR, 0, sFar),   farBL = proj(xL, 0, sFar);
      const nearTL = proj(xL, 320, sNear), nearTR = proj(xR, 320, sNear);
      const nearBR = proj(xR, 0, sNear),   nearBL = proj(xL, 0, sNear);

      sPA(`M ${nearTL[0]} ${nearTL[1]} L ${nearTR[0]} ${nearTR[1]} L ${farTR[0]} ${farTR[1]} L ${farTL[0]} ${farTL[1]} Z`, '#CBD8E3', bgFar);
      sPA(`M ${farBL[0]} ${farBL[1]} L ${farBR[0]} ${farBR[1]} L ${nearBR[0]} ${nearBR[1]} L ${nearBL[0]} ${nearBL[1]} Z`, '#C2D0DC', bgFar);
      sPA(`M ${farTL[0]} ${farTL[1]} L ${farTR[0]} ${farTR[1]} L ${farBR[0]} ${farBR[1]} L ${farBL[0]} ${farBL[1]} Z`, '#DCE7EF', bgMid);
      // Heavy Industrial Tool Pegboard & CNC Machinery Cabinets along lower back wall (below y=560 so upper wall is 100% clean for monitor!)
      const mTL = proj(-165, 118, sFar), mBR = proj(165, 0, sFar);
      sR(mTL[0], mTL[1], mBR[0] - mTL[0], mBR[1] - mTL[1], '#243B61', 6, bgMid);
      [-115, 0, 115].forEach((mx) => {
        const p = proj(mx, 98, sFar);
        sR(p[0] - 42, p[1], 84, 92, '#162847', 4, bgMid);
        sR(p[0] - 32, p[1] + 12, 64, 18, PAL.AMBER_WARM, 3, bgMid);
        sCI(p[0] - 16, p[1] + 54, 12, '#6E859C', bgMid);
        sCI(p[0] + 16, p[1] + 54, 12, '#8FA6BC', bgMid);
      });

      sPA(`M ${nearTL[0]} ${nearTL[1]} L ${farTL[0]} ${farTL[1]} L ${farBL[0]} ${farBL[1]} L ${nearBL[0]} ${nearBL[1]} Z`, '#E3EBF1', bgMid);
      sPA(`M ${farTR[0]} ${farTR[1]} L ${nearTR[0]} ${nearTR[1]} L ${nearBR[0]} ${nearBR[1]} L ${farBR[0]} ${farBR[1]} Z`, '#DAE4EC', bgMid);
      const wR1 = proj(xR, 92, sFar), wR2 = proj(xR, 92, sNear);
      sPA(`M ${wR1[0]} ${wR1[1]} L ${wR2[0]} ${wR2[1]} L ${nearBR[0]} ${nearBR[1]} L ${farBR[0]} ${farBR[1]} Z`, '#2B446B', bgMid);
      const wL1 = proj(xL, 92, sNear), wL2 = proj(xL, 92, sFar);
      sPA(`M ${wL1[0]} ${wL1[1]} L ${wL2[0]} ${wL2[1]} L ${farBL[0]} ${farBL[1]} L ${nearBL[0]} ${nearBL[1]} Z`, '#2B446B', bgMid);

      if (!opts.noSign) {
        drawPerspectiveSideDoor(bgMid, proj, xR, true, 1.48, 1.94, { industrial: true });
        const sgnQuad = [proj(xR, 256, 1.48), proj(xR, 256, 1.94), proj(xR, 224, 1.94), proj(xR, 224, 1.48)];
        mountPerspectiveWallSign(bgMid, sceneIdx, sgnQuad, 'PABRIK PERKAKAS B2B', 'STUDI INDUSTRI · MITRA', { accent: PAL.GOLD_ACCENT });
      }
      return { bgFar, bgMid, hero, fgG, uiG, horizonY: VP.y, floorY: 825, VP, proj };
    }

    // -------------------------------------------------------------------------
    // LOCATION 7: GOLDEN-HOUR EXTERIOR COURTYARD & WARUNG KOPI/BAKSO FINALE
    //   True Metric Scale (1.23 px/cm, y_ground = 792, human = 198-209px):
    //   - Left 2-Story Office Building (~820cm): 738px tall (y=54..792), 215cm
    //     double glass entrance door = 266px tall (y=526..792, >=1.3x Rani!),
    //     canopy awning, warm lineless gouache facade, mullions & planters.
    //   - Right 1-Story Café/House (~465cm): 560px tall (y=232..792), 215cm
    //     wooden front door = 262px tall (y=530..792, >=1.26x-1.3x Mas Joko!),
    //     layered terracotta roof overhang + shadow, glowing window & shrubs.
    //   - BAKSO & KOPI SORE Cart (~205cm): 252px tall (y=542..794, taller than
    //     standing humans!) with spoked wheel, bowls/steam & vendor behind it!
    // -------------------------------------------------------------------------
    if (setKey === 'golden_courtyard_street') {
      addGrad(defs, uid + '_goldSky', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#6CB0CC'], ['44%', '#C8E6EC'], ['76%', '#F6E5C6'], ['100%', '#FCE0B2']
      ]);
      addGrad(defs, uid + '_bldgWall', 'linear', { x1: '0', y1: '0', x2: '0.25', y2: '1' }, [
        ['0%', '#FBF6EC'], ['55%', '#F1E8D7'], ['100%', '#E3D6BF']
      ]);
      addGrad(defs, uid + '_bldgGlass', 'linear', { x1: '0', y1: '0', x2: '0.5', y2: '1' }, [
        ['0%', '#A8D8EA'], ['52%', '#D1EDF6'], ['100%', '#EAF8FC']
      ]);
      addGrad(defs, uid + '_houseWall', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#FCF5E8'], ['60%', '#F2E7D3'], ['100%', '#E2D3BA']
      ]);
      addGrad(defs, uid + '_houseRoof', 'linear', { x1: '0.2', y1: '0', x2: '0.8', y2: '1' }, [
        ['0%', '#DE8056'], ['55%', '#C86840'], ['100%', '#A9502D']
      ]);
      addGrad(defs, uid + '_houseDoor', 'linear', { x1: '0', y1: '0', x2: '1', y2: '1' }, [
        ['0%', '#A86F3E'], ['55%', '#8D582C'], ['100%', '#6F421E']
      ]);
      addGrad(defs, uid + '_cartWood', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#D49555'], ['52%', '#B8783C'], ['100%', '#935B28']
      ]);
      addGrad(defs, uid + '_cafeGlow', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, [
        ['0%', '#FFF3CE'], ['100%', '#FFD98E']
      ]);

      const gY = 792; // Building & tree ground line at back edge of sidewalk
      sR(-220, -140, 2360, 1360, `url(#${uid}_goldSky)`, 0, bgFar);
      // Warm golden-hour sun halo + soft sunlit gouache clouds (stroke="none")
      sCI(1605, 146, 116, 'rgba(255, 226, 152, 0.26)', bgFar);
      sCI(1605, 146, 82, 'rgba(255, 228, 156, 0.42)', bgFar);
      sCI(1605, 146, 52, '#FFE79E', bgFar);
      sEL(835, 92, 92, 20, 'rgba(255,252,244,0.68)', bgFar);
      sEL(1265, 118, 108, 23, 'rgba(255,250,238,0.62)', bgFar);

      // Distant city skyline silhouettes (multi-layered atmospheric depth, stroke="none")
      [[758, 258, 96, '#9BC0D1'], [868, 198, 118, '#8DB4C7'], [1002, 238, 104, '#9AC0D2'], [1122, 174, 124, '#88B0C4'], [1260, 246, 98, '#9CC1D2']].forEach(([bx, by, bw, col]) => {
        sR(bx, by, bw, gY - by, col, 6, bgFar, { opacity: '0.52' });
        sR(bx + 10, by + 12, bw - 20, 6, 'rgba(255,255,255,0.32)', 3, bgFar);
        for (let wy = by + 34; wy <= gY - 120; wy += 32) {
          sR(bx + 16, wy, Math.max(12, bw * 0.32), 11, 'rgba(255,250,232,0.34)', 2, bgFar);
          sR(bx + bw * 0.54, wy, Math.max(12, bw * 0.30), 11, 'rgba(255,250,232,0.28)', 2, bgFar);
        }
      });

      // Wide Sidewalk Slab, Curb Step & Asphalt Foreground (drawn before trees/cart so ground shadows sit cleanly on pavement!)
      sR(-220, gY, 2360, 50, '#E3ECF2', 0, bgMid);
      sR(-220, gY, 2360, 8, '#CFDCE6', 0, bgMid);
      for (let sx = -120; sx <= 2040; sx += 160) {
        sPA(`M ${sx} ${gY} L ${sx - 28} 842 L ${sx - 25} 842 L ${sx + 3} ${gY} Z`, 'rgba(138,162,182,0.28)', bgMid);
      }
      sR(-220, 838, 2360, 8, '#96AEC2', 0, bgMid);
      sR(-220, 845, 2360, 6, '#6B8298', 0, bgMid);
      sR(-220, 850, 2360, 260, '#263754', 0, bgMid);
      sR(-220, 850, 2360, 12, '#1D2B44', 0, bgMid);
      for (let dx = -80; dx <= 1980; dx += 180) {
        sR(dx, 954, 92, 9, PAL.WHITE, 4.5, bgMid, { opacity: '0.48' });
      }

      // Lush background park & street trees (multi-tone lineless gouache canopies)
      [[876, 488, 76], [1356, 512, 64]].forEach(([tx, ty, r]) => {
        sEL(tx, gY + 2, r * 0.62, 8, 'rgba(8,26,44,0.16)', bgMid);
        sR(tx - 8, ty + 18, 16, gY - (ty + 18), '#7A4C25', 4, bgMid);
        sR(tx - 8, ty + 18, 5.5, gY - (ty + 18), '#A66D3C', 2, bgMid);
        sCI(tx - 16, ty + 8, r * 0.88, '#237E73', bgMid);
        sCI(tx + 12, ty - 14, r, '#2F998C', bgMid);
        sCI(tx + 34, ty + 12, r * 0.74, '#54BEB0', bgMid);
        sCI(tx + 18, ty - 28, r * 0.48, '#7AD4C6', bgMid, { opacity: '0.55' });
      });

      // Classic neighborhood wrought-navy streetlamp with warm golden-hour lantern glow
      const lx = 948;
      sEL(lx, gY + 2, 18, 4.5, 'rgba(8,17,38,0.20)', bgMid);
      sR(lx - 9, gY - 22, 18, 22, '#15254E', 3, bgMid);
      sR(lx - 4, 448, 8, gY - 468, '#1F3561', 2, bgMid);
      sR(lx - 14, 444, 28, 7, '#15254E', 3, bgMid);
      sCI(lx, 430, 32, 'rgba(255, 225, 138, 0.30)', bgMid);
      sPA(`M ${lx - 12} 444 L ${lx - 16} 418 L ${lx + 16} 418 L ${lx + 12} 444 Z`, '#FFF1B8', bgMid);
      sPA(`M ${lx - 20} 418 L ${lx} 404 L ${lx + 20} 418 Z`, '#0E1A38', bgMid);

      // =======================================================================
      // LEFT: 2-STORY OFFICE BUILDING (~820cm = 738px tall, y = 54..792, stroke="none")
      // =======================================================================
      const bx0 = 44, bw0 = 700, bTop = 54;
      // Soft ground contact shadow + warm travertine architectural facade
      sR(bx0 + 6, bTop + 8, bw0, gY - bTop, 'rgba(21,37,78,0.10)', 8, bgMid);
      sR(bx0, bTop, bw0, gY - bTop, `url(#${uid}_bldgWall)`, 6, bgMid);
      // Subtle vertical architectural pilasters & spandrel cornice band (stroke="none")
      [bx0, bx0 + 338, bx0 + bw0 - 24].forEach((px) => {
        sR(px, bTop + 20, 24, gY - bTop - 20, 'rgba(196, 180, 154, 0.28)', 0, bgMid);
      });
      // Roof parapet cornice + Upper Crown Building Fascia Sign (y = 58..102, 100% clear above Medium-Close z=1.56 & revealed cleanly on Track-Out!)
      sR(bx0 - 10, bTop - 10, bw0 + 20, 22, '#15254E', 6, bgMid);
      sR(bx0 - 8,  bTop + 10, bw0 + 16, 7, PAL.TEAL_PRIMARY, 2, bgMid);
      sR(bx0, bTop + 17, bw0, 14, 'rgba(21, 37, 78, 0.12)', 0, bgMid);
      sR(bx0 + 96, bTop + 10, 508, 44, 'rgba(8,17,38,0.18)', 10, bgMid);
      sR(bx0 + 92, bTop + 6,  508, 44, '#0E1A38', 10, bgMid);
      sR(bx0 + 92, bTop + 6,  508, 4, PAL.TEAL_LUM, 2, bgMid);
      sTX(bx0 + 346, bTop + 34, 'GEDUNG DIVISI AKUN & LOYALITAS B2B', 14.8, PAL.CYAN_ELEC, bgMid, { weight: 700 });
      // Stone wainscot plinth base (y = 706..792)
      sR(bx0, 706, bw0, gY - 706, '#D5C7AE', 0, bgMid);
      sR(bx0, 702, bw0, 6, '#BFA98B', 0, bgMid);
      for (let kx = bx0 + 48; kx < bx0 + bw0 - 30; kx += 78) {
        if (kx > 258 && kx < 530) continue;
        sR(kx, 718, 2, gY - 722, 'rgba(138,116,88,0.25)', 0, bgMid);
      }

      // 2nd-Floor Tall Curtain-Wall Windows (y = 122..354, 232px tall, lineless multi-stop glass + mullions + sheen)
      [[bx0 + 48, 276], [bx0 + 376, 276]].forEach(([wx, ww]) => {
        const wy = 122, wh = 232;
        sR(wx - 5, wy - 5, ww + 10, wh + 10, '#CBBBA0', 7, bgMid);
        sR(wx, wy, ww, wh, `url(#${uid}_bldgGlass)`, 5, bgMid);
        sR(wx, wy, ww, 8, 'rgba(21,37,78,0.14)', 0, bgMid);
        // Vertical & horizontal architectural window mullions (filled rects, stroke="none")
        sR(wx + ww * 0.33 - 2, wy, 4, wh, 'rgba(42, 74, 112, 0.34)', 0, bgMid);
        sR(wx + ww * 0.67 - 2, wy, 4, wh, 'rgba(42, 74, 112, 0.34)', 0, bgMid);
        sR(wx, wy + wh * 0.64, ww, 4.5, 'rgba(42, 74, 112, 0.36)', 0, bgMid);
        // Diagonal sunlight glass reflections
        sPA(`M ${wx + 24} ${wy} L ${wx + 74} ${wy} L ${wx + 18} ${wy + wh} L ${wx} ${wy + wh} L ${wx} ${wy + 68} Z`, 'rgba(255,255,255,0.42)', bgMid);
        sPA(`M ${wx + 94} ${wy} L ${wx + 116} ${wy} L ${wx + 60} ${wy + wh} L ${wx + 38} ${wy + wh} Z`, 'rgba(255,255,255,0.24)', bgMid);
        // Stone window sill + soft shadow
        sR(wx - 8, wy + wh, ww + 16, 9, '#B8A487', 3, bgMid);
        sR(wx - 4, wy + wh + 9, ww + 8, 6, 'rgba(21,37,78,0.10)', 0, bgMid);
      });

      // Classical travertine inter-floor cornice & spandrel band (y = 392..424, zero text to get sliced on Medium-Close!)
      sR(bx0 - 4, 392, bw0 + 8, 14, '#CBB99D', 3, bgMid);
      sR(bx0, 406, bw0, 14, '#DFD2BC', 0, bgMid);
      sR(bx0, 420, bw0, 8, 'rgba(21,37,78,0.07)', 0, bgMid);

      // 1st-Floor Ground Sidelight Windows (left & right of main entrance, y = 528..692)
      [[bx0 + 44, 148], [bx0 + 508, 148]].forEach(([wx, ww]) => {
        const wy = 528, wh = 164;
        sR(wx - 4, wy - 4, ww + 8, wh + 8, '#CBBBA0', 6, bgMid);
        sR(wx, wy, ww, wh, `url(#${uid}_bldgGlass)`, 4, bgMid);
        sR(wx + ww * 0.5 - 2, wy, 4, wh, 'rgba(42,74,112,0.32)', 0, bgMid);
        sPA(`M ${wx + 18} ${wy} L ${wx + 54} ${wy} L ${wx + 12} ${wy + wh} L ${wx} ${wy + wh} L ${wx} ${wy + 48} Z`, 'rgba(255,255,255,0.40)', bgMid);
        sR(wx - 6, wy + wh, ww + 12, 8, '#B8A487', 2, bgMid);
      });

      // Entrance Canopy Awning (y = 480..512) + Soft Cast Shadow + 215cm Double Glass Entrance Door (266px tall, y = 526..792!)
      sPA(`M ${bx0 + 206} 508 L ${bx0 + 486} 508 L ${bx0 + 504} 524 L ${bx0 + 188} 524 Z`, 'rgba(8, 26, 48, 0.16)', bgMid);
      const bldgDoor = sG({ 'data-arch-door': '1' }, bgMid);
      // 266px tall main portal frame (y = 526..792, >= 1.30x taller than 204px standing Rani!)
      sR(bx0 + 224, 526, 244, gY - 526, '#035457', 6, bldgDoor);
      sR(bx0 + 232, 534, 228, 34, `url(#${uid}_bldgGlass)`, 3, bldgDoor);
      sR(bx0 + 344, 534, 4, 34, '#035457', 0, bldgDoor);
      // Left & right full-height glass door leaves (y = 574..790)
      [bx0 + 234, bx0 + 350].forEach((dx) => {
        sR(dx, 574, 108, gY - 574, '#057A7C', 3, bldgDoor);
        sR(dx + 7, 581, 94, gY - 600, `url(#${uid}_bldgGlass)`, 2, bldgDoor);
        sPA(`M ${dx + 22} 581 L ${dx + 58} 581 L ${dx + 18} ${gY - 19} L ${dx + 7} ${gY - 19} L ${dx + 7} 635 Z`, 'rgba(255,255,255,0.46)', bldgDoor);
        sR(dx + 7, gY - 18, 94, 16, '#D9A441', 1, bldgDoor, { opacity: '0.72' });
      });
      // Vertical brushed-brass pull handles at human waist/chest height
      sR(bx0 + 328, 666, 5.5, 42, PAL.GOLD_ACCENT, 2.5, bldgDoor);
      sR(bx0 + 358, 666, 5.5, 42, PAL.GOLD_ACCENT, 2.5, bldgDoor);
      // Projecting architectural glass-and-teal canopy awning above doorway
      sPA(`M ${bx0 + 206} 482 L ${bx0 + 486} 482 L ${bx0 + 506} 504 L ${bx0 + 186} 504 Z`, '#057A7C', bgMid);
      sR(bx0 + 186, 502, 320, 8, '#0E1A38', 3, bgMid);
      sR(bx0 + 198, 486, 296, 6, 'rgba(92,225,230,0.45)', 2, bgMid);

      // Lush ceramic/stone entrance planters flanking building facade (stroke="none")
      [bx0 + 116, bx0 + 584].forEach((px) => {
        sEL(px, gY + 2, 54, 6, 'rgba(8,17,38,0.18)', bgMid);
        sPA(`M ${px - 46} ${gY - 46} L ${px + 46} ${gY - 46} L ${px + 38} ${gY} L ${px - 38} ${gY} Z`, '#C88952', bgMid);
        sR(px - 50, gY - 52, 100, 9, '#DDA26C', 4, bgMid);
        sCI(px - 22, gY - 68, 24, '#1D7C71', bgMid);
        sCI(px + 20, gY - 66, 23, '#2E9B8E', bgMid);
        sCI(px,      gY - 78, 27, '#42B3A4', bgMid);
        sCI(px + 6,  gY - 84, 15, '#6CD1C3', bgMid, { opacity: '0.65' });
      });

      // =======================================================================
      // RIGHT: 1-STORY NEIGHBORHOOD CAFÉ / HOUSE (~465cm = 560px tall, y = 232..792!)
      //   215cm Wooden Front Door = 262px tall (y = 530..792, >= 1.26x-1.3x Mas Joko!)
      // =======================================================================
      const hx0 = 1380, hw0 = 496, hWallTop = 376, hRidgeY = 232;
      sR(hx0 + 5, hWallTop + 8, hw0, gY - hWallTop, 'rgba(54,30,10,0.10)', 6, bgMid);
      sR(hx0, hWallTop, hw0, gY - hWallTop, `url(#${uid}_houseWall)`, 4, bgMid);
      // Warm stone plinth base + under-eave cast shadow
      sR(hx0, 728, hw0, gY - 728, '#D7C6AC', 0, bgMid);
      sR(hx0, 724, hw0, 5, '#C0AC8E', 0, bgMid);
      sR(hx0, hWallTop, hw0, 18, 'rgba(68, 34, 14, 0.18)', 0, bgMid);
      // Layered terracotta hip/gable roof overhang (y = 232..382, stroke="none")
      sPA(`M ${hx0 - 48} ${hWallTop + 8} L ${hx0 + hw0 * 0.5} ${hRidgeY} L ${hx0 + hw0 + 48} ${hWallTop + 8} Z`, '#8C4022', bgMid);
      sPA(`M ${hx0 - 38} ${hWallTop + 2} L ${hx0 + hw0 * 0.5} ${hRidgeY + 4} L ${hx0 + hw0 + 38} ${hWallTop + 2} Z`, `url(#${uid}_houseRoof)`, bgMid);
      sPA(`M ${hx0 - 38} ${hWallTop + 2} L ${hx0 + hw0 * 0.5} ${hRidgeY + 4} L ${hx0 + hw0 * 0.46} ${hWallTop + 2} Z`, 'rgba(84, 32, 12, 0.14)', bgMid);
      [0.32, 0.58, 0.82].forEach((f) => {
        const ry = lerp(hRidgeY + 6, hWallTop, f);
        const span = (hw0 * 0.5 + 34) * f;
        sR(hx0 + hw0 * 0.5 - span + 8, ry, Math.max(12, (span - 8) * 2), 3.5, 'rgba(116, 44, 18, 0.22)', 1.5, bgMid);
      });
      sR(hx0 + hw0 * 0.5 - 26, hRidgeY - 3, 52, 9, '#7A351A', 4, bgMid);

      // Glowing neighborhood café window + terracotta window awning + flower box (stroke="none")
      const cwx = hx0 + 46, cwy = 492, cww = 182, cwh = 148;
      sR(cwx - 6, cwy - 6, cww + 12, cwh + 12, '#8A582C', 6, bgMid);
      sR(cwx, cwy, cww, cwh, `url(#${uid}_cafeGlow)`, 4, bgMid);
      // Warm interior pendant lamp silhouette inside window
      sR(cwx + cww * 0.5 - 1.5, cwy, 3, 28, '#B87D46', 0, bgMid);
      sPA(`M ${cwx + cww * 0.5 - 18} ${cwy + 38} Q ${cwx + cww * 0.5} ${cwy + 20} ${cwx + cww * 0.5 + 18} ${cwy + 38} Z`, '#E08A44', bgMid);
      // Filled wooden window mullions + diagonal warm sheen
      sR(cwx + cww * 0.5 - 2.5, cwy, 5, cwh, '#8A582C', 0, bgMid);
      sR(cwx, cwy + cwh * 0.52, cww, 5, '#8A582C', 0, bgMid);
      sPA(`M ${cwx + 16} ${cwy} L ${cwx + 48} ${cwy} L ${cwx + 12} ${cwy + cwh} L ${cwx} ${cwy + cwh} L ${cwx} ${cwy + 44} Z`, 'rgba(255,255,255,0.34)', bgMid);
      // Striped terracotta window awning + sill planter
      sPA(`M ${cwx - 10} ${cwy - 26} L ${cwx + cww + 10} ${cwy - 26} L ${cwx + cww + 20} ${cwy - 2} L ${cwx - 20} ${cwy - 2} Z`, '#C86840', bgMid);
      for (let ax = cwx - 4; ax < cwx + cww; ax += 36) {
        sPA(`M ${ax} ${cwy - 26} L ${ax + 16} ${cwy - 26} L ${ax + 20} ${cwy - 2} L ${ax + 2} ${cwy - 2} Z`, '#FAF0DE', bgMid, { opacity: '0.82' });
      }
      sR(cwx - 10, cwy + cwh + 4, cww + 20, 18, '#B57442', 4, bgMid);
      [cwx + 24, cwx + 68, cwx + 114, cwx + 158].forEach((fx, fi) => {
        sCI(fx, cwy + cwh, 14, fi % 2 ? '#2B9486' : '#3EB0A0', bgMid);
        sCI(fx + 4, cwy + cwh - 3, 4.5, fi % 2 ? PAL.GOLD_ACCENT : '#F4978E', bgMid);
      });

      // 215cm Wooden Front Door (262px tall, y = 530..792, x = 1666..1796, >= 1.26x-1.3x Mas Joko!)
      const hDoor = sG({ 'data-arch-door': '1' }, bgMid);
      const hdx = hx0 + 286, hdw = 130, hdy = 530;
      sR(hdx - 8, hdy - 8, hdw + 16, gY - hdy + 8, '#5E391B', 5, hDoor);
      sR(hdx, hdy, hdw, gY - hdy, `url(#${uid}_houseDoor)`, 3, hDoor);
      // Warm glass transom light at top of wooden door + recessed wood panels + brass handle
      sR(hdx + 14, hdy + 12, hdw - 28, 38, `url(#${uid}_cafeGlow)`, 3, hDoor);
      sR(hdx + hdw * 0.5 - 2, hdy + 12, 4, 38, '#5E391B', 0, hDoor);
      sR(hdx + 16, hdy + 66, hdw - 32, 78, 'rgba(62,34,14,0.22)', 4, hDoor);
      sR(hdx + 20, hdy + 70, hdw - 40, 70, '#9B6536', 3, hDoor);
      sR(hdx + 16, hdy + 158, hdw - 32, 82, 'rgba(62,34,14,0.22)', 4, hDoor);
      sR(hdx + 20, hdy + 162, hdw - 40, 74, '#925D30', 3, hDoor);
      sCI(hdx + 22, hdy + 148, 5.5, PAL.GOLD_ACCENT, hDoor);
      sR(hdx - 14, gY - 8, hdw + 28, 8, '#BFA98B', 2, hDoor);

      // Garden shrubs beside right house corner (stroke="none")
      sCI(hx0 + hw0 - 38, gY - 22, 28, '#237E73', bgMid);
      sCI(hx0 + hw0 - 12, gY - 18, 24, '#3CA699', bgMid);
      sCI(hx0 + hw0 + 12, gY - 14, 19, '#5BC2B4', bgMid);

      // =======================================================================
      // WOODEN GEROBAK "BAKSO & KOPI SORE" (~205cm = 252px tall, y = 542..794!)
      //   Includes cartVendorSlot layered BEHIND the lower counter & display glass
      //   so the smiling vendor stands naturally behind the cart!
      // =======================================================================
      const gx = 1095, gy = 794; // Cart wheel/leg ground contact on sidewalk
      sEL(gx, gy + 2, 118, 9, 'rgba(8,17,38,0.22)', bgMid);
      // Back upright posts + cartVendorSlot (layered behind lower cabinet & soup pot!)
      sR(gx - 94, gy - 216, 8, 136, '#6E4420', 2, bgMid);
      sR(gx + 86, gy - 216, 8, 136, '#6E4420', 2, bgMid);
      const cartVendorSlot = sG({}, bgMid);

      // Crystal-clear glass display cabinet (y = 582..682) so smiling vendor behind cart stays warm & clear (zero milky fog!)
      sR(gx - 92, gy - 212, 184, 102, 'rgba(215, 244, 250, 0.18)', 4, bgMid);
      // Left showcase compartment (stacked ceramic bowls + red/gold stripes)
      sR(gx - 88, gy - 208, 68, 94, 'rgba(235, 249, 252, 0.22)', 3, bgMid);
      [-70, -44].forEach((bx) => {
        [0, 7, 14].forEach((dy) => {
          sPA(`M ${gx + bx - 11} ${gy - 126 - dy} Q ${gx + bx} ${gy - 114 - dy} ${gx + bx + 11} ${gy - 126 - dy} Z`, PAL.WHITE, bgMid);
          sR(gx + bx - 10, gy - 127 - dy, 20, 2.5, PAL.CORAL_WARN, 1, bgMid);
        });
      });
      // Right stainless bakso broth pot + warm copper coffee dispenser + rising steam wisps
      sR(gx + 22, gy - 152, 40, 38, '#9EB3C6', 4, bgMid);
      sR(gx + 18, gy - 156, 48, 6, '#7C93A8', 3, bgMid);
      sR(gx + 66, gy - 160, 19, 46, PAL.AMBER_WARM, 4, bgMid);
      sPA(`M ${gx + 32} ${gy - 162} C ${gx + 26} ${gy - 176} ${gx + 38} ${gy - 184} ${gx + 33} ${gy - 196} C ${gx + 41} ${gy - 184} ${gx + 31} ${gy - 174} ${gx + 37} ${gy - 162} Z`, PAL.WHITE, bgMid, { opacity: '0.76' });
      sPA(`M ${gx + 48} ${gy - 160} C ${gx + 42} ${gy - 172} ${gx + 54} ${gy - 180} ${gx + 49} ${gy - 192} C ${gx + 57} ${gy - 180} ${gx + 47} ${gy - 170} ${gx + 53} ${gy - 160} Z`, PAL.WHITE, bgMid, { opacity: '0.64' });
      // Diagonal glass cabinet reflection + front wooden frame stiles
      sPA(`M ${gx - 78} ${gy - 208} L ${gx - 54} ${gy - 208} L ${gx - 76} ${gy - 114} L ${gx - 88} ${gy - 114} L ${gx - 88} ${gy - 176} Z`, 'rgba(255,255,255,0.34)', bgMid);
      sR(gx + 12, gy - 212, 5, 102, '#8A5629', 0, bgMid);

      // Lower wooden cart cabinet & undercarriage beam (y = 680..784) with recessed teak panels & push handle
      sR(gx - 88, gy - 24, 154, 14, '#472B14', 3, bgMid);
      sR(gx - 98, gy - 114, 196, 94, `url(#${uid}_cartWood)`, 7, bgMid);
      sR(gx - 102, gy - 118, 204, 10, '#E3A868', 4, bgMid);
      sR(gx - 84, gy - 98, 78, 56, 'rgba(84,46,16,0.20)', 4, bgMid);
      sR(gx + 6,  gy - 98, 78, 56, 'rgba(84,46,16,0.20)', 4, bgMid);
      sR(gx - 116, gy - 106, 20, 7, '#6E4420', 3.5, bgMid);

      // Layered Gerobak Canopy Awning (peak at gy - 252 = 542 -> 252px total height!)
      sPA(`M ${gx - 116} ${gy - 212} L ${gx} ${gy - 252} L ${gx + 116} ${gy - 212} Z`, '#035457', bgMid);
      sPA(`M ${gx - 110} ${gy - 214} L ${gx} ${gy - 249} L ${gx + 110} ${gy - 214} Z`, PAL.TEAL_PRIMARY, bgMid);
      // Decorative scalloped awning valance along bottom of canopy
      for (let vx = gx - 104; vx <= gx + 88; vx += 24) {
        sR(vx, gy - 214, 22, 8, (Math.round((vx - gx) / 24) % 2 === 0) ? PAL.GOLD_ACCENT : PAL.TEAL_DARK, 3, bgMid);
      }
      sR(gx - 86, gy - 234, 172, 20, 'rgba(8, 17, 38, 0.78)', 5, bgMid);
      sTX(gx, gy - 220, 'BAKSO & KOPI SORE', 11.2, PAL.GOLD_ACCENT, bgMid, { weight: 700 });

      // Spoked wooden/iron cart wheel + rear support leg touching y = 794!
      sR(gx + 58, gy - 34, 11, 34, '#5E391B', 3, bgMid);
      sR(gx + 52, gy - 6, 23, 6, '#15254E', 2, bgMid);
      const wxC = gx - 48, wyC = gy - 26;
      sCI(wxC, wyC, 26, '#15254E', bgMid);
      sCI(wxC, wyC, 20, '#DFAA6E', bgMid);
      sCI(wxC, wyC, 15, '#2A4166', bgMid);
      for (let a = 0; a < 4; a++) {
        sR(wxC - 1.8, wyC - 19, 3.6, 38, '#DFAA6E', 1.5, bgMid, { transform: `rotate(${a * 45}, ${wxC}, ${wyC})` });
      }
      sCI(wxC, wyC, 6.5, PAL.GOLD_ACCENT, bgMid);

      return { bgFar, bgMid, hero, fgG, uiG, cartVendorSlot, horizonY: 465, floorY: 800, VP };
    }

    // -------------------------------------------------------------------------
    // LOCATIONS 8–13: GENUINELY DISTINCT INTERIOR ARCHITECTURAL ROOMS!
    //   Each location has its OWN distinct back-wall layout (window position or
    //   solid wood-slatted board wall!) so boards NEVER overlap windows and
    //   rooms NEVER look like cloned bowling-alley hallways!
    // -------------------------------------------------------------------------
    const themes = {
      rani_desk_office:          { ceil: '#E6EDF3', wallL: '#F5EFE5', wallR: '#EDE6DA', wallBack: '#E4EDF3', floor: '#DCE6EE', wain: '#15254E', trim: PAL.OAK_LIGHT, signT: 'DIVISI AKUN B2B', signS: 'RUANG KERJA TIM · LT. 3', signSide: 'R', kind: 'rani' },
      nadia_huddle_room:         { ceil: '#DFECEF', wallL: '#E6F2F4', wallR: '#DCEBEF', wallBack: '#CFE3EA', floor: '#CBDCE5', wain: '#057A7C', trim: PAL.TEAL_BRIGHT, signT: 'RUANG DISKUSI TIM', signS: 'TEAM LEAD · NADIA', signSide: 'L', kind: 'nadia' },
      laras_loyalty_studio:      { ceil: '#F0EADE', wallL: '#F8F2E6', wallR: '#EFE8D8', wallBack: '#EAE1CF', floor: '#DDD5C5', wain: '#057A7C', trim: PAL.GOLD_ACCENT, signT: 'PROGRAM LOYALITAS', signS: 'PEMILIK PROGRAM · BU LARAS', signSide: 'L', kind: 'laras' },
      client_darma_office:       { ceil: '#DCE5EE', wallL: '#E6EDF3', wallR: '#DCE5EE', wallBack: '#CCD9E6', floor: '#C4D2DF', wain: '#523119', trim: PAL.GOLD_ACCENT, signT: 'KEPALA OPERASIONAL', signS: 'PT MITRA LOGISTIK · PAK DARMA', signSide: 'L', kind: 'darma' },
      client_wulan_office:       { ceil: '#EEEAE4', wallL: '#F5EFE9', wallR: '#ECE4DC', wallBack: '#E4DBD1', floor: '#D8CFC6', wain: '#2A3856', trim: '#CC6750', signT: 'MANAJER PENGADAAN', signS: 'KONTRAK & SLA · BU WULAN', signSide: 'L', kind: 'wulan' },
      office_lobby_pantry:       { ceil: '#E6F0F4', wallL: '#F4F7F8', wallR: '#EBF1F4', wallBack: '#DCE9F0', floor: '#DFE9EE', wain: '#057A7C', trim: PAL.GOLD_ACCENT, signT: 'LOBI & KEPATUHAN', signS: 'UU PDP & ANTIGRATIFIKASI', signSide: 'R', kind: 'lobby' },
      client_boardroom_corridor: { ceil: '#D9E5EE', wallL: '#E2ECF3', wallR: '#DAE6EF', wallBack: '#C9DAE8', floor: '#C4D4E2', wain: '#15254E', trim: PAL.OAK_MID, signT: 'RUANG RAPAT DIREKSI', signS: 'INTERNAL PT MITRA LOGISTIK', signSide: 'L', kind: 'boardroom' }
    };
    const th = themes[setKey] || themes.rani_desk_office;

    const sFar = 0.96, sNear = 5.35;
    const xL = opts.roomHalfW ? -opts.roomHalfW : -280;
    const xR = opts.roomHalfW ?  opts.roomHalfW :  285;
    const farTL = proj(xL, 310, sFar), farTR = proj(xR, 310, sFar);
    const farBR = proj(xR, 0, sFar),   farBL = proj(xL, 0, sFar);
    const nearTL = proj(xL, 310, sNear), nearTR = proj(xR, 310, sNear);
    const nearBR = proj(xR, 0, sNear),   nearBL = proj(xL, 0, sNear);

    // 1. Ceiling Architecture (Pendant domes in Huddle/Loyalty, Walnut beams in Darma, Linear LED in Open Studio)
    sPA(`M ${nearTL[0]} ${nearTL[1]} L ${nearTR[0]} ${nearTR[1]} L ${farTR[0]} ${farTR[1]} L ${farTL[0]} ${farTL[1]} Z`, th.ceil, bgFar);
    [1.14, 1.52, 2.05, 2.75].forEach((s, li) => {
      const L1 = proj(xL, 310, s), R1 = proj(xR, 310, s);
      if (th.kind === 'nadia' || th.kind === 'laras') {
        const bL = proj(xL + 28, 306, s), bR = proj(xR - 28, 306, s);
        sLN(`M ${bL[0]} ${bL[1]} L ${bR[0]} ${bR[1]}`, PAL.OAK_MID, 6, bgFar);
      } else if (th.kind === 'darma' || th.kind === 'boardroom') {
        sLN(`M ${L1[0]} ${L1[1]} L ${R1[0]} ${R1[1]}`, 'rgba(82, 49, 25, 0.25)', 5, bgFar);
      } else {
        sLN(`M ${L1[0]} ${L1[1]} L ${R1[0]} ${R1[1]}`, 'rgba(21,37,78,0.10)', 2, bgFar);
      }
      if ((th.kind === 'nadia' || th.kind === 'laras') && li === 1 && Math.abs(xL) > 220) {
        [-90, 90].forEach((px) => {
          const pt = proj(px, 306, s);
          sLN(`M ${pt[0]} ${pt[1]} L ${pt[0]} ${pt[1] + 34}`, '#364B63', 2.5, bgFar);
          sPA(`M ${pt[0] - 24} ${pt[1] + 46} C ${pt[0] - 22} ${pt[1] + 28} ${pt[0] + 22} ${pt[1] + 28} ${pt[0] + 24} ${pt[1] + 46} Z`, th.kind === 'laras' ? PAL.AMBER_WARM : PAL.TEAL_PRIMARY, bgFar);
          sEL(pt[0], pt[1] + 47, 22, 4, '#FFF9DE', bgFar);
        });
      } else {
        const a = proj(-58, 309, s), b = proj(58, 309, s), c = proj(58, 309, s * 1.08), d = proj(-58, 309, s * 1.08);
        sPA(`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]} L ${c[0]} ${c[1]} L ${d[0]} ${d[1]} Z`, PAL.WHITE, bgFar);
      }
    });

    // 2. Floor Plane (Warm wood parquet in Loyalty/Executive vs clean architectural tile in Studio/Lobby)
    sPA(`M ${farBL[0]} ${farBL[1]} L ${farBR[0]} ${farBR[1]} L ${nearBR[0]} ${nearBR[1]} L ${nearBL[0]} ${nearBL[1]} Z`, th.floor, bgFar);
    const floorLineCol = (th.kind === 'laras' || th.kind === 'wulan') ? 'rgba(138, 88, 44, 0.12)' : 'rgba(21,37,78,0.08)';
    for (let xc = xL + 35; xc <= xR - 25; xc += 62) {
      const p1 = proj(xc, 0, sFar), p2 = proj(xc, 0, sNear);
      sLN(`M ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]}`, floorLineCol, 1.5, bgFar);
    }
    [1.04, 1.22, 1.44, 1.72, 2.10, 2.65, 3.40].forEach((s) => {
      const p1 = proj(xL, 0, s), p2 = proj(xR, 0, s);
      sLN(`M ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]}`, floorLineCol, 1.5, bgFar);
    });

    // 3. Back Wall — Room-Specific Window & Feature Wall Architecture!
    //    NOTE: When opts.solidBoardWall === true OR in nadia/boardroom/laras board scenes,
    //    the center back wall is an ARCHITECTURAL WOOD-SLAT / PANEL FEATURE WALL (with side frosted glass strips),
    //    so wall-mounted boards/TVs NEVER overlap a window or slice a clock!
    sPA(`M ${farTL[0]} ${farTL[1]} L ${farTR[0]} ${farTR[1]} L ${farBR[0]} ${farBR[1]} L ${farBL[0]} ${farBL[1]} Z`, th.wallBack, bgMid);

    const isLateAfternoon = (opts.clockHour || 9) >= 14.8;
    addGrad(defs, uid + '_winSky', 'linear', { x1: '0', y1: '0', x2: '0', y2: '1' }, isLateAfternoon
      ? [['0%', '#8CC5DC'], ['58%', '#F3DEC0'], ['100%', '#FCE8C8']]
      : [['0%', '#AEDCEB'], ['68%', '#E4F4F7'], ['100%', '#F7F5E6']]
    );

    const useFeatureWall = opts.solidBoardWall === true || th.kind === 'nadia' || th.kind === 'boardroom';

    if (useFeatureWall) {
      // Built-in Architectural Feature Wall: Warm Timber Slats / Slate Acoustic Panel in center + Frosted Daylight Sidelights on outer edges!
      const pTL = proj(xL + 26, 286, sFar), pBR = proj(xR - 26, 72, sFar);
      const pw = pBR[0] - pTL[0], ph = pBR[1] - pTL[1];
      sR(pTL[0], pTL[1], pw, ph, th.kind === 'boardroom' ? '#B8CDDF' : '#DFD5C5', 6, bgMid);
      for (let sx = pTL[0] + 14; sx < pBR[0] - 10; sx += 22) {
        sLN(`M ${sx} ${pTL[1] + 6} L ${sx} ${pBR[1] - 6}`, th.kind === 'boardroom' ? 'rgba(21,37,78,0.10)' : 'rgba(138, 88, 44, 0.22)', 4, bgMid);
      }
      // Low built-in credenza below feature wall
      const crTL = proj(xL + 42, 68, sFar), crBR = proj(xR - 42, 0, sFar);
      sR(crTL[0], crTL[1], crBR[0] - crTL[0], crBR[1] - crTL[1], th.kind === 'boardroom' ? PAL.WALNUT_MID : PAL.OAK_MID, 4, bgMid);
      sR(crTL[0] - 4, crTL[1], crBR[0] - crTL[0] + 8, 8, PAL.WALNUT_DARK, 3, bgMid);
    } else {
      // Offset or Panoramic Window (tagged data-wall-window="1" so QC guarantees zero board collision!)
      // If opts.windowAlign === 'left' or 'right', shift window cleanly to the character's side!
      const maxSpan = Math.min(188, Math.abs(xL) - 36);
      let wX0 = -maxSpan, wX1 = maxSpan;
      if (opts.windowAlign === 'left') { wX0 = xL + 28; wX1 = Math.min(45, xR - 160); }
      else if (opts.windowAlign === 'right') { wX0 = Math.max(-45, xL + 160); wX1 = xR - 28; }

      const winYTop = opts.lowWindow ? 198 : 264;
      const winTL = proj(wX0, winYTop, sFar), winBR = proj(wX1, 86, sFar);
      const winW = Math.max(80, winBR[0] - winTL[0]), winH = Math.max(60, winBR[1] - winTL[1]);
      const winG = sG({ 'data-wall-window': '1' }, bgMid);
      sR(winTL[0], winTL[1], winW, winH, `url(#${uid}_winSky)`, 3, winG);

      if (th.kind === 'darma') {
        [[18, winH - 54, 58, 38, '#2796A3'], [84, winH - 70, 58, 54, '#D99B26'], [150, winH - 60, 62, 44, '#15254E']].forEach(([ox, oy, bw, bh, c]) => {
          if (ox + bw < winW - 8) sR(winTL[0] + ox, winTL[1] + Math.max(8, oy), bw, bh, c, 2, winG, { opacity: '0.52' });
        });
        sLN(`M ${winTL[0]+36} ${winTL[1]+22} L ${winTL[0]+Math.min(winW-20, 155)} ${winTL[1]+22}`, '#5E7A94', 4, winG);
      } else {
        [[16, 26, 44, winH - 30], [72, 14, 52, winH - 18], [138, 32, 42, winH - 36], [196, 12, 56, winH - 16], [268, 28, 46, winH - 32]].forEach(([ox, oy, bw, bh], i) => {
          if (ox + bw < winW - 6 && bh > 20) {
            sR(winTL[0] + ox, winTL[1] + oy, bw, bh, i % 2 ? '#8CB5C9' : '#76A2B8', 2, winG, { opacity: '0.56' });
          }
        });
        [38, 108, 188, 272].forEach((tx, ti) => {
          if (tx < winW - 22) {
            sCI(winTL[0] + tx, winBR[1] - 10, 20 + (ti % 2) * 6, ti % 2 ? '#4FA69D' : '#3B8F86', winG, { opacity: '0.78' });
          }
        });
      }
      sR(winTL[0], winTL[1], winW, 5, '#2A4166', 0, winG);
      sR(winTL[0] - 5, winBR[1] - 4, winW + 10, 8, PAL.OAK_MID, 2, winG);
      sR(winTL[0], winTL[1], 5, winH, '#2A4166', 0, winG);
      sR(winBR[0] - 5, winTL[1], 5, winH, '#2A4166', 0, winG);
      sR(winTL[0] + winW * 0.5 - 2, winTL[1], 4, winH, '#2A4166', 0, winG);

      if (!opts.noClock) {
        const clkX = (winBR[0] + 34 < farTR[0] - 20) ? (winBR[0] + 28) : (winTL[0] - 28);
        const clkY = winTL[1] + 24;
        if (clkX > farTL[0] + 18 && clkX < farTR[0] - 18) {
          const clkG = sG({ 'data-wall-clock': '1', 'data-on-backwall': '1' }, bgMid);
          sCI(clkX, clkY, 17, PAL.NAVY_PRIMARY, clkG);
          sCI(clkX, clkY, 13.5, PAL.WHITE, clkG);
          const clkHr = opts.clockHour || 8.25;
          const hAng = (clkHr / 12) * Math.PI * 2 - Math.PI / 2;
          const mAng = ((clkHr % 1) * Math.PI * 2) - Math.PI / 2;
          sLN(`M ${clkX} ${clkY} L ${(clkX + Math.cos(hAng)*7.5).toFixed(1)} ${(clkY + Math.sin(hAng)*7.5).toFixed(1)}`, PAL.NAVY_PRIMARY, 2.2, clkG);
          sLN(`M ${clkX} ${clkY} L ${(clkX + Math.cos(mAng)*10.5).toFixed(1)} ${(clkY + Math.sin(mAng)*10.5).toFixed(1)}`, PAL.TEAL_PRIMARY, 1.8, clkG);
        }
      }
    }

    // Room-Specific Background Furniture & Plants
    const effSignSide = opts.signSide || th.signSide;
    const potPt = proj(effSignSide === 'R' ? (xL + 42) : (xR - 42), 0, 1.06);
    sPA(`M ${potPt[0]-19} ${potPt[1]-40} L ${potPt[0]+19} ${potPt[1]-40} L ${potPt[0]+14} ${potPt[1]} L ${potPt[0]-14} ${potPt[1]} Z`, '#C98A55', bgMid);
    sEL(potPt[0] - 13, potPt[1] - 64, 21, 11, '#1F8A7E', bgMid, { transform: `rotate(-28, ${potPt[0]-13}, ${potPt[1]-64})` });
    sEL(potPt[0] + 13, potPt[1] - 70, 23, 11, '#29A396', bgMid, { transform: `rotate(24, ${potPt[0]+13}, ${potPt[1]-70})` });
    sEL(potPt[0], potPt[1] - 82, 17, 25, '#177368', bgMid);

    if (th.kind === 'wulan') {
      const cabX0 = effSignSide === 'R' ? (xL + 22) : (xR - 115);
      const cabTL = proj(cabX0, 188, 1.02), cabBR = proj(cabX0 + 88, 0, 1.02);
      const cw = cabBR[0] - cabTL[0], ch = cabBR[1] - cabTL[1];
      sR(cabTL[0], cabTL[1], cw, ch, '#9C6639', 5, bgMid);
      [0.14, 0.42, 0.70].forEach((f) => {
        const sy = cabTL[1] + ch * f;
        sR(cabTL[0] + 7, sy, cw - 14, 32, '#6B4323', 3, bgMid);
        sR(cabTL[0] + 13, sy + 5, 10, 26, '#BA4F3E', 2, bgMid);
        sR(cabTL[0] + 27, sy + 7, 10, 24, PAL.GOLD_ACCENT, 2, bgMid);
        sR(cabTL[0] + 41, sy + 5, 10, 26, PAL.TEAL_PRIMARY, 2, bgMid);
      });
    } else if (th.kind === 'laras') {
      const shX0 = effSignSide === 'R' ? (xL + 22) : (xR - 115);
      const shTL = proj(shX0, 188, 1.02), shBR = proj(shX0 + 92, 0, 1.02);
      const sw = shBR[0] - shTL[0], sh = shBR[1] - shTL[1];
      sR(shTL[0], shTL[1], sw, sh, '#C68B52', 6, bgMid);
      [0.16, 0.46, 0.74].forEach((f, si) => {
        const sy = shTL[1] + sh * f;
        sR(shTL[0] + 7, sy, sw - 14, 32, '#8A582C', 3, bgMid);
        if (si === 0) {
          sCI(shTL[0] + 24, sy + 17, 9, PAL.GOLD_ACCENT, bgMid);
          sR(shTL[0] + 44, sy + 5, 11, 26, PAL.MINT_OK, 2, bgMid);
        } else {
          [12, 27, 42, 57].forEach((bx, bi) => {
            if (bx + 12 < sw - 8) sR(shTL[0] + bx, sy + 5, 11, 26, bi % 2 ? PAL.TEAL_PRIMARY : PAL.GOLD_ACCENT, 2, bgMid);
          });
        }
      });
    } else if (th.kind === 'lobby') {
      const recTL = proj(-95, 88, 1.05), recBR = proj(95, 0, 1.05);
      const rcMid = (recTL[0] + recBR[0]) * 0.5;
      sR(recTL[0], recTL[1], recBR[0] - recTL[0], recBR[1] - recTL[1], '#162C56', 6, bgMid);
      sR(recTL[0] - 5, recTL[1], recBR[0] - recTL[0] + 10, 11, PAL.OAK_LIGHT, 4, bgMid);
      sR(rcMid - 42, recTL[1] + 24, 84, 20, 'rgba(92,225,230,0.18)', 6, bgMid);
      sCI(rcMid - 22, recTL[1] + 34, 5, PAL.GOLD_ACCENT, bgMid);
      sR(rcMid - 10, recTL[1] + 31, 40, 6, PAL.CYAN_ELEC, 3, bgMid, { opacity: '0.75' });
    } else if (!useFeatureWall) {
      const credX0 = effSignSide === 'R' ? (xL + 75) : (xR - 175);
      const credTL = proj(credX0, 78, 1.02), credBR = proj(credX0 + 98, 0, 1.02);
      sR(credTL[0], credTL[1], credBR[0] - credTL[0], credBR[1] - credTL[1], '#B87D46', 4, bgMid);
      sR(credTL[0] - 3, credTL[1], credBR[0] - credTL[0] + 6, 8, '#8A582C', 3, bgMid);
      [12, 28, 44].forEach((bx, bi) => {
        sR(credTL[0] + bx, credTL[1] - 24, 12, 24, [PAL.TEAL_PRIMARY, PAL.GOLD_ACCENT, PAL.NAVY_PRIMARY][bi], 2, bgMid);
      });
    }

    // 4. Perspective Side Walls + Warm Acoustic Slat / Wainscot + Unobstructed Door!
    sPA(`M ${nearTL[0]} ${nearTL[1]} L ${farTL[0]} ${farTL[1]} L ${farBL[0]} ${farBL[1]} L ${nearBL[0]} ${nearBL[1]} Z`, th.wallL, bgMid);
    const wLT1 = proj(xL, 96, sNear), wLT2 = proj(xL, 96, sFar);
    sPA(`M ${wLT1[0]} ${wLT1[1]} L ${wLT2[0]} ${wLT2[1]} L ${farBL[0]} ${farBL[1]} L ${nearBL[0]} ${nearBL[1]} Z`, th.wain, bgMid);
    sLN(`M ${wLT1[0]} ${wLT1[1]} L ${wLT2[0]} ${wLT2[1]}`, th.trim, 3.5, bgMid);

    sPA(`M ${farTR[0]} ${farTR[1]} L ${nearTR[0]} ${nearTR[1]} L ${nearBR[0]} ${nearBR[1]} L ${farBR[0]} ${farBR[1]} Z`, th.wallR, bgMid);
    const wRT1 = proj(xR, 96, sFar), wRT2 = proj(xR, 96, sNear);
    sPA(`M ${wRT1[0]} ${wRT1[1]} L ${wRT2[0]} ${wRT2[1]} L ${nearBR[0]} ${nearBR[1]} L ${farBR[0]} ${farBR[1]} Z`, th.wain, bgMid);
    sLN(`M ${wRT1[0]} ${wRT1[1]} L ${wRT2[0]} ${wRT2[1]}`, th.trim, 3.5, bgMid);

    const oppIsRight = effSignSide !== 'R';
    const oppWallX = oppIsRight ? xR : xL;
    if (th.kind === 'rani' || th.kind === 'nadia' || th.kind === 'laras') {
      [1.35, 1.50, 1.67, 1.86, 2.08, 2.34].forEach((sSlat) => {
        const pTop = proj(oppWallX, 255, sSlat);
        const pBot = proj(oppWallX, 102, sSlat);
        sLN(`M ${pTop[0]} ${pTop[1]} L ${pBot[0]} ${pBot[1]}`, 'rgba(184, 125, 70, 0.42)', 5, bgMid);
      });
    } else {
      const fA = proj(oppWallX, 232, oppIsRight ? 1.48 : 2.12);
      const fB = proj(oppWallX, 232, oppIsRight ? 2.12 : 1.48);
      const fC = proj(oppWallX, 142, oppIsRight ? 2.12 : 1.48);
      const fD = proj(oppWallX, 142, oppIsRight ? 1.48 : 2.12);
      sPA(`M ${fA[0]} ${fA[1]} L ${fB[0]} ${fB[1]} L ${fC[0]} ${fC[1]} L ${fD[0]} ${fD[1]} Z`, PAL.OAK_MID, bgMid);
      const fiA = proj(oppWallX, 224, oppIsRight ? 1.54 : 2.05);
      const fiB = proj(oppWallX, 224, oppIsRight ? 2.05 : 1.54);
      const fiC = proj(oppWallX, 150, oppIsRight ? 2.05 : 1.54);
      const fiD = proj(oppWallX, 150, oppIsRight ? 1.54 : 2.05);
      sPA(`M ${fiA[0]} ${fiA[1]} L ${fiB[0]} ${fiB[1]} L ${fiC[0]} ${fiC[1]} L ${fiD[0]} ${fiD[1]} Z`, '#F7FAFC', bgMid);
    }

    if (!opts.noDoor && !opts.noSign) {
      const isR = effSignSide === 'R';
      const doorSideX = isR ? xR : xL;
      const sDoorA = opts.sDoorA || 1.52, sDoorB = opts.sDoorB || 2.06;
      drawPerspectiveSideDoor(bgMid, proj, doorSideX, isR, sDoorA, sDoorB, { walnut: th.kind === 'darma' });
      const sgnQuad = isR
        ? [proj(xR, 256, sDoorA), proj(xR, 256, sDoorB), proj(xR, 224, sDoorB), proj(xR, 224, sDoorA)]
        : [proj(xL, 256, sDoorB), proj(xL, 256, sDoorA), proj(xL, 224, sDoorA), proj(xL, 224, sDoorB)];
      mountPerspectiveWallSign(bgMid, sceneIdx, sgnQuad, opts.signTitle || th.signT, opts.signSub || th.signS);
    }

    // Clocks are strictly mounted ONLY on flat 0° back walls (never pasted flat onto perspective side walls!)

    if (opts.shredder) {
      const sx = opts.shredderX || 860, sy = opts.shredderY || 812;
      sEL(sx, sy + 4, 48, 9, 'rgba(8,17,38,0.20)', hero);
      sR(sx - 40, sy - 104, 80, 104, '#23375E', 10, hero);
      sR(sx - 42, sy - 110, 84, 18, '#0E1A38', 6, hero);
      sR(sx - 28, sy - 104, 56, 4, PAL.CORAL_WARN, 2, hero);
      sR(sx - 28, sy - 68, 56, 50, '#13203F', 5, hero);
      [-18, -8, 2, 12, 20].forEach((ox, si) => {
        sR(sx + ox, sy - 64, 4.5, 36 + (si % 2) * 8, '#FDEEEE', 1.5, hero);
      });
    }

    const rugA = proj(-135, 0, 1.48), rugB = proj(135, 0, 1.48), rugC = proj(135, 0, 2.55), rugD = proj(-135, 0, 2.55);
    sPA(`M ${rugA[0]} ${rugA[1]} L ${rugB[0]} ${rugB[1]} L ${rugC[0]} ${rugC[1]} L ${rugD[0]} ${rugD[1]} Z`, 'rgba(5, 122, 124, 0.06)', bgFar);

    return { bgFar, bgMid, hero, fgG, uiG, horizonY: VP.y, floorY: 825, VP, proj };
  }

  // ===========================================================================
  // 8. METRIC WORKPLACE FURNITURE & AUTHENTIC WALL-FLUSH / DESK-PLANTED FIXTURES
  //    (ZERO Floor-Stilt Giant Hallway Whiteboards! Wall Boards Mount Flush on
  //     Solid Feature Walls, and Monitors Rest on Desk Stands or Ceiling Brackets!)
  // ===========================================================================
  function drawDeskOfficeChair(parent, cx, groundY, sc = 0.85) {
    const cg = sG({
      'data-arch-chair': '1',
      transform: `translate(${cx.toFixed(2)}, ${groundY.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);
    sEL(0, 4.2, 52, 5.8, 'rgba(8, 17, 38, 0.18)', cg);
    sPA('M -48 -5 L -8 -18 L 8 -18 L 48 -5 L 48 0 L 8 -11 L -8 -11 L -48 0 Z', '#101C3B', cg);
    sCI(-46, -1.5, 6.0, '#081126', cg);
    sCI(  0, -1.5, 5.5, '#081126', cg);
    sCI( 46, -1.5, 6.0, '#081126', cg);
    sR(-7, -178, 14, 164, '#101C3B', 4, cg);
    sR(-64, -172, 128, 22, '#1D3161', 10, cg);
    // Curved armrests + ergonomic backrest present at t=0.00s so actor sits directly into this chair!
    sR(-70, -222, 16, 54, '#14244A', 7, cg);
    sR( 54, -222, 16, 54, '#14244A', 7, cg);
    sR(-74, -226, 24, 10, '#22386E', 5, cg);
    sR( 50, -226, 24, 10, '#22386E', 5, cg);
    sR(-58, -310, 116, 134, '#182952', 22, cg);
    sR(-48, -298, 96, 110, '#22386E', 16, cg);
    return cg;
  }

  function drawMetricDesk(parent, cx, groundY, horizonY = 452, opts = {}) {
    const ppc = pxPerCmAt(groundY, horizonY);
    const propSc = clamp(ppc / 2.25, 0.52, 1.08);
    const deskH = Math.round(75 * ppc);
    const deskW = Math.round((opts.widthCm || 148) * ppc);
    const topY = groundY - deskH;
    const g = sG({ 'data-arch-desk': '1' }, parent);

    if (opts.prePlacedChair) {
      const chX = cx + (opts.chairOffsetX || 0);
      const chSc = opts.chairScale || charScaleAt(groundY - 10, horizonY, 166);
      const cg = sG({ transform: `translate(${chX.toFixed(1)}, ${(groundY - 10).toFixed(1)}) scale(${chSc.toFixed(4)})` }, g);
      // Ergonomic swivel office chair present from 0.00s behind desk (Note #24)
      sEL(0, 2, 54, 9, 'rgba(8,17,38,0.18)', cg);
      sR(-54, -16, 108, 12, '#101C3B', 6, cg);
      sCI(-46, -2, 6, '#081126', cg);
      sCI( 46, -2, 6, '#081126', cg);
      sR(-8, -178, 16, 166, '#101C3B', 4, cg);
      sR(-62, -172, 124, 22, '#1D3161', 10, cg);
      sR(-58, -272, 116, 124, '#182952', 22, cg);
      sR(-48, -262, 96, 102, '#22386E', 16, cg);
    }

    sEL(cx, groundY + 1.5, deskW * 0.49, 5.2, 'rgba(8,17,38,0.16)', g);
    const topCol = opts.executive ? PAL.WALNUT_MID : PAL.OAK_LIGHT;
    const edgeCol = opts.executive ? PAL.WALNUT_DARK : PAL.OAK_DARK;
    const legCol = '#15254E';
    const legW = Math.max(8, Math.round(15 * propSc));
    const slabH = Math.max(10, Math.round(17 * propSc));
    sR(cx - deskW / 2 + 12 * propSc, topY + slabH - 2, legW, deskH - slabH + 2, legCol, 3, g);
    sR(cx + deskW / 2 - (12 * propSc + legW), topY + slabH - 2, legW, deskH - slabH + 2, legCol, 3, g);
    sR(cx - deskW / 2 + 24 * propSc, topY + slabH - 2, deskW - 48 * propSc, Math.round(deskH * 0.46), opts.executive ? '#1A2D59' : '#243B6E', 5, g);
    sR(cx - deskW / 2, topY, deskW, slabH, topCol, 6, g);
    sR(cx - deskW / 2, topY + slabH * 0.68, deskW, slabH * 0.32, edgeCol, 3, g);

    if (opts.laptop !== false) {
      const defOff = Math.round(86 * propSc);
      const lx = cx + (opts.laptopOffset !== undefined ? opts.laptopOffset : defOff);
      const lw = 74 * propSc, lh = 43 * propSc, baseH = 6 * propSc;
      sR(lx - lw * 0.54, topY - baseH, lw * 1.08, baseH, '#6E8198', 2.5, g);
      sPA(`M ${lx - lw * 0.46} ${topY - baseH} L ${lx - lw * 0.54} ${topY - baseH - lh} L ${lx + lw * 0.42} ${topY - baseH - lh} L ${lx + lw * 0.50} ${topY - baseH} Z`, '#15254E', g);
      sPA(`M ${lx - lw * 0.41} ${topY - baseH - 3} L ${lx - lw * 0.48} ${topY - baseH - lh + 4} L ${lx + lw * 0.37} ${topY - baseH - lh + 4} L ${lx + lw * 0.44} ${topY - baseH - 3} Z`, '#5CE1E6', g, { opacity: '0.86' });
    }
    if (opts.mug) {
      const mx = cx + (opts.mugOffset !== undefined ? opts.mugOffset : Math.round(-98 * propSc));
      const mw = 19 * propSc, mh = 21 * propSc;
      sR(mx - mw / 2, topY - mh, mw, mh, PAL.AMBER_WARM, 4, g);
      sR(mx + mw * 0.4, topY - mh * 0.78, 5.5 * propSc, 10 * propSc, PAL.AMBER_WARM, 3, g);
      sR(mx - mw * 0.4, topY - mh + 2, mw * 0.8, 3, '#FFF5DC', 1.5, g);
    }
    if (opts.calendar) {
      const kx = cx + (opts.calOffset !== undefined ? opts.calOffset : Math.round(-56 * propSc));
      const ch = 26 * propSc;
      sPA(`M ${kx - 17 * propSc} ${topY} L ${kx - 11 * propSc} ${topY - ch} L ${kx + 17 * propSc} ${topY - ch} L ${kx + 23 * propSc} ${topY} Z`, PAL.WHITE, g);
      sR(kx - 12 * propSc, topY - ch, 30 * propSc, 7 * propSc, PAL.TEAL_PRIMARY, 2, g);
    }
    if (opts.phone) {
      const px = cx + (opts.phoneOffset !== undefined ? opts.phoneOffset : Math.round(132 * propSc));
      const phoneCol = opts.phoneAlert ? PAL.CORAL_WARN : '#1F2855';
      sR(px - 17 * propSc, topY - 12 * propSc, 34 * propSc, 12 * propSc, '#0E1A38', 4, g);
      sR(px - 19 * propSc, topY - 17 * propSc, 38 * propSc, 7 * propSc, phoneCol, 3.5, g);
      if (opts.phoneAlert) {
        sCI(px, topY - 24 * propSc, 4.5, PAL.CORAL_WARN, g);
      }
    }
    return { g, topY, deskW, deskH };
  }

  // DIEGETIC FIXTURE A: Wall-Flush Glassboard (Mounted on Solid Wall / Ceiling Rods),
  // Desk-Stand Monitor, Wall-Mounted Plaque, or Printed Wooden Clipboard!
  function drawDiegeticWindow(parent, cx, cy, w, h, headerTitle, opts = {}) {
    const kind = opts.fixture || (
      /PAPAN|RENCANA|SIKLUS|KEPUTUSAN|KERANGKA|POLA|DISIPLIN|HASIL|KOMUNIKASI|TUGAS|PERTANYAAN/i.test(headerTitle)
        ? 'glassboard'
        : (/LEMBAR|FORMULIR/i.test(headerTitle) ? 'paper' : 'monitor')
    );

    const hdrCol = opts.hdrCol || PAL.NAVY_PRIMARY;
    const accent = opts.accent || PAL.TEAL_PRIMARY;
    const extraAttrs = { 'data-self-tf': '1', opacity: '0' };
    if (kind !== 'paper' && !opts.withDeskStand && opts.checkWindowOverlap !== false) {
      extraAttrs['data-wall-board'] = '1';
    }
    const g = sG(extraAttrs, parent);
    const hw = w / 2, hh = h / 2;

    if (kind === 'paper') {
      sR(-hw + 8, -hh + 10, w, h, 'rgba(54, 30, 10, 0.24)', 14, g);
      sR(-hw - 12, -hh - 14, w + 24, h + 28, '#8B592E', 18, g);
      sR(-hw, -hh, w, h, opts.bg || PAL.CREAM_PAPER, 10, g);
      sR(-92, -hh - 22, 184, 28, '#D9A441', 8, g);
      sR(-64, -hh - 28, 128, 12, '#F3C766', 5, g);
      sR(-hw + 24, -hh + 18, w - 48, 44, hdrCol, 8, g);
      sR(-hw + 24, -hh + 58, w - 48, 3.5, accent, 0, g);
      sTX(0, -hh + 46, headerTitle, opts.hdrSize || 15.8, PAL.WHITE, g, { weight: 700, allCaps: true });
    } else if (kind === 'glassboard') {
      // Architecturally Wall-Mounted Oak & Anodized Aluminum Glassboard (NO ugly hallway floor stilts!)
      if (opts.ceilingRods) {
        const rodTop = -cy - 40;
        const rx = Math.min(hw - 70, 220);
        sR(-rx - 4, rodTop, 8, Math.max(0, -hh - rodTop), '#38517D', 2, g);
        sR( rx - 4, rodTop, 8, Math.max(0, -hh - rodTop), '#38517D', 2, g);
        sR(-rx - 14, -hh - 12, 28, 10, '#1B2E52', 3, g);
        sR( rx - 14, -hh - 12, 28, 10, '#1B2E52', 3, g);
      }
      sR(-hw + 5, -hh + 9, w + 8, h + 8, 'rgba(8, 17, 38, 0.16)', 16, g);
      // Warm oak & brushed-aluminum architectural wall frame
      sR(-hw - 8, -hh - 8, w + 16, h + 16, PAL.OAK_MID, 16, g);
      sR(-hw - 3, -hh - 3, w + 6, h + 6, '#B8CAD8', 13, g);
      sR(-hw, -hh, w, h, opts.bg || '#F5FAFC', 11, g);
      sPA(`M ${-hw + 36} ${-hh} L ${-hw + 150} ${-hh} L ${-hw + 32} ${hh} L ${-hw} ${hh} L ${-hw} ${-hh + 56} Z`, 'rgba(255,255,255,0.42)', g);
      sR(-hw + 14, -hh + 12, w - 28, 42, hdrCol, 9, g);
      sR(-hw + 14, -hh + 50, w - 28, 3, accent, 0, g);
      sTX(0, -hh + 39, headerTitle, opts.hdrSize || 15.2, PAL.WHITE, g, { weight: 700 });
      [[-hw + 13, -hh + 9], [hw - 13, -hh + 9], [-hw + 13, hh - 9], [hw - 13, hh - 9]].forEach(([bx, by]) => {
        sCI(bx, by, 5.2, '#5E768E', g);
        sCI(bx, by, 2.3, '#EBF3F7', g);
      });
      // Marker ledge + dry-erase markers
      sR(-135, hh + 4, 270, 10, '#7991A8', 4, g);
      sR(-108, hh - 3, 44, 6.5, PAL.TEAL_PRIMARY, 3, g);
      sR(-52,  hh - 3, 44, 6.5, PAL.CORAL_WARN, 3, g);
      sR(4,    hh - 3, 44, 6.5, PAL.NAVY_PRIMARY, 3, g);
      sR(66,   hh - 6, 40, 9.5, '#364B63', 3, g);
    } else {
      // Widescreen Bezel Monitor / Wall LED Display (with Desk Stand OR Ceiling Drop-Rods!)
      if (opts.withDeskStand === true) {
        const standH = opts.standH || 58;
        sEL(0, hh + standH + 10, 132, 10, 'rgba(8, 17, 38, 0.24)', g);
        sR(-34, hh + 6, 68, standH, '#6E8299', 4, g);
        sR(-18, hh + 10, 36, standH - 8, '#859AB0', 3, g);
        sR(-118, hh + standH + 2, 236, 14, '#98ACC0', 6, g);
        sR(-118, hh + standH + 11, 236, 5, '#647991', 3, g);
      } else if (opts.ceilingRods !== false) {
        // Clean Architectural Ceiling Mount Drop-Rods (eliminates floating mid-air screens!)
        const rodTop = -cy - 40;
        const rx = Math.min(hw - 68, 185);
        sR(-rx - 4, rodTop, 8, Math.max(0, -hh - rodTop), '#24385E', 2, g);
        sR( rx - 4, rodTop, 8, Math.max(0, -hh - rodTop), '#24385E', 2, g);
        sR(-rx - 14, -hh - 14, 28, 10, '#0E1A38', 3, g);
        sR( rx - 14, -hh - 14, 28, 10, '#0E1A38', 3, g);
      }
      sR(-hw + 6, -hh + 10, w + 16, h + 16, 'rgba(8, 17, 38, 0.24)', 18, g);
      sR(-hw - 10, -hh - 10, w + 20, h + 24, '#0E1A38', 16, g);
      sR(-hw, -hh, w, h, opts.bg || '#F7FBFC', 8, g);
      sR(-hw, -hh, w, 46, hdrCol, 6, g);
      sR(-hw + 16, -hh + 12, 34, 22, accent, 6, g);
      sR(-hw + 22, -hh + 17, 22, 4, PAL.WHITE, 2, g);
      sR(-hw + 22, -hh + 24, 14, 4, PAL.WHITE, 2, g);
      sTX(10, -hh + 29, headerTitle, opts.hdrSize || 15.2, PAL.WHITE, g, { weight: 600 });
      sR(-hw, -hh + 44, w, 3, accent, 0, g);
      sCI(0, hh + 7, 3.2, PAL.CYAN_ELEC, g);
      if (opts.stickyNote) {
        sR(hw - 58, hh - 42, 54, 52, '#FFE17D', 4, g);
        sLN(`M ${hw - 48} ${hh - 24} L ${hw - 14} ${hh - 24}`, 'rgba(21,37,78,0.28)', 2.5, g);
        sLN(`M ${hw - 48} ${hh - 12} L ${hw - 20} ${hh - 12}`, 'rgba(21,37,78,0.28)', 2.5, g);
      }
    }

    const body = sG({}, g);
    return {
      el: g, body, cx, cy, w, h, hw, hh,
      pop(lt, t0, dur = 0.44) {
        const u = easeInOutCubic(clamp01((lt - t0) / dur));
        if (u <= 0.001) {
          g.setAttribute('opacity', '0');
          g.setAttribute('transform', `translate(${cx.toFixed(1)}, ${(cy + 12).toFixed(1)}) scale(0.95)`);
        } else {
          const sc = lerp(0.95, 1.0, u);
          const dy = lerp(12, 0, u);
          g.setAttribute('opacity', clamp01(u * 1.30).toFixed(3));
          g.setAttribute('transform', `translate(${cx.toFixed(1)}, ${(cy + dy).toFixed(1)}) scale(${sc.toFixed(4)})`);
        }
      }
    };
  }

  // DIEGETIC FIXTURE B: Overhead Physical Open Laptop on Oak Desk
  function drawTopDownOpenLaptop(parent, cx, screenCy, w, screenH, headerTitle, opts = {}) {
    const g = sG({ 'data-self-tf': '1', opacity: '0' }, parent);
    const hw = w / 2, shh = screenH / 2;
    const deckH = opts.deckH || 250;

    sR(-hw - 12, -shh - 12, w + 24, screenH + 20, '#0E1A38', 18, g);
    sR(-hw, -shh, w, screenH, opts.bg || PAL.WHITE, 8, g);
    sR(-hw, -shh, w, 44, opts.hdrCol || PAL.NAVY_PRIMARY, 6, g);
    sR(-hw, -shh + 42, w, 3, opts.accent || PAL.TEAL_PRIMARY, 0, g);
    sTX(0, -shh + 28, headerTitle, 15.2, PAL.WHITE, g, { weight: 600 });

    const deckTop = shh + 8;
    sR(-hw * 0.82, shh + 1, w * 0.82 * 2, 10, '#081126', 3, g);
    sPA(`M ${-hw - 10} ${deckTop} L ${hw + 10} ${deckTop} L ${hw + 42} ${deckTop + deckH} L ${-hw - 42} ${deckTop + deckH} Z`, '#BCCAD8', g);
    sPA(`M ${-hw - 42} ${deckTop + deckH} L ${hw + 42} ${deckTop + deckH} L ${hw + 36} ${deckTop + deckH + 10} L ${-hw - 36} ${deckTop + deckH + 10} Z`, '#8C9FB3', g);
    const kw = w * 0.84, kx0 = -kw / 2;
    sR(kx0, deckTop + 18, kw, 132, '#96A9BC', 8, g);
    for (let r = 0; r < 4; r++) {
      const cols = r === 3 ? 7 : 12;
      const cellW = (kw - 20) / cols;
      for (let c = 0; c < cols; c++) {
        sR(kx0 + 10 + c * cellW + 2, deckTop + 25 + r * 30, cellW - 5, 24, '#1B2D4F', 4, g);
      }
    }
    sR(-110, deckTop + 162, 220, 68, '#A7B8C9', 8, g);

    const body = sG({}, g);
    return {
      el: g, body, cx, cy: screenCy, w, h: screenH,
      pop(lt, t0, dur = 0.42) {
        const u = easeInOutCubic(clamp01((lt - t0) / dur));
        g.setAttribute('opacity', clamp01(u * 1.3).toFixed(3));
        g.setAttribute('transform', `translate(${cx.toFixed(1)}, ${(screenCy + (1 - u) * 10).toFixed(1)}) scale(${lerp(0.96, 1.0, u).toFixed(4)})`);
      }
    };
  }

  // DIEGETIC FIXTURE C: Ergonomically Proportioned 3/4 OTS Personal Office Desk on Tiled Floor (Zero AI-Slop!)
  //   - Realistic ~145 cm personal workstation (x = 304..1686) so character sits INSIDE the open kneehole (never straddling the left leg!)
  //   - Tabletop spans y = 722..854 with 3D beveled oak front lip (y = 854..872), subtle monitor bounce-glow, modesty panel, & steel legs on floor!
  function drawOtsDeskForeground(parent) {
    const g = sG({ 'data-bg-fixed': '1' }, parent);
    // Ground contact shadow under desk legs & knee-well on tiled floor
    sEL(995, 1046, 710, 16, 'rgba(8, 17, 38, 0.15)', g);
    // Under-desk navy modesty panel + steel desk legs (left leg at x=316, leaving x=346..1654 wide open for chair & knees!)
    sR(342, 870, 1312, 98, '#1A2E59', 6, g);
    sR(342, 870, 1312, 16, '#101E3D', 0, g);
    sR(314, 868, 26, 178, '#15254E', 4, g);
    sR(1656, 868, 26, 178, '#15254E', 4, g);
    sR(308, 1040, 38, 8, '#0B142B', 3, g);
    sR(1650, 1040, 38, 8, '#0B142B', 3, g);

    // Perspective Honey-Oak Tabletop (rear y=722 -> front y=854) + 3D Front Oak Lip (y=854..872)
    sPA('M 336 722 L 1656 722 L 1696 854 L 298 854 Z', PAL.OAK_MID, g);
    sPA('M 336 722 L 1656 722 L 1660 732 L 332 732 Z', PAL.OAK_LIGHT, g);
    sPA('M 298 850 L 1696 850 L 1696 856 L 298 856 Z', '#ECC596', g, { opacity: '0.65' });
    sPA('M 298 854 L 1696 854 L 1692 872 L 302 872 Z', PAL.OAK_DARK, g);

    // Ergonomic Desk Mat directly in front of Rani's 3/4 seated body (angled -4.5° orthogonal to her gaze toward monitor!)
    sPA('M 462 758 L 762 746 L 776 820 L 452 830 Z', 'rgba(19, 36, 72, 0.22)', g);

    // Working Account Reference Sheet + Pen positioned naturally between mouse zone & monitor stand
    sPA('M 818 774 L 944 770 L 954 822 L 812 826 Z', '#DCE7F2', g);
    sPA('M 822 771 L 948 767 L 958 819 L 816 823 Z', PAL.WHITE, g);
    sR(830, 777, 54, 6, PAL.TEAL_PRIMARY, 2, g, { opacity: '0.85' });
    sLN('M 830 792 L 934 789', '#B6C7D8', 2.0, g);
    sLN('M 830 803 L 922 800', '#B6C7D8', 2.0, g);
    sLN('M 830 813 L 896 811', '#C8D6E4', 2.0, g);
    sLN('M 968 780 L 978 818', PAL.NAVY_PRIMARY, 3.6, g);

    // Crisp desk accessories on right side of tabletop: bound navy notebook + steaming ceramic mug
    sPA('M 1436 784 L 1548 784 L 1560 832 L 1426 832 Z', '#1D3566', g);
    sPA('M 1442 787 L 1544 787 L 1554 827 L 1433 827 Z', PAL.CREAM_PAPER, g);
    sLN('M 1452 800 L 1532 800', '#9FB5C7', 2.0, g);
    sLN('M 1449 813 L 1518 813', '#9FB5C7', 2.0, g);
    // Warm ceramic mug on coaster
    sEL(1612, 800, 23, 6.2, '#8C5828', g);
    sR(1593, 758, 36, 40, PAL.AMBER_WARM, 8, g);
    sR(1626, 767, 10.5, 19, PAL.AMBER_WARM, 5, g);
    sR(1598, 762, 26, 4.2, '#FFF5DC', 2.0, g);
    sPA('M 1605 751 C 1602 742 1609 737 1606 730 C 1611 737 1606 743 1609 751 Z', PAL.WHITE, g, { opacity: '0.50' });
    sPA('M 1617 753 C 1614 745 1620 740 1618 733 C 1623 740 1618 746 1620 753 Z', PAL.WHITE, g, { opacity: '0.40' });
    return g;
  }

  function drawStoryBubble(parent, cx, cy, line1, line2 = '', tailDir = 'downLeft', opts = {}) {
    const fs1 = opts.fs1 || 15;
    const fs2 = opts.fs2 || 13.2;
    const w = Math.max(opts.w || 240, Math.ceil(Math.max(line1.length * fs1 * 0.62, line2.length * fs2 * 0.60) + 56));
    const h = opts.h || (line2 ? 70 : 50);
    const hw = w / 2, hh = h / 2;
    const bg = opts.bg || PAL.WHITE;
    const c1 = opts.col1 || PAL.NAVY_PRIMARY;
    const c2 = opts.col2 || PAL.TEAL_PRIMARY;

    const g = sG({ 'data-self-tf': '1', opacity: '0' }, parent);
    sR(-hw + 4, -hh + 6, w, h, 'rgba(8, 17, 38, 0.22)', hh, g);
    if (opts.isThought) {
      const tx = tailDir === 'downRight' ? 34 : -34;
      sCI(tx, hh + 8, 6.5, bg, g);
      sCI(tx + (tailDir === 'downRight' ? 10 : -10), hh + 19, 4.0, bg, g);
    } else if (tailDir === 'downRight') {
      sPA(`M 26 ${hh - 3} C 32 ${hh + 10} 44 ${hh + 15} 54 ${hh + 16} C 38 ${hh + 11} 22 ${hh + 5} 10 ${hh - 3} Z`, bg, g);
    } else if (tailDir !== 'none') {
      sPA(`M -26 ${hh - 3} C -32 ${hh + 10} -44 ${hh + 15} -54 ${hh + 16} C -38 ${hh + 11} -22 ${hh + 5} -10 ${hh - 3} Z`, bg, g);
    }
    sR(-hw, -hh, w, h, bg, hh, g);
    sCI(-hw + 22, line2 ? -8 : 0, 5.2, opts.dotCol || c2, g);
    if (line2) {
      sTX(6, -6, line1, fs1, c1, g, { weight: 600 });
      sTX(6, 16, line2, fs2, c2, g, { weight: 600 });
    } else {
      sTX(6, 5, line1, fs1, c1, g, { weight: 600 });
    }

    return {
      el: g, cx, cy, w, h,
      show(lt, tIn, tOut = null) {
        const uIn = easeInOutCubic(clamp01((lt - tIn) / 0.38));
        const uOut = tOut !== null ? easeInOutCubic(clamp01((lt - tOut) / 0.32)) : 0;
        const op = uIn * (1 - uOut);
        if (op <= 0.005) {
          g.setAttribute('opacity', '0');
          return;
        }
        const sc = lerp(0.92, 1.0, uIn) * lerp(1.0, 0.94, uOut);
        const dy = (1 - uIn) * 12 - uOut * 8;
        g.setAttribute('opacity', op.toFixed(3));
        g.setAttribute('transform', `translate(${cx.toFixed(1)}, ${(cy + dy).toFixed(1)}) scale(${sc.toFixed(4)})`);
      }
    };
  }

  function drawContextPill(parent, cx, cy, textStr, opts = {}) {
    const fs = opts.size || 18;
    const badge = opts.badge || null;
    const padX = 26;
    const extraW = badge ? 34 : 0;
    const w = opts.w || Math.max(132, Math.ceil(textStr.length * fs * 0.62 + padX * 2 + extraW));
    const h = opts.h || Math.round(fs * 2.25);
    const hw = w / 2, hh = h / 2;
    const bg = opts.bg || PAL.NAVY_PRIMARY;
    const fg = opts.fg || PAL.WHITE;

    const g = sG({ 'data-self-tf': '1', opacity: '0' }, parent);
    sR(-hw + 3, -hh + 6, w, h, 'rgba(8, 17, 38, 0.28)', hh, g);
    if (opts.haloRing) {
      sR(-hw - 3.5, -hh - 3.5, w + 7, h + 7, opts.haloCol || PAL.WHITE, hh + 3.5, g, { opacity: '0.94' });
    }
    sR(-hw, -hh, w, h, bg, hh, g);

    if (badge === 'check') {
      sCI(hw - 23, 0, 12.5, PAL.MINT_OK, g);
      sPA(`M ${hw - 29} 0 L ${hw - 24.5} 4.5 L ${hw - 16.5} -4.5 L ${hw - 18.5} -6.5 L ${hw - 24.5} 0.5 L ${hw - 27} -2 Z`, PAL.NAVY_DARKEST, g);
    } else if (badge === 'cross') {
      sCI(hw - 23, 0, 12.5, PAL.CORAL_WARN, g);
      sPA(`M ${hw - 28} -5 L ${hw - 26} -7 L ${hw - 18} 5 L ${hw - 20} 7 Z M ${hw - 18} -5 L ${hw - 26} 7 L ${hw - 28} 5 L ${hw - 20} -7 Z`, PAL.WHITE, g);
    }
    sTX(badge ? -14 : 0, Math.round(fs * 0.34), textStr, fs, fg, g, { weight: 600, allCaps: !!opts.allCaps });

    return {
      el: g, cx, cy, w, h,
      show(lt, tIn, tOut = null) {
        const uIn = easeInOutCubic(clamp01((lt - tIn) / 0.42));
        const uOut = tOut !== null ? easeInOutCubic(clamp01((lt - tOut) / 0.32)) : 0;
        const op = uIn * (1 - uOut);
        if (op <= 0.005) {
          g.setAttribute('opacity', '0');
          return;
        }
        const sc = lerp(0.93, 1.0, uIn) * lerp(1.0, 0.95, uOut);
        const dy = (1 - uIn) * 14 - uOut * 8;
        g.setAttribute('opacity', op.toFixed(3));
        g.setAttribute('transform', `translate(${cx.toFixed(1)}, ${(cy + dy).toFixed(1)}) scale(${sc.toFixed(4)})`);
      }
    };
  }

  function evalCam(kfs, lt) {
    if (!kfs || !kfs.length) return { cx: 960, cy: 540, z: 1.0 };
    if (lt <= kfs[0][0]) return { cx: kfs[0][1], cy: kfs[0][2], z: kfs[0][3] };
    const last = kfs[kfs.length - 1];
    if (lt >= last[0]) return { cx: last[1], cy: last[2], z: last[3] };
    for (let i = 0; i < kfs.length - 1; i++) {
      const a = kfs[i], b = kfs[i + 1];
      if (lt >= a[0] && lt <= b[0]) {
        const u = easeInOutCubic(clamp01((lt - a[0]) / Math.max(0.01, b[0] - a[0])));
        return { cx: lerp(a[1], b[1], u), cy: lerp(a[2], b[2], u), z: lerp(a[3], b[3], u) };
      }
    }
    return { cx: last[1], cy: last[2], z: last[3] };
  }

  function applyActCam(actEl, kfs, lt) {
    const cm = evalCam(kfs, lt);
    const tx = 960 - cm.cx * cm.z;
    const ty = 540 - cm.cy * cm.z;
    actEl.setAttribute('transform', `translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) scale(${cm.z.toFixed(5)})`);
    return cm;
  }

  let ACTIVE_BUILD_CTX = null;

  function drawStepBadge(uiParent, stepNum, totalSteps, stepTitle) {
    const host = ACTIVE_BUILD_CTX ? ACTIVE_BUILD_CTX.hudG : uiParent;
    const g = sG({ transform: 'translate(56, 48)', 'data-bg-fixed': '1', 'data-step-badge': '1' }, host);
    const w = Math.max(240, Math.ceil(stepTitle.length * 9.6 + 118));
    sR(0, -22, w, 44, 'rgba(14, 26, 56, 0.94)', 22, g);
    sR(6, -16, 76, 32, PAL.TEAL_PRIMARY, 16, g);
    sTX(44, 5, `${stepNum} / ${totalSteps}`, 13.5, PAL.CYAN_ELEC, g, { weight: 700 });
    sTX(96, 5, stepTitle, 14.5, PAL.WHITE, g, { anchor: 'start', weight: 600 });
    if (ACTIVE_BUILD_CTX) {
      ACTIVE_BUILD_CTX.badges.push({ el: g, sourceParent: uiParent });
    }
    return g;
  }

  // ===========================================================================
  // 9. REALISTIC 3/4-REAR ERGONOMIC OTS WORKSTATION RIG (True 3/4 Seated Alignment +
  //    Eye-Line Match to Monitor + Keyboard in Front of Chest + Plump 1-Curve Chibi
  //    Sleeves Matching Official SOGTM Character Sheet — ZERO Long Skinny Pipe Arms!)
  // ===========================================================================
  let __otsUid = 0;
  function drawOtsShoulder(fgParent, defs, side = 'left', role = 'rani', opts = {}) {
    const prof = CAST_PROFILES[role] || CAST_PROFILES.rani;
    const isLeft = side !== 'right';
    const dir = isLeft ? 1 : -1;
    const uid = 'otsAct_' + (++__otsUid);

    let blurNode = null;
    if (defs) {
      const flt = sN('filter', { id: uid + '_flt', x: '-15%', y: '-15%', width: '130%', height: '130%', 'color-interpolation-filters': 'sRGB' }, defs);
      blurNode = sN('feGaussianBlur', { stdDeviation: '0.35' }, flt);
    }

    const g = sG({
      filter: blurNode ? `url(#${uid}_flt)` : undefined,
      opacity: '0.99',
      'data-bg-fixed': '1'
    }, fgParent);

    // 1) Ergonomic 3/4 Seated Position INSIDE the Desk Kneehole (chairSeatX = 488, angled ~30° toward monitor!)
    //    - Keyboard sits DIRECTLY IN FRONT OF RANI'S CHEST (left part naturally behind her 3/4 torso, right keys visible!)
    //    - Mousepad & White Mouse sit IMMEDIATELY beside keyboard (~114px foreshortened reach = exact plump chibi sleeve!)
    const chairSeatX = opts.seatX !== undefined ? opts.seatX : (isLeft ? 488 : (1920 - 488));
    const kbX0 = isLeft ? (chairSeatX - 12) : (chairSeatX - 162);
    const kbTiltTf = isLeft ? `rotate(-4.5, ${kbX0 + 88}, 786)` : `rotate(4.5, ${kbX0 + 88}, 786)`;
    const kbG = sG({ transform: kbTiltTf }, g);
    // Compact Keyboard (174x40px) directly in front of chest so right half of keys is crisply visible!
    sPA(`M ${kbX0 + 5} 769 L ${kbX0 + 176} 769 L ${kbX0 + 184} 807 L ${kbX0 - 4} 807 Z`, 'rgba(8,17,38,0.22)', kbG);
    sPA(`M ${kbX0 + 2} 764 L ${kbX0 + 173} 764 L ${kbX0 + 181} 802 L ${kbX0 - 7} 802 Z`, '#E3ECF4', kbG);
    sPA(`M ${kbX0 - 7} 799 L ${kbX0 + 181} 799 L ${kbX0 + 178} 806 L ${kbX0 - 4} 806 Z`, '#AEBFD1', kbG);
    const keyBeds = [];
    for (let r = 0; r < 3; r++) {
      const ky = 770 + r * 9.8;
      for (let c = 0; c < 9; c++) {
        const kx = kbX0 + 4 - r * 1.1 + c * 18.6;
        const kw = (r === 2 && c >= 3 && c <= 5) ? 17.5 : 14.6;
        const kr = sR(kx, ky, kw, 6.8, '#2B4268', 2.0, kbG);
        keyBeds.push(kr);
      }
    }

    // Ergonomic Mouse Pad (80x46px) immediately beside keyboard + Crisp White Wireless Mouse (28x40px)!
    const mpX = isLeft ? (kbX0 + 188) : (kbX0 - 92);
    const mpG = sG({ transform: isLeft ? `rotate(-4.5, ${mpX + 40}, 788)` : `rotate(4.5, ${mpX + 40}, 788)` }, g);
    sPA(`M ${mpX} 764 L ${mpX + 80} 764 L ${mpX + 86} 810 L ${mpX - 5} 810 Z`, '#15254E', mpG, { opacity: '0.90' });
    const mouseBaseX = isLeft ? (mpX + 40) : (mpX + 40);
    const mouseBaseY = 786;
    const mouseG = sG({ transform: `translate(${mouseBaseX}, ${mouseBaseY}) rotate(${isLeft ? -4.5 : 4.5})` }, g);
    sEL(1.4, 3.4, 15.6, 21.2, 'rgba(8,17,38,0.30)', mouseG);
    sEL(0, 1.6, 14.6, 20.2, '#9FB4C8', mouseG);
    sEL(0, 0, 13.8, 19.4, '#EEF5FB', mouseG);
    sPA('M -13.2 -2 C -13.2 -14.8 13.2 -14.8 13.2 -2 L 12.4 2 L -12.4 2 Z', '#FDFEFE', mouseG);
    sLN('M -12.4 -3 L 12.4 -3', '#B8C9DA', 1.4, mouseG);
    sLN('M 0 -18.5 L 0 -3', '#C5D5E4', 1.3, mouseG);
    sR(-2.2, -16.8, 4.4, 9.8, PAL.TEAL_PRIMARY, 2.2, mouseG);
    const clickGlowEl = sCI(0, -12.0, 10.5, PAL.CYAN_ELEC, mouseG, { opacity: '0' });

    // 2) Authentic 3/4-Rear Swivel Chair Base, Seat Cushion & Seated Trousers Angled Toward Monitor!
    const chairUnderG = sG({}, g);
    sEL(chairSeatX - 6 * dir, 1058, 114, 14, 'rgba(8, 17, 38, 0.20)', chairUnderG);
    // Seated navy legs/shoes angled forward-right under the desk knee-well toward monitor
    sR(chairSeatX + dir * 58, 936, 38, 96, prof.pantsFar, 16, chairUnderG);
    sR(chairSeatX + dir * 24, 942, 40, 96, prof.pantsNear, 16, chairUnderG);
    sEL(chairSeatX + dir * 84, 1034, 27, 10.5, prof.shoe, chairUnderG);
    sEL(chairSeatX + dir * 52, 1040, 28, 10.5, prof.shoe, chairUnderG);
    // Seated thighs resting across the swivel seat cushion toward the desk
    sPA(
      `M ${chairSeatX - dir * 74} 902 L ${chairSeatX + dir * 88} 894 C ${chairSeatX + dir * 106} 896 ${chairSeatX + dir * 108} 932 ${chairSeatX + dir * 82} 936 L ${chairSeatX - dir * 74} 936 Z`,
      prof.pantsNear,
      chairUnderG
    );
    // 5-Star Swivel Base + Pneumatic Cylinder + Caster Wheels ON Tiled Floor
    sR(chairSeatX - dir * 20 - 11, 946, 22, 94, '#0E1A38', 5, chairUnderG);
    sPA(`M ${chairSeatX - dir * 16} 1028 L ${chairSeatX - dir * 102} 1048 L ${chairSeatX - dir * 98} 1056 L ${chairSeatX - dir * 12} 1038 Z`, '#15254E', chairUnderG);
    sPA(`M ${chairSeatX - dir * 8} 1028 L ${chairSeatX + dir * 78} 1048 L ${chairSeatX + dir * 74} 1056 L ${chairSeatX - dir * 12} 1038 Z`, '#15254E', chairUnderG);
    sR(chairSeatX - dir * 20 - 9, 1030, 18, 24, '#101D3D', 4, chairUnderG);
    sCI(chairSeatX - dir * 100, 1058, 8.2, '#081126', chairUnderG);
    sCI(chairSeatX - dir * 11,  1060, 8.2, '#081126', chairUnderG);
    sCI(chairSeatX + dir * 76,  1058, 8.2, '#081126', chairUnderG);
    // Cushioned Swivel Seat Pad supporting Rani's hips
    sR(chairSeatX - 110, 922, 220, 28, '#101E3E', 14, chairUnderG);
    sR(chairSeatX - 106, 920, 212, 19, '#1E3568', 11, chairUnderG);

    // 3) Plump 1-Curve Seamless Chibi Arms (Matching Official Character Sheet #2 — ZERO Skinny Tubes, ZERO White Wrist Stick!)
    const armsBehindTorsoG = sG({}, g);
    const torsoRigG = sG({}, g);
    const armsFrontG = sG({}, g);
    const headRigG = sG({}, g);
    const chairBackFgG = sG({}, g);

    function buildOtsChibiArm(host, slvCol, isRightHand) {
      const ag = sG({}, host);
      const shadowP = sPA('', 'rgba(8,17,38,0.18)', ag);
      const handG   = sG({}, ag);
      // Draw hand BEFORE or AFTER sleeve? Hand emerges from inside sleeve cuff, so drawing handG first + sleeveP with rounded cuff overlapping wrist base gives 100% seamless chibi cuff-over-hand join with ZERO exposed wrist stick!
      if (isRightHand) {
        // Cute compact rounded Chibi Hand (32x36px) cupping the 28x39px white mouse naturally!
        sEL(1, 3.2, 17.5, 15.0, 'rgba(14,26,56,0.22)', handG);
        // Subtle chibi thumb hugging left side of mouse
        sEL(-14.2, -1.5, 5.4, 9.2, '#A6B9CD', handG, { transform: 'rotate(-22, -14.2, -1.5)' });
        sEL(-13.4, -1.5, 4.6, 8.4, PAL.WHITE, handG, { transform: 'rotate(-22, -13.4, -1.5)' });
        // Rounded chibi mitten-palm + gentle two-finger tip contour resting on mouse buttons
        sPA('M -14.5 4 C -15.5 -12 -9.5 -19 0 -19 C 9.5 -19 15.2 -12 14.5 4 C 14.0 13 8.0 16.5 0 16.5 C -8.0 16.5 -14.0 13 -14.5 4 Z', '#B4C5D6', handG);
        sPA('M -13.4 3.5 C -14.2 -11 -8.6 -17.5 0 -17.5 C 8.6 -17.5 13.8 -11 13.4 3.5 C 12.8 11.8 7.4 15.0 0 15.0 C -7.4 15.0 -12.8 11.8 -13.4 3.5 Z', PAL.WHITE, handG);
        sLN('M 0 -17.0 L 0 -7.5', '#CFDCE8', 1.4, handG);
      } else {
        // Compact left chibi hand tucked forward onto left half of keyboard
        sEL(0, 1.5, 14.5, 12.5, '#B4C5D6', handG);
        sEL(0, 0.5, 13.5, 11.5, PAL.WHITE, handG);
      }
      // Single continuous plump 1-curve Bezier chibi sleeve (diameter ~53px at shoulder -> ~41px at cuff, 0% sharp elbow V-kink!)
      const sleeveP = sPA('', slvCol, ag);
      return { ag, shadowP, sleeveP, handG, isMouseGrip: isRightHand };
    }

    const armNear = buildOtsChibiArm(armsBehindTorsoG, prof.jacketB, false);
    const armFar  = buildOtsChibiArm(armsFrontG, prof.jacketA, true);

    // 4) 3/4-Angled Seated Teal Cardigan Torso (Turned ~28° Toward Monitor — Right Collar Peek + Proportional Chibi Width!)
    if (!prof.hijab) {
      // Subtle white inner blouse collar + V-placket glimpse on front-right side confirming 3/4 turn toward screen!
      sPA(`M ${chairSeatX - 8 * dir} 692 L ${chairSeatX + 30 * dir} 692 L ${chairSeatX + 44 * dir} 744 L ${chairSeatX - 10 * dir} 732 Z`, PAL.WHITE, torsoRigG);
    }
    sPA(
      `M ${chairSeatX - 96} 920 C ${chairSeatX - 102} 830 ${chairSeatX - 84} 744 ${chairSeatX - 24} 718 Q ${chairSeatX + 12 * dir} 708 ${chairSeatX + 48 * dir} 720 C ${chairSeatX + 96} 738 ${chairSeatX + 102} 822 ${chairSeatX + 92} 920 Q ${chairSeatX} 932 ${chairSeatX - 96} 920 Z`,
      prof.jacketB,
      torsoRigG
    );
    sPA(
      `M ${chairSeatX - 66} 918 C ${chairSeatX - 70} 838 ${chairSeatX - 48} 756 ${chairSeatX + 18 * dir} 746 C ${chairSeatX + 76} 752 ${chairSeatX + 86} 834 ${chairSeatX + 78} 918 Q ${chairSeatX + 6 * dir} 928 ${chairSeatX - 66} 918 Z`,
      prof.jacketA,
      torsoRigG,
      { opacity: '0.74' }
    );
    if (!prof.hijab) {
      sPA(`M ${chairSeatX - 22 * dir} 717 Q ${chairSeatX + 14 * dir} 708 ${chairSeatX + 46 * dir} 720 L ${chairSeatX + 42 * dir} 729 Q ${chairSeatX + 14 * dir} 718 ${chairSeatX - 18 * dir} 727 Z`, PAL.WHITE, torsoRigG, { opacity: '0.94' });
    }
    sEL(chairSeatX + 6 * dir, 734, 82, 10, 'rgba(8, 17, 38, 0.20)', torsoRigG);

    // 5) Foreground 3/4-Rear Ergonomic Chair Backrest + Spine Post + Left T-Armrest (Angled ~28° Behind Rani's Back!)
    const backShiftX = -18 * dir;
    sR(chairSeatX + backShiftX - dir * 96, 856, 13, 72, '#0E1A38', 5, chairBackFgG);
    sR(chairSeatX + backShiftX - dir * 106, 850, 34, 11, '#1D3568', 5.5, chairBackFgG);
    sR(chairSeatX + backShiftX + dir * 96,  862, 12, 64, '#0E1A38', 5, chairBackFgG);
    sR(chairSeatX + backShiftX + dir * 86,  856, 32, 11, '#1D3568', 5.5, chairBackFgG);
    sEL(chairSeatX + backShiftX, 868, 84, 58, 'rgba(8,17,38,0.20)', chairBackFgG);
    sR(chairSeatX + backShiftX - 78, 808, 156, 110, '#122246', 30, chairBackFgG);
    sR(chairSeatX + backShiftX - 68, 818, 136, 90, '#1F376B', 24, chairBackFgG);
    sLN(`M ${chairSeatX + backShiftX - 44} 834 L ${chairSeatX + backShiftX + 44} 834`, 'rgba(92,225,230,0.22)', 2.2, chairBackFgG);
    sR(chairSeatX + backShiftX - 12, 866, 24, 84, '#0B142B', 7, chairBackFgG);
    sCI(chairSeatX + backShiftX, 878, 5.2, '#27437D', chairBackFgG);

    // 6) Official SOGTM Character Sheet #2 3/4-Rear Chibi Bob Head (Unbroken Rounded Bob Dome + Cheek, Eye & Glasses Looking at Screen!)
    const headPivotX = chairSeatX + dir * 10;
    const headPivotY = 688;
    if (!prof.hijab) {
      // Rounded 3/4 white chibi cheek rising to y=572 so side eye & glasses contrast crisply against her white cheek (never blending into dark wall!)
      sPA(
        `M ${headPivotX + dir * 44} 570 C ${headPivotX + dir * 98} 572 ${headPivotX + dir * 106} 612 ${headPivotX + dir * 98} 652 C ${headPivotX + dir * 90} 682 ${headPivotX + dir * 64} 696 ${headPivotX + dir * 34} 692 Z`,
        PAL.WHITE,
        headRigG
      );
      sEL(headPivotX + dir * 88, 634, 6.8, 4.2, '#FFD6DF', headRigG, { opacity: '0.50' });
      // Side eye + white glint looking right at the monitor center!
      sEL(headPivotX + dir * 92, 604, 3.8, 6.8, '#1F2855', headRigG);
      sCI(headPivotX + dir * 93.4, 601.5, 1.5, PAL.WHITE, headRigG);
      if (prof.glasses) {
        sR(headPivotX + dir * 68, 601, 22, 4.2, prof.glasses, 2.0, headRigG, { transform: `rotate(${dir * -5}, ${headPivotX + dir * 78}, 603)` });
        sPA(filledFrameRectD(headPivotX + dir * (isLeft ? 86 : -100), 593, 14, 19, 4.5, 2.5), prof.glasses, headRigG, { 'fill-rule': 'evenodd' });
      }
      // Smooth, unbroken 3/4-rear rounded bob dome sweeping gently behind cheek & glasses!
      sPA(
        `M ${headPivotX - dir * 4} 466 C ${headPivotX - dir * 38} 462 ${headPivotX - dir * 92} 478 ${headPivotX - dir * 116} 534 C ${headPivotX - dir * 133} 578 ${headPivotX - dir * 135} 650 ${headPivotX - dir * 124} 712 C ${headPivotX - dir * 120} 724 ${headPivotX - dir * 102} 731 ${headPivotX - dir * 76} 733 C ${headPivotX - dir * 18} 737 ${headPivotX + dir * 32} 732 ${headPivotX + dir * 66} 720 C ${headPivotX + dir * 80} 714 ${headPivotX + dir * 84} 702 ${headPivotX + dir * 82} 682 C ${headPivotX + dir * 78} 642 ${headPivotX + dir * 76} 598 ${headPivotX + dir * 84} 576 C ${headPivotX + dir * 94} 576 ${headPivotX + dir * 101} 578 ${headPivotX + dir * 104} 580 C ${headPivotX + dir * 104} 548 ${headPivotX + dir * 94} 516 ${headPivotX + dir * 76} 494 C ${headPivotX + dir * 54} 470 ${headPivotX + dir * 20} 462 ${headPivotX - dir * 4} 466 Z`,
        prof.hair,
        headRigG
      );
      sPA(`M ${headPivotX - 64} 492 C ${headPivotX - 24} 474 ${headPivotX + 22} 474 ${headPivotX + 58} 492 C ${headPivotX + 22} 483 ${headPivotX - 24} 483 ${headPivotX - 64} 492 Z`, PAL.CYAN_ELEC, headRigG, { opacity: '0.18' });
    } else {
      sPA(`M ${headPivotX} 468 C ${headPivotX - 82} 468 ${headPivotX - 120} 538 ${headPivotX - 122} 660 C ${headPivotX - 123} 722 ${headPivotX - 98} 752 ${headPivotX} 762 C ${headPivotX + 98} 752 ${headPivotX + 120} 722 ${headPivotX + 118} 660 C ${headPivotX + 116} 538 ${headPivotX + 80} 468 ${headPivotX} 468 Z`, prof.hijabShade, headRigG);
    }

    // Pose 1-Curve Plump Chibi Sleeve + Crisp Visible Rounded Chibi Hand Cupping Mouse!
    function poseOtsChibiArm(rig, shX, shY, handX, handY, ctrlOffX, ctrlOffY, rSh, rCuff, handAng) {
      let dx = handX - shX, dy = handY - shY;
      const dLen = Math.max(1, Math.hypot(dx, dy));
      const ux = dx / dLen, uy = dy / dLen;
      // Pull rounded sleeve cuff 22px back along arm vector so the cute white chibi hand is 100% visible cupping the mouse (with 0% exposed wrist stick)!
      const cuffX = handX - ux * 22;
      const cuffY = handY - uy * 22;
      const ctrlX = (shX + cuffX) * 0.5 + ctrlOffX;
      const ctrlY = (shY + cuffY) * 0.5 + ctrlOffY;

      rig.shadowP.setAttribute('d', filledQuadRibbonD(shX + 3, shY + 6, ctrlX + 3, ctrlY + 7, cuffX + 3, cuffY + 6, rSh * 0.92, rCuff * 0.90, 10));
      rig.sleeveP.setAttribute('d', filledQuadRibbonD(shX, shY, ctrlX, ctrlY, cuffX, cuffY, rSh, rCuff, 12));
      rig.handG.setAttribute('transform', `translate(${handX.toFixed(1)}, ${handY.toFixed(1)}) rotate(${handAng.toFixed(1)})`);
    }

    function updateWork(tSec = 0, actOpts = {}) {
      const brY = Math.sin(tSec * 2.0) * 1.6;
      const swayX = Math.cos(tSec * 1.2) * 1.4 + 1.5 * dir;
      torsoRigG.setAttribute('transform', `translate(${swayX.toFixed(1)}, ${brY.toFixed(1)})`);
      chairBackFgG.setAttribute('transform', `translate(${(swayX * 0.35).toFixed(1)}, ${(brY * 0.25).toFixed(1)})`);

      // Subtle eye-line reading scan toward the monitor screen!
      const scanX = Math.sin(tSec * 0.95) * 3.2;
      const headPanX = swayX * 1.1 + scanX + 2.0 * dir;
      const headNodY = brY * 0.8 + Math.sin(tSec * 3.6) * 1.5;
      const headRot = -2.4 * dir + Math.sin(tSec * 1.1) * 1.2;
      headRigG.setAttribute('transform', `translate(${headPanX.toFixed(1)}, ${headNodY.toFixed(1)}) rotate(${headRot.toFixed(2)}, ${headPivotX}, ${headPivotY})`);

      // Left Chibi Arm: short, plump sleeve tucked forward onto the keyboard in front of Rani's chest!
      const shLX = chairSeatX - dir * 56 + swayX;
      const shLY = 752 + brY;
      const tgtLX = kbX0 + (isLeft ? 58 : 116) + Math.sin(tSec * 5.2) * 4.5;
      const tgtLY = 784 + Math.cos(tSec * 6.4) * 2.0;
      poseOtsChibiArm(armNear, shLX, shLY, tgtLX, tgtLY, -8 * dir, 14, 25.0, 20.0, dir * 16);

      // Right Chibi Arm: short (~128px), plump (54px->41px wide) 1-curve chibi sleeve with white chibi palm cupping rear-center of white mouse so front buttons & teal scroll wheel peek cleanly!
      const shRX = chairSeatX + dir * 64 + swayX;
      const shRY = 744 + brY;
      const msMoveX = Math.sin(tSec * 2.4) * 4.2;
      const msMoveY = Math.cos(tSec * 1.9) * 2.6;
      const curMouseX = mouseBaseX + msMoveX;
      const curMouseY = mouseBaseY + msMoveY;
      poseOtsChibiArm(armFar, shRX, shRY, curMouseX - dir * 3.5, curMouseY + 8.5, -10 * dir, 21, 27.0, 20.5, isLeft ? -4.5 : 4.5);

      mouseG.setAttribute('transform', `translate(${curMouseX.toFixed(1)}, ${curMouseY.toFixed(1)}) rotate(${isLeft ? -4.5 : 4.5})`);
      const clickPulse = Math.max(0, Math.sin(tSec * 5.2));
      clickGlowEl.setAttribute('opacity', (clickPulse > 0.72 ? (clickPulse - 0.72) * 1.25 : 0).toFixed(2));

      // Subtle live key-press highlight on keyboard
      const activeKeyIdx = Math.floor(Math.abs(Math.sin(tSec * 6.8)) * 16) % keyBeds.length;
      for (let ki = 0; ki < keyBeds.length; ki++) {
        keyBeds[ki].setAttribute('fill', ki === activeKeyIdx ? PAL.TEAL_BRIGHT : '#2B4268');
      }
    }

    updateWork(0);

    return {
      el: g,
      breathe(tSec, actOpts = {}) { updateWork(tSec, actOpts); },
      work(tSec, actOpts = {}) { updateWork(tSec, actOpts); },
      setRackBlur(stdDev = 0.35) {
        if (blurNode) blurNode.setAttribute('stdDeviation', Math.max(0, stdDev).toFixed(2));
      }
    };
  }

  // Natural 90° Overhead Chibi Seated Desk Actor + Short Slim 2-Bone IK Arms & Petite Hands (Notes #21 & #23!)
  function ensureTopDownSeatedActor(parent, sleeveCol = '#24919E') {
    if (parent.__topDownActor) return parent.__topDownActor;

    const rootG = sG({ 'data-is-char': '1' }, parent);
    const chairAndTorsoG = sG({}, rootG);
    const autoLeftArmG = sG({}, rootG);
    const activeArmsG = sG({}, rootG);
    const crownHeadG = sG({}, rootG);

    // Compact Swivel Chair on Office Floor + Proportional Chibi Shoulders (width = 270px = ±135px, seated OUTSIDE desk!)
    sEL(0, 62, 146, 36, 'rgba(8,17,38,0.16)', chairAndTorsoG);
    // Subtle swivel chair seat cushion + 2 rear caster wheels on floor + curved dark-navy backrest
    sCI(-96, 86, 8.5, '#0B142B', chairAndTorsoG);
    sCI( 96, 86, 8.5, '#0B142B', chairAndTorsoG);
    sEL(0, 26, 136, 46, '#1D3366', chairAndTorsoG);
    sPA('M -154 46 C -104 74 104 74 154 46 L 144 84 C 94 108 -94 108 -144 84 Z', '#101E3E', chairAndTorsoG);
    sPA('M -140 50 C -94 74 94 74 140 50 L 132 76 C 86 96 -86 96 -132 76 Z', '#1B3163', chairAndTorsoG);
    sEL(0, 14, 140, 44, 'rgba(8,17,38,0.20)', chairAndTorsoG);
    sPA('M -135 6 C -135 -26 -88 -38 -32 -35 Q 0 -31 32 -35 C 88 -38 135 -26 135 6 C 136 36 94 56 0 56 C -94 56 -136 36 -135 6 Z', '#166F7B', chairAndTorsoG);
    sPA('M -121 5 C -119 -20 -78 -31 -26 -28 Q 0 -25 26 -28 C 78 -31 119 -20 121 5 C 121 30 82 46 0 46 C -82 46 -121 30 -121 5 Z', sleeveCol, chairAndTorsoG);
    sEL(0, -24, 30, 13, '#F4FAFD', chairAndTorsoG);

    // Short, Slim Left Chibi Arm + Petite Hand (scale 0.54 -> matches coffee cup scale!)
    const stShadow = sPA('', 'rgba(14, 26, 56, 0.18)', autoLeftArmG);
    const stShCap  = sCI(0, 0, 16.0, sleeveCol, autoLeftArmG);
    const stUpper  = sPA('', sleeveCol, autoLeftArmG);
    const stElbow  = sCI(0, 0, 13.8, sleeveCol, autoLeftArmG);
    const stWrist  = sPA('', PAL.WHITE, autoLeftArmG);
    const stFore   = sPA('', sleeveCol, autoLeftArmG);
    const stHandG  = sG({}, autoLeftArmG);
    const stPalmScale = sG({ transform: 'scale(0.54)' }, stHandG);
    sEL(0, 4, 26, 28, 'rgba(14,26,56,0.16)', stPalmScale);
    [[-18, -36, 9.5, 25, -10], [-7, -41, 10, 30, -3], [4, -39, 10, 28, 3], [14.5, -32, 9.2, 22, 10]].forEach(([fx, fy, fw, fh, rot]) => {
      sR(fx - 1, fy - 1, fw + 2, fh + 2, '#9FB3C8', (fw + 2) / 2, stPalmScale, { transform: `rotate(${rot}, ${fx + fw / 2}, ${fy + fh})` });
    });
    sR(17, -16, 12, 22, '#9FB3C8', 6, stPalmScale, { transform: 'rotate(32, 22, 0)' });
    sPA('M -21 -5 C -23 -20 23 -20 21 -5 C 22 13 14 24 0 24 C -14 24 -22 13 -21 -5 Z', '#9FB3C8', stPalmScale);
    sPA('M -19.4 -5 C -21 -18 21 -18 19.4 -5 C 20.5 12 13 22.2 0 22.2 C -13 22.2 -20.5 12 -19.4 -5 Z', PAL.WHITE, stPalmScale);
    [[-18, -36, 9.5, 25, -10], [-7, -41, 10, 30, -3], [4, -39, 10, 28, 3], [14.5, -32, 9.2, 22, 10]].forEach(([fx, fy, fw, fh, rot]) => {
      sR(fx, fy, fw, fh, PAL.WHITE, fw / 2, stPalmScale, { transform: `rotate(${rot}, ${fx + fw / 2}, ${fy + fh})` });
    });
    sR(18, -15, 10, 20, PAL.WHITE, 5, stPalmScale, { transform: 'rotate(32, 22, 0)' });

    // Enlarged 90° Chibi Bob Head Crown (width = 208px = ±104px -> 77.6% of 268px shoulder width! Notes #21 & #23)
    sEL(0, -10, 108, 76, 'rgba(8, 17, 38, 0.25)', crownHeadG);
    // Subtle forehead nose/glasses peek at front of bob hair
    sEL(0, -102, 28, 11, PAL.WHITE, crownHeadG);
    sR(-44, -107, 36, 7.5, '#364B88', 3.5, crownHeadG);
    sR(  8, -107, 36, 7.5, '#364B88', 3.5, crownHeadG);
    sR( -9, -105, 18, 4.8, '#364B88', 2.0, crownHeadG);
    // Signature Rounded Dark-Navy Chibi Bob Crown (208px wide x 172px deep)
    sPA('M -104 -14 C -108 -76 -62 -106 0 -106 C 62 -106 108 -76 104 -14 C 100 38 58 66 0 66 C -58 66 -100 38 -104 -14 Z', '#1F2855', crownHeadG);
    sPA('M -64 -72 C -26 -90 26 -90 64 -72 C 28 -80 -28 -80 -64 -72 Z', PAL.CYAN_ELEC, crownHeadG, { opacity: '0.20' });

    const state = {
      rootG, chairAndTorsoG, autoLeftArmG, activeArmsG, crownHeadG,
      hasExplicitLeft: false,
      bodyX: 960,
      bodyY: 854,
      updateBodyPose(focusX, focusY, tSec = 0) {
        const brY = Math.sin(tSec * 2.0) * 1.8;
        const targetBX = clamp(lerp(960, focusX - 42, 0.74), 785, 1135);
        // Chair & shoulders pulled naturally up to the front desk edge (y=768), 100% ON the tiled office floor!
        const targetBY = clamp(856 - Math.max(0, 660 - focusY) * 0.08, 846, 864) + brY;
        state.bodyX = targetBX;
        state.bodyY = targetBY;
        chairAndTorsoG.setAttribute('transform', `translate(${targetBX.toFixed(1)}, ${targetBY.toFixed(1)})`);

        const headTurnDeg = clamp((focusX - targetBX) * 0.032, -8, 8);
        const headShiftX = clamp((focusX - targetBX) * 0.06, -10, 10);
        crownHeadG.setAttribute('transform', `translate(${(targetBX + headShiftX).toFixed(1)}, ${(targetBY - 50).toFixed(1)}) rotate(${headTurnDeg.toFixed(2)})`);

        if (state.hasExplicitLeft) {
          autoLeftArmG.setAttribute('display', 'none');
        } else {
          autoLeftArmG.setAttribute('display', 'block');
          // Short, cute chibi left forearm resting across the front desk edge onto the lower-left of the blue pad!
          const shLX = targetBX - 98, shLY = targetBY - 20;
          const restX = clamp(targetBX - 134, 635, 965) + Math.sin(tSec * 1.8) * 1.8;
          const restY = 666 + Math.cos(tSec * 1.8) * 1.5;
          const ikL = solve2BoneIK2D(shLX, shLY, restX, restY, 102, 110, -0.58);
          const dx = ikL.wx - ikL.ex, dy = ikL.wy - ikL.ey;
          const dl = Math.max(1, Math.hypot(dx, dy));
          const ux = dx / dl, uy = dy / dl;
          const sEndX = ikL.wx - ux * 12, sEndY = ikL.wy - uy * 12;
          stShadow.setAttribute('d', filledQuadRibbonD(shLX + 3, shLY + 6, ikL.ex + 3, ikL.ey + 6, ikL.wx + 3, ikL.wy + 6, 15.5, 11.0, 5));
          setA(stShCap, { cx: shLX.toFixed(1), cy: shLY.toFixed(1), r: '16.0' });
          stUpper.setAttribute('d', filledQuadRibbonD(shLX, shLY, (shLX + ikL.ex) * 0.5, (shLY + ikL.ey) * 0.5, ikL.ex, ikL.ey, 16.0, 13.8, 5));
          setA(stElbow, { cx: ikL.ex.toFixed(1), cy: ikL.ey.toFixed(1), r: '13.8' });
          stWrist.setAttribute('d', filledQuadRibbonD(sEndX - ux * 3, sEndY - uy * 3, (sEndX + ikL.wx) * 0.5, (sEndY + ikL.wy) * 0.5, ikL.wx, ikL.wy, 10.2, 9.2, 4));
          stFore.setAttribute('d', filledQuadRibbonD(ikL.ex, ikL.ey, (ikL.ex + sEndX) * 0.5, (ikL.ey + sEndY) * 0.5, sEndX, sEndY, 13.8, 11.2, 5));
          const angL = Math.atan2(dy, dx) * 180 / Math.PI + 90;
          stHandG.setAttribute('transform', `translate(${ikL.wx.toFixed(1)}, ${ikL.wy.toFixed(1)}) rotate(${angL.toFixed(1)})`);
        }
      }
    };

    state.updateBodyPose(960, 680, 0);
    parent.__topDownActor = state;
    return state;
  }

  function drawTopDownHandIK(parent, side = 'right', sleeveCol = '#24919E', holdingPen = false) {
    const actor = ensureTopDownSeatedActor(parent, side === 'right' ? sleeveCol : '#24919E');
    if (side === 'left') actor.hasExplicitLeft = true;

    const g = sG({}, actor.activeArmsG);
    const sSign = side === 'right' ? 1 : -1;

    // Short, Slim Chibi Arm Segments (r = 16.5 -> 14.0 -> 11.4, 0% dark cuffs!)
    const armShadow = sPA('', 'rgba(14, 26, 56, 0.20)', g);
    const shCapEl   = sCI(0, 0, 16.5, sleeveCol, g);
    const upperEl   = sPA('', sleeveCol, g);
    const elbowEl   = sCI(0, 0, 14.0, sleeveCol, g);
    const wristNeck = sPA('', PAL.WHITE, g);
    const sleeveEl  = sPA('', sleeveCol, g);

    const handPivot = sG({}, g);
    // Petite Chibi Palm Scale (0.55x -> ~28x44px, dainty & proportional to the ceramic coffee cup!)
    const palmHost = sG({ transform: 'scale(0.55)' }, handPivot);
    sEL(0, 5, 31, 33, 'rgba(14, 26, 56, 0.16)', palmHost);

    let fingerEls = [];
    if (holdingPen) {
      sR(sSign * 9,  -34, 14, 28, '#AEBFD1', 7, palmHost, { transform: `rotate(${sSign * 10}, ${sSign * 16}, -18)` });
      sR(sSign * 10, -33, 12, 26, '#EFF5FA', 6, palmHost, { transform: `rotate(${sSign * 10}, ${sSign * 16}, -18)` });
      sR(sSign * 19, -25, 13, 24, '#9FB2C7', 6.5, palmHost, { transform: `rotate(${sSign * 18}, ${sSign * 25}, -12)` });
      sR(sSign * 20, -24, 11, 22, '#E6EFF6', 5.5, palmHost, { transform: `rotate(${sSign * 18}, ${sSign * 25}, -12)` });

      sR(-6 + sSign * 2, -48, 15, 36, '#AEBFD1', 7.5, palmHost, { transform: `rotate(${sSign * -6}, ${sSign * 2}, -26)` });
      sR(-5 + sSign * 2, -47, 13, 34, '#F6FAFD', 6.5, palmHost, { transform: `rotate(${sSign * -6}, ${sSign * 2}, -26)` });

      const penAng = sSign * -22;
      const penG = sG({ transform: `translate(${(-sSign * 7).toFixed(1)}, -30) rotate(${penAng})` }, palmHost);
      sR(-6.5, -46, 13.0, 110, 'rgba(8,17,38,0.22)', 6.5, penG);
      sR(-5.8, -48, 11.6, 108, PAL.NAVY_PRIMARY, 5.8, penG);
      sR(-5.8, -30, 11.6, 16, '#1E3C75', 2, penG);
      sR(-5.8, -32, 11.6, 4.2, PAL.CYAN_ELEC, 1, penG);
      sR(-4.8, 46, 9.6, 15, PAL.GOLD_ACCENT, 4, penG);
      sPA('M -5.4 -48 L 0 -65 L 5.4 -48 Z', PAL.GOLD_ACCENT, penG);
      sPA('M -2.2 -60 L 0 -65 L 2.2 -60 Z', PAL.NAVY_DARKEST, penG);

      sPA('M -25 -6 C -27 -24 27 -24 25 -6 C 26 15 16 28 0 28 C -16 28 -26 15 -25 -6 Z', '#B8C9DA', palmHost);
      sPA('M -23.5 -6 C -25 -22 25 -22 23.5 -6 C 24.5 14 15 26 0 26 C -15 26 -24.5 14 -23.5 -6 Z', PAL.WHITE, palmHost);
      sEL(0, -10, 14, 4.5, '#F4978E', palmHost, { opacity: '0.18' });

      sR(-8 - sSign * 8, -54, 15.0, 42, '#9FB3C8', 7.5, palmHost, { transform: `rotate(${sSign * -18}, ${-sSign * 8}, -24)` });
      sR(-6.8 - sSign * 8, -52.8, 12.6, 39.8, PAL.WHITE, 6.3, palmHost, { transform: `rotate(${sSign * -18}, ${-sSign * 8}, -24)` });

      sR(-7.5 - sSign * 21, -36, 15.5, 34, '#9FB3C8', 7.7, palmHost, { transform: `rotate(${sSign * 38}, ${-sSign * 19}, -12)` });
      sR(-6.3 - sSign * 21, -34.8, 13.1, 31.8, PAL.WHITE, 6.5, palmHost, { transform: `rotate(${sSign * 38}, ${-sSign * 19}, -12)` });
    } else {
      const specs = [
        { x: -23.5, y: -44, w: 11.2, h: 32, rot: -9 },
        { x:  -9.5, y: -50, w: 11.6, h: 38, rot: -2 },
        { x:   4.5, y: -48, w: 11.6, h: 36, rot:  3 },
        { x:  17.5, y: -40, w: 10.8, h: 28, rot: 10 }
      ];
      specs.forEach((sp) => {
        sR(sp.x - 1.2, sp.y - 1.2, sp.w + 2.4, sp.h + 2.4, '#9FB3C8', (sp.w + 2.4) / 2, palmHost, {
          transform: `rotate(${sp.rot}, ${sp.x + sp.w / 2}, ${sp.y + sp.h})`
        });
      });
      const thumbX = side === 'right' ? -35 : 22;
      const thumbRot = side === 'right' ? -34 : 34;
      sR(thumbX - 1.2, -22.2, 14.8, 29.4, '#9FB3C8', 7.4, palmHost, { transform: `rotate(${thumbRot}, ${thumbX + 6.2}, 0)` });

      sPA('M -27 -6 C -29 -25 29 -25 27 -6 C 28 17 17 30 0 30 C -17 30 -28 17 -27 -6 Z', '#9FB3C8', palmHost);
      sPA('M -25.4 -6 C -27 -23 27 -23 25.4 -6 C 26.4 15.5 16 28 0 28 C -16 28 -26.4 15.5 -25.4 -6 Z', PAL.WHITE, palmHost);
      sEL(0, -10, 15, 4.5, '#F4978E', palmHost, { opacity: '0.18' });

      fingerEls = specs.map((sp) => sR(sp.x, sp.y, sp.w, sp.h, PAL.WHITE, sp.w / 2, palmHost, {
        transform: `rotate(${sp.rot}, ${sp.x + sp.w / 2}, ${sp.y + sp.h})`
      }));
      sR(thumbX, -21, 12.4, 27, PAL.WHITE, 6.2, palmHost, { transform: `rotate(${thumbRot}, ${thumbX + 6.2}, 0)` });
    }

    return {
      el: g,
      actor,
      reachTo(tx, ty, tSec = 0) {
        const desWx = holdingPen ? (tx + sSign * 17) : tx;
        const desWy = holdingPen ? (ty + 50) : ty;

        if (side === 'right' || !actor.hasExplicitLeft) {
          actor.updateBodyPose(actor.hasExplicitLeft ? 960 : tx, desWy, tSec);
        }

        const shX = actor.bodyX + sSign * 98;
        const shY = actor.bodyY - 20;
        // Truly SHORT Chibi 2-Bone IK (L1=114, L2=122) with natural curved elbow resting across the front desk edge!
        const L1 = 114, L2 = 122;
        let tgtWx = desWx, tgtWy = desWy;
        const rx = tgtWx - shX, ry = tgtWy - shY, rd = Math.hypot(rx, ry), maxR = (L1 + L2) * 0.90;
        if (rd > maxR) {
          tgtWx = shX + rx * maxR / rd;
          tgtWy = shY + ry * maxR / rd;
        }
        const ik = solve2BoneIK2D(shX, shY, tgtWx, tgtWy, L1, L2, sSign * 0.58);
        const wristX = ik.wx, wristY = ik.wy;
        const elX = ik.ex, elY = ik.ey;

        const dx = wristX - elX, dy = wristY - elY;
        const dl = Math.max(1, Math.hypot(dx, dy));
        const ux = dx / dl, uy = dy / dl;
        const sleeveEndX = wristX - ux * 13, sleeveEndY = wristY - uy * 13;

        armShadow.setAttribute('d', filledQuadRibbonD(shX + 3.5, shY + 6, elX + 3.5, elY + 6, wristX + 3.5, wristY + 6, 16.0, 11.2, 5));
        setA(shCapEl, { cx: shX.toFixed(1), cy: shY.toFixed(1), r: '16.5' });
        upperEl.setAttribute('d', filledQuadRibbonD(shX, shY, (shX + elX) * 0.5, (shY + elY) * 0.5, elX, elY, 16.5, 14.0, 5));
        setA(elbowEl, { cx: elX.toFixed(1), cy: elY.toFixed(1), r: '14.0' });
        wristNeck.setAttribute('d', filledQuadRibbonD(sleeveEndX - ux * 3, sleeveEndY - uy * 3, (sleeveEndX + wristX) * 0.5, (sleeveEndY + wristY) * 0.5, wristX, wristY, 10.6, 9.6, 4));
        sleeveEl.setAttribute('d', filledQuadRibbonD(elX, elY, (elX + sleeveEndX) * 0.5, (elY + sleeveEndY) * 0.5, sleeveEndX, sleeveEndY, 14.0, 11.4, 5));

        const ang = Math.atan2(dy, dx) * 180 / Math.PI + 90;
        handPivot.setAttribute('transform', `translate(${wristX.toFixed(1)}, ${wristY.toFixed(1)}) rotate(${ang.toFixed(1)})`);

        if (!holdingPen && fingerEls.length) {
          fingerEls.forEach((fe, fi) => {
            const tap = Math.sin(tSec * 12 + fi * 1.7) * 2.4;
            const baseSpecs = [-44, -50, -48, -40];
            fe.setAttribute('y', (baseSpecs[fi] + tap).toFixed(1));
          });
        }
      }
    };
  }

  // ===========================================================================
  // 10. PERSPECTIVE WALKWAY GROUND + ARCHITECTURAL PLANTER FLOW
  // ===========================================================================
  function updatePerspectiveGroundFlow(flowG, cx, horizonY, spanW, tSec, mode = 'rear_away') {
    flowG.innerHTML = '';
    const N = 5;
    const rows = [];
    const offset = (tSec * 0.30) % 1;
    for (let i = 0; i < N; i++) {
      const raw = ((i / N) + offset) % 1;
      const u = mode === 'rear_away' ? raw : ((1 - raw) % 1);
      rows.push(u);
    }
    // Sort back-to-front (largest Z -> smallest py first) for proper painter's occlusion
    rows.sort((a, b) => a - b);
    const vpY = 325;
    for (const u of rows) {
      const zDepth = lerp(3.18, 0.52, u);
      const py = vpY + 500 / zDepth;
      const fWall = Math.max(0, (py - 475) / (1040 - 475));
      const wallLX = cx - 300 + (-80 - (cx - 300)) * fWall;
      const wallRX = cx + 300 + (2000 - (cx + 300)) * fWall;
      const farFade = clamp01(u / 0.07);

      // Lineless perspective floor tile joint spanning wall-to-wall
      const seamH = 1.4 + Math.min(1.3, fWall) * 2.2;
      const seamAlpha = (0.12 + Math.min(1.2, fWall) * 0.16) * farFade;
      if (py <= 1090) {
        sPA(
          `M ${wallLX.toFixed(1)} ${py.toFixed(1)} L ${wallRX.toFixed(1)} ${py.toFixed(1)} L ${(wallRX + 2).toFixed(1)} ${(py + seamH).toFixed(1)} L ${(wallLX - 2).toFixed(1)} ${(py + seamH).toFixed(1)} Z`,
          `rgba(21, 37, 78, ${seamAlpha.toFixed(3)})`,
          flowG
        );
      }

      // True 80cm metric indoor potted planters flanking both side walls (stroke="none", exit naturally past frame edges with zero foreground ghosting!)
      const planterH = 80 * 2.59 * ((py - vpY) / 500);
      const scP = planterH / 80; // 1.0 == 80px tall
      const lx = wallLX + 34 * scP;
      const rx = wallRX - 34 * scP;

      [lx, rx].forEach((px, sideIdx) => {
        const pg = sG({ opacity: farFade.toFixed(3) }, flowG);
        const dir = sideIdx === 0 ? 1 : -1;
        // Ground shadow + tapered terracotta/ceramic planter pot (34cm = 34*scP)
        sEL(px, py + 2 * scP, 22 * scP, 5.5 * scP, 'rgba(8, 17, 38, 0.18)', pg);
        sPA(
          `M ${(px - 16 * scP).toFixed(1)} ${(py - 32 * scP).toFixed(1)} L ${(px + 16 * scP).toFixed(1)} ${(py - 32 * scP).toFixed(1)} L ${(px + 12.5 * scP).toFixed(1)} ${py.toFixed(1)} L ${(px - 12.5 * scP).toFixed(1)} ${py.toFixed(1)} Z`,
          '#C6864E',
          pg
        );
        sPA(
          `M ${(px - 16 * scP).toFixed(1)} ${(py - 32 * scP).toFixed(1)} L ${(px - 3 * scP).toFixed(1)} ${(py - 32 * scP).toFixed(1)} L ${(px - 2 * scP).toFixed(1)} ${py.toFixed(1)} L ${(px - 12.5 * scP).toFixed(1)} ${py.toFixed(1)} Z`,
          '#D99B64',
          pg
        );
        sR(px - 18 * scP, py - 36 * scP, 36 * scP, 6 * scP, '#DFAA76', 3 * scP, pg);
        sEL(px, py - 35 * scP, 14 * scP, 3 * scP, '#5E3B1E', pg);
        // Woody stem + layered gouache indoor ficus/monstera canopy reaching -80*scP (exact 80cm!)
        sR(px - 2.2 * scP, py - 56 * scP, 4.4 * scP, 22 * scP, '#6E4523', 2 * scP, pg);
        sCI(px - dir * 9 * scP, py - 54 * scP, 15 * scP, '#1E7B70', pg);
        sCI(px + dir * 10 * scP, py - 56 * scP, 14 * scP, '#2D968A', pg);
        sCI(px, py - 65 * scP, 16 * scP, '#3BA99C', pg);
        sCI(px + dir * 4 * scP, py - 71 * scP, 9.5 * scP, '#64C9BC', pg, { opacity: '0.72' });
      });
    }
  }

  // ===========================================================================
  // 11. TIMELINE SCENE MANAGER, 6 CONNECTED TRANSITIONS & DEEP FORENSIC DOM QC!
  // ===========================================================================
  // Reusable Optical Camera Shutter Curtain + Xenon Flash Bloom Overlay (Notes #11 & #18)
  function createShutterFlashOverlay(hostEl) {
    const ovG = sG({ display: 'none', 'pointer-events': 'none', 'data-bg-fixed': '1' }, hostEl);
    const topCurtain = sR(-40, -40, 2000, 0, '#081126', 0, ovG);
    const botCurtain = sR(-40, 1080, 2000, 0, '#081126', 0, ovG);
    const vfG = sG({ opacity: '0' }, ovG);
    // Subtle viewfinder corner L-brackets (zero <text>, pure SVG rects)
    [
      [110, 82, 54, 5], [110, 82, 5, 54],
      [1756, 82, 54, 5], [1805, 82, 5, 54],
      [110, 993, 54, 5], [110, 944, 5, 54],
      [1756, 993, 54, 5], [1805, 944, 5, 54]
    ].forEach(([rx, ry, rw, rh]) => sR(rx, ry, rw, rh, PAL.CYAN_ELEC, 2, vfG));
    const flashWash = sR(-60, -60, 2040, 1200, PAL.WHITE, 0, ovG, { opacity: '0' });

    return {
      el: ovG,
      update(uRaw) {
        if (uRaw <= 0.001 || uRaw >= 0.999) {
          ovG.setAttribute('display', 'none');
          return;
        }
        ovG.setAttribute('display', 'block');
        const shutBell = uRaw < 0.34
          ? easeOutCubic(uRaw / 0.34)
          : clamp01(1 - (uRaw - 0.34) / 0.22);
        const barH = 92 * shutBell;
        setA(topCurtain, { y: '-20', height: (barH + 20).toFixed(1), opacity: (0.82 * shutBell).toFixed(3) });
        setA(botCurtain, { y: (1080 - barH).toFixed(1), height: (barH + 20).toFixed(1), opacity: (0.82 * shutBell).toFixed(3) });
        vfG.setAttribute('opacity', (0.70 * shutBell).toFixed(3));

        const flashOp = uRaw < 0.32
          ? easeInOutCubic(uRaw / 0.32) * 0.94
          : Math.pow(clamp01(1 - (uRaw - 0.32) / 0.68), 2.15) * 0.94;
        flashWash.setAttribute('opacity', flashOp.toFixed(3));
      }
    };
  }

  function createStageRuntime(svgEl, totalDur, scenesSpec) {
    const defs = document.getElementById('masterDefs') || sN('defs', { id: 'masterDefs' }, svgEl);
    if (!document.getElementById('narOtsBlur')) {
      const fOts = sN('filter', { id: 'narOtsBlur', x: '-20%', y: '-20%', width: '140%', height: '140%', 'color-interpolation-filters': 'sRGB' }, defs);
      sN('feGaussianBlur', { stdDeviation: '2.2' }, fOts);
    }
    if (!document.getElementById('narTransBlur')) {
      const fTb = sN('filter', { id: 'narTransBlur', x: '-15%', y: '-15%', width: '130%', height: '130%', 'color-interpolation-filters': 'sRGB' }, defs);
      sN('feGaussianBlur', { stdDeviation: '6.5' }, fTb);
    }
    if (!document.getElementById('footstepSoftGlow')) {
      const fFg = sN('filter', { id: 'footstepSoftGlow', x: '-60%', y: '-60%', width: '220%', height: '220%', 'color-interpolation-filters': 'sRGB' }, defs);
      sN('feGaussianBlur', { stdDeviation: '5.5' }, fFg);
    }

    const stagesHost = sG({ id: 'narStagesHost' }, svgEl);
    const stageShutterOverlay = createShutterFlashOverlay(svgEl);
    const stages = scenesSpec.map((sp, idx) => {
      const clipId = 'narStageClip_' + idx;
      const cp = sN('clipPath', { id: clipId }, defs);
      const clipRect = sR(-120, -120, 2160, 1320, '#000', 0, cp);

      const outerG = sG({ id: 'stage_' + sp.id, display: 'none', 'clip-path': `url(#${clipId})` }, stagesHost);
      const camG = sG({}, outerG);
      const hudG = sG({ 'data-hud-fixed': '1', 'pointer-events': 'none' }, outerG);
      const buildCtx = { hudG, camG, badges: [] };
      ACTIVE_BUILD_CTX = buildCtx;
      const built = sp.build(camG, defs, idx, sp);
      ACTIVE_BUILD_CTX = null;
      return {
        idx,
        spec: sp,
        outerG,
        camG,
        hudG,
        hudBadges: buildCtx.badges,
        clipRect,
        tick: built && built.tick ? built.tick : null
      };
    });

    function findActiveIdx(t) {
      for (let i = 0; i < stages.length; i++) {
        const s = stages[i].spec;
        if (t >= s.start && (t < s.end || i === stages.length - 1)) return i;
      }
      return 0;
    }

    const TRANS_MODES = [
      'portalZoomScreen',
      'glassMullionPan',
      'rackFocusDissolve',
      'floorCraneTilt',
      'splitRealityOpen',
      'windowDaylightLapse'
    ];

    function renderAt(tRaw) {
      const t = clamp(Number(tRaw) || 0, 0, totalDur);
      const curIdx = findActiveIdx(t);
      const curSt = stages[curIdx];
      const ltCur = t - curSt.spec.start;
      const transDur = curSt.spec.transDur !== undefined ? curSt.spec.transDur : 0.58;
      const inTrans = curIdx > 0 && ltCur < transDur;
      const prevIdx = inTrans ? (curIdx - 1) : -1;
      const uT = inTrans ? easeInOutCubic(clamp01(ltCur / transDur)) : 1.0;
      const tMode = curSt.spec.transMode || TRANS_MODES[curIdx % TRANS_MODES.length];

      for (let i = 0; i < stages.length; i++) {
        const st = stages[i];
        const isCur = i === curIdx;
        const isPrev = i === prevIdx;
        if (!isCur && !isPrev) {
          st.outerG.setAttribute('display', 'none');
          st.outerG.setAttribute('opacity', '0');
          st.outerG.removeAttribute('filter');
          continue;
        }
        st.outerG.setAttribute('display', 'block');
        setA(st.clipRect, { x: '-160', y: '-160', width: '2240', height: '1400', rx: '0' });
        st.outerG.removeAttribute('filter');

        const evalTime = isPrev ? Math.min(st.spec.end - 0.001, t) : t;
        const locT = Math.max(0, evalTime - st.spec.start);
        const cm = evalCam(st.spec.camKfs, locT);
        const cx = cm.cx, cy = cm.cy;
        let z = cm.z;
        let dx = 0, dy = 0, op = 1.0;

        if (inTrans) {
          if (tMode === 'portalZoomScreen') {
            if (isPrev) { z *= lerp(1.0, 1.24, uT); op = 1.0; }
            else { z *= lerp(0.88, 1.0, uT); op = uT; }
          } else if (tMode === 'glassMullionPan') {
            const seamX = lerp(1920, 0, uT);
            if (isPrev) {
              dx = lerp(0, -32, uT);
              setA(st.clipRect, { x: '-160', y: '-120', width: Math.max(0, seamX + 160).toFixed(1), height: '1320' });
            } else {
              dx = lerp(32, 0, uT);
              setA(st.clipRect, { x: seamX.toFixed(1), y: '-120', width: Math.max(0, 2120 - seamX).toFixed(1), height: '1320' });
            }
          } else if (tMode === 'floorCraneTilt') {
            const seamY = lerp(1080, 0, uT);
            if (isPrev) {
              dy = lerp(0, -24, uT);
              setA(st.clipRect, { x: '-120', y: '-160', width: '2160', height: Math.max(0, seamY + 160).toFixed(1) });
            } else {
              dy = lerp(24, 0, uT);
              setA(st.clipRect, { x: '-120', y: seamY.toFixed(1), width: '2160', height: Math.max(0, 1280 - seamY).toFixed(1) });
            }
          } else if (tMode === 'splitRealityOpen') {
            if (isPrev) { op = 1.0; }
            else {
              const hw = lerp(40, 1080, uT);
              setA(st.clipRect, { x: (960 - hw).toFixed(1), y: '-80', width: (hw * 2).toFixed(1), height: '1240', rx: '18' });
              op = clamp01(uT * 1.35);
            }
          } else if (tMode === 'rackFocusDissolve') {
            if (isPrev) {
              if (uT > 0.25) st.outerG.setAttribute('filter', 'url(#narTransBlur)');
              op = 1.0;
            } else {
              op = uT;
            }
          } else if (tMode === 'seamlessMonitorZoom') {
            // Zero swipe bar! Continuous zoom-through from monitor bezel into full-screen UI
            op = isPrev ? 1.0 : uT;
          } else if (tMode === 'cameraShutterFlash') {
            const rawLin = clamp01(ltCur / Math.max(0.01, transDur));
            op = isPrev ? (rawLin < 0.34 ? 1.0 : 0.0) : (rawLin >= 0.30 ? 1.0 : 0.0);
          } else {
            op = isPrev ? 1.0 : uT;
          }
        }

        st.outerG.setAttribute('opacity', op.toFixed(4));
        const tx = 960 - cx * z + dx;
        const ty = 540 - cy * z + dy;
        st.camG.setAttribute('transform', `translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) scale(${z.toFixed(5)})`);
        if (st.tick) st.tick(locT, evalTime);

        // Keep screen-space HUD pinned at (0, 0) so step badges never slide across subtitle zone during wipes!
        const hudTransOp = inTrans ? (isPrev ? clamp01(1 - uT * 2.2) : clamp01((uT - 0.35) / 0.65)) : 1.0;
        st.hudG.removeAttribute('transform');
        st.hudG.setAttribute('opacity', hudTransOp.toFixed(3));
        if (st.hudBadges && st.hudBadges.length) {
          const rawOps = st.hudBadges.map((b) => {
            let p = b.sourceParent;
            let accOp = 1.0;
            while (p && p !== st.camG && p !== st.outerG) {
              if (p.getAttribute && p.getAttribute('display') === 'none') return 0;
              const opAttr = p.getAttribute && p.getAttribute('opacity');
              if (opAttr !== null && opAttr !== '') accOp *= clamp01(parseFloat(opAttr));
              p = p.parentNode;
            }
            return accOp;
          });
          for (let bi = 0; bi < st.hudBadges.length; bi++) {
            let eff = rawOps[bi];
            for (let bj = bi + 1; bj < st.hudBadges.length; bj++) {
              if (rawOps[bj] > 0.001) eff *= clamp01(1 - rawOps[bj] / 0.48);
            }
            if (bi > 0 && rawOps[bi] > 0.001 && rawOps[bi] < 0.999) {
              const prevActive = rawOps.slice(0, bi).some((v) => v > 0.001);
              if (prevActive) eff = clamp01((rawOps[bi] - 0.52) / 0.48);
            }
            st.hudBadges[bi].el.setAttribute('display', (eff * hudTransOp) > 0.005 ? 'block' : 'none');
            st.hudBadges[bi].el.setAttribute('opacity', eff.toFixed(3));
          }
        }
      }

      if (inTrans && tMode === 'cameraShutterFlash') {
        stageShutterOverlay.update(clamp01(ltCur / Math.max(0.01, transDur)));
      } else {
        stageShutterOverlay.update(0);
      }

      syncPerspectiveSigns(curIdx, prevIdx, inTrans);
      return true;
    }

    // Forensic DOM & Real-World Layout QC Audit Function
    async function qcAuditAt(t) {
      renderAt(t);
      const idx = findActiveIdx(Number(t) || 0);
      const curStage = stages[idx];
      const stageEl = document.getElementById('stage');
      const stageRect = stageEl.getBoundingClientRect();
      const sFactor = stageRect.width > 0 ? (1920 / stageRect.width) : 1;

      const svgVisible = (node) => {
        let p = node;
        while (p && p !== svgEl) {
          if (p.style && (p.style.display === 'none' || p.style.visibility === 'hidden')) return false;
          if (p.style && p.style.opacity !== '' && parseFloat(p.style.opacity) <= 0.05) return false;
          const opA = p.getAttribute && p.getAttribute('opacity');
          if (opA !== null && opA !== '' && parseFloat(opA) <= 0.05) return false;
          if (p.getAttribute && p.getAttribute('display') === 'none') return false;
          p = p.parentNode;
        }
        return true;
      };
      const toBox = (el) => {
        const r = el.getBoundingClientRect();
        const x = (r.left - stageRect.left) * sFactor;
        const y = (r.top - stageRect.top) * sFactor;
        const w = r.width * sFactor;
        const h = r.height * sFactor;
        return { x, y, x2: x + w, y2: y + h, w, h };
      };

      const rootG = curStage.outerG;
      const charStrokes = [];
      rootG.querySelectorAll('[data-is-char="1"] [stroke]').forEach((el) => {
        if (!svgVisible(el)) return;
        const sw = el.getAttribute('stroke');
        if (sw && sw !== 'none') charStrokes.push(el.tagName + ':' + sw);
      });

      const darkChinFlags = [];
      rootG.querySelectorAll('[data-is-char="1"] path, [data-is-char="1"] ellipse').forEach((el) => {
        if (!svgVisible(el)) return;
        const fl = (el.getAttribute('fill') || '').toLowerCase();
        if (fl === '#b8cadb' || fl === '#c6d6e5' || fl === '#c8d7e5') {
          darkChinFlags.push('DARK_CHIN_FILL:' + fl);
        }
      });

      const topChildOfCam = (node) => {
        let p = node;
        while (p && p.parentNode && p.parentNode !== curStage.camG && p.parentNode !== curStage.outerG) {
          p = p.parentNode;
        }
        return p;
      };
      const elAlpha = (el) => {
        if (!el || !el.getAttribute) return 1;
        const a = el.getAttribute('opacity');
        return (a !== null && a !== '') ? parseFloat(a) : 1;
      };
      const sameLivePlane = (elA, elB) => {
        const ra = topChildOfCam(elA), rb = topChildOfCam(elB);
        if (!ra || !rb || ra === rb) return true;
        if (ra === curStage.hudG || rb === curStage.hudG) return true;
        const oa = elAlpha(ra), ob = elAlpha(rb);
        if ((oa > 0 && oa < 0.999) || (ob > 0 && ob < 0.999)) return false;
        return true;
      };

      const texts = [];
      rootG.querySelectorAll('text').forEach((tx) => {
        if (!svgVisible(tx)) return;
        if (tx.closest && tx.closest('[data-persp-sign="1"]')) return;
        const b = toBox(tx);
        if (b.w > 1 && b.h > 1 && b.x2 > 15 && b.x < 1905 && b.y2 > 15 && b.y < 1065) {
          texts.push({ el: tx, text: (tx.textContent || '').trim(), ...b });
        }
      });

      const overlaps = [];
      for (let i = 0; i < texts.length; i++) {
        for (let j = i + 1; j < texts.length; j++) {
          const a = texts[i], b = texts[j];
          if (!sameLivePlane(a.el, b.el)) continue;
          const ox = Math.min(a.x2, b.x2) - Math.max(a.x, b.x);
          const oy = Math.min(a.y2, b.y2) - Math.max(a.y, b.y);
          if (ox > 3 && oy > 3) overlaps.push(a.text + ' <-> ' + b.text);
        }
      }

      const headBoxes = [];
      rootG.querySelectorAll('[data-char-head-box="1"]').forEach((hb) => {
        if (!svgVisible(hb)) return;
        const b = toBox(hb);
        if (b.w > 8 && b.h > 8 && b.x2 > 0 && b.x < 1920 && b.y2 > 0 && b.y < 1080) headBoxes.push({ el: hb, ...b });
      });

      const spacingFlags = [...darkChinFlags];
      for (const hb of headBoxes) {
        for (const tx of texts) {
          if (tx.h < 13.5 || !sameLivePlane(hb.el, tx.el)) continue;
          const ox = Math.min(hb.x2, tx.x2) - Math.max(hb.x, tx.x);
          const oy = Math.min(hb.y2, tx.y2) - Math.max(hb.y, tx.y);
          if (ox > 4 && oy > 4) spacingFlags.push('HEAD<->TEXT:' + tx.text);
        }
        rootG.querySelectorAll('[data-self-tf="1"]').forEach((card) => {
          if (!svgVisible(card) || card.contains(hb.el) || !sameLivePlane(hb.el, card)) return;
          const cb = toBox(card);
          if (cb.w > 1050 || cb.h > 640) return;
          const ox = Math.min(hb.x2, cb.x2) - Math.max(hb.x, cb.x);
          const oy = Math.min(hb.y2, cb.y2) - Math.max(hb.y, cb.y);
          if (ox > 6 && oy > 6) spacingFlags.push('HEAD<->CARD@y' + Math.round(cb.y2));
        });
      }

      // Check screen-space HUD step badges vs zoomed boards/cards/heads!
      const hudBadgeBoxes = [];
      rootG.querySelectorAll('[data-step-badge="1"]').forEach((bgEl) => {
        if (!svgVisible(bgEl)) return;
        const b = toBox(bgEl);
        if (b.w > 10 && b.h > 10) hudBadgeBoxes.push({ el: bgEl, ...b });
      });
      for (const hbb of hudBadgeBoxes) {
        rootG.querySelectorAll('[data-self-tf="1"], [data-wall-board="1"], text').forEach((card) => {
          if (!svgVisible(card) || hbb.el.contains(card) || card.contains(hbb.el)) return;
          if (card.closest && (card.closest('[data-persp-sign="1"]') || card.closest('[data-bg-fixed="1"]'))) return;
          const cb = toBox(card);
          const ox = Math.min(hbb.x2 + 4, cb.x2) - Math.max(hbb.x - 4, cb.x);
          const oy = Math.min(hbb.y2 + 4, cb.y2) - Math.max(hbb.y - 4, cb.y);
          if (ox > 0 && oy > 0) spacingFlags.push('HUD_BADGE<->CARD@y' + Math.round(cb.y));
        });
        for (const hb of headBoxes) {
          const ox = Math.min(hbb.x2 + 4, hb.x2) - Math.max(hbb.x - 4, hb.x);
          const oy = Math.min(hbb.y2 + 4, hb.y2) - Math.max(hbb.y - 4, hb.y);
          if (ox > 0 && oy > 0) spacingFlags.push('HUD_BADGE<->HEAD@y' + Math.round(hb.y));
        }
      }

      // Check pill badges inside boards vs sibling text (catches text-into-badge collisions like 06A!)
      rootG.querySelectorAll('[data-wall-board="1"] rect').forEach((rc) => {
        if (!svgVisible(rc)) return;
        const rxA = parseFloat(rc.getAttribute('rx') || '0');
        const rwA = parseFloat(rc.getAttribute('width') || '0');
        const rhA = parseFloat(rc.getAttribute('height') || '0');
        if (rxA < 18 || rwA < 120 || rwA > 340 || rhA < 32 || rhA > 64) return;
        const rb = toBox(rc);
        if (rb.x2 < 0 || rb.x > 1920 || rb.y2 < 0 || rb.y > 1080) return;
        for (const tx of texts) {
          if (!sameLivePlane(rc, tx.el)) continue;
          const tcx = (tx.x + tx.x2) * 0.5;
          const tcy = (tx.y + tx.y2) * 0.5;
          if (tcx >= rb.x && tcx <= rb.x2 && tcy >= rb.y && tcy <= rb.y2) continue;
          const ox = Math.min(rb.x2, tx.x2) - Math.max(rb.x, tx.x);
          const oy = Math.min(rb.y2, tx.y2) - Math.max(rb.y, tx.y);
          if (ox > 4 && oy > 4) spacingFlags.push('TEXT<->BADGE:' + tx.text);
        }
      });

      // Check architectural doors vs desks & perspective signs!
      const doorBoxes = [];
      const doorWorldBoxes = [];
      rootG.querySelectorAll('[data-arch-door="1"]').forEach((dr) => {
        if (!svgVisible(dr)) return;
        const b = toBox(dr);
        if (b.w > 6 && b.h > 20) doorBoxes.push({ el: dr, ...b });
        try {
          const wb = dr.getBBox();
          if (wb.width > 4 && wb.height > 15) doorWorldBoxes.push({ el: dr, x: wb.x, y: wb.y, x2: wb.x + wb.width, y2: wb.y + wb.height });
        } catch {}
      });

      rootG.querySelectorAll('[data-arch-desk="1"]').forEach((dk) => {
        if (!svgVisible(dk)) return;
        const db = toBox(dk);
        for (const dr of doorBoxes) {
          if (!sameLivePlane(dk, dr.el)) continue;
          const ox = Math.min(db.x2, dr.x2) - Math.max(db.x, dr.x);
          const oy = Math.min(db.y2, dr.y2) - Math.max(db.y, dr.y);
          if (ox > 8 && oy > 8) {
            spacingFlags.push('DESK_BLOCKS_DOOR@x' + Math.round(db.x) + '..' + Math.round(db.x2));
          }
        }
      });

      // Check wall windows & clocks vs wall boards/TVs + flat-backwall clock rule!
      const winBoxes = [];
      rootG.querySelectorAll('[data-wall-window="1"]').forEach((wn) => {
        if (!svgVisible(wn)) return;
        const b = toBox(wn);
        if (b.w > 20 && b.h > 20) winBoxes.push(b);
      });
      const clkBoxes = [];
      rootG.querySelectorAll('[data-wall-clock="1"]').forEach((ck) => {
        if (!svgVisible(ck)) return;
        if (ck.getAttribute('data-on-backwall') !== '1') {
          spacingFlags.push('CLOCK_NOT_ON_FLAT_BACKWALL');
        }
        const firstCirc = ck.querySelector('circle');
        if (firstCirc) {
          const wCy = parseFloat(firstCirc.getAttribute('cy') || '0');
          const wR  = parseFloat(firstCirc.getAttribute('r') || '16');
          if (wCy - wR < 301) {
            spacingFlags.push('CLOCK_ABOVE_BACKWALL_ON_CEILING@cy' + Math.round(wCy));
          }
        }
        const b = toBox(ck);
        if (b.w > 8 && b.h > 8) clkBoxes.push(b);
      });
      rootG.querySelectorAll('[data-wall-board="1"]').forEach((bd) => {
        if (!svgVisible(bd)) return;
        const bb = toBox(bd);
        let worldW = bb.w;
        try { worldW = bd.getBBox().width; } catch {}
        if (worldW >= 1100) return;
        for (const wb of winBoxes) {
          const ox = Math.min(bb.x2, wb.x2) - Math.max(bb.x, wb.x);
          const oy = Math.min(bb.y2, wb.y2) - Math.max(bb.y, wb.y);
          if (ox > 12 && oy > 12) {
            spacingFlags.push('BOARD_OVERLAPS_WINDOW@x' + Math.round(bb.x) + '..' + Math.round(bb.x2));
          }
        }
        for (const cb of clkBoxes) {
          const ox = Math.min(bb.x2, cb.x2) - Math.max(bb.x, cb.x);
          const oy = Math.min(bb.y2, cb.y2) - Math.max(bb.y, cb.y);
          if (ox > 4 && oy > 4) {
            spacingFlags.push('BOARD_OVERLAPS_CLOCK@x' + Math.round(cb.x));
          }
        }
      });

      rootG.querySelectorAll('[data-persp-sign="1"]').forEach((sgn) => {
        if (!svgVisible(sgn)) return;
        let wX = 0, wX2 = 0, wY = 0, wW = 0;
        try {
          const wb = sgn.getBBox();
          wX = wb.x; wX2 = wb.x + wb.width; wY = wb.y; wW = wb.width;
        } catch {}
        if (wW >= 4) {
          if (wX < 4 || wX2 > 1916) {
            spacingFlags.push('SIGN_CLIPPED_EDGE@x' + Math.round(wX) + '..' + Math.round(wX2));
          }
          if (wX < 956 && wX2 > 964) {
            spacingFlags.push('SIGN_SLICED_SPLIT@x' + Math.round(wX) + '..' + Math.round(wX2));
          }
          const hasDoorUnder = doorWorldBoxes.some((dr) => {
            const horizOverlap = Math.min(wX2 + 18, dr.x2) - Math.max(wX - 18, dr.x);
            return horizOverlap > 15 && dr.y >= wY;
          });
          if (!hasDoorUnder) {
            spacingFlags.push('SIGN_WITHOUT_DOOR@x' + Math.round(wX));
          }
        }

        const sb = toBox(sgn);
        if (sb.w < 4 || sb.h < 4 || sb.x2 <= 0 || sb.x >= 1920 || sb.y2 <= 0 || sb.y >= 1080) return;
        rootG.querySelectorAll('[data-self-tf="1"]').forEach((card) => {
          if (!svgVisible(card) || !sameLivePlane(sgn, card)) return;
          const cb = toBox(card);
          const ox = Math.min(sb.x2, cb.x2) - Math.max(sb.x, cb.x);
          const oy = Math.min(sb.y2, cb.y2) - Math.max(sb.y, cb.y);
          if (ox > 4 && oy > 4) spacingFlags.push('SIGN<->UI_COLLISION@x' + Math.round(sb.x));
        });
        for (const hb of headBoxes) {
          if (!sameLivePlane(sgn, hb.el)) continue;
          const ox = Math.min(sb.x2, hb.x2) - Math.max(sb.x, hb.x);
          const oy = Math.min(sb.y2, hb.y2) - Math.max(sb.y, hb.y);
          if (ox > 4 && oy > 4) spacingFlags.push('SIGN<->HEAD_COLLISION@x' + Math.round(sb.x));
        }
      });

      const bottomTextLeaks = texts.filter((x) => x.y2 > 850).map((x) => x.text + '@y' + Math.round(x.y2));
      const brackets = texts.filter((x) => /[\[\]]/.test(x.text)).map((x) => x.text);

      return {
        t: Number(t) || 0,
        sceneId: curStage.spec.id,
        charStrokeCount: charStrokes.length,
        charStrokes: charStrokes.slice(0, 5),
        darkChinCount: darkChinFlags.length,
        overlapCount: overlaps.length,
        overlaps: overlaps.slice(0, 5),
        spacingFlags,
        bottomTextLeaks,
        brackets,
        errs: window.__errs || []
      };
    }

    return { stages, renderAt, qcAuditAt };
  }

  global.TC032_NARRATIVE = {
    PAL,
    clamp, clamp01, lerp, easeInOutCubic, easeOutCubic, easeOutBackSoft,
    evalCam, applyActCam,
    applySmoothSubActDissolve,
    setA, sN, sG, sR, sCI, sEL, sPA, sLN, sTX, addGrad,
    filledQuadRibbonD, solve2BoneIK2D, evalEasyEaseWalk,
    solveHomographyMatrix3d, mountPerspectiveWallSign, syncPerspectiveSigns,
    pxPerCmAt, charScaleAt,
    CAST_PROFILES,
    createNarrativeActor,
    drawGroundedDeliveryTruck,
    buildWorkplaceEnv,
    drawDeskOfficeChair,
    drawMetricDesk,
    drawDiegeticWindow,
    drawTopDownOpenLaptop,
    drawOtsDeskForeground,
    drawStoryBubble,
    drawContextPill,
    drawStepBadge,
    drawOtsShoulder,
    drawTopDownHandIK,
    updatePerspectiveGroundFlow,
    createShutterFlashOverlay,
    createStageRuntime
  };
})(window);
