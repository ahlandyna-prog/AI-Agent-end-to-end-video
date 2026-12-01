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
  function appleSCurve(u) {
    const t = clamp01(u);
    if (t === 0 || t === 1) return t;
    return t < 0.5 ? 0.5 * Math.pow(2 * t, 2.35) : 1 - 0.5 * Math.pow(2 * (1 - t), 2.75);
  }
  function lerpAngleRad(a, b, t) {
    let diff = (b - a) % (Math.PI * 2);
    if (diff > Math.PI) diff -= Math.PI * 2;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * t;
  }

  let __curEvalGlobalT = 0;
  const __VO_LUT = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  function evalVoMouthOpen(tGlobal) {
    const env = global.__VO_ENV_60HZ || '';
    if (!env || env.length < 4) return 0;
    const fIdx = clamp(tGlobal * 60, 0, env.length - 1);
    const sampleAt = (k) => {
      const idx = Math.max(0, Math.min(env.length - 1, k));
      const code = __VO_LUT.indexOf(env[idx]);
      return code > 0 ? (code / 61) : 0;
    };
    const i0 = Math.floor(fIdx);
    const frac = fIdx - i0;
    const a = sampleAt(i0 - 1) * 0.22 + sampleAt(i0) * 0.56 + sampleAt(i0 + 1) * 0.22;
    const b = sampleAt(i0) * 0.22 + sampleAt(i0 + 1) * 0.56 + sampleAt(i0 + 2) * 0.22;
    return clamp01(lerp(a, b, frac));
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
    },
    hendra: {
      gender: 'boy', heightCm: 168, glasses: null,
      jacketA: '#3D687A', jacketB: '#2A4D5C', sleeveNear: '#3D687A', sleeveFar: '#2A4D5C', cuff: '#1F3A45',
      inner: '#F4F9FC', tie: null, lanyard: '#2EB3C0',
      pantsNear: '#1F2855', pantsFar: '#151D40', shoe: '#0E1634', hair: '#1F2855'
    },
    pdp_officer: {
      gender: 'boy', heightCm: 171, glasses: '#2796A3', shieldBadge: true, noHelmet: true,
      jacketA: '#1A3564', jacketB: '#102447', sleeveNear: '#1A3564', sleeveFar: '#102447', cuff: '#0B1A36',
      inner: '#F5FAFD', lapel: '#12284E', tie: '#2EB3C0', lanyard: '#5CE1E6',
      pantsNear: '#16244A', pantsFar: '#0F1936', shoe: '#091126', hair: '#1F2855'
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
      const sFill = isNear ? prof.sleeveNear : prof.sleeveFar;
      // 2-Segment Rigid Chibi Sleeve (L1=50, L2=44) + Rounded #FDFEFE Chibi Mitten Hand (0% dark cuff, 0% white wrist stick, 0% spider forks!)
      const palmPivot = sG({}, g);
      sEL(0, 8.2, 11.4, 12.2, '#B8C8D8', palmPivot, { opacity: '0.42' });
      sEL(-9.4, 5.2, 4.8, 6.5, '#B8C8D8', palmPivot, { opacity: '0.42', transform: 'rotate(-26, -9.4, 5.2)' });
      sPA('M -10.2 1.8 C -11.0 10.2 -8.4 18.8 0 19.0 C 8.4 18.8 11.0 10.2 10.2 1.8 C 8.0 -2.2 -8.0 -2.2 -10.2 1.8 Z', PAL.WHITE, palmPivot);
      const thumbCap = sEL(-9.2, 5.2, 4.2, 6.0, PAL.WHITE, palmPivot, { transform: 'rotate(-26, -9.2, 5.2)' });
      sR(-3.6, 10.6, 1.3, 5.8, '#B8C9DA', 0.65, palmPivot, { opacity: '0.26' });
      sR( 2.3, 10.6, 1.3, 5.8, '#B8C9DA', 0.65, palmPivot, { opacity: '0.26' });

      const shCap = sCI(0, 0, 17.5, sFill, g);
      const upperSleeve = sPA('', sFill, g);
      const elbowCap = sCI(0, 0, 15.6, sFill, g);
      const foreSleeve = sPA('', sFill, g);
      const propSlot = sG({}, g);
      return {
        g, shCap, upperSleeve, elbowCap, foreSleeve, palmPivot, thumbCap, propSlot,
        setNear(near) {
          const col = near ? prof.sleeveNear : prof.sleeveFar;
          shCap.setAttribute('fill', col);
          upperSleeve.setAttribute('fill', col);
          elbowCap.setAttribute('fill', col);
          foreSleeve.setAttribute('fill', col);
        }
      };
    }

    // World-Upright / Natural-Angle Hand-Held Props + Cupped Chibi Palm & Rule-6 Wrapping Fingers (0% Stroke!)
    function buildHeldProp(propSlot, kind) {
      propSlot.innerHTML = '';
      if (!kind) return;
      if (kind === 'phone') {
        const pg = sG({}, propSlot);
        sEL(0, -4, 10.5, 11.5, PAL.WHITE, pg);
        sR(-12, -26, 24, 44, '#0E1A38', 5.5, pg);
        sR(-9.5, -21, 19, 34, '#5CE1E6', 3.5, pg);
        sR(-6.5, -16, 13, 4.5, PAL.WHITE, 2, pg);
        sR(-6.5, -8, 9, 3.5, PAL.TEAL_PRIMARY, 1.5, pg);
        sEL(-11.2, -6, 4.6, 3.6, PAL.WHITE, pg);
        sEL(-11.2,  2, 4.6, 3.6, PAL.WHITE, pg);
        sEL(-11.2, 10, 4.3, 3.4, PAL.WHITE, pg);
        sEL( 11.0,  0, 4.5, 5.6, PAL.WHITE, pg);
      } else if (kind === 'folder' || kind === 'guideBook') {
        const fg = sG({ transform: 'translate(8, -18) rotate(-8)' }, propSlot);
        sEL(-18, 12, 11.5, 11.0, PAL.WHITE, fg);
        sR(-30, -38, 64, 80, 'rgba(8,17,38,0.18)', 8, fg);
        sR(-32, -40, 64, 80, kind === 'guideBook' ? PAL.TEAL_PRIMARY : '#E5A93B', 7, fg);
        sR(-32, -40, 12, 80, kind === 'guideBook' ? PAL.TEAL_DARK : '#B87D14', 4, fg);
        sR(-16, -31, 41, 62, PAL.CREAM_PAPER, 4, fg);
        sR(-10, -21, 29, 5, PAL.NAVY_PRIMARY, 2.5, fg);
        sR(-10, -11, 23, 4.5, PAL.TEAL_BRIGHT, 2, fg);
        sCI(4, 9, 10.5, PAL.MINT_OK, fg);
        sPA('M -0.5 9 L 3 13 L 9.5 5 L 7.5 3.2 L 3 8.8 L 1.2 6.8 Z', PAL.NAVY_DARKEST, fg);
        sR(-35.5, -11.5, 12.5, 7.2, '#CBD9E6', 3.6, fg);
        sR(-34.5, -11.0, 11.5, 6.6, PAL.WHITE, 3.3, fg);
        sR(-35.5, -1.5, 12.5, 7.2, '#CBD9E6', 3.6, fg);
        sR(-34.5, -1.0, 11.5, 6.6, PAL.WHITE, 3.3, fg);
        sR(-34.5,  8.5, 11.5, 6.8, PAL.WHITE, 3.4, fg);
      } else if (kind === 'clipboard') {
        const cg = sG({ transform: 'translate(6, -18) rotate(-6)' }, propSlot);
        sEL(-16, 12, 11.5, 11.0, PAL.WHITE, cg);
        sR(-28, -36, 58, 74, 'rgba(8,17,38,0.18)', 7, cg);
        sR(-30, -38, 58, 74, PAL.OAK_DARK, 7, cg);
        sR(-24, -29, 46, 58, PAL.WHITE, 4, cg);
        sR(-12, -43, 24, 10, '#8C9FB3', 3.5, cg);
        sR(-17, -18, 32, 5, PAL.TEAL_PRIMARY, 2.5, cg);
        sR(-17, -7,  26, 4.5, PAL.SLATE_COOL, 2, cg);
        sR(-17,  4,  29, 4.5, PAL.MINT_DARK, 2, cg);
        sR(-17, 15,  22, 4.5, PAL.CORAL_WARN, 2, cg);
        sR(-33.5, -8, 11.5, 7.0, PAL.WHITE, 3.5, cg);
        sR(-33.5,  2, 11.5, 7.0, PAL.WHITE, 3.5, cg);
      } else if (kind === 'mug') {
        const mg = sG({ transform: 'translate(4, -14)' }, propSlot);
        sEL(-10, 4, 10.5, 10.5, PAL.WHITE, mg);
        sR(-15, -18, 30, 34, PAL.AMBER_WARM, 6, mg);
        sR(12, -10, 9, 17, PAL.AMBER_WARM, 4.5, mg);
        sR(13, -6, 4.5, 9, PAL.MIST_B, 2, mg);
        sR(-12, -15, 24, 5, '#FFF5DC', 2.5, mg);
        sPA('M -5 -23 C -8 -30 -2 -34 -4 -40 C 0 -34 -4 -29 -1 -23 Z', PAL.WHITE, mg, { opacity: '0.65' });
        sPA('M 5 -21 C 2 -28 8 -32 6 -38 C 10 -32 6 -27 9 -21 Z', PAL.WHITE, mg, { opacity: '0.55' });
        sR(-18.5, -4, 11.5, 7.2, PAL.WHITE, 3.6, mg);
        sR(-18.5,  5, 11.5, 7.2, PAL.WHITE, 3.6, mg);
      } else if (kind === 'pen') {
        const pg = sG({ transform: 'rotate(-28)' }, propSlot);
        sEL(0, 3, 9.5, 9.5, PAL.WHITE, pg);
        sR(-3.5, -28, 7, 42, PAL.NAVY_PRIMARY, 3.5, pg);
        sR(-3.5, -18, 7, 4.5, PAL.CYAN_ELEC, 1, pg);
        sPA('M -3.2 -28 L 0 -38 L 3.2 -28 Z', PAL.GOLD_ACCENT, pg);
        sEL(-3.2, -3, 5.2, 4.4, PAL.WHITE, pg);
        sEL( 3.2, -1, 4.8, 4.2, PAL.WHITE, pg);
      } else if (kind === 'giftBox') {
        const gg = sG({ transform: 'translate(-12, -22)' }, propSlot);
        sR(-34, -30, 68, 52, 'rgba(8,17,38,0.18)', 8, gg);
        sR(-36, -32, 68, 52, PAL.AMBER_WARM, 7, gg);
        sR(-39, -37, 74, 14, PAL.CORAL_WARN, 5, gg);
        sR(-8, -37, 12, 57, PAL.GOLD_ACCENT, 2, gg);
        sR(-36, -10, 68, 9, PAL.GOLD_ACCENT, 1, gg);
        sEL(-12, -42, 11, 6.5, PAL.CORAL_WARN, gg, { transform: 'rotate(-18, -12, -42)' });
        sEL(  8, -42, 11, 6.5, PAL.CORAL_WARN, gg, { transform: 'rotate(18, 8, -42)' });
        sCI(-2, -40, 5.0, PAL.GOLD_ACCENT, gg);
        sR(-18, 17, 32, 9.5, PAL.WHITE, 4.7, gg);
      } else if (kind === 'stopCard') {
        const sg = sG({ transform: 'translate(8, -22) rotate(-5)' }, propSlot);
        sEL(-16, 14, 11.0, 10.5, PAL.WHITE, sg);
        sR(-26, -34, 52, 66, 'rgba(8,17,38,0.18)', 7, sg);
        sR(-28, -36, 52, 66, PAL.CORAL_WARN, 7, sg);
        sR(-23, -31, 42, 56, PAL.WHITE, 5, sg);
        sR(-18, -25, 32, 16, PAL.CORAL_WARN, 4, sg);
        sTX(-2, -13.5, 'STOP', 10.5, PAL.WHITE, sg, { weight: 700, allCaps: true });
        sCI(-2, 7, 9.5, '#FDEEEE', sg);
        sR(-9, 5, 14, 4, PAL.CORAL_DARK, 2, sg);
        sR(-31.5, -6, 11.5, 6.8, '#CBD9E6', 3.4, sg);
        sR(-30.5, -5.5, 10.8, 6.2, PAL.WHITE, 3.1, sg);
        sR(-30.5, 4.0, 10.8, 6.2, PAL.WHITE, 3.1, sg);
      } else if (kind === 'redFolder' || kind === 'amberFolder') {
        const isRed = kind === 'redFolder';
        const fg = sG({ transform: 'translate(8, -20) rotate(-7)' }, propSlot);
        sEL(-18, 12, 11.2, 10.8, PAL.WHITE, fg);
        sR(-30, -38, 62, 78, 'rgba(8,17,38,0.18)', 8, fg);
        sR(-32, -40, 62, 78, isRed ? PAL.CORAL_WARN : PAL.AMBER_WARM, 7, fg);
        sR(-32, -40, 12, 78, isRed ? PAL.CORAL_DARK : '#B86E14', 4, fg);
        sR(-16, -31, 39, 60, PAL.CREAM_PAPER, 4, fg);
        sR(-10, -21, 27, 5, isRed ? PAL.CORAL_DARK : PAL.NAVY_PRIMARY, 2.5, fg);
        sR(-10, -11, 21, 4.5, PAL.SLATE_COOL, 2, fg);
        sCI(4, 9, 10.5, isRed ? PAL.CORAL_WARN : PAL.AMBER_WARM, fg);
        if (isRed) {
          sR(-3.5, 7, 15, 4, PAL.WHITE, 2, fg, { transform: 'rotate(45, 4, 9)' });
          sR(-3.5, 7, 15, 4, PAL.WHITE, 2, fg, { transform: 'rotate(-45, 4, 9)' });
        } else {
          sR(-2, 3, 4.2, 8.5, PAL.NAVY_DARKEST, 2, fg);
          sCI(0, 14.5, 2.2, PAL.NAVY_DARKEST, fg);
        }
        sR(-35.5, -11.0, 12.2, 7.0, '#CBD9E6', 3.5, fg);
        sR(-34.5, -10.5, 11.2, 6.4, PAL.WHITE, 3.2, fg);
        sR(-34.5, -0.8, 11.2, 6.4, PAL.WHITE, 3.2, fg);
        sR(-34.5,  8.8, 11.2, 6.4, PAL.WHITE, 3.2, fg);
      } else if (kind === 'twinCards') {
        const tg = sG({ transform: 'translate(10, -22) rotate(-5)' }, propSlot);
        sEL(-18, 14, 11.0, 10.5, PAL.WHITE, tg);
        // Back duplicate card
        sR(-18, -42, 48, 62, 'rgba(8,17,38,0.16)', 7, tg);
        sR(-20, -44, 48, 62, '#DCE7F2', 7, tg);
        sR(-20, -44, 48, 14, PAL.TEAL_MID, 6, tg);
        sCI(-6, -18, 6.5, PAL.TEAL_BRIGHT, tg);
        sR(4, -22, 18, 4.5, PAL.NAVY_PRIMARY, 2, tg);
        sR(4, -14, 14, 4.0, PAL.SLATE_COOL, 2, tg);
        // Front identical card offset cleanly
        sR(-30, -32, 48, 62, 'rgba(8,17,38,0.18)', 7, tg);
        sR(-32, -34, 48, 62, PAL.WHITE, 7, tg);
        sR(-32, -34, 48, 14, PAL.NAVY_PRIMARY, 6, tg);
        sCI(-18, -8, 6.5, PAL.TEAL_BRIGHT, tg);
        sR(-8, -12, 18, 4.5, PAL.NAVY_PRIMARY, 2, tg);
        sR(-8, -4, 14, 4.0, PAL.SLATE_COOL, 2, tg);
        sR(-24, 8, 32, 4.5, PAL.GOLD_ACCENT, 2, tg);
        sR(-35.5, -6, 11.5, 6.6, '#CBD9E6', 3.3, tg);
        sR(-34.5, -5.5, 10.8, 6.0, PAL.WHITE, 3.0, tg);
        sR(-34.5,  4.0, 10.8, 6.0, PAL.WHITE, 3.0, tg);
      } else if (kind === 'optOutCard') {
        const og = sG({ transform: 'translate(8, -22) rotate(-4)' }, propSlot);
        sEL(-16, 12, 10.8, 10.5, PAL.WHITE, og);
        sR(-26, -34, 54, 66, 'rgba(8,17,38,0.18)', 7, og);
        sR(-28, -36, 54, 66, PAL.WHITE, 7, og);
        sR(-28, -36, 54, 15, PAL.CORAL_WARN, 6, og);
        sR(-20, -31, 24, 5, PAL.WHITE, 2.5, og);
        sCI(-1, 3, 12.5, '#FDEEEE', og);
        sCI(-1, 3, 9.5, PAL.CORAL_WARN, og);
        sR(-7.5, 1.2, 13, 3.6, PAL.WHITE, 1.8, og, { transform: 'rotate(45, -1, 3)' });
        sR(-7.5, 1.2, 13, 3.6, PAL.WHITE, 1.8, og, { transform: 'rotate(-45, -1, 3)' });
        sR(-18, 20, 34, 4.5, PAL.SLATE_COOL, 2, og);
        sR(-31.5, -6, 11.2, 6.6, '#CBD9E6', 3.3, og);
        sR(-30.5, -5.5, 10.6, 6.0, PAL.WHITE, 3.0, og);
        sR(-30.5,  4.0, 10.6, 6.0, PAL.WHITE, 3.0, og);
      } else if (kind === 'stamp') {
        const stg = sG({ transform: 'translate(4, -14) rotate(-6)' }, propSlot);
        sEL(0, 6, 10.5, 9.5, PAL.WHITE, stg);
        // Handle knob + neck + rubber stamp base
        sPA('M -8 -28 C -9 -38 9 -38 8 -28 L 5 -8 L -5 -8 Z', PAL.NAVY_PRIMARY, stg);
        sCI(0, -30, 8.5, PAL.OAK_MID, stg);
        sR(-16, -9, 32, 9, '#8CA2B8', 3, stg);
        sR(-20, -1, 40, 10, PAL.NAVY_DEEP, 3.5, stg);
        sR(-18, 8, 36, 5, PAL.TEAL_PRIMARY, 2, stg);
        sEL(-9, -15, 5.2, 4.2, PAL.WHITE, stg);
        sEL( 9, -15, 5.2, 4.2, PAL.WHITE, stg);
        sEL(-9, -6, 5.0, 4.0, PAL.WHITE, stg);
      } else if (kind === 'loupe') {
        const lg = sG({ transform: 'translate(6, -24) rotate(14)' }, propSlot);
        sEL(-2, 18, 10.5, 10.0, PAL.WHITE, lg);
        // Handle
        sR(-4.5, 2, 9, 26, PAL.OAK_DARK, 4, lg);
        sR(-5.5, 0, 11, 6, '#8CA2B8', 2.5, lg);
        // Translucent cyan lens & outer lineless ring via evenodd path
        sCI(0, -20, 20, PAL.CYAN_ELEC, lg, { opacity: '0.28' });
        sPA('M -12 -32 C -6 -37 6 -37 12 -32 C 5 -31 -5 -31 -12 -32 Z', PAL.WHITE, lg, { opacity: '0.68' });
        sPA(
          'M 0 -43 A 23 23 0 1 0 0 3 A 23 23 0 1 0 0 -43 Z ' +
          'M 0 -37 A 17 17 0 1 1 0 -3 A 17 17 0 1 1 0 -37 Z',
          PAL.NAVY_PRIMARY, lg, { 'fill-rule': 'evenodd' }
        );
        sEL(-5.5, 12, 5.4, 4.2, PAL.WHITE, lg);
        sEL( 5.5, 14, 5.0, 4.0, PAL.WHITE, lg);
      } else if (kind === 'envelopeErr' || kind === 'envelopeClean') {
        const isErr = kind === 'envelopeErr';
        const eg = sG({ transform: 'translate(8, -18) rotate(-8)' }, propSlot);
        sEL(-16, 10, 10.5, 10.0, PAL.WHITE, eg);
        sR(-26, -20, 56, 38, 'rgba(8,17,38,0.18)', 5, eg);
        sR(-28, -22, 56, 38, PAL.WHITE, 5, eg);
        sPA('M -28 -22 L 0 -1 L 28 -22 Z', isErr ? '#FAD6D4' : '#D9F3F5', eg);
        sR(-28, 10, 56, 6, isErr ? PAL.CORAL_WARN : PAL.TEAL_PRIMARY, 2, eg);
        sCI(16, -12, 8.0, isErr ? PAL.CORAL_WARN : PAL.TEAL_BRIGHT, eg);
        if (isErr) {
          sR(11.5, -13.4, 9.0, 2.8, PAL.WHITE, 1.4, eg, { transform: 'rotate(45, 16, -12)' });
          sR(11.5, -13.4, 9.0, 2.8, PAL.WHITE, 1.4, eg, { transform: 'rotate(-45, 16, -12)' });
        } else {
          sPA('M 12.2 -12 L 15 -9.2 L 20.2 -14.8 L 18.8 -16.2 L 15 -11.8 L 13.6 -13.2 Z', PAL.WHITE, eg);
        }
        sR(-31.5, -6, 11.2, 6.4, '#CBD9E6', 3.2, eg);
        sR(-30.5, -5.5, 10.5, 5.8, PAL.WHITE, 2.9, eg);
        sR(-30.5,  3.5, 10.5, 5.8, PAL.WHITE, 2.9, eg);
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
          const shX = sideSign * 44, shY = -108;
          const tgtX = sideSign * (60 - 4 * Math.max(0, swing));
          const tgtY = -20 - 16 * swing;
          const ik = solve2BoneIK2D(shX, shY, tgtX, tgtY, 50, 44, -sideSign);
          const fdx = ik.wx - ik.ex, fdy = ik.wy - ik.ey;
          const fl = Math.max(1, Math.hypot(fdx, fdy));
          const ux = fdx / fl, uy = fdy / fl;
          setA(arm.shCap, { cx: shX.toFixed(1), cy: shY.toFixed(1), r: '17.5' });
          arm.upperSleeve.setAttribute('d', filledQuadRibbonD(shX, shY, (shX + ik.ex) * 0.5, (shY + ik.ey) * 0.5, ik.ex, ik.ey, 17.5, 15.6, 5));
          setA(arm.elbowCap, { cx: ik.ex.toFixed(1), cy: ik.ey.toFixed(1), r: '15.6' });
          arm.foreSleeve.setAttribute('d', filledQuadRibbonD(ik.ex, ik.ey, (ik.ex + ik.wx) * 0.5, (ik.ey + ik.wy) * 0.5, ik.wx, ik.wy, 15.6, 13.8, 5));
          const hx = ik.wx + ux * 2.5, hy = ik.wy + uy * 2.5;
          const angDeg = Math.atan2(fdy, fdx) * 180 / Math.PI - 90;
          arm.palmPivot.setAttribute('transform', `translate(${hx.toFixed(1)}, ${hy.toFixed(1)}) rotate(${angDeg.toFixed(1)}) scale(${sideSign < 0 ? 0.88 : -0.88}, 0.88)`);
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
        if (prof.shieldBadge) {
          sPA('M 0 -56 L 6.4 -53.2 L 5.8 -46.4 C 5.4 -43.2 2.4 -40.8 0 -39.6 C -2.4 -40.8 -5.4 -43.2 -5.8 -46.4 L -6.4 -53.2 Z', PAL.TEAL_PRIMARY, placketG);
          sPA('M -2.3 -47.4 L -0.4 -45.5 L 2.9 -49.4 L 1.8 -50.4 L -0.4 -47.7 L -1.3 -48.6 Z', PAL.WHITE, placketG);
        }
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
    const mouthTongue = sPA('', '#E87A74', mouthPivot);
    const mouthTeeth = sPA('', PAL.WHITE, mouthPivot);

    const sweatG = sG({ opacity: '0', transform: 'translate(52, -82)' }, headG);
    sPA('M 0 -11 C 6 -2 8 6 0 10 C -8 6 -6 -2 0 -11 Z', PAL.CYAN_ELEC, sweatG);
    sCI(-1.8, 2, 2.0, PAL.WHITE, sweatG, { opacity: '0.8' });
    sPA('M -14 -24 C -10 -18 -9 -13 -14 -10 C -19 -13 -18 -18 -14 -24 Z', PAL.CYAN_ELEC, sweatG, { opacity: '0.85' });

    // Lineless comic crimson anger vein mark (💢, 0% stroke!) for 'furious' / intense 'angry' mood
    const angerVeinG = sG({ opacity: '0', transform: 'translate(-46, -124)' }, headG);
    sPA('M -13 -3 L -3 -3 L -3 -13 L 1 -13 L 1 1 L -13 1 Z', '#FF524A', angerVeinG);
    sPA('M 13 -3 L 3 -3 L 3 -13 L -1 -13 L -1 1 L 13 1 Z', '#FF524A', angerVeinG, { transform: 'translate(4, 0)' });
    sPA('M -13 7 L -3 7 L -3 17 L 1 17 L 1 3 L -13 3 Z', '#FF524A', angerVeinG);
    sPA('M 13 7 L 3 7 L 3 17 L -1 17 L -1 3 L 13 3 Z', '#FF524A', angerVeinG, { transform: 'translate(4, 0)' });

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
    // Continuous smoothed biomechanical & emotional state (eliminates 1-frame gesture/expression snaps!)
    let __prevClockT = null;
    const __sm = {
      init: false,
      bodyDir: opts.initDir !== undefined ? opts.initDir : 0.25,
      headDir: opts.initDir !== undefined ? opts.initDir : 0.25,
      gaze: opts.initDir !== undefined ? opts.initDir : 0.25,
      bangs: opts.initDir !== undefined ? opts.initDir : 0.25,
      backHair: opts.initDir !== undefined ? opts.initDir : 0.25,
      smile: 0.32,
      gloom: 0,
      sweat: 0,
      eyeScaleX: 1,
      eyeSquintY: 1,
      browLiftL: 0,
      browLiftR: 0,
      browAngL: 0,
      browAngR: 0,
      cheekOp: 0.24,
      leanRot: 0,
      sighDrop: 0,
      mouthO: 0,
      angerAmt: 0,
      armInitL: false, th1L: Math.PI * 0.5, th2L: Math.PI * 0.5, propOpL: 1,
      armInitR: false, th1R: Math.PI * 0.5, th2R: Math.PI * 0.5, propOpR: 1
    };

    function evalMoodTarget(mood, state) {
      let smile = 0.32, gloom = 0, sweat = state.sweat ? 0.92 : 0, anger = 0;
      let eyeSquintY = 1.0, eyeScaleX = 1.0;
      let bLiftL = 0, bLiftR = 0, bAngL = 0, bAngR = 0;
      let cheekCol = '#F4978E', cheekOp = 0.24, lean = 0, sigh = state.sighAmt ? 5.2 * state.sighAmt : 0, mouthO = 0;

      // SVG Rotation Sign: +deg on Left Brow tilts inner nose end DOWN (\); -deg on Right Brow tilts inner nose end DOWN (/) -> True Angry V-Scowl (\ /)!
      if (mood === 'furious') {
        smile = -1.0;
        gloom = 0.90;
        anger = 1.0;
        eyeSquintY = 0.78;
        bLiftL = 5.2; bLiftR = 5.2;
        bAngL = 20.5; bAngR = -20.5;
        cheekCol = '#E0443E'; cheekOp = 0.50;
        lean = 5.8;
      } else if (mood === 'angry' || mood === 'stressed') {
        smile = -0.92;
        gloom = 0.76;
        anger = mood === 'angry' ? 0.65 : 0.25;
        sweat = Math.max(sweat, mood === 'stressed' ? 0.85 : 0.0);
        eyeSquintY = 0.84;
        bLiftL = 3.8; bLiftR = 3.8;
        bAngL = 15.5; bAngR = -15.5;
        cheekCol = '#E85D56'; cheekOp = 0.40;
        lean = 4.4;
      } else if (mood === 'panic') {
        smile = -0.75;
        gloom = 0.54;
        sweat = 1.0;
        eyeSquintY = 1.22; eyeScaleX = 1.12;
        bLiftL = -4.5; bLiftR = -4.5;
        bAngL = -14.0; bAngR = 14.0;
        cheekOp = 0.16;
        lean = -3.8;
        mouthO = 0.82;
      } else if (mood === 'startled' || mood === 'shocked' || mood === 'surprised') {
        smile = -0.35;
        gloom = 0.32;
        sweat = Math.max(sweat, 0.92);
        eyeSquintY = 1.15; eyeScaleX = 1.08;
        bLiftL = -5.2; bLiftR = -5.2;
        bAngL = -9.5; bAngR = 9.5;
        cheekOp = 0.18;
        lean = -2.6;
        mouthO = 0.58;
      } else if (mood === 'concerned') {
        smile = -0.62;
        gloom = 0.56;
        bLiftL = -1.8; bLiftR = -1.8;
        bAngL = -9.5; bAngR = 9.5;
        lean = 2.6;
      } else if (mood === 'frustrated') {
        smile = -0.78;
        gloom = 0.80;
        anger = 0.45;
        eyeSquintY = 0.88;
        bLiftL = 3.0; bLiftR = 3.0;
        bAngL = 12.5; bAngR = -12.5;
        lean = 3.2;
      } else if (mood === 'empathetic') {
        smile = 0.44;
        gloom = 0;
        bLiftL = -2.2; bLiftR = -2.2;
        bAngL = -4.6; bAngR = 4.6;
        cheekOp = 0.30;
        lean = 2.2;
      } else if (mood === 'curious' || mood === 'pondering') {
        // Expressive asymmetric inquisitive brows + gentle head/torso curiosity!
        smile = 0.24;
        bLiftL = -4.2; bLiftR = 1.2;
        bAngL = -3.5; bAngR = -5.2;
        lean = 1.4;
      } else if (mood === 'relieved') {
        smile = 0.84;
        eyeSquintY = 0.93;
        bLiftL = -2.6; bLiftR = -2.6;
        bAngL = -2.2; bAngR = 2.2;
        cheekOp = 0.34;
        sigh = Math.max(sigh, 3.8);
      } else if (mood === 'calm_assured') {
        smile = 0.72;
        bLiftL = -2.0; bLiftR = -2.0;
        bAngL = 1.5; bAngR = -1.5;
        cheekOp = 0.28;
      } else if (mood === 'determined' || mood === 'focused') {
        smile = mood === 'determined' ? 0.38 : 0.22;
        bLiftL = 1.8; bLiftR = 1.8;
        bAngL = 6.2; bAngR = -6.2;
        lean = 1.8;
      } else if (mood === 'proud' || mood === 'smile') {
        smile = mood === 'proud' ? 1.0 : 0.90;
        eyeSquintY = mood === 'proud' ? 0.94 : 1.0;
        bLiftL = -2.8; bLiftR = -2.8;
        bAngL = -2.5; bAngR = 2.5;
        cheekOp = 0.32;
      }
      return { smile, gloom, sweat, anger, eyeSquintY, eyeScaleX, bLiftL, bLiftR, bAngL, bAngR, cheekCol, cheekOp, lean, sigh, mouthO };
    }

    function update(state = {}) {
      const tSec      = state.t || 0;
      const clockT    = __curEvalGlobalT || tSec;
      const dtRaw     = __prevClockT !== null ? (clockT - __prevClockT) : 999;
      __prevClockT    = clockT;
      const canSmooth = __sm.init && dtRaw > 0.0005 && dtRaw <= 0.16;
      const aPose     = canSmooth ? (1 - Math.exp(-dtRaw / 0.115)) : 1.0;
      const aFace     = canSmooth ? (1 - Math.exp(-dtRaw / 0.090)) : 1.0;
      __sm.init       = true;

      const walkAmt   = clamp01(state.walkAmt || 0);
      const phase     = state.phase !== undefined ? state.phase : (tSec * Math.PI * 2 * 1.12);
      const sitAmt    = clamp01(state.sitAmt || 0);
      const rawBody   = clamp(state.uBodyDir !== undefined ? state.uBodyDir : 0.25, -1, 1);
      const rawHead   = clamp(state.uHeadDir !== undefined ? state.uHeadDir : rawBody, -1, 1);
      const rawGaze   = clamp(state.uGaze !== undefined ? state.uGaze : rawHead, -1, 1);
      const rawBangs  = clamp(state.uBangs !== undefined ? state.uBangs : rawHead, -1, 1);
      const rawBack   = clamp(state.uBackHair !== undefined ? state.uBackHair : rawHead, -1, 1);

      __sm.bodyDir  = lerp(__sm.bodyDir,  rawBody,  aPose);
      __sm.headDir  = lerp(__sm.headDir,  rawHead,  aPose);
      __sm.gaze     = lerp(__sm.gaze,     rawGaze,  aFace);
      __sm.bangs    = lerp(__sm.bangs,    rawBangs, aPose);
      __sm.backHair = lerp(__sm.backHair, rawBack,  aPose);

      const uBodyDir  = __sm.bodyDir;
      const uHeadDir  = __sm.headDir;
      const uGaze     = __sm.gaze;
      const uBangs    = __sm.bangs;
      const uBackHair = __sm.backHair;
      const mood      = state.mood || 'neutral';
      const gesture   = state.gesture || 'idle';

      const isPhoneGesture = gesture === 'phoneEar' || gesture === 'stressedCall' || gesture === 'furiousCall' || gesture === 'listenNote';
      const phoneEarSide = uHeadDir > 0.15 ? -1 : 1;
      let propL = state.propL || null;
      let propR = state.propR || null;
      if (isPhoneGesture && (propL === 'phone' || propR === 'phone')) {
        propL = phoneEarSide < 0 ? 'phone' : null;
        propR = phoneEarSide > 0 ? 'phone' : null;
      }

      if (propL !== curPropL) {
        buildHeldProp(armL.propSlot, propL);
        curPropL = propL;
        if (canSmooth && propL) __sm.propOpL = 0.15;
      }
      if (propR !== curPropR) {
        buildHeldProp(armR.propSlot, propR);
        curPropR = propR;
        if (canSmooth && propR) __sm.propOpR = 0.15;
      }
      __sm.propOpL = lerp(__sm.propOpL, propL ? 1 : 0, aFace);
      __sm.propOpR = lerp(__sm.propOpR, propR ? 1 : 0, aFace);
      armL.propSlot.setAttribute('opacity', (propL ? __sm.propOpL : 0).toFixed(3));
      armR.propSlot.setAttribute('opacity', (propR ? __sm.propOpR : 0).toFixed(3));

      chairBackG.setAttribute('display', (sitAmt > 0.15 && state.showChair !== false) ? 'block' : 'none');

      const absBody = Math.abs(uBodyDir);
      const frontBody = 1 - absBody;
      const absHead = Math.abs(uHeadDir);
      const breath = Math.sin(tSec * 2.1 + __actorUid) * (1 - walkAmt * 0.7);
      const idleWeightShift = (1 - walkAmt) * (1 - sitAmt) * Math.sin(tSec * 1.15 + __actorUid * 0.7) * 1.8;

      const mTarget = evalMoodTarget(mood, state);
      __sm.smile      = lerp(__sm.smile,      mTarget.smile,      aFace);
      __sm.gloom      = lerp(__sm.gloom,      mTarget.gloom,      aFace);
      __sm.sweat      = lerp(__sm.sweat,      mTarget.sweat,      aFace);
      __sm.eyeSquintY = lerp(__sm.eyeSquintY, mTarget.eyeSquintY, aFace);
      __sm.eyeScaleX  = lerp(__sm.eyeScaleX,  mTarget.eyeScaleX,  aFace);
      __sm.browLiftL  = lerp(__sm.browLiftL,  mTarget.bLiftL,     aFace);
      __sm.browLiftR  = lerp(__sm.browLiftR,  mTarget.bLiftR,     aFace);
      __sm.browAngL   = lerp(__sm.browAngL,   mTarget.bAngL,      aFace);
      __sm.browAngR   = lerp(__sm.browAngR,   mTarget.bAngR,      aFace);
      __sm.cheekOp    = lerp(__sm.cheekOp,    mTarget.cheekOp,    aFace);
      __sm.leanRot    = lerp(__sm.leanRot,    mTarget.lean,       aPose);
      __sm.sighDrop   = lerp(__sm.sighDrop,   mTarget.sigh,       aPose);
      __sm.mouthO     = lerp(__sm.mouthO,     mTarget.mouthO,     aFace);
      __sm.angerAmt   = lerp(__sm.angerAmt,   mTarget.anger || 0, aFace);

      const smileWarm = __sm.smile;
      gloomRect.setAttribute('opacity', __sm.gloom.toFixed(2));
      sweatG.setAttribute('opacity', __sm.sweat.toFixed(2));
      if (__sm.sweat > 0.05) {
        const swBob = Math.sin(tSec * 5.2) * 2.4;
        sweatG.setAttribute('transform', `translate(52, ${(-82 + swBob).toFixed(1)})`);
      }
      const veinOp = __sm.angerAmt > 0.35 ? clamp01((__sm.angerAmt - 0.35) / 0.45) : 0;
      angerVeinG.setAttribute('opacity', veinOp.toFixed(2));
      if (veinOp > 0.05) {
        const vPulse = 0.92 + 0.14 * Math.abs(Math.sin(tSec * 8.5));
        const vx = uHeadDir >= 0 ? -44 : 44;
        angerVeinG.setAttribute('transform', `translate(${vx}, -126) scale(${vPulse.toFixed(2)})`);
      }

      const blinkOpen = state.blinkOpen !== undefined
        ? state.blinkOpen
        : evalBlinkOpen(tSec, __actorUid, state.extraBlinks || []);

      const uSitLower = sitAmt >= 0.999 ? 1 : easeInOutCubic(clamp01(sitAmt / 0.62));
      const uSeatLift = sitAmt <= 0.62 ? 0 : easeInOutCubic(clamp01((sitAmt - 0.62) / 0.38));
      const sitDropY = 38 * uSitLower;
      const sitForwardLean = 4.0 * Math.sin(Math.PI * uSitLower) * (uBodyDir >= 0 ? 1 : -1) * (1 - uSeatLift * 0.5);
      const sighDrop = __sm.sighDrop;
      const slouchRot = __sm.leanRot * (uBodyDir >= 0 ? 1 : -1);
      const panicJoltY = (mood === 'panic' && sitAmt < 0.35) ? (-Math.abs(Math.sin(tSec * 11.0)) * 3.2) : 0;
      const angryStompY = (__sm.angerAmt > 0.5 && sitAmt < 0.25 && state.isSpeaking) ? (-Math.abs(Math.sin(tSec * 6.4)) * 2.6) : 0;
      const bobY = 2.2 * Math.cos(2 * phase) * walkAmt * (1 - uSitLower) + breath * 1.4 + sitDropY + sighDrop + panicJoltY + angryStompY;
      const swayX = 2.0 * Math.sin(phase) * frontBody * walkAmt * (1 - uSitLower) + idleWeightShift;
      const contraTilt = -1.1 * Math.sin(phase) * frontBody * walkAmt * (1 - uSitLower) + 0.9 * uBodyDir * walkAmt * (1 - uSitLower) + slouchRot + sitForwardLean + idleWeightShift * 0.32;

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

      const nodAdd = state.nodAmt ? Math.sin(tSec * 4.8 + __actorUid * 0.4) * state.nodAmt : 0;
      const shakeX = state.headShake ? (Math.sin(tSec * 10.5) * 5.8 * state.headShake) : 0;
      const curTiltBias = (mood === 'curious' || mood === 'pondering') ? 2.8 : (mood === 'empathetic' ? 2.2 : (mood === 'concerned' ? 2.2 : 0));
      const headNodY = 1.0 * Math.cos(2 * phase - 0.55) * walkAmt + breath * 0.7 + nodAdd + sighDrop * 0.45;
      const headTilt = -contraTilt * 0.35 + 1.0 * Math.sin(phase - 0.35) * uBodyDir * walkAmt + curTiltBias + (state.headShake ? Math.sin(tSec * 10.5) * 2.5 * state.headShake : 0);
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
      const eyeScaleY = Math.max(0.08, blinkOpen * __sm.eyeSquintY);
      const eScL = scaleL * __sm.eyeScaleX;
      const eScR = scaleR * __sm.eyeScaleX;
      eyeLSocket.setAttribute('transform', `translate(${(sockLX + gazeShiftX * scaleL).toFixed(2)}, ${(sockY + gazeShiftY).toFixed(2)}) scale(${eScL.toFixed(3)}, ${eyeScaleY.toFixed(3)})`);
      eyeRSocket.setAttribute('transform', `translate(${(sockRX + gazeShiftX * scaleR).toFixed(2)}, ${(sockY + gazeShiftY).toFixed(2)}) scale(${eScR.toFixed(3)}, ${eyeScaleY.toFixed(3)})`);
      const glintX = 2.1 * (Math.abs(uGaze) > 0.15 ? Math.sign(uGaze) : 1);
      setA(eyeLglint, { cx: glintX.toFixed(2), cy: '-3.6', opacity: blinkOpen < 0.35 ? '0' : '1' });
      setA(eyeRglint, { cx: glintX.toFixed(2), cy: '-3.6', opacity: blinkOpen < 0.35 ? '0' : '1' });

      const browLX = sockLX - 4.2 * scaleL + 1.5 * uGaze;
      const browRX = sockRX + 3.8 * scaleR + 1.5 * uGaze;
      browLPivot.setAttribute('transform', `translate(${browLX.toFixed(2)}, ${(-72.2 + __sm.browLiftL).toFixed(2)}) rotate(${(__sm.browAngL - 1.8 * uHeadDir).toFixed(1)}) scale(${scaleL.toFixed(3)}, 1)`);
      browRPivot.setAttribute('transform', `translate(${browRX.toFixed(2)}, ${(-72.2 + __sm.browLiftR).toFixed(2)}) rotate(${(__sm.browAngR - 1.8 * uHeadDir).toFixed(1)}) scale(${scaleR.toFixed(3)}, 1)`);

      setA(cheekL, { cx: (sockLX - 8 * scaleL).toFixed(1), cy: '-35.5', rx: (9.2 * scaleL).toFixed(1), fill: mTarget.cheekCol, opacity: __sm.cheekOp.toFixed(2) });
      setA(cheekR, { cx: (sockRX + 8 * scaleR).toFixed(1), cy: '-35.5', rx: (9.2 * scaleR).toFixed(1), fill: mTarget.cheekCol, opacity: __sm.cheekOp.toFixed(2) });

      const mouthX = 22.5 * uHeadDir;
      const mouthY = -25.8 + 0.8 * absHead;
      if (mustacheEl) {
        mustacheEl.setAttribute('transform', `translate(${mouthX.toFixed(1)}, 0) scale(${(1 - 0.12 * absHead).toFixed(2)}, 1)`);
      }

      let speechOpen = 0;
      if (state.talkOpen !== undefined) {
        speechOpen = clamp01(state.talkOpen);
      } else if (state.isSpeaking) {
        const envVal = evalVoMouthOpen(__curEvalGlobalT);
        const syllMod = 0.85 + 0.15 * Math.sin(tSec * 15.2 + __actorUid * 1.3);
        speechOpen = envVal > 0.06 ? clamp01(envVal * syllMod) : 0;
      }
      const effOpen = Math.max(speechOpen, __sm.mouthO * 0.72);

      if (effOpen > 0.08 && __sm.angerAmt > 0.45) {
        // Expressive angry shouting mouth (wide downturned corners + white upper teeth glint + dark cavity!)
        const rxM = (8.8 + 3.0 * effOpen) * (1 - 0.10 * absHead);
        const ryM = 3.8 + 6.4 * effOpen;
        mouthPath.setAttribute(
          'd',
          `M ${(-rxM).toFixed(1)} ${(ryM * 0.52).toFixed(1)} ` +
          `C ${(-rxM * 0.92).toFixed(1)} ${(-ryM * 0.85).toFixed(1)} ${(rxM * 0.92).toFixed(1)} ${(-ryM * 0.85).toFixed(1)} ${rxM.toFixed(1)} ${(ryM * 0.52).toFixed(1)} ` +
          `Q 0 ${(ryM * 0.22).toFixed(1)} ${(-rxM).toFixed(1)} ${(ryM * 0.52).toFixed(1)} Z`
        );
        const tw = rxM * 0.72;
        mouthTeeth.setAttribute(
          'd',
          `M ${(-tw).toFixed(1)} ${(-ryM * 0.46).toFixed(1)} Q 0 ${(-ryM * 0.62).toFixed(1)} ${tw.toFixed(1)} ${(-ryM * 0.46).toFixed(1)} ` +
          `L ${(tw * 0.92).toFixed(1)} ${(-ryM * 0.12).toFixed(1)} L ${(-tw * 0.92).toFixed(1)} ${(-ryM * 0.12).toFixed(1)} Z`
        );
        mouthTongue.setAttribute(
          'd',
          `M ${(-tw * 0.65).toFixed(1)} ${(ryM * 0.34).toFixed(1)} Q 0 ${(ryM * 0.02).toFixed(1)} ${(tw * 0.65).toFixed(1)} ${(ryM * 0.34).toFixed(1)} Z`
        );
      } else if (effOpen > 0.08) {
        mouthTeeth.setAttribute('d', '');
        const rxM = (6.6 + 1.9 * effOpen) * (1 - 0.12 * absHead) * (__sm.mouthO > 0.3 && speechOpen < 0.1 ? 0.82 : 1.0);
        const ryM = 2.6 + 5.8 * effOpen;
        mouthPath.setAttribute('d', `M ${(-rxM).toFixed(1)} -0.6 C ${(-rxM).toFixed(1)} ${(-ryM * 0.72).toFixed(1)} ${rxM.toFixed(1)} ${(-ryM * 0.72).toFixed(1)} ${rxM.toFixed(1)} -0.6 C ${rxM.toFixed(1)} ${(ryM * 1.05).toFixed(1)} ${(-rxM).toFixed(1)} ${(ryM * 1.05).toFixed(1)} ${(-rxM).toFixed(1)} -0.6 Z`);
        if (effOpen > 0.22) {
          const tw = rxM * 0.68;
          const tyTop = ryM * 0.18;
          const tyBot = ryM * 0.92;
          mouthTongue.setAttribute('d', `M ${(-tw).toFixed(1)} ${tyBot.toFixed(1)} Q 0 ${(-tyTop).toFixed(1)} ${tw.toFixed(1)} ${tyBot.toFixed(1)} Q 0 ${(tyBot + 1.2).toFixed(1)} ${(-tw).toFixed(1)} ${tyBot.toFixed(1)} Z`);
        } else {
          mouthTongue.setAttribute('d', '');
        }
      } else if (smileWarm < -0.2) {
        mouthTeeth.setAttribute('d', '');
        mouthTongue.setAttribute('d', '');
        const frownDepth = 2.6 + 2.8 * clamp01((-smileWarm - 0.2) / 0.8);
        const mw = 8.4 + 1.4 * __sm.angerAmt;
        mouthPath.setAttribute('d', `M ${-mw} ${frownDepth.toFixed(1)} Q 0 ${(-3.2 - frownDepth * 0.45).toFixed(1)} ${mw} ${frownDepth.toFixed(1)} Q ${mw - 1.2} ${(frownDepth + 2.2).toFixed(1)} 0 ${(frownDepth - 2.0).toFixed(1)} Q ${-mw + 1.2} ${(frownDepth + 2.2).toFixed(1)} ${-mw} ${frownDepth.toFixed(1)} Z`);
      } else {
        mouthTeeth.setAttribute('d', '');
        mouthTongue.setAttribute('d', '');
        const mw = 7.8 + 1.8 * Math.max(0, smileWarm);
        const md = 5.0 + 2.5 * Math.max(0, smileWarm);
        mouthPath.setAttribute('d', `M ${(-mw).toFixed(1)} -1.8 Q 0 ${md.toFixed(1)} ${mw.toFixed(1)} -1.8 C ${(mw + 0.9).toFixed(1)} -0.3 ${(mw - 0.2).toFixed(1)} 1.4 ${(mw - 1.6).toFixed(1)} 2.0 Q 0 ${(md + 2.0).toFixed(1)} ${(-mw + 1.6).toFixed(1)} 2.0 C ${(-mw + 0.2).toFixed(1)} 1.4 ${(-mw - 0.9).toFixed(1)} -0.3 ${(-mw).toFixed(1)} -1.8 Z`);
      }
      mouthPivot.setAttribute('transform', `translate(${mouthX.toFixed(2)}, ${mouthY.toFixed(2)}) rotate(${(-5.2 * uHeadDir).toFixed(1)}) scale(${(1 - 0.14 * absHead).toFixed(3)}, 1)`);

      // Legs (Golden TC002 LU3 Flared Trousers + Floor-Locked Grounded Shoes & Crisp Swing Lift!)
      let footSumX = 0;
      function evalLeg(leg, p, frontSideSign) {
        const walkAct = walkAmt * (1 - uSitLower);
        const stepFwd = Math.sin(p) * walkAct;
        const passLift = Math.max(0, Math.cos(p)) * walkAct;

        const hipX = frontSideSign * (27 * frontBody + 10.5 * absBody);
        const hipY = -195;

        // Exact floor-locked ankle Y in bodyG space: bobY + groundedAnkleY + 20 === +4.5 (0.0px float on stance!)
        const groundedAnkleY = -15.5 - bobY;
        const swingLift = 15.2 * Math.pow(passLift, 1.25);

        const walkDirSign = Math.abs(uBodyDir) >= 0.14 ? Math.sign(uBodyDir) : 0;
        const strideAmp = Math.max(Math.abs(uBodyDir), 0.52) * walkDirSign;
        const standAnkleX = hipX + (25 * stepFwd) * strideAmp + frontSideSign * (2.5 * passLift * frontBody);
        const standAnkleY = groundedAnkleY - swingLift;

        const sitKneeX = hipX + 54 * uBodyDir;
        const sitKneeY = -180;
        const sitAnkleX = sitKneeX + 5 * uBodyDir;
        const seatLiftY = (16.2 + 1.4 * frontSideSign * uBodyDir) * uSeatLift;
        const sitAnkleY = groundedAnkleY - seatLiftY;

        const standKneeX = (hipX + standAnkleX) * 0.5 + (13 * passLift + 3.5 * Math.max(0, -stepFwd)) * strideAmp;
        const standKneeY = (hipY + standAnkleY) * 0.5 - 5.5 * passLift;

        const kneeX = lerp(standKneeX, sitKneeX, uSitLower);
        const kneeY = lerp(standKneeY, sitKneeY, uSitLower);
        const ankleX = lerp(standAnkleX, sitAnkleX, uSitLower);
        const ankleY = lerp(standAnkleY, sitAnkleY, uSitLower);

        leg.thighRibbon.setAttribute('d', filledQuadRibbonD(hipX, hipY, (hipX + kneeX) * 0.5, (hipY + kneeY) * 0.5, kneeX, kneeY, 20.5, 21.5, 5));
        setA(leg.kneeCapEl, { cx: kneeX.toFixed(1), cy: kneeY.toFixed(1), r: '21.5' });
        leg.legRibbon.setAttribute('d', filledQuadRibbonD(kneeX, kneeY, (kneeX + ankleX) * 0.5, (kneeY + ankleY - 9.5) * 0.5, ankleX, ankleY - 9.5, 21.2, 22.0, 5));

        const walkFootAng = (-10.5 * stepFwd + 13.0 * passLift) * strideAmp * (1 - uSitLower);
        const sitFootAng = 5.5 * uSeatLift * uBodyDir;
        const footAng = walkFootAng + sitFootAng;
        const footScale = 1 + 0.06 * stepFwd * frontBody * (1 - uSitLower);
        const sx = ankleX + 4.5 * uBodyDir;
        const sy = ankleY;
        footSumX += sx;
        leg.shoeEl.setAttribute('d', 'M -24 -12 L 24 -12 C 26 7 19 20 0 20 C -19 20 -26 7 -24 -12 Z');
        leg.shoeEl.setAttribute('transform', `translate(${sx.toFixed(1)}, ${sy.toFixed(1)}) rotate(${footAng.toFixed(1)}) scale(${footScale.toFixed(3)})`);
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

      // Arms (Proportional Full-Length Kinematics + Smooth Joint-Angle Arcs!)
      if (isPhoneGesture || gesture === 'wave' || gesture === 'chinPonder' || gesture === 'startledBack' || gesture === 'panicStand' || gesture === 'haltPalm' || gesture === 'holdHigh' || gesture === 'pullOut') {
        torsoG.appendChild(armFrontSlot);
      } else {
        torsoG.insertBefore(armFrontSlot, headSlot);
      }

      if (absBody < 0.22 || gesture === 'politeRefuse' || gesture === 'startledBack' || gesture === 'panicStand' || gesture === 'furiousCall' || gesture === 'pullOut') {
        armFrontSlot.appendChild(armL.g);
        armFrontSlot.appendChild(armR.g);
        armL.setNear(true); armR.setNear(true);
      } else if (uBodyDir > 0) {
        armBackSlot.appendChild(armR.g);
        armFrontSlot.appendChild(armL.g);
        armL.setNear(true); armR.setNear(false);
        if (gesture === 'wave' || gesture === 'chinPonder' || (isPhoneGesture && phoneEarSide > 0) || gesture === 'haltPalm' || (propR && (gesture === 'holdHigh' || gesture === 'stampDown'))) {
          armFrontSlot.appendChild(armR.g);
          armR.setNear(true);
        }
      } else {
        armBackSlot.appendChild(armL.g);
        armFrontSlot.appendChild(armR.g);
        armR.setNear(true); armL.setNear(false);
        if ((isPhoneGesture && phoneEarSide < 0) || gesture === 'haltPalm' || (propL && (gesture === 'holdHigh' || gesture === 'stampDown'))) {
          armFrontSlot.appendChild(armL.g);
          armL.setNear(true);
        }
      }

      function evalArm(arm, legP, screenSideSign) {
        const armSwing = -Math.sin(legP) * walkAmt;
        const lagSwing = -Math.sin(legP - 0.65) * walkAmt;
        const isNearArm = (uBodyDir >= 0 && screenSideSign < 0) || (uBodyDir < 0 && screenSideSign > 0);
        const sideShX = screenSideSign * (isNearArm ? 34 : 38);
        const shX = (screenSideSign * 44) * frontBody + sideShX * absBody;
        const shY = -108;
        const dirSign = uBodyDir >= 0 ? 1 : -1;

        let tgtX = shX + screenSideSign * (17 * frontBody + 10 * absBody) + (20 * armSwing + 4 * Math.max(0, lagSwing)) * uBodyDir + (isNearArm ? 5 : 9) * uBodyDir;
        let tgtY = -23 - 6.5 * Math.abs(armSwing) * absBody - 7.5 * armSwing * frontBody + breath * 1.4;
        let bendSide = (walkAmt > 0.25 && absBody > 0.22) ? dirSign : -screenSideSign;

        const gWave = Math.sin(tSec * 4.4);
        const phraseA = Math.sin(tSec * 2.85 + __actorUid * 0.9);
        const phraseB = Math.sin(tSec * 1.55 + 0.8 + __actorUid * 0.5);
        const heldKind = screenSideSign < 0 ? propL : propR;

        if (isPhoneGesture && screenSideSign === phoneEarSide) {
          tgtX = phoneEarSide * 74;
          tgtY = -158 + breath * 0.8 + ((gesture === 'stressedCall' || gesture === 'furiousCall') ? Math.sin(tSec * 8.4) * 2.2 : 0);
          bendSide = phoneEarSide;
        } else if (gesture === 'furiousCall' && screenSideSign !== phoneEarSide) {
          // Dynamic 3-beat standing angry manager gestures while shouting into the phone!
          const beat = state.angerBeat || 1;
          if (beat === 1) {
            // Beat 1: Sharp emphatic downward-forward hand chop ("Migrasi layanan mundur 2 hari!")
            const chop = Math.sin(tSec * 9.6);
            tgtX = shX + dirSign * (68 + chop * 8);
            tgtY = -74 + chop * 18;
            bendSide = dirSign;
          } else if (beat === 2) {
            // Beat 2: Wide indignant demanding sweep ("Saya minta kredit kompensasi 20%!")
            const sweep = Math.sin(tSec * 7.8);
            tgtX = shX + dirSign * (82 + Math.cos(tSec * 7.8) * 7);
            tgtY = -112 + sweep * 13;
            bendSide = dirSign;
          } else {
            // Beat 3: High raised warning fist/finger above shoulder ("Atau saya lapor ke Direksi hari ini!")
            const shake = Math.sin(tSec * 12.2);
            tgtX = shX + dirSign * (66 + Math.cos(tSec * 12.2) * 7);
            tgtY = -148 + shake * 12;
            bendSide = screenSideSign;
          }
        } else if (gesture === 'stressedCall' && screenSideSign !== phoneEarSide) {
          // Urgent expressive free hand punctuating angry/urgent phone complaint!
          const urg = Math.sin(tSec * 5.6) * 6.5 + Math.cos(tSec * 2.8) * 4.0;
          tgtX = shX + dirSign * (52 + urg * 0.6);
          tgtY = -98 + urg;
          bendSide = dirSign;
        } else if (gesture === 'listenNote' && screenSideSign !== phoneEarSide) {
          // Active attentive note-taking (or anxious standing hand) while listening empathetically!
          if (sitAmt < 0.35) {
            tgtX = shX + dirSign * 36 + Math.sin(tSec * 6.0) * 3.5;
            tgtY = -88 + Math.cos(tSec * 6.0) * 3.0;
            bendSide = -screenSideSign;
          } else {
            tgtX = shX + dirSign * 48 + Math.sin(tSec * 5.2) * 5.5;
            tgtY = -77 + Math.cos(tSec * 5.2) * 2.2;
            bendSide = dirSign;
          }
        } else if (gesture === 'panicStand') {
          // Standing panic reflex: both hands shoot up beside temples/shoulders with rapid tremor!
          const tr = Math.sin(tSec * 17.5 + screenSideSign * 0.8) * 4.2;
          tgtX = screenSideSign * 58 + uBodyDir * 8;
          tgtY = -132 + tr;
          bendSide = screenSideSign;
        } else if (gesture === 'openDoor' && screenSideSign > 0) {
          tgtX = shX + dirSign * 64;
          tgtY = -66 + Math.sin(tSec * 4.0) * 2.0;
          bendSide = dirSign;
        } else if (gesture === 'startledBack') {
          const jolt = Math.sin(tSec * 9.0) * 2.2;
          tgtX = screenSideSign * 34 + uBodyDir * 6;
          tgtY = -88 + jolt;
          bendSide = -screenSideSign;
        } else if (gesture === 'typeDesk' || (sitAmt > 0.6 && (gesture === 'idle' || gesture === 'phoneEar'))) {
          const typ = Math.sin(tSec * 9.5 + (screenSideSign > 0 ? 0 : 1.8)) * (gesture === 'phoneEar' ? 0.6 : 3.8);
          if (screenSideSign * dirSign > 0) {
            tgtX = shX + dirSign * 56;
            tgtY = -78 + typ;
          } else {
            tgtX = dirSign * 38;
            tgtY = -76 - typ * 0.7;
          }
          bendSide = dirSign;
        } else if (gesture === 'writeDesk') {
          if (screenSideSign * dirSign > 0) {
            tgtX = shX + dirSign * 56 + Math.sin(tSec * 5.4) * 6.0;
            tgtY = -78 + Math.cos(tSec * 5.4) * 2.4;
          } else {
            tgtX = dirSign * 36;
            tgtY = -75;
          }
          bendSide = dirSign;
        } else if (gesture === 'phoneLook' && screenSideSign > 0) {
          tgtX = shX + dirSign * 48;
          tgtY = -74 + Math.sin(tSec * 14) * 1.2;
          bendSide = dirSign;
        } else if (gesture === 'pointR' && screenSideSign > 0) {
          tgtX = shX + 68 + phraseB * 2.5;
          tgtY = -94 + phraseA * 3.5;
          bendSide = 1;
        } else if (gesture === 'pointL' && screenSideSign < 0) {
          tgtX = shX - 68 - phraseB * 2.5;
          tgtY = -94 + phraseA * 3.5;
          bendSide = -1;
        } else if (gesture === 'crankWheel' && screenSideSign > 0) {
          tgtX = shX + 58 + Math.cos(tSec * 5.2) * 11;
          tgtY = -78 + Math.sin(tSec * 5.2) * 11;
          bendSide = 1;
        } else if (gesture === 'politeRefuse') {
          tgtX = screenSideSign * 22 + uBodyDir * 5;
          tgtY = -72 + breath * 1.2 + phraseB * 1.8;
          bendSide = -screenSideSign;
        } else if (gesture === 'explain') {
          const isLeadArm = (uBodyDir >= 0 && screenSideSign > 0) || (uBodyDir < 0 && screenSideSign < 0);
          if (heldKind) {
            tgtX = shX + screenSideSign * 14 + dirSign * 22;
            tgtY = -46 + breath * 1.2 + phraseB * 1.6;
            bendSide = -screenSideSign;
          } else if (isLeadArm) {
            tgtX = shX + dirSign * (52 + phraseB * 5.5);
            tgtY = -68 + phraseA * 5.2 + phraseB * 2.8;
            bendSide = dirSign;
          } else {
            tgtX = shX + screenSideSign * (18 + phraseB * 3.0) + dirSign * 12;
            tgtY = -30 - Math.max(0, -phraseA) * 10 + breath * 1.2;
            bendSide = -screenSideSign;
          }
        } else if (gesture === 'chinPonder') {
          if (screenSideSign > 0) {
            tgtX = shX + 6 + 6 * uHeadDir;
            tgtY = -118 + breath * 0.8;
            bendSide = 1;
          } else if (sitAmt > 0.5) {
            const tapY = state.fingerTap ? (Math.max(0, Math.sin(tSec * 7.8)) * -4.2) : 0;
            tgtX = dirSign * 38;
            tgtY = -76 + tapY;
            bendSide = dirSign;
          }
        } else if (gesture === 'feedShredder' && screenSideSign > 0) {
          tgtX = shX + dirSign * 58;
          tgtY = -58 + Math.sin(tSec * 4.5) * 3;
          bendSide = dirSign;
        } else if (gesture === 'celebrate') {
          const pump = Math.sin(tSec * 5.8 + (screenSideSign > 0 ? 0 : 0.7)) * 5.5;
          tgtX = shX + screenSideSign * 72;
          tgtY = -142 + pump;
          bendSide = screenSideSign;
        } else if (gesture === 'haltPalm') {
          const isLeadArm = (uBodyDir >= 0 && screenSideSign > 0) || (uBodyDir < 0 && screenSideSign < 0);
          const otherHeld = screenSideSign < 0 ? propR : propL;
          const outSign = absBody < 0.22 ? screenSideSign : dirSign;
          if (!heldKind && (otherHeld || isLeadArm || (absBody < 0.22 && screenSideSign > 0))) {
            tgtX = shX + outSign * 66;
            tgtY = -126 + breath * 1.0;
            bendSide = outSign;
          } else if (heldKind) {
            tgtX = shX + screenSideSign * 16 + dirSign * 18;
            tgtY = -66 + breath * 1.0;
            bendSide = -screenSideSign;
          } else {
            tgtX = shX - dirSign * 14;
            tgtY = -40 + breath * 1.2;
            bendSide = -screenSideSign;
          }
        } else if (gesture === 'holdHigh') {
          const isLeadArm = (uBodyDir >= 0 && screenSideSign > 0) || (uBodyDir < 0 && screenSideSign < 0);
          const otherHeld = screenSideSign < 0 ? propR : propL;
          if (heldKind || (!otherHeld && (isLeadArm || (absBody < 0.22 && screenSideSign > 0)))) {
            const outSign = absBody < 0.25 ? screenSideSign : (heldKind && !isLeadArm ? screenSideSign : dirSign);
            tgtX = shX + outSign * 60;
            tgtY = -124 + breath * 1.2 + phraseB * 1.5;
            bendSide = outSign;
          } else if (state.exasperatedPalm && !heldKind && otherHeld) {
            const outSign = absBody < 0.22 ? screenSideSign : dirSign;
            tgtX = shX + outSign * 52;
            tgtY = -98 + breath * 1.1;
            bendSide = outSign;
          } else {
            tgtX = shX + screenSideSign * 12 + dirSign * 10;
            tgtY = -36 + breath * 1.2;
            bendSide = -screenSideSign;
          }
        } else if (gesture === 'stampDown') {
          const isLeadArm = (uBodyDir >= 0 && screenSideSign > 0) || (uBodyDir < 0 && screenSideSign < 0);
          const otherHeld = screenSideSign < 0 ? propR : propL;
          if (heldKind === 'stamp' || (!otherHeld && (isLeadArm || (absBody < 0.22 && screenSideSign > 0)))) {
            const press = easeInOutCubic(0.5 - 0.5 * Math.cos(tSec * 4.2));
            tgtX = shX + dirSign * 56;
            tgtY = lerp(-96, -54, press);
            bendSide = dirSign;
          } else {
            tgtX = shX + dirSign * 34;
            tgtY = -74 + breath * 0.8;
            bendSide = dirSign;
          }
        } else if (gesture === 'pullOut') {
          const liftCycle = easeInOutCubic(0.5 - 0.5 * Math.cos(tSec * 3.0));
          const sweepX = Math.sin(tSec * 1.5) * 14;
          const isLeadArm = (uBodyDir >= 0 && screenSideSign > 0) || (uBodyDir < 0 && screenSideSign < 0);
          if (isLeadArm || heldKind) {
            tgtX = shX + dirSign * 52 + sweepX;
            tgtY = lerp(-56, -98, liftCycle);
          } else {
            tgtX = shX + dirSign * 34 + sweepX * 0.72;
            tgtY = lerp(-52, -92, liftCycle);
          }
          bendSide = dirSign;
        } else if (gesture === 'wave' && screenSideSign > 0) {
          tgtX = shX + 76 + gWave * 8.5;
          tgtY = -142 + Math.abs(gWave) * 3.5;
          bendSide = 1;
        } else if (heldKind && walkAmt < 0.25 && sitAmt < 0.25) {
          tgtX = shX + screenSideSign * 14 + dirSign * 22;
          tgtY = -44 + breath * 1.2;
          bendSide = -screenSideSign;
        }

        const L1 = 50, L2 = 44;
        const ikGoal = solve2BoneIK2D(shX, shY, tgtX, tgtY, L1, L2, bendSide);
        const goalTh1 = Math.atan2(ikGoal.ey - shY, ikGoal.ex - shX);
        const goalTh2 = Math.atan2(ikGoal.wy - ikGoal.ey, ikGoal.wx - ikGoal.ex);

        let curTh1, curTh2;
        if (screenSideSign < 0) {
          if (!__sm.armInitL || !canSmooth) {
            __sm.th1L = goalTh1; __sm.th2L = goalTh2; __sm.armInitL = true;
          } else {
            __sm.th1L = lerpAngleRad(__sm.th1L, goalTh1, aPose);
            __sm.th2L = lerpAngleRad(__sm.th2L, goalTh2, aPose);
          }
          curTh1 = __sm.th1L; curTh2 = __sm.th2L;
        } else {
          if (!__sm.armInitR || !canSmooth) {
            __sm.th1R = goalTh1; __sm.th2R = goalTh2; __sm.armInitR = true;
          } else {
            __sm.th1R = lerpAngleRad(__sm.th1R, goalTh1, aPose);
            __sm.th2R = lerpAngleRad(__sm.th2R, goalTh2, aPose);
          }
          curTh1 = __sm.th1R; curTh2 = __sm.th2R;
        }

        const ex = shX + Math.cos(curTh1) * L1;
        const ey = shY + Math.sin(curTh1) * L1;
        const wx = ex + Math.cos(curTh2) * L2;
        const wy = ey + Math.sin(curTh2) * L2;
        const ux = Math.cos(curTh2), uy = Math.sin(curTh2);

        setA(arm.shCap, { cx: shX.toFixed(1), cy: shY.toFixed(1), r: '17.5' });
        arm.upperSleeve.setAttribute('d', filledQuadRibbonD(shX, shY, (shX + ex) * 0.5, (shY + ey) * 0.5, ex, ey, 17.5, 15.6, 5));
        setA(arm.elbowCap, { cx: ex.toFixed(1), cy: ey.toFixed(1), r: '15.6' });
        arm.foreSleeve.setAttribute('d', filledQuadRibbonD(ex, ey, (ex + wx) * 0.5, (ey + wy) * 0.5, wx, wy, 15.6, 13.8, 5));

        const hx = wx + ux * 2.5;
        const hy = wy + uy * 2.5;
        const angDeg = curTh2 * 180 / Math.PI - 90;
        const handFlip = screenSideSign < 0 ? 0.90 : -0.90;
        arm.palmPivot.setAttribute('display', heldKind ? 'none' : 'block');
        arm.palmPivot.setAttribute('transform', `translate(${hx.toFixed(1)}, ${hy.toFixed(1)}) rotate(${angDeg.toFixed(1)}) scale(${handFlip}, 0.90)`);

        const isWorldUprightProp = heldKind && heldKind !== 'phone' && heldKind !== 'pen';
        const propAng = isWorldUprightProp ? (-contraTilt) : (curTh2 * 180 / Math.PI + 90);
        const px = wx + ux * 8.0;
        const py = wy + uy * 8.0;
        arm.propSlot.setAttribute('transform', `translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${propAng.toFixed(1)})`);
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

    const INTERIOR_VP_OVERRIDES = {
      abandoned_moved_desk:     { x: 960, y: 452 },
      client_optout_space:      { x: 960, y: 452 },
      automation_conveyor_hall: { x: 960, y: 452 },
      archive_sampling_room:    { x: 960, y: 452 },
      consent_pdp_corridor:     { x: 960, y: 452 },
      automation_launch_gate:   { x: 960, y: 452 },
      workflow_canvas_studio:   { x: 960, y: 452 }
    };
    const VP = opts.vp || INTERIOR_VP_OVERRIDES[setKey] || { x: 980, y: 452 };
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
      client_boardroom_corridor: { ceil: '#D9E5EE', wallL: '#E2ECF3', wallR: '#DAE6EF', wallBack: '#C9DAE8', floor: '#C4D4E2', wain: '#15254E', trim: PAL.OAK_MID, signT: 'RUANG RAPAT DIREKSI', signS: 'INTERNAL PT MITRA LOGISTIK', signSide: 'L', kind: 'boardroom' },
      abandoned_moved_desk:      { ceil: '#E2E9F0', wallL: '#DCE6EE', wallR: '#D4DFE8', wallBack: '#CEDCE6', floor: '#C8D5E0', wain: '#2A3F5F', trim: '#8CA3B8', signT: 'KUBIKEL STAF', signS: 'PINDAH DIVISI', signSide: 'R', kind: 'abandoned', defaultHalfW: 365, solidBoardWall: true, noSign: true },
      client_optout_space:       { ceil: '#ECF1F5', wallL: '#F4F7FA', wallR: '#EBF0F5', wallBack: '#E1E9F0', floor: '#D6E0E9', wain: '#1D3354', trim: PAL.TEAL_BRIGHT, signT: 'RUANG KLIEN', signS: 'KONTAK OPT-OUT', signSide: 'R', kind: 'optout', defaultHalfW: 360, windowAlign: 'left', noDoor: true, noSign: true },
      automation_conveyor_hall:  { ceil: '#DFE9F2', wallL: '#E6EFF6', wallR: '#DCE7F0', wallBack: '#D2E0EC', floor: '#D5E2EC', wain: '#15254E', trim: PAL.TEAL_BRIGHT, signT: 'RUANG OTOMASI', signS: 'MESIN KONVEYOR ALUR', signSide: 'R', kind: 'conveyor', defaultHalfW: 380, solidBoardWall: true, noDoor: true },
      archive_sampling_room:     { ceil: '#E4EDF4', wallL: '#EEF4F8', wallR: '#E5EDF3', wallBack: '#D8E4EE', floor: '#D4E0EA', wain: '#15254E', trim: PAL.OAK_MID, signT: 'RUANG ARSIP DATA', signS: '150 KONTAK SEGMEN', signSide: 'L', kind: 'archive', defaultHalfW: 380, solidBoardWall: true, noDoor: true },
      consent_pdp_corridor:      { ceil: '#E6F0F4', wallL: '#F0F6F9', wallR: '#E6EFF4', wallBack: '#D9E7EF', floor: '#DCE8EF', wain: '#057A7C', trim: PAL.OAK_LIGHT, signT: 'KORIDOR PERSETUJUAN', signS: 'UU PDP · IZIN SALURAN', signSide: 'R', kind: 'pdp', defaultHalfW: 385, solidBoardWall: true, noDoor: true },
      automation_launch_gate:    { ceil: '#DDE8F2', wallL: '#E7EFF6', wallR: '#DCE6F0', wallBack: '#CFDFEC', floor: '#D1DEE9', wain: '#0E1A38', trim: PAL.TEAL_LUM, signT: 'GERBANG PELUNCURAN', signS: 'DAFTAR PERIKSA KESIAPAN', signSide: 'L', kind: 'launch_gate', defaultHalfW: 375, solidBoardWall: true, noDoor: true },
      workflow_canvas_studio:    { ceil: '#E5EFF5', wallL: '#F2F7FA', wallR: '#E8F0F5', wallBack: '#D6E4EE', floor: '#DAE5EE', wain: '#15254E', trim: PAL.TEAL_LUM, signT: 'STUDIO ALUR OTOMASI', signS: 'KANVAS & KENDALI MUTU', signSide: 'R', kind: 'workflow_studio', defaultHalfW: 375, solidBoardWall: true, noDoor: true }
    };
    const th = themes[setKey] || themes.rani_desk_office;

    const sFar = 0.96, sNear = 5.35;
    const defHalfW = th.defaultHalfW || 280;
    const xL = opts.roomHalfW ? -opts.roomHalfW : -defHalfW;
    const xR = opts.roomHalfW ?  opts.roomHalfW : (th.defaultHalfW ? th.defaultHalfW : 285);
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

    const useFeatureWall = (opts.solidBoardWall !== undefined ? opts.solidBoardWall : th.solidBoardWall) === true || th.kind === 'nadia' || th.kind === 'boardroom';

    if (useFeatureWall) {
      // Built-in Architectural Feature Wall: Warm Timber Slats / Slate Acoustic Panel in center + Frosted Daylight Sidelights on outer edges!
      const pTL = proj(xL + 26, 286, sFar), pBR = proj(xR - 26, 72, sFar);
      const pw = pBR[0] - pTL[0], ph = pBR[1] - pTL[1];
      const fwPanelCol = (th.kind === 'boardroom' || th.kind === 'abandoned' || th.kind === 'conveyor' || th.kind === 'launch_gate' || th.kind === 'workflow_studio')
        ? (th.kind === 'abandoned' ? '#C4D1DC' : (th.kind === 'launch_gate' ? '#BACBD9' : (th.kind === 'workflow_studio' ? '#C5D5E4' : '#B8CDDF')))
        : '#DFD5C5';
      sR(pTL[0], pTL[1], pw, ph, fwPanelCol, 6, bgMid);
      const fwSlatCol = (th.kind === 'boardroom' || th.kind === 'abandoned' || th.kind === 'conveyor' || th.kind === 'launch_gate' || th.kind === 'workflow_studio')
        ? 'rgba(21,37,78,0.10)'
        : 'rgba(138, 88, 44, 0.22)';
      for (let sx = pTL[0] + 14; sx < pBR[0] - 10; sx += 22) {
        sLN(`M ${sx} ${pTL[1] + 6} L ${sx} ${pBR[1] - 6}`, fwSlatCol, 4, bgMid);
      }
      if (th.kind === 'abandoned') {
        // Quiet dimmed cubicle vignette + acoustic partition frame
        sR(pTL[0], pTL[1], pw, ph, 'rgba(14, 26, 56, 0.14)', 6, bgMid);
        sR(pTL[0] + 18, pTL[1] + 16, pw - 36, 8, '#8CA3B8', 3, bgMid, { opacity: '0.55' });
      } else if (th.kind === 'workflow_studio') {
        // Flush mounting rail for workflow canvas boards + subtle modern teal trim
        sR(pTL[0] + 16, pTL[1] + 14, pw - 32, 9, PAL.NAVY_PRIMARY, 4, bgMid);
        sR(pTL[0] + 16, pTL[1] + 21, pw - 32, 3, PAL.TEAL_LUM, 1.5, bgMid);
      } else if (th.kind === 'conveyor' || th.kind === 'launch_gate') {
        // Technical status accent ribs along upper feature panel
        sR(pTL[0] + 16, pTL[1] + 12, pw - 32, 6, th.kind === 'launch_gate' ? PAL.TEAL_LUM : PAL.TEAL_BRIGHT, 3, bgMid, { opacity: '0.68' });
        sR(pTL[0] + 16, pBR[1] - 16, pw - 32, 4, PAL.NAVY_PRIMARY, 2, bgMid, { opacity: '0.32' });
      } else if (th.kind === 'pdp' && Math.abs(xL) >= 340 && opts.showPdpPlaque !== false) {
        // Official UU PDP wall plaque mounted flush on timber feature wall (100% clear of heads & subtitle zone!)
        const pqW = Math.min(540, pw - 48);
        const pqX = (pTL[0] + pBR[0]) * 0.5 - pqW * 0.5;
        const pqY = pTL[1] + 6;
        sR(pqX + 3, pqY + 4, pqW, 58, 'rgba(8, 17, 38, 0.18)', 11, bgMid);
        sR(pqX, pqY, pqW, 58, PAL.NAVY_PRIMARY, 9, bgMid);
        sR(pqX + 6, pqY + 5, pqW - 12, 48, PAL.NAVY_DEEP, 6, bgMid);
        sR(pqX + 16, pqY + 14, 8, 30, PAL.CYAN_ELEC, 4, bgMid);
        sTX(pqX + pqW * 0.5 + 4, pqY + 29, 'UU PDP · PELINDUNGAN DATA PRIBADI', 15.0, PAL.WHITE, bgMid, { weight: 700, allCaps: true });
        sTX(pqX + pqW * 0.5 + 4, pqY + 46, 'STANDAR IZIN & PEMAKAIAN DATA SEPERLUNYA', 10.2, PAL.CYAN_ELEC, bgMid, { weight: 600, allCaps: true });
      }
      // Low built-in credenza below feature wall (omitted on wide machine bays when opts.noCredenza is set)
      if (!opts.noCredenza && th.kind !== 'conveyor' && th.kind !== 'launch_gate') {
        const crTL = proj(xL + 42, 68, sFar), crBR = proj(xR - 42, 0, sFar);
        sR(crTL[0], crTL[1], crBR[0] - crTL[0], crBR[1] - crTL[1], th.kind === 'boardroom' ? PAL.WALNUT_MID : (th.kind === 'abandoned' ? '#6E8198' : PAL.OAK_MID), 4, bgMid);
        sR(crTL[0] - 4, crTL[1], crBR[0] - crTL[0] + 8, 8, th.kind === 'abandoned' ? '#4C5E73' : PAL.WALNUT_DARK, 3, bgMid);
      }
    } else {
      // Offset or Panoramic Window (tagged data-wall-window="1" so QC guarantees zero board collision!)
      // If opts.windowAlign (or th.windowAlign) === 'left' or 'right', shift window cleanly to the character's side!
      const effWinAlign = opts.windowAlign || th.windowAlign;
      const maxSpan = Math.min(188, Math.abs(xL) - 36);
      let wX0 = -maxSpan, wX1 = maxSpan;
      if (effWinAlign === 'left') { wX0 = xL + 28; wX1 = Math.min(45, xR - 160); }
      else if (effWinAlign === 'right') { wX0 = Math.max(-45, xL + 160); wX1 = xR - 28; }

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

      if (!opts.noClock && !th.noClock) {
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

    const skipDoor = opts.noDoor === true || (opts.noDoor === undefined && th.noDoor === true);
    const skipSign = opts.noSign === true || (opts.noSign === undefined && th.noSign === true);
    if (!skipDoor && !skipSign) {
      const isR = effSignSide === 'R';
      const doorSideX = isR ? xR : xL;
      const sDoorA = opts.sDoorA || 1.52, sDoorB = opts.sDoorB || 2.06;
      drawPerspectiveSideDoor(bgMid, proj, doorSideX, isR, sDoorA, sDoorB, { walnut: th.kind === 'darma' });
      const sgnQuad = isR
        ? [proj(xR, 256, sDoorA), proj(xR, 256, sDoorB), proj(xR, 224, sDoorB), proj(xR, 224, sDoorA)]
        : [proj(xL, 256, sDoorB), proj(xL, 256, sDoorA), proj(xL, 224, sDoorA), proj(xL, 224, sDoorB)];
      mountPerspectiveWallSign(bgMid, sceneIdx, sgnQuad, opts.signTitle || th.signT, opts.signSub || th.signS);
    }

    // Technical floor lane guides for Conveyor Hall & Launch Control Gate (100% grounded on tiled floor)
    if (th.kind === 'conveyor' || th.kind === 'launch_gate') {
      const lA = proj(-260, 0, 1.32), lB = proj(-260, 0, 3.05);
      const rA = proj( 260, 0, 1.32), rB = proj( 260, 0, 3.05);
      const laneCol = th.kind === 'launch_gate' ? 'rgba(46, 179, 192, 0.24)' : 'rgba(39, 150, 163, 0.22)';
      sLN(`M ${lA[0].toFixed(1)} ${lA[1].toFixed(1)} L ${lB[0].toFixed(1)} ${lB[1].toFixed(1)}`, laneCol, 4.5, bgFar);
      sLN(`M ${rA[0].toFixed(1)} ${rA[1].toFixed(1)} L ${rB[0].toFixed(1)} ${rB[1].toFixed(1)}`, laneCol, 4.5, bgFar);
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
    const extraAttrs = { 'data-self-tf': '1', 'data-diegetic-win': '1', opacity: '0' };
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
    const g = sG({ 'data-self-tf': '1', 'data-diegetic-win': '1', opacity: '0' }, parent);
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
    const w = Math.max(opts.w || 256, Math.ceil(Math.max(line1.length * fs1 * 0.64, line2.length * fs2 * 0.62) + 78));
    const h = opts.h || (line2 ? 70 : 50);
    const hw = w / 2, hh = h / 2;
    const bg = opts.bg || PAL.WHITE;
    const c1 = opts.col1 || PAL.NAVY_PRIMARY;
    const c2 = opts.col2 || PAL.TEAL_PRIMARY;

    const g = sG({ 'data-self-tf': '1', 'data-ui-overlay': '1', 'data-overlay-kind': 'bubble', opacity: '0' }, parent);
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
      sTX(12, -6, line1, fs1, c1, g, { weight: 600 });
      sTX(12, 16, line2, fs2, c2, g, { weight: 600 });
    } else {
      sTX(12, 5, line1, fs1, c1, g, { weight: 600 });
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

    const g = sG({ 'data-self-tf': '1', 'data-ui-overlay': '1', 'data-overlay-kind': 'pill', opacity: '0' }, parent);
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

  // Guaranteed Zero-Overlap Status Pill (Left Status Dot + Start-Anchored Text + Auto-Sized Capsule!)
  function drawStatusDotPill(parent, cx, cy, initText, opts = {}) {
    const fs = opts.size || 12.8;
    const h = opts.h || 42;
    const hh = h / 2;
    const dotR = opts.dotR || 7.2;
    const maxChars = Math.max(initText.length, opts.maxChars || initText.length);
    const w = opts.w || Math.max(180, Math.ceil(maxChars * fs * 0.68 + 68));
    const hw = w / 2;
    const g = sG({
      transform: `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`,
      opacity: opts.initOp !== undefined ? String(opts.initOp) : '0',
      'data-self-tf': '1',
      'data-ui-overlay': '1',
      'data-overlay-kind': 'statusPill'
    }, parent);
    sR(-hw + 3, -hh + 5, w, h, 'rgba(8, 17, 38, 0.24)', hh, g);
    const bgEl = sR(-hw, -hh, w, h, opts.bg || PAL.CORAL_DARK, hh, g);
    const dotEl = sCI(-hw + 23, 0, dotR, opts.dotCol || PAL.GOLD_ACCENT, g);
    const txtEl = sTX(-hw + 40, Math.round(fs * 0.38), initText, fs, opts.fg || PAL.WHITE, g, {
      anchor: 'start',
      weight: opts.weight || 700
    });
    return {
      el: g, bgEl, dotEl, txtEl, w, h, hw, hh,
      setPos(nx, ny) {
        g.setAttribute('transform', `translate(${nx.toFixed(1)}, ${ny.toFixed(1)})`);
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

    let __smTypeAmt = 0;
    let __prevOtsT = null;

    function updateWork(tSec = 0, actOpts = {}) {
      const wantType = actOpts && actOpts.mode === 'typing' ? 1 : 0;
      const dtOts = __prevOtsT !== null ? (tSec - __prevOtsT) : 99;
      __prevOtsT = tSec;
      if (dtOts > 0.0005 && dtOts < 0.25) {
        __smTypeAmt = lerp(__smTypeAmt, wantType, 1 - Math.exp(-dtOts / 0.14));
      } else {
        __smTypeAmt = wantType;
      }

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

      // Left Chibi Arm: short, plump sleeve tucked forward onto the left half of keyboard!
      const shLX = chairSeatX - dir * 56 + swayX;
      const shLY = 752 + brY;
      const tapFreq = lerp(5.2, 11.2, __smTypeAmt);
      const tgtLX = kbX0 + (isLeft ? 56 : 118) + Math.sin(tSec * tapFreq) * lerp(3.2, 6.2, __smTypeAmt);
      const tgtLY = 784 + Math.cos(tSec * (tapFreq * 1.2)) * lerp(1.5, 3.0, __smTypeAmt);
      poseOtsChibiArm(armNear, shLX, shLY, tgtLX, tgtLY, -8 * dir, 14, 25.0, 20.0, dir * 16);

      // Right Chibi Arm: smoothly transitions between typing on right half of keyboard (mode:'typing') and cupping the white mouse!
      const shRX = chairSeatX + dir * 64 + swayX;
      const shRY = 744 + brY;
      const msMoveX = Math.sin(tSec * 2.4) * 4.2 * (1 - __smTypeAmt);
      const msMoveY = Math.cos(tSec * 1.9) * 2.6 * (1 - __smTypeAmt);
      const curMouseX = mouseBaseX + msMoveX;
      const curMouseY = mouseBaseY + msMoveY;

      const kbRightX = kbX0 + (isLeft ? 132 : 44) + Math.cos(tSec * 10.6) * 6.0;
      const kbRightY = 783 + Math.sin(tSec * 12.8) * 3.0;
      const handRX = lerp(curMouseX - dir * 3.5, kbRightX, __smTypeAmt);
      const handRY = lerp(curMouseY + 8.5,       kbRightY, __smTypeAmt);
      const handRAng = lerp(isLeft ? -4.5 : 4.5, isLeft ? -14 : 14, __smTypeAmt);
      poseOtsChibiArm(armFar, shRX, shRY, handRX, handRY, -10 * dir, lerp(21, 16, __smTypeAmt), 27.0, 20.5, handRAng);

      mouseG.setAttribute('transform', `translate(${curMouseX.toFixed(1)}, ${curMouseY.toFixed(1)}) rotate(${isLeft ? -4.5 : 4.5})`);
      const forceClick = actOpts && actOpts.clicking ? 1.0 : 0;
      const clickPulse = Math.max(forceClick, (1 - __smTypeAmt) * Math.max(0, Math.sin(tSec * 5.2)));
      clickGlowEl.setAttribute('opacity', (clickPulse > 0.72 ? (clickPulse - 0.72) * 2.2 : 0).toFixed(2));

      // Live key-press highlight on keyboard (2 active keys when actively typing!)
      const activeKeyA = Math.floor(Math.abs(Math.sin(tSec * (6.8 + 4.5 * __smTypeAmt))) * 19) % keyBeds.length;
      const activeKeyB = __smTypeAmt > 0.45 ? ((activeKeyA + 7 + Math.floor(tSec * 9) % 5) % keyBeds.length) : -1;
      for (let ki = 0; ki < keyBeds.length; ki++) {
        keyBeds[ki].setAttribute('fill', (ki === activeKeyA || ki === activeKeyB) ? PAL.TEAL_BRIGHT : '#2B4268');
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

  // Natural 90° Overhead Chibi Seated Desk Actor + Plump Curved 2-Bone IK Sleeves & Rounded Chibi Hands!
  function ensureTopDownSeatedActor(parent, sleeveCol = '#24919E') {
    if (parent.__topDownActor) return parent.__topDownActor;

    const rootG = sG({ 'data-is-char': '1' }, parent);
    const chairAndTorsoG = sG({}, rootG);
    const autoLeftArmG = sG({}, rootG);
    const activeArmsG = sG({}, rootG);
    const crownHeadG = sG({}, rootG);

    // Compact Swivel Chair on Office Floor + Proportional Chibi Shoulders pulled comfortably up to desk edge!
    sEL(0, 62, 146, 36, 'rgba(8,17,38,0.16)', chairAndTorsoG);
    sCI(-96, 86, 8.5, '#0B142B', chairAndTorsoG);
    sCI( 96, 86, 8.5, '#0B142B', chairAndTorsoG);
    sEL(0, 26, 136, 46, '#1D3366', chairAndTorsoG);
    sPA('M -154 46 C -104 74 104 74 154 46 L 144 84 C 94 108 -94 108 -144 84 Z', '#101E3E', chairAndTorsoG);
    sPA('M -140 50 C -94 74 94 74 140 50 L 132 76 C 86 96 -86 96 -132 76 Z', '#1B3163', chairAndTorsoG);
    sEL(0, 14, 140, 44, 'rgba(8,17,38,0.20)', chairAndTorsoG);
    sPA('M -132 6 C -132 -25 -86 -37 -32 -34 Q 0 -30 32 -34 C 86 -37 132 -25 132 6 C 133 35 92 54 0 54 C -92 54 -133 35 -132 6 Z', '#166F7B', chairAndTorsoG);
    sPA('M -118 5 C -116 -19 -76 -30 -26 -27 Q 0 -24 26 -27 C 76 -30 116 -19 118 5 C 118 29 80 45 0 45 C -80 45 -118 29 -118 5 Z', sleeveCol, chairAndTorsoG);
    sEL(0, -23, 29, 12.5, '#F4FAFD', chairAndTorsoG);

    // Plump Curved Left Chibi Arm + Rounded Mitten Hand (0% white wrist stick, 0% spider forks!)
    const stShadow = sPA('', 'rgba(14, 26, 56, 0.18)', autoLeftArmG);
    const stHandG  = sG({}, autoLeftArmG);
    const stPalmScale = sG({ transform: 'scale(0.62)' }, stHandG);
    sEL(0, -10, 25, 29, 'rgba(14,26,56,0.16)', stPalmScale);
    sEL(20, -8, 9.5, 14.5, '#9FB3C8', stPalmScale, { transform: 'rotate(28, 20, -8)' });
    sPA('M -21 4 C -23 -24 -14 -41 0 -42 C 14 -41 23 -24 21 4 C 20 18 12 25 0 25 C -12 25 -20 18 -21 4 Z', '#9FB3C8', stPalmScale);
    sPA('M -19.5 4 C -21.2 -22 -12.8 -39 0 -40 C 12.8 -39 21.2 -22 19.5 4 C 18.5 16.5 11 23 0 23 C -11 23 -18.5 16.5 -19.5 4 Z', PAL.WHITE, stPalmScale);
    sEL(19.5, -8, 8.0, 13.0, PAL.WHITE, stPalmScale, { transform: 'rotate(28, 19.5, -8)' });
    sR(-7.5, -34, 2.2, 13, '#B8C9DA', 1.1, stPalmScale, { opacity: '0.32' });
    sR( 5.3, -34, 2.2, 13, '#B8C9DA', 1.1, stPalmScale, { opacity: '0.32' });
    const stShCap  = sCI(0, 0, 20.5, sleeveCol, autoLeftArmG);
    const stUpper  = sPA('', sleeveCol, autoLeftArmG);
    const stElbow  = sCI(0, 0, 17.8, sleeveCol, autoLeftArmG);
    const stFore   = sPA('', sleeveCol, autoLeftArmG);

    // Enlarged 90° Chibi Bob Head Crown
    sEL(0, -10, 108, 76, 'rgba(8, 17, 38, 0.25)', crownHeadG);
    sEL(0, -102, 28, 11, PAL.WHITE, crownHeadG);
    sR(-44, -107, 36, 7.5, '#364B88', 3.5, crownHeadG);
    sR(  8, -107, 36, 7.5, '#364B88', 3.5, crownHeadG);
    sR( -9, -105, 18, 4.8, '#364B88', 2.0, crownHeadG);
    sPA('M -104 -14 C -108 -76 -62 -106 0 -106 C 62 -106 108 -76 104 -14 C 100 38 58 66 0 66 C -58 66 -100 38 -104 -14 Z', '#1F2855', crownHeadG);
    sPA('M -64 -72 C -26 -90 26 -90 64 -72 C 28 -80 -28 -80 -64 -72 Z', PAL.CYAN_ELEC, crownHeadG, { opacity: '0.20' });

    const state = {
      rootG, chairAndTorsoG, autoLeftArmG, activeArmsG, crownHeadG,
      hasExplicitLeft: false,
      bodyX: 960,
      bodyY: 816,
      updateBodyPose(focusX, focusY, tSec = 0) {
        const brY = Math.sin(tSec * 2.0) * 1.6;
        const targetBX = clamp(lerp(960, focusX - 38, 0.72), 790, 1130);
        // Pulled naturally close to the front desk lip (y=754..768) while chair stays cleanly on floor!
        const targetBY = clamp(818 - Math.max(0, 640 - focusY) * 0.08, 806, 824) + brY;
        state.bodyX = targetBX;
        state.bodyY = targetBY;
        chairAndTorsoG.setAttribute('transform', `translate(${targetBX.toFixed(1)}, ${targetBY.toFixed(1)})`);

        const headTurnDeg = clamp((focusX - targetBX) * 0.032, -8, 8);
        const headShiftX = clamp((focusX - targetBX) * 0.06, -10, 10);
        crownHeadG.setAttribute('transform', `translate(${(targetBX + headShiftX).toFixed(1)}, ${(targetBY - 48).toFixed(1)}) rotate(${headTurnDeg.toFixed(2)})`);

        if (state.hasExplicitLeft) {
          autoLeftArmG.setAttribute('display', 'none');
        } else {
          autoLeftArmG.setAttribute('display', 'block');
          const shLX = targetBX - 96, shLY = targetBY - 18;
          const restX = clamp(targetBX - 138, 635, 955) + Math.sin(tSec * 1.8) * 1.8;
          const restY = 618 + Math.cos(tSec * 1.8) * 1.5;
          const ikL = solve2BoneIK2D(shLX, shLY, restX, restY, 118, 124, -1);
          const dx = ikL.wx - ikL.ex, dy = ikL.wy - ikL.ey;
          const dl = Math.max(1, Math.hypot(dx, dy));
          const ux = dx / dl, uy = dy / dl;
          const cuffX = ikL.wx - ux * 6, cuffY = ikL.wy - uy * 6;
          stShadow.setAttribute('d', filledQuadRibbonD(shLX + 3, shLY + 6, ikL.ex + 3, ikL.ey + 6, cuffX + 3, cuffY + 6, 19.5, 14.5, 6));
          setA(stShCap, { cx: shLX.toFixed(1), cy: shLY.toFixed(1), r: '20.5' });
          stUpper.setAttribute('d', filledQuadRibbonD(shLX, shLY, (shLX + ikL.ex) * 0.5, (shLY + ikL.ey) * 0.5, ikL.ex, ikL.ey, 20.5, 17.8, 5));
          setA(stElbow, { cx: ikL.ex.toFixed(1), cy: ikL.ey.toFixed(1), r: '17.8' });
          stFore.setAttribute('d', filledQuadRibbonD(ikL.ex, ikL.ey, (ikL.ex + cuffX) * 0.5, (ikL.ey + cuffY) * 0.5, cuffX, cuffY, 17.8, 15.0, 5));
          const angL = Math.atan2(dy, dx) * 180 / Math.PI + 90;
          stHandG.setAttribute('transform', `translate(${ikL.wx.toFixed(1)}, ${ikL.wy.toFixed(1)}) rotate(${angL.toFixed(1)})`);
        }
      }
    };

    state.updateBodyPose(960, 620, 0);
    parent.__topDownActor = state;
    return state;
  }

  function drawTopDownHandIK(parent, side = 'right', sleeveCol = '#24919E', holdingPen = false) {
    const actor = ensureTopDownSeatedActor(parent, side === 'right' ? sleeveCol : '#24919E');
    if (side === 'left') actor.hasExplicitLeft = true;

    const g = sG({}, actor.activeArmsG);
    const sSign = side === 'right' ? 1 : -1;

    const armShadow = sPA('', 'rgba(14, 26, 56, 0.20)', g);
    const handPivot = sG({}, g);
    const palmHost = sG({ transform: 'scale(0.62)' }, handPivot);
    sEL(0, -6, 28, 31, 'rgba(14, 26, 56, 0.16)', palmHost);

    if (holdingPen) {
      const penAng = sSign * -22;
      const penG = sG({ transform: `translate(${(-sSign * 7).toFixed(1)}, -28) rotate(${penAng})` }, palmHost);
      sR(-6.2, -48, 12.4, 108, 'rgba(8,17,38,0.22)', 6.2, penG);
      sR(-5.6, -50, 11.2, 106, PAL.NAVY_PRIMARY, 5.6, penG);
      sR(-5.6, -32, 11.2, 16, '#1E3C75', 2, penG);
      sR(-5.6, -34, 11.2, 4.2, PAL.CYAN_ELEC, 1, penG);
      sR(-4.6, 44, 9.2, 14, PAL.GOLD_ACCENT, 4, penG);
      sPA('M -5.2 -50 L 0 -66 L 5.2 -50 Z', PAL.GOLD_ACCENT, penG);
      sPA('M -2.1 -61 L 0 -66 L 2.1 -61 Z', PAL.NAVY_DARKEST, penG);

      // Compact rounded chibi hand pinching pen (0% spider prongs!)
      sPA('M -23 2 C -25 -22 -15 -38 0 -39 C 15 -38 25 -22 23 2 C 22 17 13 25 0 25 C -13 25 -22 17 -23 2 Z', '#9FB3C8', palmHost);
      sPA('M -21.4 2 C -23 -20 -13.8 -36 0 -37 C 13.8 -36 23 -20 21.4 2 C 20.5 15.5 12 23 0 23 C -12 23 -20.5 15.5 -21.4 2 Z', PAL.WHITE, palmHost);
      sEL(-sSign * 14, -22, 9.5, 14.0, '#9FB3C8', palmHost, { transform: `rotate(${sSign * 24}, ${-sSign * 14}, -22)` });
      sEL(-sSign * 13.5, -22, 8.0, 12.6, PAL.WHITE, palmHost, { transform: `rotate(${sSign * 24}, ${-sSign * 13.5}, -22)` });
      sEL(-sSign * 3, -34, 8.2, 12.0, PAL.WHITE, palmHost, { transform: `rotate(${sSign * -12}, ${-sSign * 3}, -34)` });
      sEL(0, -6, 13, 4.2, '#F4978E', palmHost, { opacity: '0.16' });
    } else {
      const thumbX = side === 'right' ? -21 : 21;
      const thumbRot = side === 'right' ? -28 : 28;
      sEL(thumbX, -8, 10.0, 15.0, '#9FB3C8', palmHost, { transform: `rotate(${thumbRot}, ${thumbX}, -8)` });
      sPA('M -22 4 C -24 -25 -15 -42 0 -43 C 15 -42 24 -25 22 4 C 21 18 13 25 0 25 C -13 25 -21 18 -22 4 Z', '#9FB3C8', palmHost);
      sPA('M -20.4 4 C -22.2 -23 -13.6 -40 0 -41 C 13.6 -40 22.2 -23 20.4 4 C 19.5 16.5 12 23 0 25 C -12 23 -19.5 16.5 -20.4 4 Z', PAL.WHITE, palmHost);
      sEL(thumbX * 0.96, -8, 8.4, 13.4, PAL.WHITE, palmHost, { transform: `rotate(${thumbRot}, ${thumbX * 0.96}, -8)` });
      sR(-7.8, -35, 2.2, 13.5, '#B8C9DA', 1.1, palmHost, { opacity: '0.32' });
      sR( 5.6, -35, 2.2, 13.5, '#B8C9DA', 1.1, palmHost, { opacity: '0.32' });
      sEL(0, -6, 13, 4.2, '#F4978E', palmHost, { opacity: '0.16' });
    }

    // Plump Curved Chibi Sleeve OVER Wrist Base (r = 21.0 -> 18.2 -> 15.2, ZERO exposed white wrist stick!)
    const shCapEl = sCI(0, 0, 21.0, sleeveCol, g);
    const upperEl = sPA('', sleeveCol, g);
    const elbowEl = sCI(0, 0, 18.2, sleeveCol, g);
    const sleeveEl = sPA('', sleeveCol, g);

    return {
      el: g,
      actor,
      reachTo(tx, ty, tSec = 0) {
        const desWx = holdingPen ? (tx + sSign * 16) : tx;
        const desWy = holdingPen ? (ty + 52) : ty;

        if (side === 'right' || !actor.hasExplicitLeft) {
          actor.updateBodyPose(actor.hasExplicitLeft ? 960 : tx, desWy, tSec);
        }

        const shX = actor.bodyX + sSign * 96;
        const shY = actor.bodyY - 18;
        const L1 = 124, L2 = 132;
        let tgtWx = desWx, tgtWy = desWy;
        const rx = tgtWx - shX, ry = tgtWy - shY, rd = Math.hypot(rx, ry), maxR = (L1 + L2) * 0.94;
        if (rd > maxR) {
          tgtWx = shX + rx * maxR / rd;
          tgtWy = shY + ry * maxR / rd;
        }
        const ik = solve2BoneIK2D(shX, shY, tgtWx, tgtWy, L1, L2, sSign);
        const wristX = ik.wx, wristY = ik.wy;
        const elX = ik.ex, elY = ik.ey;

        const dx = wristX - elX, dy = wristY - elY;
        const dl = Math.max(1, Math.hypot(dx, dy));
        const ux = dx / dl, uy = dy / dl;
        const cuffX = wristX - ux * 6, cuffY = wristY - uy * 6;

        armShadow.setAttribute('d', filledQuadRibbonD(shX + 3.5, shY + 6, elX + 3.5, elY + 6, cuffX + 3.5, cuffY + 6, 20.0, 14.8, 6));
        setA(shCapEl, { cx: shX.toFixed(1), cy: shY.toFixed(1), r: '21.0' });
        upperEl.setAttribute('d', filledQuadRibbonD(shX, shY, (shX + elX) * 0.5, (shY + elY) * 0.5, elX, elY, 21.0, 18.2, 5));
        setA(elbowEl, { cx: elX.toFixed(1), cy: elY.toFixed(1), r: '18.2' });
        sleeveEl.setAttribute('d', filledQuadRibbonD(elX, elY, (elX + cuffX) * 0.5, (elY + cuffY) * 0.5, cuffX, cuffY, 18.2, 15.2, 5));

        const ang = Math.atan2(dy, dx) * 180 / Math.PI + 90;
        const tapShift = !holdingPen ? (Math.sin(tSec * 9.5) * 1.4) : 0;
        handPivot.setAttribute('transform', `translate(${wristX.toFixed(1)}, ${(wristY + tapShift).toFixed(1)}) rotate(${ang.toFixed(1)})`);
      }
    };
  }

  // Selective Contextual Word-by-Word Kinetic Text (TC002_L3_KB3_LU3 riseBlur Signature — 100% Telkom CorpU Palette!)
  let __kinMeasureCanvas = null;
  let __kinUid = 0;
  function measureKineticWord(text, size, weight) {
    if (!__kinMeasureCanvas && typeof document !== 'undefined') {
      __kinMeasureCanvas = document.createElement('canvas');
    }
    if (__kinMeasureCanvas) {
      const ctx = __kinMeasureCanvas.getContext('2d');
      ctx.font = `${weight} ${size}px Poppins, sans-serif`;
      return ctx.measureText(text).width + text.length * size * 0.038;
    }
    return text.length * size * 0.58;
  }

  function drawKineticCalloutText(parent, defs, cx, cy, spec = {}) {
    const uid = 'kinRise_' + (++__kinUid);
    const textStr = String(spec.text || '').trim();
    const wordsRaw = textStr.split(/\s+/).filter(Boolean);
    const size = spec.size || 22;
    const weight = spec.weight || 600;
    const baseCol = spec.color || PAL.NAVY_PRIMARY;
    const accentCol = spec.accentColor || PAL.TEAL_PRIMARY;
    const accentSet = new Set((spec.accentWords || []).map((w) => String(w).toLowerCase()));
    const tIn = spec.tIn !== undefined ? spec.tIn : 0.4;
    const tOut = spec.tOut !== undefined ? spec.tOut : 999;
    const wordStep = spec.wordStep !== undefined ? spec.wordStep : 0.095;
    const riseSpan = spec.riseSpan || 0.42;
    const pillBg = spec.pillBg !== undefined ? spec.pillBg : 'rgba(253, 254, 254, 0.92)';

    const spaceGap = Math.max(11, Math.round(size * 0.40));
    const items = wordsRaw.map((w, idx) => {
      const clean = w.replace(/[.,!?;:]/g, '').toLowerCase();
      const isAcc = accentSet.has(clean);
      const ww = measureKineticWord(w, size, weight);
      return {
        word: w,
        w: ww,
        col: isAcc ? accentCol : baseCol,
        wt: isAcc ? 700 : weight,
        wIn: (spec.wordTimes && spec.wordTimes[idx] !== undefined) ? spec.wordTimes[idx] : (tIn + idx * wordStep)
      };
    });

    const totalW = items.reduce((s, it) => s + it.w, 0) + Math.max(0, items.length - 1) * spaceGap;
    const padX = 24;
    const pillW = Math.ceil(totalW + padX * 2);
    const pillH = Math.ceil(size * 2.05);

    const hostG = sG({ display: 'none', 'data-ui-overlay': '1', 'data-overlay-kind': 'kinetic' }, parent);
    let pillShadow = null, pillRect = null, accentDot = null;
    if (pillBg) {
      pillShadow = sR(cx - pillW / 2, cy - pillH / 2 + 3, pillW, pillH, 'rgba(8, 17, 38, 0.10)', pillH / 2, hostG);
      pillRect = sR(cx - pillW / 2, cy - pillH / 2, pillW, pillH, pillBg, pillH / 2, hostG);
      accentDot = sCI(cx - pillW / 2 + 15, cy, 4.0, accentCol, hostG);
    }

    const clipId = uid + '_clip';
    const cp = sN('clipPath', { id: clipId }, defs);
    sR(cx - pillW / 2 - 12, cy - size * 0.95, pillW + 24, size * 1.92, '#000', 0, cp);
    const maskedLineG = sG({ 'clip-path': `url(#${clipId})` }, hostG);

    let curX = cx - totalW / 2 + (pillBg ? 6 : 0);
    const wordNodes = items.map((it, idx) => {
      const fltId = `${uid}_f${idx}`;
      const flt = sN('filter', { id: fltId, x: '-20%', y: '-40%', width: '140%', height: '180%', 'color-interpolation-filters': 'sRGB' }, defs);
      const blurEl = sN('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '0' }, flt);
      const wg = sG({ opacity: '0' }, maskedLineG);
      const tx = sTX(curX, cy + size * 0.34, it.word, size, it.col, wg, {
        anchor: 'start',
        weight: it.wt
      });
      curX += it.w + spaceGap;
      return { wg, tx, blurEl, fltId, wIn: it.wIn, idx };
    });

    return {
      el: hostG,
      update(lt) {
        const exitEnd = tOut + 0.42 + items.length * 0.035;
        if (lt < tIn - 0.03 || lt > exitEnd) {
          hostG.setAttribute('display', 'none');
          return;
        }
        hostG.setAttribute('display', 'block');
        const pillIn = appleSCurve(clamp01((lt - (tIn - 0.02)) / 0.34));
        const pillOut = lt <= tOut ? 1 : (1 - appleSCurve(clamp01((lt - tOut) / 0.40)));
        const pOp = pillIn * pillOut;
        if (pillRect) {
          pillRect.setAttribute('opacity', pOp.toFixed(3));
          pillShadow.setAttribute('opacity', (pOp * 0.85).toFixed(3));
          accentDot.setAttribute('opacity', pOp.toFixed(3));
        }

        for (let i = 0; i < wordNodes.length; i++) {
          const wn = wordNodes[i];
          const uIn = appleSCurve(clamp01((lt - wn.wIn) / riseSpan));
          const uOut = lt <= tOut ? 1 : (1 - appleSCurve(clamp01((lt - (tOut + i * 0.025)) / 0.34)));
          const wOp = uIn * uOut;
          if (wOp <= 0.005) {
            wn.wg.setAttribute('opacity', '0');
            wn.wg.removeAttribute('filter');
            continue;
          }
          const dy = (1 - uIn) * (size * 0.68) - (1 - uOut) * (size * 0.32);
          const blurPx = (1 - uIn) * 3.6 + (1 - uOut) * 2.4;
          wn.wg.setAttribute('opacity', wOp.toFixed(3));
          wn.wg.setAttribute('transform', `translate(0, ${dy.toFixed(2)})`);
          if (blurPx > 0.14) {
            wn.blurEl.setAttribute('stdDeviation', blurPx.toFixed(2));
            wn.wg.setAttribute('filter', `url(#${wn.fltId})`);
          } else {
            wn.wg.removeAttribute('filter');
          }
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
  // 10B. KB2 BESPOKE INTERACTIVE WORKPLACE STAGE MACHINES (0% Stroke / Floor-Grounded)
  // ===========================================================================

  // Helper 1: Grounded Automation Conveyor & Rule-Stamper Machine (02A & 10A)
  function drawAutomationConveyorMachine(parent, cx, groundY, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const g = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'conveyor',
      transform: `translate(${cx.toFixed(2)}, ${groundY.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    const initClean = !!opts.cleanMode;
    const ruleTitle = opts.ruleTitle || 'ATURAN ALUR';
    const initStampText = opts.stampText || (initClean ? 'Yth. Bapak Darma,' : 'Bapak/Ibu ,');

    // Floor contact shadow + technical guide plate
    sEL(16, 3, 295, 11, 'rgba(8, 17, 38, 0.22)', g);
    sR(-255, -5, 535, 6, '#8CA2B8', 3, g, { opacity: '0.45' });

    // Heavy grounded steel support legs
    [-168, -42, 186].forEach((lx) => {
      sR(lx - 12, -104, 24, 104, '#15254E', 4, g);
      sR(lx - 18, -8, 36, 8, '#0E1A38', 3, g);
    });

    // Right Output Recipient Trays (grounded at y = 0)
    const traysG = sG({ display: opts.showTrays === false ? 'none' : 'block' }, g);
    sR(248, -112, 22, 112, '#15254E', 4, traysG);
    sR(234, -8, 52, 8, '#0E1A38', 3, traysG);
    const trayCount = clamp(opts.trayCount || 3, 1, 4);
    const traySlots = [];
    for (let ti = 0; ti < trayCount; ti++) {
      const ty = -114 + ti * 28;
      sPA(`M 218 ${ty} L 312 ${ty + 10} L 310 ${ty + 18} L 216 ${ty + 8} Z`, '#243B6E', traysG);
      const stackCard = sR(236, ty - 6, 48, 10, initClean ? PAL.TEAL_BRIGHT : PAL.CORAL_WARN, 2.5, traysG, { opacity: '0.88' });
      traySlots.push(stackCard);
    }

    // Main Conveyor Track Frame (y = -118..-76)
    sR(-194, -118, 418, 42, '#1D335E', 8, g);
    sR(-188, -112, 406, 22, '#0E1A38', 6, g);
    sR(-188, -114, 406, 5, '#5CE1E6', 2, g, { opacity: '0.32' });

    // Rotating Mechanical Rollers (r = 8.5, zero text near rollers!)
    const rollers = [];
    [-158, -74, 10, 94, 178].forEach((rx) => {
      const rg = sG({ transform: `translate(${rx}, -89)` }, g);
      sCI(0, 0, 8.5, '#6E8198', rg);
      sCI(0, 0, 4.5, '#0E1A38', rg);
      const spoke = sR(-1.4, -7.2, 2.8, 14.4, PAL.WHITE, 1.2, rg, { opacity: '0.85' });
      rollers.push({ rg, spoke, rx });
    });

    // Moving Belt Slats (animated via offset)
    const slatsG = sG({}, g);
    const slats = [];
    for (let si = 0; si < 11; si++) {
      const sl = sR(0, -111, 14, 6, '#2EB3C0', 2, slatsG, { opacity: '0.68' });
      slats.push(sl);
    }

    // Animated Envelopes Travelling Along Belt
    const envsG = sG({}, g);
    const envNodes = [];
    for (let ei = 0; ei < 5; ei++) {
      const eg = sG({}, envsG);
      sR(-22, -16, 44, 28, 'rgba(8,17,38,0.16)', 4, eg);
      const bodyR = sR(-23, -18, 44, 28, PAL.WHITE, 4, eg);
      const flapP = sPA('M -23 -18 L -1 -3 L 21 -18 Z', initClean ? '#D9F3F5' : '#FAD6D4', eg);
      const barR  = sR(-23, 5, 44, 5, initClean ? PAL.TEAL_PRIMARY : PAL.CORAL_WARN, 2, eg);
      const sealC = sCI(11, -10, 6.0, initClean ? PAL.TEAL_BRIGHT : PAL.CORAL_WARN, eg);
      const markErr1 = sR(7.8, -11.2, 6.4, 2.2, PAL.WHITE, 1, eg, { transform: 'rotate(45, 11, -10)', display: initClean ? 'none' : 'block' });
      const markErr2 = sR(7.8, -11.2, 6.4, 2.2, PAL.WHITE, 1, eg, { transform: 'rotate(-45, 11, -10)', display: initClean ? 'none' : 'block' });
      const markOk   = sPA('M 8.2 -10 L 10.3 -7.9 L 14.2 -12.0 L 12.9 -13.2 L 10.3 -10.3 L 9.4 -11.2 Z', PAL.WHITE, eg, { display: initClean ? 'block' : 'none' });
      envNodes.push({ eg, bodyR, flapP, barR, sealC, markErr1, markErr2, markOk });
    }

    // Rule Hopper & Stamper Press Tower (Left-Center: x = -196..-52, y = -302..-118)
    sR(-196, -302, 144, 184, '#15254E', 12, g);
    sR(-186, -292, 124, 164, '#1D335E', 9, g);
    // Rule Hopper Header Window
    sR(-178, -284, 108, 48, '#0E1A38', 7, g);
    sR(-174, -280, 100, 6, PAL.TEAL_BRIGHT, 3, g);
    sTX(-124, -254, ruleTitle, 11.5, PAL.WHITE, g, { weight: 700, allCaps: true });
    // Stamp Template Plate Readout
    const stampPlateBg = sR(-178, -226, 108, 34, initClean ? '#057A7C' : '#9E2F2B', 6, g);
    const stampPlateTx = sTX(-124, -204, initStampText, 10.8, PAL.WHITE, g, { weight: 700 });

    // Pneumatic Piston & Stamp Head
    sR(-132, -190, 16, 30, '#6E8198', 3, g);
    const stampHeadG = sG({ transform: 'translate(-124, -158)' }, g);
    sR(-28, 0, 56, 14, '#0E1A38', 4, stampHeadG);
    const stampPad = sR(-24, 12, 48, 8, initClean ? PAL.TEAL_LUM : PAL.CORAL_WARN, 3, stampHeadG);

    // Acrylic Safety Guard Door over conveyor exit
    const guardDoorG = sG({ transform: 'translate(148, -196)' }, g);
    sR(-34, 0, 68, 72, 'rgba(92, 225, 230, 0.22)', 6, guardDoorG);
    sR(-34, 0, 68, 10, '#15254E', 3, guardDoorG);
    sR(-34, 64, 68, 8, '#2796A3', 3, guardDoorG);

    // Pause / Check Lever Pedestal (Left side: x = -246)
    const leverG = sG({ display: opts.showLever === false ? 'none' : 'block' }, g);
    sR(-272, -112, 52, 112, '#1D335E', 8, leverG);
    sR(-278, -8, 64, 8, '#0E1A38', 3, leverG);
    const leverBadgeBg = sR(-270, -76, 48, 22, initClean ? PAL.TEAL_PRIMARY : PAL.CORAL_WARN, 11, leverG);
    const leverBadgeTx = sTX(-246, -61, 'JALAN', 9.5, PAL.WHITE, leverG, { weight: 700, allCaps: true });
    const leverArmG = sG({ transform: 'translate(-246, -96) rotate(-26)' }, leverG);
    sR(-4, -52, 8, 52, '#CBD9E6', 4, leverArmG);
    const leverKnob = sCI(0, -56, 11, PAL.CORAL_WARN, leverArmG);
    sCI(-246, -96, 9, '#0E1A38', leverG);

    function update(tSec = 0, state = {}) {
      const paused = !!state.paused;
      const isClean = state.cleanMode !== undefined ? !!state.cleanMode : initClean;
      const speed = paused ? 0 : (state.speed !== undefined ? state.speed : 1.0);
      const leverU = state.leverProgress !== undefined ? clamp01(state.leverProgress) : (paused ? 1 : 0);
      const guardU = state.guardAmt !== undefined ? clamp01(state.guardAmt) : easeInOutCubic(leverU);

      // Update stamp plate & envelope styling if cleanMode changes dynamically
      stampPlateBg.setAttribute('fill', isClean ? '#057A7C' : '#9E2F2B');
      if (state.stampText !== undefined) stampPlateTx.textContent = state.stampText;
      stampPad.setAttribute('fill', isClean ? PAL.TEAL_LUM : PAL.CORAL_WARN);
      traySlots.forEach((tr) => tr.setAttribute('fill', isClean ? PAL.TEAL_BRIGHT : PAL.CORAL_WARN));

      // Lever rotation (-26 deg running -> +34 deg paused/check)
      const levAng = lerp(-26, 34, easeInOutCubic(leverU));
      leverArmG.setAttribute('transform', `translate(-246, -96) rotate(${levAng.toFixed(2)})`);
      leverKnob.setAttribute('fill', leverU > 0.5 ? PAL.TEAL_LUM : PAL.CORAL_WARN);
      leverBadgeBg.setAttribute('fill', leverU > 0.5 ? PAL.TEAL_PRIMARY : (isClean ? PAL.TEAL_PRIMARY : PAL.CORAL_WARN));
      leverBadgeTx.textContent = leverU > 0.5 ? 'JEDA' : 'JALAN';

      // Safety guard drop
      const guardY = lerp(-196, -124, guardU);
      guardDoorG.setAttribute('transform', `translate(148, ${guardY.toFixed(1)})`);

      // Belt & roller kinematics
      const beltPhase = state.beltOffset !== undefined ? state.beltOffset : (tSec * 0.42 * speed);
      const rollerDeg = (beltPhase * 360) % 360;
      rollers.forEach((r) => {
        r.spoke.setAttribute('transform', `rotate(${rollerDeg.toFixed(1)})`);
      });
      for (let si = 0; si < slats.length; si++) {
        const u = ((si / slats.length) + beltPhase) % 1;
        const sx = lerp(-180, 200, u < 0 ? u + 1 : u);
        slats[si].setAttribute('x', sx.toFixed(1));
      }

      // Stamp piston press & envelopes
      const stampU = state.stampPhase !== undefined ? clamp01(state.stampPhase) : (paused ? 0 : Math.pow(Math.max(0, Math.sin(tSec * Math.PI * 1.45)), 3.2));
      const pistonY = lerp(-158, -138, stampU);
      stampHeadG.setAttribute('transform', `translate(-124, ${pistonY.toFixed(1)})`);

      for (let ei = 0; ei < envNodes.length; ei++) {
        const en = envNodes[ei];
        const rawU = ((ei / envNodes.length) + beltPhase * 0.65) % 1;
        const u = rawU < 0 ? rawU + 1 : rawU;
        const ex = lerp(-148, 224, u);
        const ey = -124 - (u > 0.92 ? (u - 0.92) * 45 : 0);
        const op = u < 0.06 ? u / 0.06 : (u > 0.92 ? (1 - u) / 0.08 : 1);
        en.eg.setAttribute('transform', `translate(${ex.toFixed(1)}, ${ey.toFixed(1)})`);
        en.eg.setAttribute('opacity', clamp01(op).toFixed(3));
        en.flapP.setAttribute('fill', isClean ? '#D9F3F5' : '#FAD6D4');
        en.barR.setAttribute('fill', isClean ? PAL.TEAL_PRIMARY : PAL.CORAL_WARN);
        en.sealC.setAttribute('fill', isClean ? PAL.TEAL_BRIGHT : PAL.CORAL_WARN);
        en.markErr1.setAttribute('display', isClean ? 'none' : 'block');
        en.markErr2.setAttribute('display', isClean ? 'none' : 'block');
        en.markOk.setAttribute('display', isClean ? 'block' : 'none');
      }
    }

    update(0, opts);
    return { el: g, stampHeadG, leverArmG, guardDoorG, update };
  }

  // Helper 2: 3-Bay "150 KONTAK SEGMEN" Filing Cabinet + Sliding X-Ray Drawers & Inspection Table (04A & 05A)
  function drawArchive150Cabinet(parent, cx, groundY, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const g = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'archive150',
      transform: `translate(${cx.toFixed(2)}, ${groundY.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    const titleStr = opts.title || '150 KONTAK SEGMEN';
    const xrayLabel = opts.xrayLabel || '130 TERSISA';
    const openBayIdx = clamp(opts.openBay !== undefined ? opts.openBay : 1, 0, 2);

    // Floor contact shadow & plinth
    sEL(0, 3, 192, 10, 'rgba(8, 17, 38, 0.22)', g);
    sR(-182, -16, 364, 16, '#0E1A38', 4, g);
    // Main Cabinet Body (360 x 326)
    sR(-180, -340, 360, 326, '#1D335E', 10, g);
    sR(-172, -332, 344, 42, '#15254E', 7, g);
    sR(-168, -293, 336, 3, PAL.TEAL_BRIGHT, 1.5, g);
    sTX(0, -305, titleStr, 14.2, PAL.WHITE, g, { weight: 700, allCaps: true });

    // 3 Vertical Bays x 5 Drawer Rows x 10 Miniature Folder Spines = 150 Contacts!
    const spineEls = [];
    const bayCols = [-112, 0, 112];
    const spinePalette = [PAL.TEAL_PRIMARY, PAL.TEAL_BRIGHT, '#3B82A6', '#569CB8', PAL.TEAL_MID];
    for (let bi = 0; bi < 3; bi++) {
      const bx = bayCols[bi];
      sR(bx - 51, -282, 102, 258, '#DCE7F0', 6, g);
      for (let ri = 0; ri < 5; ri++) {
        const ry = -276 + ri * 50;
        sR(bx - 46, ry, 92, 44, '#0E1A38', 4, g);
        sR(bx - 44, ry + 34, 88, 7, '#6E8198', 2, g);
        for (let fi = 0; fi < 10; fi++) {
          const fx = bx - 41 + fi * 8.4;
          const col = spinePalette[(bi * 7 + ri * 3 + fi) % spinePalette.length];
          const sp = sR(fx, ry + 6, 6.2, 26, col, 1.5, g);
          spineEls.push({ el: sp, baseY: ry + 6, baseCol: col, idx: bi * 50 + ri * 10 + fi });
        }
      }
    }

    // Animatable Sliding X-Ray Drawer (revealing clean + hidden red/amber folders inside 130 remaining contacts)
    const xBayX = bayCols[openBayIdx];
    const xrayDrawerG = sG({ opacity: '0', transform: `translate(${xBayX}, -176)` }, g);
    sR(-74, -10, 148, 96, 'rgba(8, 17, 38, 0.28)', 8, xrayDrawerG);
    sR(-76, -12, 148, 94, '#0E1A38', 8, xrayDrawerG);
    sR(-71, -7, 138, 84, '#15254E', 6, xrayDrawerG);
    sR(-67, -3, 130, 56, 'rgba(92, 225, 230, 0.14)', 5, xrayDrawerG);
    // Folder lineup inside X-ray drawer: mix of clean teal, hidden red errors, and amber gaps
    const xrayPattern = opts.xrayPattern || [0, 1, 0, 2, 1, 0, 1, 1, 2, 0, 1, 0, 1, 2];
    for (let xi = 0; xi < xrayPattern.length; xi++) {
      const kind = xrayPattern[xi]; // 0=teal, 1=red, 2=amber
      const xCol = kind === 1 ? PAL.CORAL_WARN : (kind === 2 ? PAL.AMBER_WARM : PAL.TEAL_BRIGHT);
      sR(-62 + xi * 8.8, 4 + (xi % 2) * 3, 6.6, 44, xCol, 2, xrayDrawerG);
    }
    sR(-58, 56, 112, 20, '#081126', 6, xrayDrawerG);
    sTX(-2, 70, xrayLabel, 10.2, PAL.CYAN_ELEC, xrayDrawerG, { weight: 700, allCaps: true });

    // Optional Companion Inspection Table + 20-Contact 4x5 Sample Tray
    let tableG = null;
    const sampleTrayCards = [];
    if (opts.withInspectionTable) {
      const tx = opts.tableOffsetX !== undefined ? opts.tableOffsetX : 420;
      const tw = opts.tableWidth || 260;
      const errSet = new Set(opts.errIndices || [2, 7, 14]);
      const ambSet = new Set(opts.amberIndices || [5, 11]);
      tableG = sG({ transform: `translate(${tx.toFixed(1)}, 0)` }, g);
      sEL(0, 3, tw * 0.48, 8, 'rgba(8, 17, 38, 0.18)', tableG);
      sR(-tw * 0.44, -142, 14, 142, '#15254E', 3, tableG);
      sR( tw * 0.44 - 14, -142, 14, 142, '#15254E', 3, tableG);
      sR(-tw * 0.40, -142, tw * 0.80, 68, '#213666', 5, tableG);
      sR(-tw * 0.50, -156, tw, 16, PAL.OAK_LIGHT, 5, tableG);
      sR(-tw * 0.50, -145, tw, 6, PAL.OAK_DARK, 2, tableG);
      // 4 x 5 = 20 Sample Contacts Tray
      sR(-98, -228, 196, 70, '#15254E', 7, tableG);
      sR(-92, -222, 184, 58, '#EBF3F5', 5, tableG);
      for (let i = 0; i < 20; i++) {
        const colI = i % 5, rowI = Math.floor(i / 5);
        const cxCard = -82 + colI * 35;
        const cyCard = -216 + rowI * 12.5;
        const fillC = errSet.has(i) ? PAL.CORAL_WARN : (ambSet.has(i) ? PAL.AMBER_WARM : PAL.TEAL_BRIGHT);
        const cEl = sR(cxCard, cyCard, 28, 9.5, fillC, 2, tableG);
        sampleTrayCards.push({ el: cEl, idx: i, isErr: errSet.has(i), isAmb: ambSet.has(i) });
      }
    }

    function setDrawerOpen(u, bayIdx = openBayIdx) {
      const ez = easeInOutCubic(clamp01(u));
      const bx = bayCols[clamp(bayIdx, 0, 2)];
      if (ez <= 0.01) {
        xrayDrawerG.setAttribute('opacity', '0');
      } else {
        xrayDrawerG.setAttribute('opacity', clamp01(ez * 1.4).toFixed(3));
        xrayDrawerG.setAttribute('transform', `translate(${bx}, ${lerp(-176, -138, ez).toFixed(1)}) scale(${lerp(0.92, 1.04, ez).toFixed(4)})`);
      }
    }

    function highlightSamples(indices = [], u = 1.0) {
      const idxSet = new Set(indices);
      const lift = clamp01(u) * 5.5;
      spineEls.forEach((sp) => {
        if (idxSet.has(sp.idx)) {
          sp.el.setAttribute('fill', PAL.CYAN_ELEC);
          sp.el.setAttribute('y', (sp.baseY - lift).toFixed(1));
        } else {
          sp.el.setAttribute('fill', sp.baseCol);
          sp.el.setAttribute('y', sp.baseY.toFixed(1));
        }
      });
    }

    function update(tSec = 0, state = {}) {
      if (state.drawerOpen !== undefined) setDrawerOpen(state.drawerOpen, state.openBay);
      if (state.highlightIndices) highlightSamples(state.highlightIndices, state.highlightAmt !== undefined ? state.highlightAmt : 1);
    }

    return { el: g, xrayDrawerG, tableG, spineEls, sampleTrayCards, setDrawerOpen, highlightSamples, update };
  }

  // Helper 3: 3-Gate Segment Funnel Machine + Comparison Counter (06A)
  function drawSegmentFunnelMachine(parent, cx, groundY, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const g = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'segment_funnel',
      transform: `translate(${cx.toFixed(2)}, ${groundY.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    const labels = opts.labels || ['H-60 Hari', 'Pengguna / Pemutus', 'Status Aktif'];
    const excessLabels = opts.excessLabels || ['Kota', 'Hobi', 'Omzet', 'Usia'];
    const expDefault = opts.expectedCount !== undefined ? opts.expectedCount : 150;
    const actDefault = opts.actualCount !== undefined ? opts.actualCount : 312;

    // Grounded frame shadow & steel gantry legs
    sEL(0, 3, 255, 11, 'rgba(8, 17, 38, 0.20)', g);
    [-142, 116].forEach((lx) => {
      sR(lx - 11, -356, 22, 356, '#15254E', 5, g);
      sR(lx - 18, -8, 36, 8, '#0E1A38', 3, g);
    });
    sR(-152, -366, 280, 18, '#1D335E', 6, g);

    // Top Hopper Chute
    sPA('M -88 -406 L 62 -406 L 44 -356 L -70 -356 Z', '#243B6E', g);
    sR(-94, -414, 162, 12, '#0E1A38', 4, g);

    // Removable Excess Filter Blocks (swept out in M4a)
    const excessBlocksG = sG({ display: opts.showExcessBlocks === false ? 'none' : 'block' }, g);
    excessLabels.forEach((lbl, ei) => {
      const bx = -84 + ei * 40;
      sR(bx, -448, 36, 28, PAL.AMBER_WARM, 6, excessBlocksG);
      sTX(bx + 18, -430, lbl, 9.5, PAL.NAVY_DARKEST, excessBlocksG, { weight: 700 });
    });

    // 3 Stacked Filter Gate Rings
    const ringYs = [-314, -242, -170];
    const rings = ringYs.map((ry, ri) => {
      const rg = sG({}, g);
      sEL(-13, ry + 4, 88, 18, 'rgba(8, 17, 38, 0.16)', rg);
      const outer = sEL(-13, ry, 86, 17, '#15254E', rg);
      const glow  = sEL(-13, ry, 76, 12, PAL.TEAL_BRIGHT, rg, { opacity: '0.88' });
      const hole  = sEL(-13, ry, 62, 8.5, '#0E1A38', rg);
      // Clean label badge to the left of each gate ring (0% dot & gantry leg overlap!)
      const pillBg = sR(-316, ry - 15, 156, 30, PAL.WHITE, 15, rg);
      const pillTx = sTX(-238, ry + 5, labels[ri] || ('Kriteria ' + (ri + 1)), 10.4, PAL.NAVY_PRIMARY, rg, { weight: 700 });
      return { rg, outer, glow, hole, pillBg, pillTx, ry };
    });

    // Animated Cards Flowing Through Funnel
    const flowCardsG = sG({}, g);
    const flowCards = [];
    for (let ci = 0; ci < 5; ci++) {
      const cg = sG({}, flowCardsG);
      const cr = sR(-14, -10, 28, 20, PAL.WHITE, 4, cg);
      const cBar = sR(-14, -10, 28, 6, ci % 3 === 2 ? PAL.CORAL_WARN : PAL.TEAL_BRIGHT, 3, cg);
      flowCards.push({ cg, cr, cBar, isReject: ci % 3 === 2 });
    }

    // Lower Funnel Collector & Output Basket on Right (x = 185, groundY = 0)
    sPA('M -56 -140 L 30 -140 L 14 -88 L -40 -88 Z', '#1D335E', g);
    sPA('M 10 -106 L 148 -84 L 148 -72 L 10 -94 Z', '#243B6E', g);

    const basketG = sG({ transform: 'translate(188, 0)' }, g);
    sR(-48, -12, 96, 12, '#0E1A38', 4, basketG);
    sR(-44, -92, 88, 82, '#15254E', 7, basketG);
    const overflowCardsG = sG({}, basketG);
    for (let oi = 0; oi < 8; oi++) {
      const ox = -32 + (oi % 4) * 16;
      const oy = -104 - Math.floor(oi / 4) * 16;
      sR(ox, oy, 22, 28, oi % 3 === 0 ? PAL.CORAL_WARN : (oi % 2 ? PAL.AMBER_WARM : PAL.WHITE), 4, overflowCardsG, {
        transform: `rotate(${(oi % 2 ? 9 : -10)}, ${ox + 11}, ${oy + 14})`
      });
    }
    sR(-40, -86, 80, 72, '#1D335E', 5, basketG);

    // Comparison Counter Readout Meter (Right Tower: x = 188, y = -286)
    const meterG = sG({ transform: 'translate(188, -286)' }, g);
    sR(-4, 68, 8, 124, '#15254E', 3, meterG);
    sR(-68, -74, 136, 146, '#0E1A38', 10, meterG);
    sR(-62, -68, 124, 62, '#15254E', 7, meterG);
    sTX(0, -47, 'PERKIRAAN', 9.5, '#A7C2D9', meterG, { weight: 700, allCaps: true });
    const expTx = sTX(0, -21, '~' + expDefault, 20, PAL.CYAN_ELEC, meterG, { weight: 700 });
    const actPanelBg = sR(-62, 0, 124, 66, '#9E2F2B', 7, meterG);
    sTX(0, 21, 'HASIL SEGMEN', 9.2, '#FDEEEE', meterG, { weight: 700, allCaps: true });
    const actTx = sTX(0, 50, String(actDefault), 22, PAL.WHITE, meterG, { weight: 700 });

    function update(tSec = 0, state = {}) {
      const expVal = state.expectedCount !== undefined ? state.expectedCount : expDefault;
      const actVal = state.actualCount !== undefined ? state.actualCount : actDefault;
      expTx.textContent = '~' + Math.round(expVal);
      actTx.textContent = String(Math.round(actVal));
      const isDiffHigh = actVal > expVal * 1.35;
      actPanelBg.setAttribute('fill', isDiffHigh ? '#9E2F2B' : '#057A7C');

      const exClr = state.excessClear !== undefined ? easeInOutCubic(clamp01(state.excessClear)) : 0;
      if (excessBlocksG.getAttribute('display') !== 'none') {
        excessBlocksG.setAttribute('transform', `translate(${(exClr * -110).toFixed(1)}, ${(-exClr * 32).toFixed(1)})`);
        excessBlocksG.setAttribute('opacity', clamp01(1 - exClr * 1.25).toFixed(3));
      }

      const activeGates = state.activeGates || [1, 1, 1];
      rings.forEach((r, ri) => {
        const gAmt = clamp01(activeGates[ri] !== undefined ? activeGates[ri] : 1);
        r.glow.setAttribute('fill', gAmt > 0.45 ? PAL.CYAN_ELEC : '#6E8198');
        r.glow.setAttribute('opacity', lerp(0.32, 0.95, gAmt).toFixed(2));
        r.pillBg.setAttribute('fill', gAmt > 0.45 ? PAL.WHITE : '#DCE6EE');
      });

      const ovAmt = state.overflow !== undefined ? clamp01(state.overflow) : (isDiffHigh ? 1.0 : 0.25);
      overflowCardsG.setAttribute('transform', `translate(0, ${lerp(28, 0, easeInOutCubic(ovAmt)).toFixed(1)})`);
      overflowCardsG.setAttribute('opacity', clamp01(ovAmt * 1.2).toFixed(3));

      const flowSpd = state.flowSpeed !== undefined ? state.flowSpeed : 0.34;
      for (let ci = 0; ci < flowCards.length; ci++) {
        const fc = flowCards[ci];
        const u = ((ci / flowCards.length) + tSec * flowSpd) % 1;
        let cxCard = -13 + Math.sin(ci * 1.9) * 14;
        let cyCard = lerp(-382, -108, u);
        if (fc.isReject && u > 0.46) {
          const rejU = (u - 0.46) / 0.54;
          cxCard = lerp(cxCard, -108, easeInOutCubic(rejU));
          cyCard = lerp(-245, -165, rejU);
        }
        const op = u < 0.08 ? u / 0.08 : (u > 0.90 ? (1 - u) / 0.10 : 1);
        fc.cg.setAttribute('transform', `translate(${cxCard.toFixed(1)}, ${cyCard.toFixed(1)})`);
        fc.cg.setAttribute('opacity', clamp01(op).toFixed(3));
      }
    }

    update(0, opts);
    return { el: g, rings, excessBlocksG, meterG, basketG, update };
  }

  // Helper 4: Mechanical Launch Control Gate with 5-Slot Checklist Interlock (09A Act 1)
  function drawLaunchControlGate(parent, cx, groundY, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const g = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'launch_gate',
      transform: `translate(${cx.toFixed(2)}, ${groundY.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    const titleStr = opts.title || 'GERBANG KESIAPAN DATA';
    const slotLabels = opts.slotLabels || ['Mutu', 'Sampel', 'Segmen', 'Izin', 'Lengkap'];
    const leverLabel = opts.leverLabel || 'JALANKAN ALUR';

    // Grounded contact shadow & safety floor sill
    sEL(0, 3, 245, 11, 'rgba(8, 17, 38, 0.22)', g);
    sR(-188, -6, 376, 6, '#15254E', 3, g);

    // Right Latch Post + Left Control Console Pedestal
    sR(152, -310, 42, 310, '#15254E', 8, g);
    sR(146, -8, 54, 8, '#0E1A38', 3, g);
    sR(142, -168, 22, 24, '#0E1A38', 4, g);

    sR(-194, -310, 96, 310, '#15254E', 10, g);
    sR(-202, -8, 112, 8, '#0E1A38', 3, g);
    sR(-184, -220, 76, 112, '#1D335E', 8, g);

    // Overhead Portal Arch & Master Status Beacon
    const beaconGlow = sCI(0, -374, 24, 'rgba(232, 93, 86, 0.28)', g);
    const beaconEl   = sCI(0, -374, 13, PAL.CORAL_WARN, g);
    sR(-202, -360, 404, 132, '#15254E', 14, g);
    sR(-192, -350, 384, 34, '#0E1A38', 8, g);
    sTX(0, -328, titleStr, 14.0, PAL.WHITE, g, { weight: 700, allCaps: true });

    // 5-Slot Checklist Interlock Bar (zero raw brackets, crisp geometric check/cross!)
    const slots = [];
    for (let si = 0; si < 5; si++) {
      const sx = -152 + si * 76;
      const sy = -276;
      const sg = sG({ transform: `translate(${sx}, ${sy})` }, g);
      const tileBg = sR(-32, -30, 64, 62, '#1D335E', 8, sg);
      const lampC  = sCI(0, -11, 12.0, PAL.TEAL_BRIGHT, sg);
      const okIcon = sPA('M -5.5 -11 L -1.5 -7 L 6.5 -15.5 L 4.6 -17.4 L -1.5 -10.8 L -3.6 -12.9 Z', PAL.WHITE, sg);
      const errG   = sG({ display: 'none' }, sg);
      sR(-6.5, -12.6, 13, 3.2, PAL.WHITE, 1.5, errG, { transform: 'rotate(45, 0, -11)' });
      sR(-6.5, -12.6, 13, 3.2, PAL.WHITE, 1.5, errG, { transform: 'rotate(-45, 0, -11)' });
      sTX(0, 22, slotLabels[si] || ('Butir ' + (si + 1)), 9.6, PAL.WHITE, sg, { weight: 600 });
      slots.push({ sg, tileBg, lampC, okIcon, errG });
    }

    // Mechanical Barrier Turnstile Arm (pivots from x = -104, y = -156)
    const barrierArmG = sG({ transform: 'translate(-104, -156) rotate(0)' }, g);
    sR(0, -10, 258, 20, PAL.WHITE, 9, barrierArmG);
    const barStripes = [];
    for (let bi = 0; bi < 4; bi++) {
      barStripes.push(sR(24 + bi * 58, -10, 28, 20, PAL.CORAL_WARN, 2, barrierArmG));
    }
    sCI(0, 0, 14, '#0E1A38', barrierArmG);
    sCI(0, 0, 6, PAL.GOLD_ACCENT, barrierArmG);

    // Left Console Launch Lever Behind Hinged Protective Glass Cover
    sR(-178, -196, 64, 48, '#0E1A38', 7, g);
    const launchLeverG = sG({ transform: 'translate(-146, -162) rotate(-22)' }, g);
    sR(-4, -36, 8, 36, '#CBD9E6', 3, launchLeverG);
    const launchKnob = sCI(0, -38, 9.5, PAL.CORAL_WARN, launchLeverG);
    const glassCoverG = sG({ transform: 'translate(-178, -196) rotate(0)' }, g);
    sR(0, 0, 64, 48, 'rgba(92, 225, 230, 0.24)', 7, glassCoverG);
    sR(4, 4, 56, 5, PAL.CYAN_ELEC, 2, glassCoverG, { opacity: '0.55' });
    sTX(-146, -114, leverLabel, 8.8, PAL.CYAN_ELEC, g, { weight: 700, allCaps: true });

    function update(tSec = 0, state = {}) {
      const checks = state.checks || ['ok', 'ok', 'ok', 'ok', 'fail'];
      let allOk = true;
      for (let si = 0; si < 5; si++) {
        const st = checks[si] !== undefined ? checks[si] : 'fail';
        const isOk = st === true || st === 'ok';
        const isFail = st === false || st === 'fail';
        if (!isOk) allOk = false;
        const sl = slots[si];
        sl.lampC.setAttribute('fill', isOk ? PAL.TEAL_LUM : (isFail ? PAL.CORAL_WARN : PAL.SLATE_COOL));
        sl.tileBg.setAttribute('fill', isFail ? '#4D222B' : '#1D335E');
        sl.okIcon.setAttribute('display', isOk ? 'block' : 'none');
        sl.errG.setAttribute('display', isFail ? 'block' : 'none');
      }

      const unlocked = state.unlocked !== undefined ? !!state.unlocked : allOk;
      const pulse = 0.24 + 0.14 * Math.sin(tSec * 4.5);
      beaconEl.setAttribute('fill', unlocked ? PAL.TEAL_LUM : PAL.CORAL_WARN);
      beaconGlow.setAttribute('fill', unlocked ? `rgba(46, 179, 192, ${pulse.toFixed(2)})` : `rgba(232, 93, 86, ${pulse.toFixed(2)})`);
      launchKnob.setAttribute('fill', unlocked ? PAL.TEAL_LUM : PAL.CORAL_WARN);
      barStripes.forEach((bs) => bs.setAttribute('fill', unlocked ? PAL.TEAL_PRIMARY : PAL.CORAL_WARN));

      const openU = unlocked ? clamp01(state.gateOpen !== undefined ? state.gateOpen : 1) : 0;
      const barAng = lerp(0, -76, easeInOutCubic(openU));
      barrierArmG.setAttribute('transform', `translate(-104, -156) rotate(${barAng.toFixed(2)})`);

      const pullU = clamp01(state.leverPull || 0);
      if (unlocked) {
        glassCoverG.setAttribute('transform', `translate(-178, -196) rotate(${(-72 * easeInOutCubic(pullU)).toFixed(1)})`);
        launchLeverG.setAttribute('transform', `translate(-146, -162) rotate(${lerp(-22, 28, easeInOutCubic(pullU)).toFixed(1)})`);
      } else {
        // Locked rattle if user/Rani tests lever while checklist item fails
        const rattle = pullU > 0.05 ? Math.sin(tSec * 22) * 3.5 * pullU : 0;
        glassCoverG.setAttribute('transform', `translate(-178, -196) rotate(${(-6 * pullU).toFixed(1)})`);
        launchLeverG.setAttribute('transform', `translate(-146, -162) rotate(${(-22 + rattle).toFixed(1)})`);
      }
    }

    update(0, opts);
    return { el: g, barrierArmG, launchLeverG, glassCoverG, slots, beaconEl, update };
  }

  // ===========================================================================
  // 10C. KB2_LU2 BESPOKE METAPHOR & STAGE HELPERS (0% Stroke / Telkom CorpU HSL)
  // ===========================================================================

  // LU2 Helper 1: Mini Automation Robot Assistant (0% human mouth, cyan LED visor, articulated stamp arm)
  function drawAutomationRobot(parent, x, y, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const initDir = opts.dir !== undefined ? opts.dir : 1;
    const envelopeLabel = opts.envelopeText || 'H-60';
    const rootG = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'automation_robot',
      transform: `translate(${x.toFixed(2)}, ${y.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    // Optional obstacle barrier ("Situasi Berubah!") grounded on track ahead of robot
    const bX = opts.barrierX !== undefined ? opts.barrierX : 205;
    const barrierG = sG({ display: opts.showBarrier ? 'block' : 'none', transform: `translate(${bX.toFixed(1)}, 0)` }, rootG);
    sEL(0, 2, 42, 7, 'rgba(8, 17, 38, 0.20)', barrierG);
    sR(-12, -162, 24, 162, '#15254E', 5, barrierG);
    sR(-20, -10, 40, 10, '#0E1A38', 3, barrierG);
    const barArmG = sG({ transform: 'translate(0, -118)' }, barrierG);
    sR(-76, -12, 152, 24, PAL.CORAL_WARN, 8, barArmG);
    sR(-70, -7, 140, 14, '#9E2F2B', 5, barArmG);
    sTX(0, 4, opts.barrierText || 'Situasi Berubah!', 10.6, PAL.WHITE, barArmG, { weight: 700 });

    const botHostG = sG({ transform: `scale(${initDir}, 1)` }, rootG);
    // Floor shadow
    const shadowEl = sEL(0, 3, 56, 8, 'rgba(8, 17, 38, 0.22)', botHostG);

    const robotBodyG = sG({}, botHostG);
    // Track & wheels base (y = -32..0)
    sR(-52, -32, 104, 28, '#0E1A38', 14, robotBodyG);
    sR(-46, -27, 92, 18, '#1D335E', 9, robotBodyG);
    const wheelSpokes = [];
    [-32, 0, 32].forEach((wx) => {
      const wg = sG({ transform: `translate(${wx}, -18)` }, robotBodyG);
      sCI(0, 0, 10.5, PAL.TEAL_BRIGHT, wg);
      sCI(0, 0, 5.2, '#081126', wg);
      const sp = sR(-1.4, -8.5, 2.8, 17.0, PAL.WHITE, 1.2, wg, { opacity: '0.88' });
      wheelSpokes.push(sp);
    });

    // Capsule torso (#15254E navy + #2796A3 teal armor plate)
    sR(-46, -122, 92, 92, '#15254E', 24, robotBodyG);
    sR(-38, -112, 76, 68, PAL.TEAL_BRIGHT, 16, robotBodyG);
    sR(-32, -106, 64, 24, '#1F7A85', 10, robotBodyG);
    // Envelope pocket on chest
    sR(-22, -76, 44, 26, PAL.WHITE, 5, robotBodyG);
    sPA('M -22 -76 L 0 -61 L 22 -76 Z', '#D9F3F5', robotBodyG);
    sTX(0, -56, envelopeLabel, 9.8, PAL.NAVY_PRIMARY, robotBodyG, { weight: 700 });

    // Head dome + dark visor + luminous cyan LED eyes (0% human mouth!)
    const headG = sG({ transform: 'translate(0, -124)' }, robotBodyG);
    // Antenna
    sR(-3, -78, 6, 22, '#6E8198', 3, headG);
    const antTip = sCI(0, -82, 7.5, PAL.CYAN_ELEC, headG);
    // Head shell
    sR(-42, -62, 84, 62, '#15254E', 24, headG);
    sR(-34, -52, 68, 42, '#081126', 14, headG);
    const visorEyesG = sG({}, headG);
    const eyeL = sR(-22, -39, 14, 16, PAL.CYAN_ELEC, 7, visorEyesG);
    const eyeR = sR(  8, -39, 14, 16, PAL.CYAN_ELEC, 7, visorEyesG);
    const happyEyesG = sG({ display: 'none' }, headG);
    sPA('M -24 -28 Q -15 -42 -6 -28 L -9 -25 Q -15 -35 -21 -25 Z', PAL.CYAN_ELEC, happyEyesG);
    sPA('M   6 -28 Q  15 -42 24 -28 L  21 -25 Q  15 -35   9 -25 Z', PAL.CYAN_ELEC, happyEyesG);

    // Articulated stubby stamping arm (right/front side)
    const armG = sG({ transform: 'translate(38, -94) rotate(-18)' }, robotBodyG);
    sCI(0, 0, 11, '#2EB3C0', armG);
    sR(-6, 4, 12, 34, '#6E8198', 5, armG);
    const handGrip = sR(-9, 34, 18, 14, '#0E1A38', 4, armG);
    const heldStamp = sR(-11, 45, 22, 8, PAL.TEAL_LUM, 3, armG);

    // Impact sparks & ! alert badge (for bump/bonk mode)
    const sparksG = sG({ display: 'none', transform: 'translate(54, -108)' }, robotBodyG);
    [[-16, -24, -28], [6, -32, 12], [20, -14, 48], [14, 10, 80]].forEach(([sx, sy, rot]) => {
      sR(sx, sy, 14, 5, PAL.GOLD_ACCENT, 2.5, sparksG, { transform: `rotate(${rot}, ${sx + 7}, ${sy + 2.5})` });
    });

    function update(t = 0, state = {}) {
      const curX = state.x !== undefined ? state.x : x;
      const curY = state.y !== undefined ? state.y : y;
      const curSc = state.sc !== undefined ? state.sc : sc;
      const curDir = state.dir !== undefined ? state.dir : initDir;
      const mode = state.mode || 'march';
      const showBar = state.showBarrier !== undefined ? !!state.showBarrier : (mode === 'bump' || mode === 'bonk' || !!opts.showBarrier);

      rootG.setAttribute('transform', `translate(${curX.toFixed(2)}, ${curY.toFixed(2)}) scale(${curSc.toFixed(4)})`);
      botHostG.setAttribute('transform', `scale(${curDir}, 1)`);
      barrierG.setAttribute('display', showBar ? 'block' : 'none');
      if (state.barrierX !== undefined) {
        barrierG.setAttribute('transform', `translate(${(state.barrierX - curX).toFixed(1)}, 0)`);
      }

      const isBump = mode === 'bump' || mode === 'bonk';
      const isStamp = mode === 'stamp';
      const isHappy = mode === 'happy' || mode === 'glide';

      let bobY = 0, tiltDeg = 0, pushX = 0;
      let armDeg = -18;
      if (isBump) {
        const bCycle = state.bumpAmt !== undefined ? clamp01(state.bumpAmt) : Math.pow(Math.max(0, Math.sin(t * 6.5)), 2.2);
        pushX = lerp(-8, 16, bCycle);
        tiltDeg = lerp(-3, 7, bCycle);
        bobY = -Math.abs(Math.sin(t * 6.5)) * 2.5;
        armDeg = lerp(-24, -68, bCycle);
        sparksG.setAttribute('display', bCycle > 0.45 ? 'block' : 'none');
        sparksG.setAttribute('opacity', clamp01((bCycle - 0.35) * 1.8).toFixed(2));
        eyeL.setAttribute('fill', PAL.GOLD_ACCENT);
        eyeR.setAttribute('fill', PAL.GOLD_ACCENT);
        eyeL.setAttribute('height', '8');
        eyeR.setAttribute('height', '8');
        antTip.setAttribute('fill', PAL.CORAL_WARN);
      } else {
        sparksG.setAttribute('display', 'none');
        eyeL.setAttribute('fill', PAL.CYAN_ELEC);
        eyeR.setAttribute('fill', PAL.CYAN_ELEC);
        eyeL.setAttribute('height', '16');
        eyeR.setAttribute('height', '16');
        antTip.setAttribute('fill', PAL.CYAN_ELEC);
      }

      if (isStamp) {
        const sAmt = state.stampAmt !== undefined ? clamp01(state.stampAmt) : easeInOutCubic(0.5 - 0.5 * Math.cos(t * 5.0));
        armDeg = lerp(-76, -12, sAmt);
        bobY = lerp(-2, 1.5, sAmt);
      } else if (isHappy) {
        bobY = Math.sin(t * 3.4) * 1.6;
        armDeg = -58 + Math.sin(t * 5.2) * 14;
      } else if (!isBump) {
        bobY = Math.abs(Math.sin(t * 5.2)) * -2.6;
        armDeg = -22 + Math.sin(t * 5.2) * 8;
      }

      visorEyesG.setAttribute('display', isHappy ? 'none' : 'block');
      happyEyesG.setAttribute('display', isHappy ? 'block' : 'none');
      robotBodyG.setAttribute('transform', `translate(${pushX.toFixed(1)}, ${bobY.toFixed(1)}) rotate(${tiltDeg.toFixed(2)})`);
      armG.setAttribute('transform', `translate(38, -94) rotate(${armDeg.toFixed(1)})`);
      setA(shadowEl, { rx: (56 - bobY * 1.2).toFixed(1) });

      const wheelDeg = (curX * 1.4 + t * 180) % 360;
      wheelSpokes.forEach((sp) => sp.setAttribute('transform', `rotate(${wheelDeg.toFixed(1)})`));
      heldStamp.setAttribute('fill', isBump ? PAL.CORAL_WARN : PAL.TEAL_LUM);
      handGrip.setAttribute('fill', '#0E1A38');
    }

    update(0, opts);
    return { el: rootG, robotBodyG, armG, headG, visorEyesG, sparksG, barrierG, update };
  }

  // LU2 Helper 2: Giant Tangled Spaghetti Flowchart Chaos (01A Act 1)
  function drawSpaghettiFlowChaos(parent, cx, cy, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const w = opts.w || 840, h = opts.h || 420;
    const hw = w / 2, hh = h / 2;
    const g = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'spaghetti_chaos',
      transform: `translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    if (opts.showBackdrop !== false) {
      sR(-hw + 4, -hh + 6, w, h, 'rgba(8, 17, 38, 0.24)', 20, g);
      sR(-hw, -hh, w, h, '#0E1A38', 18, g);
      sR(-hw + 10, -hh + 10, w - 20, h - 20, '#15254E', 14, g);
    }

    const titlePill = sG({ transform: `translate(0, ${-hh + 34})` }, g);
    sR(-172, -16, 344, 32, PAL.CORAL_WARN, 16, titlePill);
    sTX(0, 5, opts.title || 'Mencakup Segala Kemungkinan', 13.5, PAL.WHITE, titlePill, { weight: 700 });

    const nodeCoords = [
      [-310, -110], [-190, -128], [-65, -92], [72, -130], [205, -104], [320, -124],
      [-285, 8],    [-145, -10],  [0, 14],    [152, -18], [295, 16],
      [-235, 118],  [-55, 128],   [125, 114], [275, 126]
    ];
    const wireSpecs = [
      [0, 1, -250, -170, PAL.CYAN_ELEC], [1, 7, -110, -70, PAL.TEAL_LUM],
      [7, 2, -90, -140, PAL.GOLD_ACCENT], [2, 3, 20, -40, PAL.CORAL_WARN],
      [3, 4, 150, -175, PAL.CYAN_ELEC],  [4, 5, 260, -60, PAL.GOLD_ACCENT],
      [0, 6, -345, -45, PAL.CORAL_WARN], [6, 8, -140, 88, PAL.TEAL_BRIGHT],
      [8, 9, 85, -80, PAL.GOLD_ACCENT],  [9, 10, 240, -65, PAL.CORAL_WARN],
      [1, 8, -40, -25, PAL.CORAL_WARN],  [7, 11, -240, 82, PAL.CYAN_ELEC],
      [11, 12, -145, 175, PAL.GOLD_ACCENT], [12, 9, 45, 95, PAL.CORAL_WARN],
      [8, 13, 60, 150, PAL.TEAL_LUM],    [13, 14, 210, 62, PAL.CORAL_WARN],
      [3, 10, 220, -45, PAL.GOLD_ACCENT], [5, 13, 295, 45, PAL.CYAN_ELEC]
    ];

    const wirePaths = [];
    const wiresG = sG({}, g);
    wireSpecs.forEach(([ia, ib, cxW, cyW, col]) => {
      const a = nodeCoords[ia], b = nodeCoords[ib];
      const d = `M ${a[0]} ${a[1]} Q ${cxW} ${cyW} ${b[0]} ${b[1]}`;
      const p = sLN(d, col, 4.0, wiresG, { 'stroke-dasharray': '760', 'stroke-dashoffset': '760', opacity: '0.86' });
      wirePaths.push(p);
    });

    const nodeGs = [];
    const nodesG = sG({}, g);
    nodeCoords.forEach(([nx, ny], idx) => {
      const ng = sG({ transform: `translate(${nx}, ${ny}) scale(0)` }, nodesG);
      const isAlert = idx % 3 === 0;
      const rw = isAlert ? 54 : 46, rh = 30;
      sR(-rw / 2, -rh / 2, rw, rh, isAlert ? PAL.CORAL_WARN : PAL.TEAL_BRIGHT, 8, ng);
      sR(-rw / 2 + 6, -4, rw - 12, 8, PAL.WHITE, 4, ng, { opacity: '0.88' });
      nodeGs.push({ ng, nx, ny });
    });

    const warnGs = [];
    const warnsG = sG({}, g);
    [[-165, -62], [35, 62], [218, -32], [-95, 72]].forEach(([wx, wy]) => {
      const wg = sG({ transform: `translate(${wx}, ${wy}) scale(0)` }, warnsG);
      sPA('M 0 -19 L 17 14 L -17 14 Z', PAL.GOLD_ACCENT, wg);
      sR(-2.4, -8, 4.8, 11, PAL.NAVY_DARKEST, 2, wg);
      sR(-2.4, 6, 4.8, 4.8, PAL.NAVY_DARKEST, 2.4, wg);
      warnGs.push({ wg, wx, wy });
    });

    function update(uOrLt = 1, tOrState = 0) {
      let uUnfurl = uOrLt;
      let t = typeof tOrState === 'number' ? tOrState : 0;
      if (tOrState && typeof tOrState === 'object') {
        uUnfurl = tOrState.uUnfurl !== undefined ? tOrState.uUnfurl : clamp01(uOrLt);
        t = tOrState.t !== undefined ? tOrState.t : uOrLt;
      }
      const u = clamp01(uUnfurl);
      const ez = easeOutCubic(u);
      g.setAttribute('opacity', clamp01(u * 3.0).toFixed(3));

      wirePaths.forEach((wp, wi) => {
        const wU = clamp01((ez - wi * 0.022) / 0.58);
        wp.setAttribute('stroke-dashoffset', ((1 - easeInOutCubic(wU)) * 760).toFixed(1));
      });
      nodeGs.forEach((nd, ni) => {
        const nU = clamp01((u - ni * 0.032) / 0.42);
        const nSc = easeOutBackSoft(nU);
        const jitterX = nU > 0.8 ? Math.sin(t * 7.2 + ni * 1.7) * 2.2 : 0;
        const jitterY = nU > 0.8 ? Math.cos(t * 6.4 + ni * 2.3) * 2.0 : 0;
        nd.ng.setAttribute('transform', `translate(${(nd.nx + jitterX).toFixed(1)}, ${(nd.ny + jitterY).toFixed(1)}) scale(${nSc.toFixed(3)})`);
      });
      warnGs.forEach((wn, wi) => {
        const wU = clamp01((u - 0.35 - wi * 0.08) / 0.32);
        const pulse = 1 + (wU > 0.8 ? Math.sin(t * 8.5 + wi) * 0.10 : 0);
        wn.wg.setAttribute('transform', `translate(${wn.wx}, ${wn.wy}) scale(${(easeOutBackSoft(wU) * pulse).toFixed(3)})`);
      });
      const tpSc = easeOutBackSoft(clamp01(u / 0.35));
      titlePill.setAttribute('transform', `translate(0, ${-hh + 34}) scale(${tpSc.toFixed(3)})`);
    }

    update(1, 0);
    return { el: g, wirePaths, nodeGs, warnGs, update };
  }

  // LU2 Helper 3: Clean Magnetic Workflow Canvas Board (5 Blocks + Live Pulse + PIC + Branch Folding) (03A & 04A)
  function drawWorkflowCanvasBoard(parent, cx, cy, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const w = opts.w || 1080, h = opts.h || 440;
    const hw = w / 2, hh = h / 2;
    const g = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'workflow_canvas',
      transform: `translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    // Wall-mounted architectural frame (zero hallway stilts!)
    sR(-hw + 6, -hh + 10, w + 8, h + 8, 'rgba(8, 17, 38, 0.16)', 18, g);
    sR(-hw - 8, -hh - 8, w + 16, h + 16, PAL.NAVY_PRIMARY, 18, g);
    sR(-hw, -hh, w, h, '#F7FBFC', 12, g);
    // Top magnetic rail header
    sR(-hw + 14, -hh + 12, w - 28, 46, PAL.NAVY_PRIMARY, 9, g);
    sR(-hw + 14, -hh + 54, w - 28, 4, PAL.TEAL_BRIGHT, 0, g);
    sR(-hw + 26, -hh + 21, 188, 28, PAL.TEAL_PRIMARY, 14, g);
    sTX(-hw + 120, -hh + 40, opts.headerTitle || '1 Alur · 1 Tujuan', 12.6, PAL.WHITE, g, { weight: 700 });
    sTX(80, -hh + 41, opts.subTitle || 'Pengingat Perpanjangan Kontrak', 14.8, PAL.WHITE, g, { weight: 700 });

    // Connecting rails between 5 modular nodes
    const nodeXs = [-404, -202, 0, 202, 404];
    const railY = -36;
    for (let ri = 0; ri < 4; ri++) {
      sR(nodeXs[ri] + 68, railY - 4, 66, 8, '#CBD9E6', 4, g);
    }

    // Live pulsing signal pills along rails (sR rounded pills, 0% circle-dot collisions!)
    const railPulses = [];
    for (let ri = 0; ri < 4; ri++) {
      const rp = sR(nodeXs[ri] + 72, railY - 4, 22, 8, PAL.CYAN_ELEC, 4, g);
      railPulses.push({ el: rp, x0: nodeXs[ri] + 68, x1: nodeXs[ri] + 114 });
    }

    // 5 Connected Modular Blocks: Pemicu, Kondisi, Aksi, Jeda, Titik Keluar
    const nodeDefs = [
      { key: 'Pemicu',       sub: 'Kontrak H-60',   col: PAL.TEAL_PRIMARY,  icon: 'bolt' },
      { key: 'Kondisi',      sub: 'Valid & Izin',   col: PAL.TEAL_BRIGHT,   icon: 'diamond' },
      { key: 'Aksi',         sub: 'Kirim Email',    col: PAL.NAVY_PRIMARY,  icon: 'mail' },
      { key: 'Jeda',         sub: '3-5 Hari Kerja', col: PAL.AMBER_WARM,    icon: 'clock' },
      { key: 'Titik Keluar', sub: 'Selesai Aman',   col: PAL.TEAL_DARK,     icon: 'flag' }
    ];

    const nodes = [];
    let emailValidLamp = null, consentLamp = null, sentEnvPulse = null;
    nodeDefs.forEach((nd, ni) => {
      const nx = nodeXs[ni];
      const ng = sG({ transform: `translate(${nx}, ${railY})` }, g);
      sR(-72, -58, 144, 128, 'rgba(8, 17, 38, 0.12)', 12, ng);
      const cardBg = sR(-75, -62, 144, 128, PAL.WHITE, 12, ng);
      sR(-75, -62, 144, 34, nd.col, 10, ng);
      sTX(-3, -40, nd.key, 12.2, PAL.WHITE, ng, { weight: 700 });

      // Crisp geometric icon in middle of module
      if (nd.icon === 'bolt') {
        sR(-18, -18, 30, 30, '#E1F5F7', 8, ng);
        sPA('M -2 -14 L -10 1 L -2 1 L -5 11 L 6 -3 L -2 -3 Z', PAL.TEAL_PRIMARY, ng);
      } else if (nd.icon === 'diamond') {
        sR(-18, -18, 30, 30, '#E1F5F7', 8, ng);
        sPA('M -3 -15 L 10 -2 L -3 11 L -16 -2 Z', PAL.TEAL_BRIGHT, ng);
        // 2 Condition Sub-Badges (Email Valid & Izin Tercatat)
        emailValidLamp = sR(-64, 18, 122, 16, '#E4F7F5', 6, ng);
        sTX(-3, 30, 'Email Valid', 9.2, PAL.TEAL_DARK, ng, { weight: 700 });
        consentLamp = sR(-64, 38, 122, 16, '#E4F7F5', 6, ng);
        sTX(-3, 50, 'Izin Tercatat', 9.2, PAL.TEAL_DARK, ng, { weight: 700 });
      } else if (nd.icon === 'mail') {
        sR(-22, -16, 38, 26, '#E6EEF5', 5, ng);
        sPA('M -22 -16 L -3 -2 L 16 -16 Z', PAL.TEAL_BRIGHT, ng);
        sentEnvPulse = sR(-26, 20, 46, 16, PAL.CYAN_ELEC, 8, ng, { opacity: '0' });
      } else if (nd.icon === 'clock') {
        sR(-18, -18, 30, 30, '#FFF4DF', 15, ng);
        sR(-5, -12, 4, 11, PAL.NAVY_PRIMARY, 2, ng);
        sR(-5, -4, 10, 4, PAL.AMBER_WARM, 2, ng);
      } else {
        sR(-18, -18, 30, 30, '#E1F5F7', 8, ng);
        sR(-11, -13, 4, 22, PAL.NAVY_PRIMARY, 2, ng);
        sPA('M -7 -13 L 10 -7 L -7 -1 Z', PAL.TEAL_PRIMARY, ng);
      }

      if (nd.icon !== 'diamond') {
        sR(-64, 26, 122, 24, '#EEF5F9', 8, ng);
        sTX(-3, 42, nd.sub, 10.2, PAL.NAVY_PRIMARY, ng, { weight: 700 });
      }
      nodes.push({ ng, cardBg, nx });
    });

    // Dangling open red wire under Aksi -> snaps shut into Titik Keluar (04A)
    const danglingWireG = sG({}, g);
    const loosePath = sLN('M 0 66 C 42 132 135 162 205 138', PAL.CORAL_WARN, 5, danglingWireG);
    const sparkHeadG = sG({ transform: 'translate(208, 138)' }, danglingWireG);
    sR(-48, -28, 96, 20, PAL.CORAL_WARN, 10, sparkHeadG);
    sTX(0, -14, 'Jalur Terbuka', 9.2, PAL.WHITE, sparkHeadG, { weight: 700 });
    sR(-7, -7, 14, 14, PAL.GOLD_ACCENT, 4, sparkHeadG, { transform: 'rotate(45)' });
    const fixedWirePath = sLN('M 0 66 C 95 104 295 104 401 66', PAL.TEAL_PRIMARY, 5, g, { opacity: '0' });

    // Attachable PIC Owner Badge on Titik Keluar ("PJ: Rani")
    const picBadgeG = sG({ transform: 'translate(401, 52)', opacity: '0' }, g);
    sR(-56, 0, 112, 28, PAL.NAVY_PRIMARY, 14, picBadgeG);
    sR(-50, 5, 18, 18, PAL.CYAN_ELEC, 9, picBadgeG);
    sTX(10, 18, opts.picName || 'PJ: Rani', 11.2, PAL.WHITE, picBadgeG, { weight: 700 });

    // Extra chaotic sub-branches that fold cleanly into "2 Kondisi · 1 Tindak Lanjut"
    const extraBranchesG = sG({}, g);
    [[-310, 118, 'Cabang A'], [-180, 132, 'Cabang B'], [-50, 118, 'Cabang C'], [78, 132, 'Cabang D']].forEach(([bx, by, lbl]) => {
      sLN(`M -202 66 Q ${(bx - 202) * 0.5} 98 ${bx} ${by - 16}`, '#9FB4C7', 3, extraBranchesG);
      sR(bx - 52, by - 16, 104, 30, '#DCE7F0', 9, extraBranchesG);
      sTX(bx, by + 3, lbl, 10.4, PAL.NAVY_PRIMARY, extraBranchesG, { weight: 600 });
    });

    const foldedBadgeG = sG({ transform: 'translate(202, 136)', opacity: '0' }, g);
    sR(-148, -18, 296, 36, PAL.TEAL_PRIMARY, 18, foldedBadgeG);
    sTX(0, 5, opts.foldedLabel || '2 Kondisi · 1 Tindak Lanjut', 12.6, PAL.WHITE, foldedBadgeG, { weight: 700 });

    function update(lt = 0, state = {}) {
      const nodeReveal = state.nodeReveal;
      const nCount = state.nodeCount !== undefined ? state.nodeCount : 5;
      nodes.forEach((nd, ni) => {
        const rawU = Array.isArray(nodeReveal) ? clamp01(nodeReveal[ni] ?? 1) : (ni < nCount ? 1 : 0);
        const nSc = lerp(0.84, 1.0, easeOutBackSoft(rawU));
        nd.ng.setAttribute('opacity', clamp01(rawU * 1.4).toFixed(3));
        nd.ng.setAttribute('transform', `translate(${nd.nx}, ${railY}) scale(${nSc.toFixed(4)})`);
        const isAct = state.activeNode === ni;
        nd.cardBg.setAttribute('fill', isAct ? '#EBF9FA' : PAL.WHITE);
      });

      const dStep = state.detailStep !== undefined ? state.detailStep : 3;
      if (emailValidLamp) emailValidLamp.setAttribute('fill', dStep >= 1 ? '#BCEEE8' : '#E4F7F5');
      if (consentLamp) consentLamp.setAttribute('fill', dStep >= 2 ? '#BCEEE8' : '#E4F7F5');
      if (sentEnvPulse) {
        const spOp = dStep >= 3 ? (0.45 + 0.45 * Math.sin(lt * 4.5)) : 0;
        sentEnvPulse.setAttribute('opacity', spOp.toFixed(2));
      }

      const spd = state.pulseSpeed !== undefined ? state.pulseSpeed : 0.65;
      railPulses.forEach((rp, ri) => {
        const vis = ri < nCount - 1;
        rp.el.setAttribute('display', vis ? 'block' : 'none');
        if (vis) {
          const u = ((lt * spd + ri * 0.25) % 1);
          rp.el.setAttribute('x', lerp(rp.x0, rp.x1, u).toFixed(1));
        }
      });

      const wFix = clamp01(state.wireFixed || 0);
      const ezFix = easeInOutCubic(wFix);
      danglingWireG.setAttribute('opacity', clamp01(1 - ezFix * 1.4).toFixed(3));
      loosePath.setAttribute('opacity', clamp01(1 - ezFix * 1.4).toFixed(3));
      fixedWirePath.setAttribute('opacity', ezFix.toFixed(3));

      const picU = easeOutBackSoft(clamp01(state.showPic || 0));
      picBadgeG.setAttribute('opacity', clamp01((state.showPic || 0) * 1.4).toFixed(3));
      picBadgeG.setAttribute('transform', `translate(401, ${lerp(66, 52, picU).toFixed(1)}) scale(${lerp(0.85, 1.0, picU).toFixed(3)})`);

      const foldU = easeInOutCubic(clamp01(state.foldedAmt || 0));
      extraBranchesG.setAttribute('opacity', clamp01(1 - foldU * 1.35).toFixed(3));
      extraBranchesG.setAttribute('transform', `translate(0, ${(-foldU * 48).toFixed(1)}) scale(1, ${lerp(1, 0.25, foldU).toFixed(3)})`);
      foldedBadgeG.setAttribute('opacity', foldU.toFixed(3));
      foldedBadgeG.setAttribute('transform', `translate(202, ${lerp(150, 136, foldU).toFixed(1)}) scale(${lerp(0.90, 1.0, foldU).toFixed(3)})`);
    }

    update(0, opts);
    return { el: g, nodes, railPulses, danglingWireG, picBadgeG, extraBranchesG, foldedBadgeG, update };
  }

  // LU2 Helper 4: Template Variable + Fallback + 3-Slot Checklist + Subject/Compare Workbench (05A)
  function drawTemplateFallbackWorkbench(parent, cx, cy, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const w = opts.w || 1000, h = opts.h || 480;
    const hw = w / 2, hh = h / 2;
    const g = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'template_workbench',
      transform: `translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    // Desk stand & monitor bezel
    sEL(0, hh + 52, 170, 11, 'rgba(8, 17, 38, 0.20)', g);
    sR(-46, hh + 4, 92, 46, '#5E748B', 4, g);
    sR(-132, hh + 44, 264, 14, '#8CA2B8', 6, g);

    sR(-hw + 6, -hh + 10, w + 12, h + 14, 'rgba(8, 17, 38, 0.22)', 18, g);
    sR(-hw - 10, -hh - 10, w + 20, h + 22, '#0E1A38', 16, g);
    sR(-hw, -hh, w, h, '#F7FBFC', 10, g);

    // Header
    sR(-hw, -hh, w, 46, PAL.NAVY_PRIMARY, 8, g);
    sR(-hw, -hh + 43, w, 3, PAL.TEAL_BRIGHT, 0, g);
    sTX(-hw + 160, -hh + 29, opts.title || 'Komposer Template Pesan', 14.2, PAL.WHITE, g, { weight: 700 });

    // Subject Bar: Clean Subject vs Hyperbolic Claim Strike-Through
    const subjY = -hh + 62;
    sR(-hw + 24, subjY, w - 48, 52, '#EBF3F5', 10, g);
    sTX(-hw + 68, subjY + 32, 'Subjek:', 12.5, PAL.SLATE_COOL, g, { weight: 700 });
    sR(-hw + 114, subjY + 9, 344, 34, PAL.WHITE, 8, g);
    sTX(-hw + 286, subjY + 31, 'Pengingat Perpanjangan Kontrak', 13.0, PAL.NAVY_PRIMARY, g, { weight: 700 });

    // Hyperbolic claim badge + animated strike-through
    const claimG = sG({ transform: `translate(${hw - 196}, ${subjY + 26})` }, g);
    sR(-128, -17, 256, 34, '#FDEEEE', 8, claimG);
    sTX(-12, 5, 'Pasti Untung 100%', 12.2, PAL.CORAL_DARK, claimG, { weight: 700 });
    const claimStrikeEl = sR(-118, -2.5, 210, 5, PAL.CORAL_WARN, 2.5, claimG);
    const claimCrossG = sG({ transform: 'translate(106, 0)' }, claimG);
    sR(-11, -11, 22, 22, PAL.CORAL_WARN, 11, claimCrossG);
    sR(-6, -1.6, 12, 3.2, PAL.WHITE, 1.5, claimCrossG, { transform: 'rotate(45)' });
    sR(-6, -1.6, 12, 3.2, PAL.WHITE, 1.5, claimCrossG, { transform: 'rotate(-45)' });

    // Greeting Variable & Fallback Chip Row
    const greetY = subjY + 66;
    sR(-hw + 24, greetY, 492, 68, '#FFFFFF', 10, g);
    sTX(-hw + 72, greetY + 40, 'Yth.', 16.5, PAL.NAVY_PRIMARY, g, { weight: 700 });
    const varSlotBg = sR(-hw + 106, greetY + 14, 150, 40, '#E1F5F7', 8, g);
    const varSlotTx = sTX(-hw + 181, greetY + 40, '{{Nama}}', 14.5, PAL.TEAL_DARK, g, { weight: 700 });
    sTX(-hw + 268, greetY + 40, ',', 18.0, PAL.NAVY_PRIMARY, g, { weight: 700 });

    const fallbackChipG = sG({ transform: `translate(${-hw + 378}, ${greetY + 34})` }, g);
    sR(-86, -20, 172, 40, PAL.AMBER_WARM, 10, fallbackChipG);
    sTX(0, 5, 'Fallback: Bapak/Ibu', 11.4, PAL.NAVY_DARKEST, fallbackChipG, { weight: 700 });

    // 3 Verified Checklist Slots (Isi Spesifik, Tautan Preferensi, Identitas Pengirim)
    const chkY = greetY + 84;
    const chkLabels = ['Isi Spesifik', 'Tautan Preferensi', 'Identitas Pengirim'];
    const slotChecks = chkLabels.map((lbl, ci) => {
      const sy = chkY + ci * 46;
      const cg = sG({ transform: `translate(${-hw + 24}, ${sy})` }, g);
      const rowBg = sR(0, 0, 492, 38, '#EBF3F5', 9, cg);
      const badgeBox = sR(10, 7, 24, 24, PAL.TEAL_PRIMARY, 6, cg);
      const tickEl = sPA('M 16 19 L 20 23 L 28 14 L 26 12 L 20 19.2 L 18 17.2 Z', PAL.WHITE, cg);
      sTX(48, 24, lbl, 12.6, PAL.NAVY_PRIMARY, cg, { anchor: 'start', weight: 700 });
      const okPill = sR(394, 7, 86, 24, '#D9F3F5', 12, cg);
      const okTx = sTX(437, 23, 'Terpasang', 9.6, PAL.TEAL_DARK, cg, { weight: 700 });
      return { cg, rowBg, badgeBox, tickEl, okPill, okTx };
    });

    // Side-by-Side Comparison: Pesan 1 (5 bars) vs Shorter Tindak Lanjut (2 bars)
    const compareG = sG({ transform: `translate(${hw - 234}, ${greetY + 114})` }, g);
    sR(-216, -114, 432, 234, '#EEF5F9', 12, compareG);
    sTX(0, -88, 'Perbandingan Panjang Pesan', 12.2, PAL.NAVY_PRIMARY, compareG, { weight: 700 });
    // Pesan 1 card (Left, tall)
    sR(-198, -68, 184, 172, PAL.WHITE, 10, compareG);
    sR(-198, -68, 184, 30, PAL.NAVY_PRIMARY, 8, compareG);
    sTX(-106, -48, 'Pesan 1', 11.8, PAL.WHITE, compareG, { weight: 700 });
    [0, 1, 2, 3, 4].forEach((li) => {
      sR(-182, -22 + li * 22, li === 4 ? 105 : 148, 10, '#BACBD9', 5, compareG);
    });
    // Tindak Lanjut card (Right, distinctly shorter!)
    sR(12, -68, 186, 118, PAL.WHITE, 10, compareG);
    sR(12, -68, 186, 30, PAL.TEAL_PRIMARY, 8, compareG);
    sTX(105, -48, 'Tindak Lanjut', 11.8, PAL.WHITE, compareG, { weight: 700 });
    [0, 1].forEach((li) => {
      sR(28, -22 + li * 22, li === 1 ? 112 : 148, 10, PAL.TEAL_BRIGHT, 5, compareG);
    });
    sR(30, 62, 150, 28, PAL.TEAL_BRIGHT, 14, compareG);
    sTX(105, 80, 'Lebih Singkat', 11.0, PAL.WHITE, compareG, { weight: 700 });

    function update(lt = 0, state = {}) {
      const fbU = easeInOutCubic(clamp01(state.fallbackAmt !== undefined ? state.fallbackAmt : 1));
      fallbackChipG.setAttribute('opacity', clamp01(fbU * 1.3).toFixed(3));
      fallbackChipG.setAttribute('transform', `translate(${(-hw + lerp(430, 378, fbU)).toFixed(1)}, ${greetY + 34}) scale(${lerp(0.88, 1.0, fbU).toFixed(3)})`);
      varSlotBg.setAttribute('fill', fbU > 0.55 ? '#FFF4DF' : '#E1F5F7');
      varSlotTx.setAttribute('fill', fbU > 0.55 ? '#9E5808' : PAL.TEAL_DARK);
      varSlotTx.textContent = fbU > 0.55 ? 'Bapak/Ibu' : '{{Nama}}';

      const strU = easeInOutCubic(clamp01(state.strikeClaimAmt !== undefined ? state.strikeClaimAmt : 1));
      claimStrikeEl.setAttribute('width', (210 * strU).toFixed(1));
      claimCrossG.setAttribute('opacity', strU.toFixed(2));

      const chkArr = Array.isArray(state.checksAmt) ? state.checksAmt : [1, 1, 1];
      slotChecks.forEach((scItem, ci) => {
        const u = clamp01(chkArr[ci] ?? 1);
        scItem.tickEl.setAttribute('opacity', u.toFixed(2));
        scItem.badgeBox.setAttribute('fill', u > 0.5 ? PAL.TEAL_PRIMARY : '#9FB4C7');
        scItem.rowBg.setAttribute('fill', u > 0.5 ? '#E1F5F7' : '#EBF3F5');
        scItem.okPill.setAttribute('opacity', u.toFixed(2));
        scItem.okTx.setAttribute('opacity', u.toFixed(2));
      });

      const cmpU = easeInOutCubic(clamp01(state.compareAmt !== undefined ? state.compareAmt : 1));
      compareG.setAttribute('opacity', cmpU.toFixed(3));
      compareG.setAttribute('transform', `translate(${hw - 234}, ${greetY + 114}) scale(${lerp(0.92, 1.0, cmpU).toFixed(4)})`);
    }

    update(0, opts);
    return { el: g, fallbackChipG, slotChecks, claimStrikeEl, compareG, update };
  }

  // LU2 Helper 5: Workday Calendar (SEN-JUM, muted SAB/MIN) + Inbox Reply-Check Gate (06A)
  function drawWorkdayCalendarAndReplyGate(parent, cx, cy, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const g = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'workday_calendar_gate',
      transform: `translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    // Grounded oak tabletop base
    sEL(0, 178, 515, 13, 'rgba(8, 17, 38, 0.18)', g);
    sR(-510, 152, 1020, 22, PAL.OAK_MID, 8, g);
    sR(-510, 166, 1020, 10, PAL.OAK_DARK, 4, g);

    // Left: Desk Calendar Block (SEN..MIN)
    const calG = sG({ transform: 'translate(-205, 16)' }, g);
    sR(-276, -156, 552, 290, '#15254E', 16, calG);
    sR(-264, -144, 528, 266, '#F7FBFC', 12, calG);
    sR(-264, -144, 528, 44, PAL.NAVY_PRIMARY, 10, calG);
    sTX(-132, -116, 'Kalender Hari Kerja', 13.8, PAL.WHITE, calG, { weight: 700 });
    sR(44, -135, 206, 26, PAL.TEAL_PRIMARY, 13, calG);
    sTX(147, -117, '3-5 Hari Kerja', 11.8, PAL.WHITE, calG, { weight: 700 });

    const days = ['SEN', 'SEL', 'RAB', 'KAM', 'JUM', 'SAB', 'MIN'];
    const dayCards = days.map((dName, di) => {
      const dx = -216 + di * 72;
      const isWeekend = di >= 5;
      const dg = sG({ transform: `translate(${dx}, -22)` }, calG);
      const cardBg = sR(-31, -46, 62, 104, isWeekend ? '#DCE4EC' : PAL.WHITE, 9, dg);
      const hdrBg  = sR(-31, -46, 62, 24, isWeekend ? '#8CA2B8' : PAL.TEAL_PRIMARY, 8, dg);
      sTX(0, -29, dName, 10.6, PAL.WHITE, dg, { weight: 700 });
      const dayNum = sTX(0, 10, String(di + 1), 19, isWeekend ? '#6E8198' : PAL.NAVY_PRIMARY, dg, { weight: 700 });
      if (isWeekend) {
        sTX(0, 38, 'Libur', 9.0, '#6E8198', dg, { weight: 600 });
      }
      return { dg, cardBg, hdrBg, dayNum, dx, isWeekend };
    });

    // Jumping teal arc skipping SAB-MIN
    const arcPath = sLN('M -216 -70 Q -108 -135 0 -70 M 0 -70 Q 108 -140 216 -70', PAL.TEAL_BRIGHT, 4.5, calG, { 'stroke-dasharray': '620', 'stroke-dashoffset': '0' });
    const jumpMarkerG = sG({ transform: 'translate(-216, -72)' }, calG);
    sR(-34, -14, 68, 24, PAL.TEAL_LUM, 12, jumpMarkerG);
    sTX(0, 2, 'Pesan 1', 9.8, PAL.NAVY_DARKEST, jumpMarkerG, { weight: 700 });

    sR(-242, 62, 224, 34, '#E1F5F7', 10, calG);
    sTX(-130, 84, 'Akhir Pekan Dilewati', 11.2, PAL.TEAL_DARK, calG, { weight: 700 });
    sR(18, 62, 224, 34, '#FFF4DF', 10, calG);
    sTX(130, 84, 'Sesuaikan Perilaku', 11.2, '#8A4F0A', calG, { weight: 700 });

    // Right: Mechanical Reply-Check Sensor Gate ("Cek Balasan?")
    const gateG = sG({ transform: 'translate(290, 16)' }, g);
    sR(-188, -156, 376, 290, '#0E1A38', 16, gateG);
    sR(-176, -144, 352, 266, '#15254E', 12, gateG);
    sR(-164, -132, 328, 38, '#1D335E', 9, gateG);
    sTX(0, -108, 'Gerbang Cek Balasan?', 13.5, PAL.WHITE, gateG, { weight: 700 });

    // P2 Mail Waiting in Track + Mechanical Blocker Arm
    const p2EnvG = sG({ transform: 'translate(-96, 10)' }, gateG);
    sR(-38, -24, 76, 48, PAL.WHITE, 6, p2EnvG);
    sPA('M -38 -24 L 0 2 L 38 -24 Z', '#D9F3F5', p2EnvG);
    sTX(0, 16, 'Pesan 2', 10.2, PAL.NAVY_PRIMARY, p2EnvG, { weight: 700 });

    const gateArmG = sG({ transform: 'translate(-20, -56) rotate(-52)' }, gateG);
    sR(-6, 0, 12, 94, PAL.GOLD_ACCENT, 6, gateArmG);
    sR(-10, -8, 20, 18, PAL.TEAL_LUM, 6, gateArmG);

    // Incoming Reply Envelope dropping into sensor
    const replyEnvG = sG({ transform: 'translate(84, -46)', opacity: '0' }, gateG);
    sR(-58, -28, 116, 56, PAL.WHITE, 8, replyEnvG);
    sPA('M -58 -28 L 0 4 L 58 -28 Z', '#BCEEE8', replyEnvG);
    sR(-52, 8, 104, 16, PAL.TEAL_PRIMARY, 5, replyEnvG);
    sTX(0, 20, 'Balasan Masuk', 9.2, PAL.WHITE, replyEnvG, { weight: 700 });

    const statusBadgeBg = sR(-148, 66, 296, 38, PAL.AMBER_WARM, 19, gateG);
    const statusBadgeTx = sTX(0, 90, 'MENUNGGU JEDA', 12.6, PAL.NAVY_DARKEST, gateG, { weight: 700, allCaps: true });

    function update(lt = 0, state = {}) {
      const activeDay = clamp(state.activeDay !== undefined ? Math.round(state.activeDay) : 4, 0, 6);
      dayCards.forEach((dc, di) => {
        if (!dc.isWeekend) {
          dc.cardBg.setAttribute('fill', di === activeDay ? '#D9F3F5' : PAL.WHITE);
          dc.hdrBg.setAttribute('fill', di === activeDay ? PAL.NAVY_PRIMARY : PAL.TEAL_PRIMARY);
        }
      });

      const jU = easeInOutCubic(clamp01(state.jumpProgress !== undefined ? state.jumpProgress : 1));
      arcPath.setAttribute('stroke-dashoffset', ((1 - jU) * 620).toFixed(1));
      const mx = lerp(-216, dayCards[activeDay].dx, jU);
      const my = -72 - Math.sin(jU * Math.PI) * 32;
      jumpMarkerG.setAttribute('transform', `translate(${mx.toFixed(1)}, ${my.toFixed(1)})`);

      const repU = easeInOutCubic(clamp01(state.replyArrived || 0));
      replyEnvG.setAttribute('opacity', clamp01(repU * 1.4).toFixed(3));
      replyEnvG.setAttribute('transform', `translate(84, ${lerp(-88, -12, repU).toFixed(1)})`);

      const pauseU = easeInOutCubic(clamp01(state.gatePaused !== undefined ? state.gatePaused : repU));
      const armRot = lerp(-56, 0, pauseU);
      gateArmG.setAttribute('transform', `translate(-20, -56) rotate(${armRot.toFixed(1)})`);
      p2EnvG.setAttribute('transform', `translate(${lerp(-116, -78, 1 - pauseU * 0.6).toFixed(1)}, 10)`);
      statusBadgeBg.setAttribute('fill', pauseU > 0.5 ? PAL.TEAL_LUM : PAL.AMBER_WARM);
      statusBadgeTx.setAttribute('fill', pauseU > 0.5 ? PAL.NAVY_DARKEST : PAL.NAVY_DARKEST);
      statusBadgeTx.textContent = pauseU > 0.5 ? 'JEDA OTOMATIS' : 'MENUNGGU JEDA';
    }

    update(0, opts);
    return { el: g, dayCards, arcPath, jumpMarkerG, replyEnvG, gateArmG, statusBadgeBg, statusBadgeTx, update };
  }

  // LU2 Helper 6: Dual Device Preview (Desktop Monitor + Smartphone + Live Link Check) (07A Beat 2)
  function drawDualDevicePreview(parent, cx, cy, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const g = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'dual_device_preview',
      transform: `translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    // Grounded oak desk surface supporting both devices
    sEL(0, 178, 490, 12, 'rgba(8, 17, 38, 0.18)', g);
    sR(-480, 152, 960, 22, PAL.OAK_MID, 8, g);
    sR(-480, 166, 960, 10, PAL.OAK_DARK, 4, g);

    // Left: Desktop Monitor
    const desktopG = sG({ transform: 'translate(-155, -24)' }, g);
    sR(-34, 118, 68, 56, '#5E748B', 4, desktopG);
    sR(-98, 166, 196, 12, '#8CA2B8', 5, desktopG);
    sR(-252, -142, 504, 272, '#0E1A38', 16, desktopG);
    sR(-238, -128, 476, 240, PAL.WHITE, 8, desktopG);
    sR(-238, -128, 476, 36, PAL.NAVY_PRIMARY, 6, desktopG);
    sTX(-110, -104, 'Pratinjau Komputer', 12.0, PAL.WHITE, desktopG, { weight: 700 });
    sTX(-214, -64, 'Yth. Bapak Darma,', 13.5, PAL.NAVY_PRIMARY, desktopG, { anchor: 'start', weight: 700 });
    sR(-214, -46, 428, 14, '#CBD9E6', 6, desktopG);
    sR(-214, -22, 348, 14, '#CBD9E6', 6, desktopG);
    sR(-214, 12, 186, 34, PAL.TEAL_PRIMARY, 8, desktopG);
    sTX(-121, 34, 'Konfirmasi Perpanjangan', 11.0, PAL.WHITE, desktopG, { weight: 700 });
    const dLinkBtn = sR(-214, 62, 160, 26, '#E1F5F7', 8, desktopG);
    sTX(-134, 79, 'Kelola Preferensi', 10.6, PAL.TEAL_DARK, desktopG, { weight: 700 });

    // Right: Smartphone
    const phoneG = sG({ transform: 'translate(245, -14)' }, g);
    sR(-96, -138, 192, 304, '#0E1A38', 24, phoneG);
    sR(-84, -124, 168, 276, PAL.WHITE, 16, phoneG);
    sR(-34, -118, 68, 8, '#0E1A38', 4, phoneG);
    sR(-84, -104, 168, 30, PAL.NAVY_PRIMARY, 4, phoneG);
    sTX(0, -84, 'Pratinjau Ponsel', 11.2, PAL.WHITE, phoneG, { weight: 700 });
    sTX(-68, -48, 'Yth. Bapak Darma,', 11.8, PAL.NAVY_PRIMARY, phoneG, { anchor: 'start', weight: 700 });
    sR(-68, -32, 136, 11, '#CBD9E6', 5, phoneG);
    sR(-68, -12, 112, 11, '#CBD9E6', 5, phoneG);
    sR(-68, 16, 136, 30, PAL.TEAL_PRIMARY, 8, phoneG);
    sTX(0, 35, 'Konfirmasi', 10.6, PAL.WHITE, phoneG, { weight: 700 });
    const pLinkBtn = sR(-68, 62, 136, 26, '#E1F5F7', 8, phoneG);
    sTX(0, 79, 'Kelola Preferensi', 9.8, PAL.TEAL_DARK, phoneG, { weight: 700 });

    // Live Verification Path Pulse connecting Desktop -> Phone -> Links
    const pathPulseG = sG({}, g);
    const verifLine = sLN('M -289 50 L 96 50 L 245 64', PAL.TEAL_LUM, 4, pathPulseG, { 'stroke-dasharray': '580', 'stroke-dashoffset': '580' });

    // Animated Cursor clicking preference link
    const cursorG = sG({ transform: 'translate(-220, 48)' }, g);
    sPA('M 0 0 L 0 22 L 6 17 L 11 26 L 15 24 L 10 15 L 18 14 Z', PAL.NAVY_PRIMARY, cursorG);

    // 3 Verification Status Pills above devices
    const badgeSpecs = [[-230, -206, 'Komputer'], [20, -206, 'Ponsel'], [260, -206, 'Semua Tautan']];
    const badges = badgeSpecs.map(([bx, by, lbl]) => {
      const bg = sG({ transform: `translate(${bx}, ${by})` }, g);
      const pill = sR(-88, -18, 176, 36, PAL.TEAL_PRIMARY, 18, bg);
      sPA('M -68 0 L -63 5 L -53 -6 L -55.5 -8.5 L -63 0 L -65.5 -2.5 Z', PAL.WHITE, bg);
      sTX(10, 5, lbl, 12.2, PAL.WHITE, bg, { weight: 700 });
      return { bg, pill };
    });

    function update(lt = 0, state = {}) {
      const pU = easeInOutCubic(clamp01(state.pathProgress !== undefined ? state.pathProgress : 1));
      verifLine.setAttribute('stroke-dashoffset', ((1 - pU) * 580).toFixed(1));

      const flags = [
        state.desktopOk !== undefined ? clamp01(state.desktopOk) : 1,
        state.mobileOk  !== undefined ? clamp01(state.mobileOk)  : 1,
        state.linksOk   !== undefined ? clamp01(state.linksOk)   : 1
      ];
      badges.forEach((bd, bi) => {
        const u = easeOutBackSoft(flags[bi]);
        bd.bg.setAttribute('opacity', clamp01(flags[bi] * 1.4).toFixed(3));
        bd.bg.setAttribute('transform', `translate(${badgeSpecs[bi][0]}, ${badgeSpecs[bi][1]}) scale(${lerp(0.86, 1.0, u).toFixed(3)})`);
      });

      const clkU = clamp01(state.clickAmt !== undefined ? state.clickAmt : (0.5 + 0.5 * Math.sin(lt * 3.0)));
      const curX = lerp(-285, 245, pU);
      const curY = lerp(52, 66, pU) + Math.sin(clkU * Math.PI) * 3;
      cursorG.setAttribute('transform', `translate(${curX.toFixed(1)}, ${curY.toFixed(1)}) scale(${(1 - 0.14 * Math.sin(clkU * Math.PI)).toFixed(3)})`);
      dLinkBtn.setAttribute('fill', flags[2] > 0.5 ? '#BCEEE8' : '#E1F5F7');
      pLinkBtn.setAttribute('fill', flags[2] > 0.5 ? '#BCEEE8' : '#E1F5F7');
    }

    update(0, opts);
    return { el: g, desktopG, phoneG, pathPulseG, cursorG, badges, update };
  }

  // LU2 Helper 7: Tactile Launch & Emergency Stop Control Console ("HENTIKAN ALUR") (08A Beat 2 & 09A Act 2)
  function drawEmergencyStopPanel(parent, cx, cy, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const g = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'emergency_stop_panel',
      transform: `translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    // Console plinth & brushed steel/navy faceplate
    sEL(0, 174, 245, 12, 'rgba(8, 17, 38, 0.22)', g);
    sR(-228, -158, 456, 326, '#0E1A38', 18, g);
    sR(-214, -144, 428, 298, '#1D335E', 14, g);

    // Top Header & Status LED Window (AKTIF -> DIHENTIKAN)
    sR(-194, -126, 388, 72, '#0E1A38', 12, g);
    sTX(0, -101, opts.title || 'KENDALI PELUNCURAN', 11.8, '#A7C2D9', g, { weight: 700, allCaps: true });
    const ledRect = sR(-172, -88, 26, 22, PAL.TEAL_LUM, 6, g);
    const statusBg = sR(-134, -92, 304, 30, PAL.TEAL_PRIMARY, 8, g);
    const stopSqEl = sR(92, -84, 14, 14, PAL.WHITE, 2, g, { display: 'none' });
    const statusTx = sTX(8, -72, 'AKTIF', 14.5, PAL.WHITE, g, { weight: 700, allCaps: true });

    // Prominent Red Emergency Stop Button Housing
    sR(-162, -32, 324, 162, '#0E1A38', 16, g);
    sR(-134, -16, 268, 130, '#6B1D1B', 14, g);
    const stopBtnG = sG({ transform: 'translate(0, 44)' }, g);
    sR(-124, -48, 248, 96, '#9E2F2B', 14, stopBtnG);
    const btnFace = sR(-124, -56, 248, 92, PAL.CORAL_WARN, 14, stopBtnG);
    sR(-112, -48, 224, 12, '#F78A84', 6, stopBtnG, { opacity: '0.45' });
    sTX(0, -2, opts.btnLabel || 'HENTIKAN ALUR', 20.5, PAL.WHITE, stopBtnG, { weight: 700, allCaps: true });

    // Hinged Protective Acrylic Cover (swings cleanly upward when opened)
    const coverG = sG({ transform: 'translate(-148, -24) rotate(0)' }, g);
    sR(0, 0, 296, 148, 'rgba(92, 225, 230, 0.16)', 14, coverG);
    sR(0, 0, 296, 12, '#2EB3C0', 6, coverG, { opacity: '0.68' });

    function update(lt = 0, state = {}) {
      const pressedRaw = state.pressed !== undefined ? state.pressed : 0;
      const pressU = easeInOutCubic(typeof pressedRaw === 'boolean' ? (pressedRaw ? 1 : 0) : clamp01(pressedRaw));
      const covU = easeInOutCubic(clamp01(state.coverOpen !== undefined ? state.coverOpen : (pressU > 0.05 ? 1 : 0)));

      coverG.setAttribute('transform', `translate(-148, -24) rotate(${(-78 * covU).toFixed(1)})`);
      coverG.setAttribute('opacity', clamp01(1 - covU * 0.45).toFixed(2));
      stopBtnG.setAttribute('transform', `translate(0, ${lerp(44, 52, pressU).toFixed(1)}) scale(${lerp(1.0, 0.97, pressU).toFixed(4)})`);
      btnFace.setAttribute('fill', pressU > 0.5 ? '#CC3B35' : PAL.CORAL_WARN);

      const isStopped = state.status ? /HENTI|STOP/i.test(state.status) : pressU > 0.5;
      ledRect.setAttribute('fill', isStopped ? PAL.CORAL_WARN : PAL.TEAL_LUM);
      statusBg.setAttribute('fill', isStopped ? '#9E2F2B' : PAL.TEAL_PRIMARY);
      stopSqEl.setAttribute('display', isStopped ? 'block' : 'none');
      statusTx.textContent = state.status || (isStopped ? 'DIHENTIKAN' : 'AKTIF');
    }

    update(0, opts);
    return { el: g, stopBtnG, coverG, statusBg, statusTx, stopSqEl, ledRect, update };
  }

  // LU2 Helper 8: 90° Top-Down Architect Desk + "KARTU ALUR 1 HALAMAN" (6 Cells, 0% Disembodied Arms!) (09A Act 1)
  function drawOnePageFlowCard(parent, cx, cy, opts = {}) {
    const sc = opts.sc !== undefined ? opts.sc : 1.0;
    const g = sG({
      'data-stage-machine': '1',
      'data-machine-kind': 'one_page_flow_card',
      transform: `translate(${cx.toFixed(2)}, ${cy.toFixed(2)}) scale(${sc.toFixed(4)})`
    }, parent);

    // Full 90° Top-Down honey-oak architect desk & navy desk mat (0% drawTopDownHandIK!)
    if (opts.withDesk !== false) {
      sR(-860, -480, 1720, 960, PAL.OAK_MID, 0, g);
      sR(-860, -480, 1720, 38, PAL.OAK_LIGHT, 0, g, { opacity: '0.55' });
      sR(-510, -320, 1020, 640, '#15254E', 24, g);
      // Parked stationary accessories cleanly on outer desk margin (mug + pen, 0% arms)
      sCI(650, -180, 48, 'rgba(8, 17, 38, 0.22)', g);
      sCI(644, -186, 44, PAL.AMBER_WARM, g);
      sCI(644, -186, 34, '#6E4522', g);
      sR(686, -194, 22, 16, PAL.AMBER_WARM, 6, g);
      sR(620, 80, 14, 150, PAL.NAVY_PRIMARY, 7, g, { transform: 'rotate(-16, 627, 155)' });
      sR(622, 92, 10, 16, PAL.GOLD_ACCENT, 3, g, { transform: 'rotate(-16, 627, 155)' });
    }

    // Crisp Cream-White "KARTU ALUR 1 HALAMAN" Sheet
    const cardG = sG({}, g);
    sR(-404, -248, 820, 512, 'rgba(8, 17, 38, 0.26)', 16, cardG);
    sR(-410, -255, 820, 512, PAL.CREAM_PAPER, 14, cardG);
    sR(-410, -255, 820, 62, PAL.NAVY_PRIMARY, 12, cardG);
    sR(-410, -197, 820, 5, PAL.TEAL_BRIGHT, 0, cardG);
    sTX(-204, -216, opts.title || 'KARTU ALUR 1 HALAMAN', 16.5, PAL.WHITE, cardG, { weight: 700, allCaps: true });
    sR(108, -240, 278, 32, PAL.TEAL_PRIMARY, 16, cardG);
    sTX(247, -219, opts.subTitle || 'Pengingat Kontrak H-60', 12.2, PAL.WHITE, cardG, { weight: 700 });

    // 6 Cleanly Spaced Fillable Cells (2 columns x 3 rows)
    const cellDefs = [
      { k: '1. Tujuan',           v: 'Perpanjangan H-60' },
      { k: '2. Segmen',           v: '60H_Aktif' },
      { k: '3. Pemicu & Kondisi', v: 'H-60 · Valid + Izin' },
      { k: '4. Pesan & Jeda',     v: 'Fallback · 3-5 Hari Kerja' },
      { k: '5. Serah Terima',     v: 'PJ: Rani' },
      { k: '6. Aktivasi & Tinjau', v: '1 Nov · +14 Hari' }
    ];

    const cells = cellDefs.map((cd, ci) => {
      const col = ci % 2, row = Math.floor(ci / 2);
      const cellX = col === 0 ? -384 : 14;
      const cellY = -172 + row * 138;
      const cg = sG({ transform: `translate(${cellX}, ${cellY})` }, cardG);
      const boxBg = sR(0, 0, 370, 118, '#EEF5F9', 12, cg);
      sR(0, 0, 370, 34, '#DCE7F0', 10, cg);
      sTX(16, 22, cd.k, 12.4, PAL.NAVY_PRIMARY, cg, { anchor: 'start', weight: 700 });

      const checkBox = sR(332, 6, 24, 22, PAL.TEAL_PRIMARY, 6, cg);
      const checkTick = sPA('M 338 17 L 342 21 L 350 12 L 348 10 L 342 17.2 L 340 15.2 Z', PAL.WHITE, cg);
      const fillStrip = sR(16, 52, 338, 46, PAL.WHITE, 9, cg);
      const valTx = sTX(32, 81, cd.v, 15.0, PAL.TEAL_DARK, cg, { anchor: 'start', weight: 700 });
      return { cg, boxBg, checkBox, checkTick, fillStrip, valTx };
    });

    function update(lt = 0, state = {}) {
      const fCount = state.filledCount !== undefined ? state.filledCount : 6;
      const arr = Array.isArray(state.cellProgress) ? state.cellProgress : null;
      cells.forEach((cItem, ci) => {
        const u = clamp01(arr ? (arr[ci] ?? 1) : (ci < fCount ? 1 : 0));
        const ez = easeInOutCubic(u);
        cItem.valTx.setAttribute('opacity', ez.toFixed(3));
        cItem.fillStrip.setAttribute('opacity', lerp(0.45, 1.0, ez).toFixed(2));
        cItem.checkBox.setAttribute('fill', ez > 0.5 ? PAL.TEAL_PRIMARY : '#9FB4C7');
        cItem.checkTick.setAttribute('opacity', ez.toFixed(2));
        cItem.boxBg.setAttribute('fill', state.activeCell === ci ? '#D9F3F5' : '#EEF5F9');
      });
    }

    update(0, opts);
    return { el: g, cardG, cells, update };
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

  // ===========================================================================
  // 11B. SIGNATURE INTRO MATERI MOTION-TEXT OVERLAY (AE EASY-EASE, <= 5.00s)
  // ===========================================================================
  function cubicBezier01(x1, y1, x2, y2, u) {
    const x = clamp01(u);
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const sampleX = (t) => ((1 - 3 * x2 + 3 * x1) * t * t * t + (3 * x2 - 6 * x1) * t * t + 3 * x1 * t);
    const sampleDX = (t) => (3 * (1 - 3 * x2 + 3 * x1) * t * t + 2 * (3 * x2 - 6 * x1) * t + 3 * x1);
    const sampleY = (t) => ((1 - 3 * y2 + 3 * y1) * t * t * t + (3 * y2 - 6 * y1) * t * t + 3 * y1 * t);
    let t = x;
    for (let i = 0; i < 6; i++) {
      const dx = sampleDX(t);
      if (Math.abs(dx) < 1e-6) break;
      t = clamp01(t - (sampleX(t) - x) / dx);
    }
    return clamp01(sampleY(t));
  }

  function aeEasyEase(u) {
    return cubicBezier01(0.42, 0.00, 0.18, 1.00, clamp01(u));
  }

  function normalizeIntroSpec(introSpec) {
    if (!introSpec) return null;
    const tStart = Number(introSpec.tStart ?? 20.55);
    const tPop   = Number(introSpec.tPop   ?? (tStart + 0.07));
    const tSlide = Number(introSpec.tSlide ?? (tStart + 0.49));
    const tLine1 = Number(introSpec.tLine1 ?? (tStart + 0.65));
    const tLine2 = Number(introSpec.tLine2 ?? (tStart + 2.15));
    const rawExit = Number(introSpec.tExit ?? (tStart + 4.40));
    let tEnd = Number(introSpec.tEnd ?? (rawExit + 0.55));
    tEnd = Math.min(tEnd, tStart + 5.00);
    let tExit = Math.min(rawExit, tEnd - 0.45);
    if (tExit < tStart + 0.50) tExit = Math.max(tStart + 0.50, tEnd - 0.45);
    return { ...introSpec, tStart, tPop, tSlide, tLine1, tLine2, tExit, tEnd };
  }

  function getIntroOverlaySfxEvents(introSpec) {
    const s = normalizeIntroSpec(introSpec);
    if (!s) return [];
    const [rawL1, rawL2] = s.line1 !== undefined
      ? [String(s.line1 || '').trim(), String(s.line2 || '').trim()]
      : splitBalancedTitleTwoLines(s.title || '');
    const events = [
      { id: 'popClick',    t: +s.tPop.toFixed(3),   family: 'Click',       file: 'Woven_SFX/mouse-click-1.wav',             dur: 0.18, targetPeakDb: -13.5 },
      { id: 'popWhoosh',   t: +s.tPop.toFixed(3),   family: 'Swoosh',      file: 'Woven_SFX/fast-whoosh.wav',               dur: 0.28, targetPeakDb: -14.5 },
      { id: 'slideSwoosh', t: +s.tSlide.toFixed(3), family: 'Swoosh',      file: 'Woven_SFX/swish-whoosh-large.wav',        dur: 0.58, targetPeakDb: -13.0 },
      { id: 'line1Type',   t: +s.tLine1.toFixed(3), family: 'Typewriting', file: 'Woven_SFX/keyboard-typing-realistic.wav', dur: 0.98, targetPeakDb: -14.5, offset: 0.72, label: rawL1 },
      { id: 'line1Tick',   t: +(s.tLine1 + 0.98).toFixed(3), family: 'Tick', file: 'Woven_SFX/tick-sound.wav',               dur: 0.14, targetPeakDb: -16.0 }
    ];
    if (rawL2) {
      events.push({
        id: 'line2Type', t: +s.tLine2.toFixed(3), family: 'Typewriting', file: 'Woven_SFX/keyboard-typing-realistic.wav', dur: 1.00, targetPeakDb: -16.0, offset: 1.78, label: rawL2
      });
    }
    events.push({
      id: 'exitSwoosh', t: +s.tExit.toFixed(3), family: 'Swoosh', file: 'Woven_SFX/deep-whoosh.wav', dur: +(s.tEnd - s.tExit).toFixed(3), targetPeakDb: -15.0, offset: 0.30
    });
    return events;
  }

  function splitBalancedTitleTwoLines(fullTitle) {
    if (fullTitle && typeof fullTitle === 'object') {
      return [String(fullTitle.line1 || '').trim(), String(fullTitle.line2 || '').trim()];
    }
    const clean = String(fullTitle || '').trim().replace(/\s+/g, ' ');
    if (!clean) return ['', ''];

    // If short enough to fit cleanly on 1 single 54px Bold line, return without subtitle
    let singleW = clean.length * 30;
    if (typeof document !== 'undefined') {
      const c = document.createElement('canvas').getContext('2d');
      if (c) {
        c.font = '700 54px Poppins, sans-serif';
        singleW = c.measureText(clean).width + Math.max(0, clean.length - 1) * 0.4;
      }
    }
    if (clean.length <= 34 && singleW <= 980) {
      return [clean, ''];
    }

    const words = clean.split(' ');
    if (words.length <= 2) return [clean, ''];

    const CORE_QUAL = new Set(['sebelum', 'secara', 'dengan', 'untuk', 'yang', 'agar', 'dalam', 'ketika', 'saat', 'tanpa']);
    const SOFT_QUAL = new Set(['dan', 'atau', 'serta', 'pada', 'melalui', 'menuju']);
    const mid = clean.length * 0.46;
    let bestIdx = Math.max(1, Math.floor(words.length / 2));
    let bestScore = Infinity;

    for (let i = 1; i < words.length; i++) {
      const lStr = words.slice(0, i).join(' ');
      const rStr = words.slice(i).join(' ');
      const prevComma = /,$/.test(words[i - 1]);
      const wLow = words[i].toLowerCase().replace(/[^a-z]/g, '');
      const bonus = prevComma ? -24 : (CORE_QUAL.has(wLow) ? -22 : (SOFT_QUAL.has(wLow) ? -10 : 0));
      const balancePenalty = Math.abs(lStr.length - mid) + Math.abs(lStr.length - rStr.length) * 0.25;
      const longL1Penalty = lStr.length > 40 ? (lStr.length - 40) * 2.5 : 0;
      const edgePenalty = (i === 1 || i === words.length - 1) ? 14 : 0;
      const score = balancePenalty + bonus + longL1Penalty + edgePenalty;
      if (score < bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }
    return [words.slice(0, bestIdx).join(' '), words.slice(bestIdx).join(' ')];
  }

  function createIntroTitleOverlay(svgEl, stagesHost, rawIntroSpec) {
    const introSpec = normalizeIntroSpec(rawIntroSpec);
    if (!introSpec) return null;
    const [rawL1, rawL2] = introSpec.line1 !== undefined
      ? [String(introSpec.line1 || '').trim(), String(introSpec.line2 || '').trim()]
      : splitBalancedTitleTwoLines(introSpec.title || '');
    const hasSub = rawL2.length > 0;
    const { tStart, tPop, tSlide, tLine1, tLine2, tExit, tEnd } = introSpec;

    const scrim = sR(-20, -20, 1960, 1120, '#071024', 0, svgEl, {
      id: 'narIntroScrim',
      'data-intro-overlay': '1',
      'data-bg-fixed': '1',
      'pointer-events': 'none',
      display: 'none',
      opacity: '0'
    });

    const overlayG = sG({
      id: 'narIntroTitleOverlay',
      'data-intro-overlay': '1',
      'data-bg-fixed': '1',
      'pointer-events': 'none',
      display: 'none',
      opacity: '1'
    }, svgEl);

    const Y_VIDEO = 578.0; // optical center of 106px Poppins Bold at y = 540.0px
    const Y_BASE_1 = hasSub ? 536.8 : 559.3;
    const Y_BASE_2 = 581.8;
    const GAP = 50;
    const MAX_TITLE_W = 1200;

    const videoEl = sTX(960, Y_VIDEO, 'Video', 106, '#32B2B0', overlayG, {
      weight: 700,
      anchor: 'middle',
      spacing: '0.5px'
    });
    setA(videoEl, { opacity: '0' });

    const measureCanvas = document.createElement('canvas');
    const mCtx = measureCanvas.getContext('2d');

    function measureStr(str, weight, sizePx, lsPx) {
      if (!mCtx || !str) return (str ? str.length * sizePx * 0.56 : 0);
      mCtx.font = `${weight} ${sizePx}px Poppins, sans-serif`;
      return mCtx.measureText(str).width + Math.max(0, str.length - 1) * lsPx;
    }

    function fitLineSpec(text, baseSize, weight, lsPx, settledEl) {
      let sz = baseSize;
      const w0 = measureStr(text, weight, sz, lsPx);
      if (w0 > MAX_TITLE_W && w0 > 0) {
        sz = Math.max(24, Math.floor(baseSize * (MAX_TITLE_W / w0)));
      }
      if (settledEl) {
        settledEl.setAttribute('font-size', String(sz));
        settledEl.setAttribute('letter-spacing', `${lsPx}px`);
      }

      let totalWidth = measureStr(text, weight, sz, lsPx);
      const offsets = [];
      const charWidths = [];

      // Prefer exact SVG layout metrics when rendered in live DOM
      let gotSvg = false;
      if (settledEl && text && typeof settledEl.getComputedTextLength === 'function') {
        const prevD = settledEl.getAttribute('display');
        settledEl.setAttribute('display', 'block');
        try {
          const svgLen = settledEl.getComputedTextLength();
          if (svgLen > 1) {
            totalWidth = svgLen;
            if (totalWidth > MAX_TITLE_W) {
              sz = Math.max(24, Math.floor(sz * (MAX_TITLE_W / totalWidth)));
              settledEl.setAttribute('font-size', String(sz));
              totalWidth = settledEl.getComputedTextLength();
            }
            const baseX = settledEl.getStartPositionOfChar(0).x;
            for (let i = 0; i < text.length; i++) {
              const p0 = settledEl.getStartPositionOfChar(i).x;
              const p1 = settledEl.getEndPositionOfChar(i).x;
              offsets.push(p0 - baseX);
              charWidths.push(Math.max(1, p1 - p0));
            }
            gotSvg = true;
          }
        } catch {}
        if (prevD !== null) settledEl.setAttribute('display', prevD);
        else settledEl.removeAttribute('display');
      }

      if (!gotSvg) {
        if (mCtx && text) {
          mCtx.font = `${weight} ${sz}px Poppins, sans-serif`;
          for (let i = 0; i < text.length; i++) {
            const pw = i === 0 ? 0 : mCtx.measureText(text.slice(0, i)).width;
            offsets.push(pw + i * lsPx);
            charWidths.push(mCtx.measureText(text[i]).width);
          }
        } else {
          for (let i = 0; i < text.length; i++) {
            offsets.push(i * sz * 0.55);
            charWidths.push(sz * 0.55);
          }
        }
      }
      return { text, sz, weight, lsPx, offsets, charWidths, totalWidth };
    }

    function buildLineNodes(text, yBase, fillCol, weight, baseSz, lsPx) {
      const charsG = sG({ display: 'none' }, overlayG);
      const charEls = [];
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        const el = sTX(960, yBase, ch === ' ' ? '\u00A0' : ch, baseSz, fillCol, charsG, {
          weight,
          anchor: 'start',
          spacing: '0px'
        });
        setA(el, { opacity: '0' });
        charEls.push(el);
      }
      const settledEl = sTX(960, yBase, text, baseSz, fillCol, overlayG, {
        weight,
        anchor: 'start',
        spacing: `${lsPx}px`
      });
      setA(settledEl, { display: 'none', opacity: '1' });
      return { yBase, fillCol, weight, lsPx, charsG, charEls, settledEl };
    }

    const l1Nodes = buildLineNodes(rawL1, Y_BASE_1, '#FDFEFE', 700, 54, 0.4);
    const l2Nodes = buildLineNodes(rawL2, Y_BASE_2, 'rgba(253, 254, 254, 0.88)', 400, 35, 0.4);

    let metricsReadyForLoaded = false;
    let videoW = 306;
    let dynVideoLeftX = 360;
    let dynTitleLeftX = 716;
    let l1Spec = null;
    let l2Spec = null;

    function recomputeMetrics() {
      const prevOvDisp = overlayG.getAttribute('display');
      const prevOvOp = overlayG.getAttribute('opacity');
      overlayG.setAttribute('display', 'block');
      overlayG.setAttribute('opacity', '0');

      let gotVidSvg = false;
      if (typeof videoEl.getComputedTextLength === 'function') {
        try {
          const vl = videoEl.getComputedTextLength();
          if (vl > 40) { videoW = vl; gotVidSvg = true; }
        } catch {}
      }
      if (!gotVidSvg && mCtx) {
        mCtx.font = '700 106px Poppins, sans-serif';
        const mw = mCtx.measureText('Video').width + 4 * 0.5;
        videoW = mw > 40 ? mw : 306;
      }

      l1Spec = fitLineSpec(rawL1, 54, 700, 0.4, l1Nodes.settledEl);
      l2Spec = fitLineSpec(rawL2, 35, 400, 0.4, l2Nodes.settledEl);

      overlayG.setAttribute('display', prevOvDisp || 'none');
      overlayG.setAttribute('opacity', prevOvOp || '1');

      const rightColW = Math.max(l1Spec.totalWidth, hasSub ? l2Spec.totalWidth : 0);
      const totalLockupW = videoW + GAP + rightColW;
      dynVideoLeftX = 960 - totalLockupW * 0.5;
      dynTitleLeftX = dynVideoLeftX + videoW + GAP;

      l1Nodes.settledEl.setAttribute('x', dynTitleLeftX.toFixed(2));
      l1Nodes.settledEl.setAttribute('y', Y_BASE_1.toFixed(2));
      l1Nodes.settledEl.setAttribute('font-size', String(l1Spec.sz));
      l1Nodes.charEls.forEach((el) => el.setAttribute('font-size', String(l1Spec.sz)));

      l2Nodes.settledEl.setAttribute('x', dynTitleLeftX.toFixed(2));
      l2Nodes.settledEl.setAttribute('y', Y_BASE_2.toFixed(2));
      l2Nodes.settledEl.setAttribute('font-size', String(l2Spec.sz));
      l2Nodes.charEls.forEach((el) => el.setAttribute('font-size', String(l2Spec.sz)));

      metricsReadyForLoaded = (typeof document !== 'undefined' && document.fonts && document.fonts.status === 'loaded');
    }

    recomputeMetrics();
    if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { recomputeMetrics(); });
    }

    function updateLineChars(nodes, spec, t, tLineStart, isMainBold) {
      // Keep settledEl hidden (measurement-only reference) & keep charsG continuous -> ZERO 1-frame kerning swap jump!
      nodes.settledEl.setAttribute('display', 'none');
      if (!spec.text || t <= tLineStart) {
        nodes.charsG.setAttribute('display', 'none');
        return;
      }
      const n = spec.text.length;
      const charStagger = isMainBold
        ? Math.min(0.028, 0.72 / Math.max(12, n))
        : Math.min(0.022, 0.70 / Math.max(14, n));
      const charDur = isMainBold ? 0.38 : 0.34;
      nodes.charsG.setAttribute('display', 'block');

      for (let i = 0; i < n; i++) {
        const el = nodes.charEls[i];
        if (spec.text[i] === ' ') {
          el.setAttribute('opacity', '0');
          continue;
        }
        const u = clamp01((t - (tLineStart + i * charStagger)) / charDur);
        if (u <= 0.001) {
          el.setAttribute('opacity', '0');
          continue;
        }
        if (u >= 0.9999) {
          el.setAttribute('x', (dynTitleLeftX + spec.offsets[i]).toFixed(2));
          el.setAttribute('y', nodes.yBase.toFixed(2));
          el.setAttribute('opacity', '1');
          el.removeAttribute('transform');
          continue;
        }
        const ePos = cubicBezier01(0.40, 0.00, 0.18, 1.00, u);
        const eOp  = cubicBezier01(0.35, 0.00, 0.25, 1.00, clamp01(u / 0.80));
        const charDx = (1 - ePos) * (isMainBold ? 8.0 : 6.0);
        const charDy = (1 - ePos) * (isMainBold ? 10.0 : 7.5);
        const charSc = lerp(isMainBold ? 0.90 : 0.93, 1.00, ePos);

        const cx = dynTitleLeftX + spec.offsets[i] + charDx;
        const cy = nodes.yBase + charDy;
        el.setAttribute('x', cx.toFixed(2));
        el.setAttribute('y', cy.toFixed(2));
        el.setAttribute('opacity', eOp.toFixed(3));
        if (Math.abs(charSc - 1) > 0.0008) {
          const px = cx + spec.charWidths[i] * 0.5;
          const py = nodes.yBase - spec.sz * 0.35;
          el.setAttribute('transform', `translate(${(px * (1 - charSc)).toFixed(2)}, ${(py * (1 - charSc)).toFixed(2)}) scale(${charSc.toFixed(4)})`);
        } else {
          el.removeAttribute('transform');
        }
      }
    }

    function update(t) {
      if (!metricsReadyForLoaded && typeof document !== 'undefined' && document.fonts && document.fonts.status === 'loaded') {
        recomputeMetrics();
      }
      // AE Smooth Easy-Ease Fade-In (0.44s) & Smooth Easy-Ease Fade-Out (tExit -> tEnd)
      const uIn = aeEasyEase(clamp01((t - tStart) / 0.44));
      const uOut = aeEasyEase(clamp01((t - tExit) / Math.max(0.2, tEnd - tExit)));
      const uEnv = (t < tStart || t >= tEnd) ? 0 : (t < tExit ? uIn : (1 - uOut));

      if (uEnv <= 0.002) {
        if (stagesHost.style.filter) stagesHost.style.filter = '';
        if (stagesHost.style.transform) stagesHost.style.transform = '';
        if (stagesHost.style.transformOrigin) stagesHost.style.transformOrigin = '';
        scrim.setAttribute('display', 'none');
        scrim.setAttribute('opacity', '0');
        overlayG.setAttribute('display', 'none');
        overlayG.removeAttribute('transform');
        if (overlayG.style.filter) overlayG.style.filter = '';
        return 0;
      }

      const blurPx = 14.0 * uEnv;
      const bgSc = 1 + 0.034 * uEnv;
      stagesHost.style.filter = 'blur(' + blurPx.toFixed(2) + 'px)';
      stagesHost.style.transformOrigin = '960px 540px';
      stagesHost.style.transform = 'scale(' + bgSc.toFixed(4) + ')';

      scrim.setAttribute('display', 'block');
      scrim.setAttribute('opacity', (0.50 * uEnv).toFixed(3));

      overlayG.setAttribute('display', 'block');
      const lockupOp = t < tExit ? 1 : clamp01(1 - uOut);
      overlayG.setAttribute('opacity', lockupOp.toFixed(3));
      if (t >= tExit && uOut > 0.001) {
        overlayG.setAttribute('transform', `translate(0, ${(-5.0 * uOut).toFixed(2)})`);
      } else {
        overlayG.removeAttribute('transform');
      }
      if (overlayG.style.filter) overlayG.style.filter = '';

      // Phase 1 & 2: Anchor Word "Video" — Smooth Cushioned Easy-Ease Pop-Up (0.46s) at (960, 540), then Smooth Glide (0.64s)
      const uPop = clamp01((t - tPop) / 0.46);
      const ePop = aeEasyEase(uPop);
      const softOver = (uPop <= 0 || uPop >= 1) ? 0 : (Math.sin(uPop * Math.PI) * (1 - uPop) * 0.08);
      const vidSc = uPop <= 0 ? 0.62 : (lerp(0.62, 1.00, ePop) + softOver);
      const vidOp = uPop <= 0 ? 0 : aeEasyEase(clamp01(uPop / 0.58));
      const vidDy = (1 - ePop) * 10.0;

      const uGlide = cubicBezier01(0.45, 0.00, 0.15, 1.00, clamp01((t - tSlide) / 0.64));
      const xCenterLeft = 960 - videoW * 0.5;
      const curVideoLeftX = lerp(xCenterLeft, dynVideoLeftX, uGlide);
      const curVideoCenterX = curVideoLeftX + videoW * 0.5;

      videoEl.setAttribute('x', curVideoCenterX.toFixed(2));
      videoEl.setAttribute('y', (Y_VIDEO + vidDy).toFixed(2));
      videoEl.setAttribute('letter-spacing', '0.5px');
      videoEl.setAttribute('opacity', vidOp.toFixed(3));
      if (Math.abs(vidSc - 1) > 0.0005) {
        const pivotY = 540.0 + vidDy;
        videoEl.setAttribute('transform', `translate(${(curVideoCenterX * (1 - vidSc)).toFixed(2)}, ${(pivotY * (1 - vidSc)).toFixed(2)}) scale(${vidSc.toFixed(4)})`);
      } else {
        videoEl.removeAttribute('transform');
      }

      // Phase 3A & 3B: Silky Cascading Each-Character Easy-Ease Wave
      updateLineChars(l1Nodes, l1Spec, t, tLine1, true);
      if (hasSub) {
        updateLineChars(l2Nodes, l2Spec, t, tLine2, false);
      } else {
        l2Nodes.charsG.setAttribute('display', 'none');
        l2Nodes.settledEl.setAttribute('display', 'none');
      }

      return uEnv;
    }

    return { update, scrim, overlayG };
  }

  function createSmoothActStage(camG, defs, tagId, transitions) {
    const slots = [];
    const totalActs = transitions.length + 1;
    const DEFAULT_MODES = ['panLeft', 'pushZoom', 'craneUp'];

    for (let i = 0; i < totalActs; i++) {
      const outer = sG({ display: i === 0 ? 'block' : 'none', opacity: i === 0 ? '1' : '0' }, camG);
      const camInner = sG({}, outer);
      slots.push({ outer, camInner });
    }

    const hasFolderPass = transitions.some((tr) => tr && tr.mode === 'folderPass');
    let folderPassG = null;
    if (hasFolderPass) {
      folderPassG = sG({ display: 'none', filter: 'url(#narFgPassBlur)', 'pointer-events': 'none' }, camG);
      sPA('M -1020 -240 L 1060 -240 L 980 1320 L -1100 1320 Z', PAL.NAVY_DEEP, folderPassG);
      sPA('M 940 -240 L 1060 -240 L 980 1320 L 860 1320 Z', PAL.TEAL_PRIMARY, folderPassG);
      sPA('M 990 -240 L 1020 -240 L 940 1320 L 910 1320 Z', PAL.CYAN_ELEC, folderPassG, { opacity: '0.45' });
    }

    function update(lt) {
      let activeIdx = 0;
      let wipingIdx = -1;
      let wipeU = 0;
      let activeMode = 'panLeft';

      for (let ti = 0; ti < transitions.length; ti++) {
        const tr = transitions[ti];
        const u = clamp01((lt - tr.t0) / Math.max(0.05, tr.dur || 0.52));
        if (u <= 0.001) {
          break;
        } else if (u < 0.999) {
          activeIdx = ti;
          wipingIdx = ti + 1;
          wipeU = u;
          const rawMode = tr.mode && tr.mode !== 'wipe' ? tr.mode : DEFAULT_MODES[ti % DEFAULT_MODES.length];
          activeMode = rawMode;
          break;
        } else {
          activeIdx = ti + 1;
        }
      }

      const eU = aeEasyEase(wipeU);
      if (folderPassG) folderPassG.setAttribute('display', 'none');

      for (let i = 0; i < slots.length; i++) {
        const sl = slots[i];
        if (i === activeIdx) {
          sl.outer.removeAttribute('filter');
          if (wipingIdx !== -1) {
            if (activeMode === 'panLeft') {
              sl.outer.setAttribute('display', 'block');
              sl.outer.setAttribute('opacity', '0.998');
              sl.outer.setAttribute('transform', `translate(${(-1960 * eU).toFixed(1)}, 0)`);
              if (Math.sin(eU * Math.PI) > 0.35) sl.outer.setAttribute('filter', 'url(#narPanMotionBlur)');
            } else if (activeMode === 'craneUp') {
              sl.outer.setAttribute('display', 'block');
              sl.outer.setAttribute('opacity', '0.998');
              sl.outer.setAttribute('transform', `translate(0, ${(-1120 * eU).toFixed(1)})`);
              if (Math.sin(eU * Math.PI) > 0.35) sl.outer.setAttribute('filter', 'url(#narCraneMotionBlur)');
            } else if (activeMode === 'pushZoom') {
              const sc = lerp(1.0, 1.24, eU);
              sl.outer.setAttribute('display', 'block');
              sl.outer.setAttribute('opacity', '0.998');
              sl.outer.setAttribute('transform', `translate(${(960 * (1 - sc)).toFixed(1)}, ${(540 * (1 - sc)).toFixed(1)}) scale(${sc.toFixed(4)})`);
            } else if (activeMode === 'folderPass') {
              const show = eU < 0.50;
              sl.outer.setAttribute('display', show ? 'block' : 'none');
              sl.outer.setAttribute('opacity', show ? '0.998' : '0');
              sl.outer.setAttribute('transform', `translate(${(-120 * eU).toFixed(1)}, 0)`);
            } else {
              sl.outer.setAttribute('display', 'block');
              sl.outer.setAttribute('opacity', '0.998');
              sl.outer.removeAttribute('transform');
            }
          } else {
            sl.outer.setAttribute('display', 'block');
            sl.outer.setAttribute('opacity', '1');
            sl.outer.removeAttribute('transform');
          }
        } else if (i === wipingIdx) {
          sl.outer.removeAttribute('filter');
          if (activeMode === 'panLeft') {
            sl.outer.setAttribute('display', 'block');
            sl.outer.setAttribute('opacity', '1');
            sl.outer.setAttribute('transform', `translate(${(1960 * (1 - eU)).toFixed(1)}, 0)`);
            if (Math.sin(eU * Math.PI) > 0.35) sl.outer.setAttribute('filter', 'url(#narPanMotionBlur)');
          } else if (activeMode === 'craneUp') {
            sl.outer.setAttribute('display', 'block');
            sl.outer.setAttribute('opacity', '1');
            sl.outer.setAttribute('transform', `translate(0, ${(1120 * (1 - eU)).toFixed(1)})`);
            if (Math.sin(eU * Math.PI) > 0.35) sl.outer.setAttribute('filter', 'url(#narCraneMotionBlur)');
          } else if (activeMode === 'pushZoom') {
            const sc = lerp(0.90, 1.0, eU);
            sl.outer.setAttribute('display', 'block');
            sl.outer.setAttribute('opacity', eU.toFixed(3));
            sl.outer.setAttribute('transform', `translate(${(960 * (1 - sc)).toFixed(1)}, ${(540 * (1 - sc)).toFixed(1)}) scale(${sc.toFixed(4)})`);
          } else if (activeMode === 'folderPass') {
            const show = eU >= 0.50;
            sl.outer.setAttribute('display', show ? 'block' : 'none');
            sl.outer.setAttribute('opacity', show ? '1' : '0');
            sl.outer.setAttribute('transform', `translate(${(120 * (1 - eU)).toFixed(1)}, 0)`);
            if (folderPassG) {
              folderPassG.setAttribute('display', 'block');
              folderPassG.setAttribute('transform', `translate(${lerp(3000, -1100, eU).toFixed(1)}, 0)`);
            }
          } else {
            sl.outer.setAttribute('display', 'block');
            sl.outer.setAttribute('opacity', eU.toFixed(3));
            sl.outer.removeAttribute('transform');
          }
        } else {
          sl.outer.setAttribute('display', 'none');
          sl.outer.setAttribute('opacity', '0');
          sl.outer.removeAttribute('transform');
          sl.outer.removeAttribute('filter');
        }
      }
      return { activeIdx, wipingIdx, wipeU };
    }

    return { slots, update };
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
    if (!document.getElementById('narPanMotionBlur')) {
      const fPb = sN('filter', { id: 'narPanMotionBlur', x: '-15%', y: '-15%', width: '130%', height: '130%', 'color-interpolation-filters': 'sRGB' }, defs);
      sN('feGaussianBlur', { stdDeviation: '14 0' }, fPb);
    }
    if (!document.getElementById('narCraneMotionBlur')) {
      const fCb = sN('filter', { id: 'narCraneMotionBlur', x: '-15%', y: '-15%', width: '130%', height: '130%', 'color-interpolation-filters': 'sRGB' }, defs);
      sN('feGaussianBlur', { stdDeviation: '0 10' }, fCb);
    }
    if (!document.getElementById('narFgPassBlur')) {
      const fFb = sN('filter', { id: 'narFgPassBlur', x: '-20%', y: '-20%', width: '140%', height: '140%', 'color-interpolation-filters': 'sRGB' }, defs);
      sN('feGaussianBlur', { stdDeviation: '8.5' }, fFb);
    }
    if (!document.getElementById('footstepSoftGlow')) {
      const fFg = sN('filter', { id: 'footstepSoftGlow', x: '-60%', y: '-60%', width: '220%', height: '220%', 'color-interpolation-filters': 'sRGB' }, defs);
      sN('feGaussianBlur', { stdDeviation: '5.5' }, fFg);
    }

    const stagesHost = sG({ id: 'narStagesHost' }, svgEl);

    // Soft-bokeh diegetic foreground wipe host (100% solid object/character pass, 0% glass wipe!)
    const transOverlayG = sG({ id: 'narTransOverlayHost', 'data-bg-fixed': '1', 'pointer-events': 'none', display: 'none' }, svgEl);
    const fgFolderPassG = sG({ display: 'none', filter: 'url(#narFgPassBlur)' }, transOverlayG);
    sPA('M -1020 -180 L 1060 -180 L 980 1260 L -1100 1260 Z', PAL.NAVY_DEEP, fgFolderPassG);
    sPA('M 920 -180 L 1060 -180 L 980 1260 L 840 1260 Z', PAL.TEAL_PRIMARY, fgFolderPassG);
    sPA('M 985 -180 L 1015 -180 L 935 1260 L 905 1260 Z', PAL.CYAN_ELEC, fgFolderPassG, { opacity: '0.45' });
    sR(-380, 120, 420, 72, PAL.WHITE, 14, fgFolderPassG, { opacity: '0.12' });

    const fgCharPassG = sG({ display: 'none', filter: 'url(#narFgPassBlur)' }, transOverlayG);
    // Broad foreground colleague head + navy/teal blazer silhouette spanning [-1060..+1060] to cover 100% frame cleanly at mid-pass
    sPA('M -1080 1260 C -1060 440 -760 280 -480 260 L -210 240 C -150 60 150 60 210 240 L 480 260 C 760 280 1060 440 1080 1260 Z', PAL.NAVY_DARKEST, fgCharPassG);
    sPA('M -980 1260 C -950 500 -680 340 -420 315 L 420 315 C 680 340 950 500 980 1260 Z', '#0B3A54', fgCharPassG, { opacity: '0.72' });
    sCI(0, 140, 235, PAL.NAVY_DEEP, fgCharPassG);
    sPA('M -1060 -180 L 1060 -180 L 1060 1260 L -1060 1260 Z', PAL.NAVY_DARKEST, fgCharPassG, { opacity: '0.92' });

    const introSpec = global.TC032_INTRO_OVERLAY_SPEC || null;
    const introOverlay = createIntroTitleOverlay(svgEl, stagesHost, introSpec);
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

    const TRANS_ALIAS = {
      glassMullionPan: 'cameraDollyPan',
      floorCraneTilt: 'cameraCraneDrift',
      splitRealityOpen: 'objectFolderPass',
      windowDaylightLapse: 'characterWalkPass',
      portalZoomScreen: 'cameraPushThrough',
      rackFocusDissolve: 'opticalRackDissolve'
    };
    const TRANS_MODES = [
      'cameraPushThrough',
      'cameraDollyPan',
      'objectFolderPass',
      'cameraCraneDrift',
      'characterWalkPass',
      'opticalRackDissolve'
    ];

    function renderAt(tRaw) {
      const t = clamp(Number(tRaw) || 0, 0, totalDur);
      const introEnv = introOverlay ? introOverlay.update(t) : 0;
      const hudIntroGain = clamp01(1 - introEnv);
      const curIdx = findActiveIdx(t);
      const curSt = stages[curIdx];
      const ltCur = t - curSt.spec.start;
      const transDur = curSt.spec.transDur !== undefined ? curSt.spec.transDur : 0.64;
      const inTrans = curIdx > 0 && ltCur < transDur;
      const prevIdx = inTrans ? (curIdx - 1) : -1;
      const eT = inTrans ? aeEasyEase(clamp01(ltCur / transDur)) : 1.0;
      const rawMode = curSt.spec.transMode || TRANS_MODES[curIdx % TRANS_MODES.length];
      const tMode = TRANS_ALIAS[rawMode] || rawMode;

      transOverlayG.setAttribute('display', 'none');
      fgFolderPassG.setAttribute('display', 'none');
      fgCharPassG.setAttribute('display', 'none');

      if (inTrans && tMode === 'objectFolderPass') {
        transOverlayG.setAttribute('display', 'block');
        fgFolderPassG.setAttribute('display', 'block');
        fgFolderPassG.setAttribute('transform', `translate(${lerp(3000, -1100, eT).toFixed(1)}, 0)`);
      } else if (inTrans && tMode === 'characterWalkPass') {
        transOverlayG.setAttribute('display', 'block');
        fgCharPassG.setAttribute('display', 'block');
        fgCharPassG.setAttribute('transform', `translate(${lerp(-1100, 3000, eT).toFixed(1)}, 0)`);
      }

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
        setA(st.clipRect, { x: '-160', y: '-160', width: '2240', height: '1400', rx: '0' });
        st.outerG.removeAttribute('filter');

        const evalTime = isPrev ? Math.min(st.spec.end - 0.001, t) : t;
        const locT = Math.max(0, evalTime - st.spec.start);
        const cm = evalCam(st.spec.camKfs, locT);
        const cx = cm.cx, cy = cm.cy;
        let z = cm.z;
        let dx = 0, dy = 0, op = 1.0;

        if (inTrans) {
          if (tMode === 'cameraPushThrough') {
            if (isPrev) { z *= lerp(1.0, 1.48, eT); op = 1.0; }
            else { z *= lerp(0.82, 1.0, eT); op = eT; }
          } else if (tMode === 'cameraDollyPan') {
            dx = isPrev ? lerp(0, -1920, eT) : lerp(1920, 0, eT);
            op = 1.0;
            if (Math.sin(eT * Math.PI) > 0.35) st.outerG.setAttribute('filter', 'url(#narPanMotionBlur)');
          } else if (tMode === 'cameraCraneDrift') {
            dy = isPrev ? lerp(0, -1080, eT) : lerp(1080, 0, eT);
            op = 1.0;
            if (Math.sin(eT * Math.PI) > 0.35) st.outerG.setAttribute('filter', 'url(#narCraneMotionBlur)');
          } else if (tMode === 'objectFolderPass') {
            if (isPrev) { dx = lerp(0, -140, eT); op = eT < 0.50 ? 1.0 : 0.0; }
            else { dx = lerp(140, 0, eT); op = eT >= 0.50 ? 1.0 : 0.0; }
          } else if (tMode === 'characterWalkPass') {
            if (isPrev) { dx = lerp(0, 110, eT); op = eT < 0.50 ? 1.0 : 0.0; }
            else { dx = lerp(-110, 0, eT); op = eT >= 0.50 ? 1.0 : 0.0; }
          } else if (tMode === 'opticalRackDissolve') {
            if (isPrev) {
              if (eT > 0.20) st.outerG.setAttribute('filter', 'url(#narTransBlur)');
              z *= lerp(1.0, 1.06, eT);
              op = 1.0;
            } else {
              z *= lerp(0.96, 1.0, eT);
              op = eT;
            }
          } else if (tMode === 'seamlessMonitorZoom' || tMode === 'smoothCrossFade') {
            op = isPrev ? 1.0 : eT;
          } else if (tMode === 'cameraShutterFlash') {
            const rawLin = clamp01(ltCur / Math.max(0.01, transDur));
            op = isPrev ? (rawLin < 0.34 ? 1.0 : 0.0) : (rawLin >= 0.30 ? 1.0 : 0.0);
          } else {
            op = isPrev ? 1.0 : eT;
          }
        }

        st.outerG.setAttribute('display', op > 0.001 ? 'block' : 'none');
        st.outerG.setAttribute('opacity', op.toFixed(4));
        const tx = 960 - cx * z + dx;
        const ty = 540 - cy * z + dy;
        st.camG.setAttribute('transform', `translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) scale(${z.toFixed(5)})`);
        __curEvalGlobalT = evalTime;
        if (st.tick) st.tick(locT, evalTime);

        // Keep screen-space HUD pinned at (0, 0) so step badges never slide across subtitle zone during transitions!
        let hudTransOp = 1.0;
        if (inTrans) {
          if (tMode === 'objectFolderPass' || tMode === 'characterWalkPass') {
            hudTransOp = isPrev ? (eT < 0.42 ? clamp01(1 - eT / 0.42) : 0) : (eT > 0.58 ? clamp01((eT - 0.58) / 0.42) : 0);
          } else {
            hudTransOp = isPrev ? clamp01(1 - eT * 2.4) : clamp01((eT - 0.45) / 0.55);
          }
        }
        hudTransOp *= hudIntroGain;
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

      // Director's Overlay-vs-Overlay, Bubble-vs-Board, and Viewport Clipping Gate!
      const effOpacity = (node) => {
        let p = node, acc = 1;
        while (p && p !== rootG) {
          if (p.getAttribute && p.getAttribute('display') === 'none') return 0;
          const oa = p.getAttribute && p.getAttribute('opacity');
          if (oa !== null && oa !== '') acc *= clamp01(parseFloat(oa));
          p = p.parentNode;
        }
        return acc;
      };
      const overlays = [];
      rootG.querySelectorAll('[data-ui-overlay="1"]').forEach((ov) => {
        if (!svgVisible(ov)) return;
        const op = effOpacity(ov);
        if (op < 0.30) return;
        const b = toBox(ov);
        if (b.w > 10 && b.h > 10 && b.x2 > 0 && b.x < 1920 && b.y2 > 0 && b.y < 1080) {
          overlays.push({ el: ov, kind: ov.getAttribute('data-overlay-kind') || 'ui', op, ...b });
        }
      });
      const diegeticWins = [];
      rootG.querySelectorAll('[data-diegetic-win="1"]').forEach((dw) => {
        if (!svgVisible(dw) || effOpacity(dw) < 0.35) return;
        const b = toBox(dw);
        if (b.w > 60 && b.h > 60 && b.x2 > 0 && b.x < 1920 && b.y2 > 0 && b.y < 1080) {
          diegeticWins.push({ el: dw, ...b });
        }
      });
      for (let i = 0; i < overlays.length; i++) {
        const a = overlays[i];
        if (a.op > 0.78 && sameLivePlane(a.el, curStage.camG)) {
          if (a.y < 6 || a.x < 6 || a.x2 > 1914) {
            spacingFlags.push(`OVERLAY_CLIPPED_EDGE(${a.kind})@x${Math.round(a.x)}..${Math.round(a.x2)},y${Math.round(a.y)}`);
          }
        }
        for (let j = i + 1; j < overlays.length; j++) {
          const b = overlays[j];
          if (!sameLivePlane(a.el, b.el)) continue;
          const ox = Math.min(a.x2, b.x2) - Math.max(a.x, b.x);
          const oy = Math.min(a.y2, b.y2) - Math.max(a.y, b.y);
          if (ox > 6 && oy > 6) {
            spacingFlags.push(`OVERLAY<->OVERLAY(${a.kind}<->${b.kind})@y${Math.round(a.y)}`);
          }
        }
        if (a.kind === 'bubble') {
          for (const dw of diegeticWins) {
            if (dw.el.contains(a.el) || !sameLivePlane(a.el, dw.el)) continue;
            const ox = Math.min(a.x2, dw.x2) - Math.max(a.x, dw.x);
            const oy = Math.min(a.y2, dw.y2) - Math.max(a.y, dw.y);
            if (ox > 8 && oy > 8) {
              spacingFlags.push(`BUBBLE<->BOARD@x${Math.round(a.x)}..${Math.round(a.x2)}`);
            }
          }
        }
      }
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

      // Director Gate: Catch ANY dot/circle overlapping sibling text (Gambar 4 bug!) & text overflowing pills!
      rootG.querySelectorAll('circle').forEach((ci) => {
        if (!svgVisible(ci) || ci.closest('[data-is-char="1"]') || ci.closest('[data-bg-fixed="1"]')) return;
        const rAttr = parseFloat(ci.getAttribute('r') || '0');
        if (rAttr < 3.5 || rAttr > 19) return;
        const cb = toBox(ci);
        if (cb.w < 4 || cb.x2 < 0 || cb.x > 1920 || cb.y2 < 0 || cb.y > 1080) return;
        const ccx = (cb.x + cb.x2) * 0.5, ccy = (cb.y + cb.y2) * 0.5;
        for (const tx of texts) {
          if (!sameLivePlane(ci, tx.el)) continue;
          // Skip short 1-3 char badge icons/numbers intentionally centered inside this circle
          const tcx = (tx.x + tx.x2) * 0.5, tcy = (tx.y + tx.y2) * 0.5;
          if (tx.text.length <= 4 && Math.hypot(tcx - ccx, tcy - ccy) <= Math.max(cb.w, cb.h) * 0.45) continue;
          const ox = Math.min(cb.x2, tx.x2) - Math.max(cb.x, tx.x);
          const oy = Math.min(cb.y2, tx.y2) - Math.max(cb.y, tx.y);
          if (ox > 1.2 && oy > 1.2) {
            spacingFlags.push('DOT_OVERLAPS_TEXT:' + tx.text);
          }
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
    drawStatusDotPill,
    drawStepBadge,
    drawOtsShoulder,
    drawTopDownHandIK,
    drawKineticCalloutText,
    drawAutomationConveyorMachine,
    drawArchive150Cabinet,
    drawSegmentFunnelMachine,
    drawLaunchControlGate,
    drawAutomationRobot,
    drawSpaghettiFlowChaos,
    drawWorkflowCanvasBoard,
    drawTemplateFallbackWorkbench,
    drawWorkdayCalendarAndReplyGate,
    drawDualDevicePreview,
    drawEmergencyStopPanel,
    drawOnePageFlowCard,
    evalVoMouthOpen,
    updatePerspectiveGroundFlow,
    createShutterFlashOverlay,
    splitBalancedTitleTwoLines,
    getIntroOverlaySfxEvents,
    createIntroTitleOverlay,
    createSmoothActStage,
    createStageRuntime
  };
})(window);
