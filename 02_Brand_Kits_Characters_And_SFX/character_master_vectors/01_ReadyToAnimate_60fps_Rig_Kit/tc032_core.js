/* ============================================================================
   TC-032 LEVEL 3 · "KEBUN HUBUNGAN" — CORE ENGINE, PALETTE, DEFS & LIGHTING
   Reusable SVG 2D Animation SOGTM Style Kit (1920x1080 · 30fps · 0% Stroke Chars)
   ============================================================================ */
(function (global) {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const XL = 'http://www.w3.org/1999/xlink';

  const TC032_PALETTE = {
    // Brand (Telkom CorpU) + Serial Accents (Bible §5)
    NAVY:       '#1F2855',
    DEEP:       '#0E1329',
    TEAL:       '#057A7C',
    TEAL2:      '#2796A3',
    CYAN:       '#5CE1E6',
    WHITE:      '#FDFEFE',
    PURE_WHITE: '#FFFFFF',
    GOLD:       '#F4B942',
    LEAF_KB1:   '#7BC67E',
    LEAF_KB3:   '#E2A44B',
    DANGER:     '#D9534F',

    // Season Fills & Hooks (Bible §4)
    FILL_KB1:    '#E6F2FA',
    FILL_KB2:    '#CFE3EE',
    FILL_KB3:    '#F3E3C8',
    CRISIS_PLUM: '#1E0F29',

    // Neutral / Architectural Supports
    SLATE_CARD:  '#15254E',
    SLATE_BG:    '#102042',
    SLATE_STEEL: '#3A4256',
    WOOD_WARM:   '#C98A55',
    WOOD_DARK:   '#8A5630',
    SOIL_DARK:   '#4A3324',
    SOIL_RICH:   '#634430',
    INK_MUTED:   '#8FA4BC'
  };

  const SEASON_LIGHTING = {
    KB1: {
      id: 'KB1',
      label: 'KB1 · Musim Tanam',
      shortLabel: 'Musim Tanam · Pagi',
      time: 'Pagi 08:00',
      keyDir: 'NE',
      keyColor: '#FFF5D6',
      fillColor: '#E6F2FA',
      rimColor: '#5CE1E6',
      practicalColor: '#F4B942',
      skyTop: '#4A96C2',
      skyMid: '#8ECDE8',
      skyBot: '#E6F2FA',
      wallUpper: '#437399',
      wallLower: '#2C567A',
      floorTop: '#2B567E',
      floorBot: '#183452',
      foliageMain: '#7BC67E',
      foliageShade: '#4B9656',
      gobo: false
    },
    KB2: {
      id: 'KB2',
      label: 'KB2 · Musim Irigasi',
      shortLabel: 'Musim Irigasi · Siang',
      time: 'Siang 12:30',
      keyDir: 'TOP',
      keyColor: '#F2FAFF',
      fillColor: '#CFE3EE',
      rimColor: '#2796A3',
      practicalColor: '#5CE1E6',
      skyTop: '#1E5278',
      skyMid: '#519BBF',
      skyBot: '#CFE3EE',
      wallUpper: '#244A6E',
      wallLower: '#17324F',
      floorTop: '#1A3959',
      floorBot: '#0E1F36',
      foliageMain: '#58B37C',
      foliageShade: '#357D58',
      gobo: false
    },
    KB3: {
      id: 'KB3',
      label: 'KB3 · Musim Panen',
      shortLabel: 'Musim Panen · Sore',
      time: 'Golden Hour 16:45',
      keyDir: 'WEST',
      keyColor: '#F4B942',
      fillColor: '#F3E3C8',
      rimColor: '#5CE1E6',
      practicalColor: '#F4B942',
      skyTop: '#223861',
      skyMid: '#85889E',
      skyBot: '#F4B942',
      wallUpper: '#303F63',
      wallLower: '#202B47',
      floorTop: '#26385C',
      floorBot: '#121D36',
      foliageMain: '#E2A44B',
      foliageShade: '#B87A2A',
      gobo: true
    }
  };

  // Canonical Illustrator SVG Face & Hair Paths (head scale 0.255, center 3435.80, 572.46)
  const TC032_SVG_PATHS = {
    FACE_HERO: 'M3710.11,563.61c0.02,0.22,0.02,0.42,0.02,0.64v112.68c0,33.07-12.07,65.18-34.6,89.39c-3.7,3.97-7.6,7.85-11.7,11.6c-52,47.9-135.66,78.95-229.98,78.95c-94.47,0-178.21-31.14-230.2-79.17c-0.17-0.17-0.37-0.32-0.54-0.49c-26.8-24.85-41.63-59.99-41.63-96.52V564.25c0-0.22,0-0.42,0.02-0.64c-0.02-0.42-0.02-0.81-0.02-1.23c0-151.5,122.83-274.33,274.33-274.33c151.5,0,274.33,122.83,274.33,274.33C3710.14,562.8,3710.14,563.19,3710.11,563.61z',
    NADIA_HAIR_BACK: 'M3420.39,122.12c-19.85-5.07-48.29-9.88-82.29-7.61c-49.7,3.33-87.4,20.2-108.61,31.78c-25.46,13.95-56.65,34.63-87.39,65c-60.36,59.62-87.38,125.35-99.6,163.57c-15.57,49.42-29.93,108.47-38.22,175.83c-14.68,119.25-5.05,221.64,8.48,296.86c-0.03,0.85-0.14,8.4,6.13,13.46c5.83,4.71,12.58,3.54,13.54,3.35c35.52-0.31,72.28-1.36,110.21-3.28c51.53-2.62,100.82-6.64,147.7-11.69c6.14-0.25,13.56-1.04,21.78-3.02c6.27-1.51,11.76-3.41,16.41-5.32c12.86,4.07,27.93,7.95,44.94,10.75c16.16,2.67,30.94,3.85,43.89,4.2c19.28,0.14,40.42-0.55,63.11-2.57c22.19-1.97,42.69-4.94,61.3-8.38c41.35,4.58,84.13,8.56,128.27,11.78c53.46,3.9,105.13,6.41,154.87,7.78c1.02,0.04,9.38,0.22,15.14-6.63c5.13-6.09,4.36-13.21,4.22-14.4c5.64-46.77,9.46-98.31,9.98-153.96c0.86-92.28-7.56-174.62-19.3-244.44c-5.38-35.47-24.16-127.48-100.74-211.14c-70.86-77.41-152.59-105.48-187.53-115.32c-17.02-2.78-37.79-4.84-61.42-4.33C3459.98,114.93,3438.05,118.25,3420.39,122.12z',
    NADIA_BANGS: 'M3849.05,559.31c-74.26-24.28-164.31-41.53-263.3-49.06c-3.26-10.59-6.52-21.17-9.77-31.76c-0.89-1.6-2.57-2.62-4.42-2.64c-1.88-0.02-3.6,0.99-4.54,2.64l-8.86,29.94c-27.91-1.6-56.49-2.42-85.54-2.42c-60.98,0-119.77,3.63-175.02,10.34c-3.85-12.61-7.72-25.25-11.62-37.86c-0.89-1.6-2.57-2.62-4.42-2.64c-1.88-0.02-3.63,0.99-4.54,2.64l-12.54,42.32c-105.43,15.6-196.27,42.72-262.29,77.42c0.94-10.14,2.02-20.41,3.31-30.82c8.29-67.35,22.63-126.41,38.2-175.84c12.24-38.2,39.24-103.95,99.6-163.57c30.75-30.36,61.94-51.04,87.39-64.98c21.22-11.57,58.91-28.45,108.61-31.79c34.01-2.27,62.44,2.54,82.3,7.6c17.65-3.85,39.58-7.18,64.86-7.72c23.64-0.49,44.4,1.56,61.43,4.34c34.95,9.82,116.68,37.91,187.53,115.32c76.58,83.64,95.36,175.66,100.74,211.13C3841.25,492.11,3845.69,524.64,3849.05,559.31z',
    RAKA_HAIR_BACK: 'M3744.52,599.45c0.04,1.8,0.07,3.62,0.07,5.43c0,141.47-138.61,256.15-309.58,256.15c-164.41,0-298.89-106.05-308.98-239.98c-23.75-41.23-37.4-89.54-37.4-141.19c0-151.33,117.27-274.02,261.92-274.02c4.7,0,9.37,0.13,14.01,0.39c4.48-0.26,9-0.39,13.56-0.39c40.03,0,77.49,10.15,109.58,27.85c-1.08,0.33-2.16,0.68-3.23,1.04c-3.75,0.88-7.44,1.9-11.1,3.05c0.35,0.19,0.71,0.4,1.06,0.6c3.31-1.31,6.65-2.53,10.03-3.65c1.2-0.29,2.4-0.56,3.62-0.82c-0.13-0.08-0.26-0.15-0.39-0.22c17.32-5.4,35.46-8.27,54.14-8.27c121.28,0,219.6,120.88,219.6,269.98C3761.42,532.29,3755.41,567.43,3744.52,599.45z',
    RAKA_BANGS: 'M3469.97,384.9c1.4,3.86,4.87,6.55,8.83,6.86c4.47,0.34,8.75-2.42,10.39-6.8c0.96-3.13,3.21-8.96,8.48-14.46c6.09-6.34,12.91-8.77,16.1-9.69c3.22-0.47,9.59-0.94,16.73,1.84c11.37,4.42,16.49,13.89,17.77,16.44c18.46,40.99,40.1,84.48,65.53,129.62c18.01,31.96,36.25,61.8,54.34,89.54c2.01,2.71,22.42,29.85,42,32.33c25.83,3.27,33.32-29.82,34.39-31.13c8.22-26.26,43.6-148.89-22.97-259.19c-15.46-25.61-49.2-81.52-118.75-104.27c-51.46-16.84-97.15-7.23-118.34-1.24c-16.84-8.68-103.67-51.27-207.61-17.89c-88.22,28.34-133.1,93.52-145.28,112.62c-9.29,26.15-33.96,106.44-0.56,195.85c16.02,42.89,12.6,70.51,30.46,89.41c50.33-30.18,107.81-59.76,125.94-83.7c28.07-37.06,42.95-74.14,91.08-124.88c12.05-12.71,22.57-22.46,29.41-28.58c1.91-2.07,11.74-12.28,27.95-13.09c16.69-0.83,27.7,8.93,29.67,10.74C3467,378.45,3468.49,381.68,3469.97,384.9z',
    BROW_HERO_L: 'M3337.44,564.93c7.53-0.66,14.42,1.49,21.05,4.54c3.44,1.58,5.66,4.43,3.93,8.29c-1.65,3.7-4.69,4.22-8.59,2.73c-21.01-8.02-39.52-1.82-56.74,10.58c-3.44,2.48-6.68,6.43-10.5,1.41c-3.52-4.62,0.44-7.87,3.56-10.54C3303.74,570.28,3319.85,565.43,3337.44,564.93z',
    BROW_HERO_R: 'M3530.3,564.93c-7.53-0.66-14.42,1.49-21.05,4.54c-3.44,1.58-5.66,4.43-3.93,8.29c1.65,3.7,4.69,4.22,8.59,2.73c21.01-8.02,39.52-1.82,56.74,10.58c3.44,2.48,6.68,6.43,10.5,1.41c3.52-4.62-0.44-7.87-3.56-10.54C3564,570.28,3547.89,565.43,3530.3,564.93z'
  };

  function clamp01(u) { return Math.max(0, Math.min(1, u)); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function easeInOutCubic(x) {
    const c = clamp01(x);
    return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
  }
  function sanText(s) {
    return String(s || '').replace(/[\[\]]/g, '');
  }

  function N(tag, attrs = {}, parent = null) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) {
      if (attrs[k] === undefined || attrs[k] === null) continue;
      if (k === 'href') {
        el.setAttributeNS(XL, 'href', attrs[k]);
        el.setAttribute('href', attrs[k]);
      } else {
        el.setAttribute(k, String(attrs[k]));
      }
    }
    if (parent) parent.appendChild(el);
    return el;
  }

  const G  = (a = {}, p = null) => N('g', a, p);
  const R  = (x, y, w, h, fill, rx = 0, p = null, a = {}) => N('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), rx, fill, ...a }, p);
  const CI = (cx, cy, r, fill, p = null, a = {}) => N('circle', { cx, cy, r, fill, ...a }, p);
  const EL = (cx, cy, rx, ry, fill, p = null, a = {}) => N('ellipse', { cx, cy, rx, ry, fill, ...a }, p);
  const PA = (d, fill, p = null, a = {}) => N('path', { d, fill: fill || 'none', ...a }, p);
  const LN = (d, stroke, sw, p = null, a = {}) => N('path', { d, fill: 'none', stroke, 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...a }, p);
  const USE = (href, p = null, a = {}) => N('use', { href, ...a }, p);

  const TX = (x, y, text, size, fill, p = null, a = {}) => {
    const safeWeight = Math.min(600, a.weight || 600);
    const safeTrack = a['letter-spacing'] || '0.036em';
    const rest = Object.assign({}, a);
    delete rest.weight;
    delete rest.anchor;
    const t = N('text', {
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10,
      'font-size': Math.round(size),
      fill,
      'font-weight': safeWeight,
      'letter-spacing': safeTrack,
      'text-anchor': a.anchor || 'middle',
      'font-family': "'Poppins', sans-serif",
      style: 'font-kerning:normal;-webkit-font-smoothing:subpixel-antialiased;text-rendering:optimizeLegibility;',
      ...rest
    }, p);
    t.textContent = sanText(text);
    return t;
  };
  const TXS = (x, y, text, size, fill, p = null, a = {}) => TX(x, y, text, size, fill, p, Object.assign({ anchor: 'start' }, a || {}));

  function J(el, tx = 0, ty = 0) {
    const j = {
      el, tx, ty, x: 0, y: 0, r: 0, sc: 1,
      apply() {
        const scPart = Math.abs(j.sc - 1) > 0.001 ? ` scale(${j.sc.toFixed(4)})` : '';
        el.setAttribute('transform', `translate(${(j.tx + j.x).toFixed(2)},${(j.ty + j.y).toFixed(2)}) rotate(${j.r.toFixed(2)})${scPart}`);
      }
    };
    j.apply();
    return j;
  }

  let _clipSeq = 0;
  function nextClipId(prefix = 'tcClip') {
    return `${prefix}_${++_clipSeq}`;
  }

  function addLinGrad(defs, id, x1, y1, x2, y2, stops) {
    if (defs.querySelector(`#${id}`)) return;
    const lg = N('linearGradient', { id, x1, y1, x2, y2 }, defs);
    for (const [off, col, op] of stops) {
      N('stop', { offset: off, 'stop-color': col, 'stop-opacity': op === undefined ? '1' : String(op) }, lg);
    }
  }

  function addRadGrad(defs, id, cx, cy, r, stops) {
    if (defs.querySelector(`#${id}`)) return;
    const rg = N('radialGradient', { id, cx, cy, r }, defs);
    for (const [off, col, op] of stops) {
      N('stop', { offset: off, 'stop-color': col, 'stop-opacity': op === undefined ? '1' : String(op) }, rg);
    }
  }

  function initTc032Defs(svgEl) {
    const svg = svgEl || document.getElementById('scene') || document.querySelector('svg');
    if (!svg) return null;
    let defs = svg.querySelector('defs');
    if (!defs) {
      defs = N('defs', { id: 'masterDefs' }, svg);
      svg.insertBefore(defs, svg.firstChild);
    }
    if (defs.getAttribute('data-tc032-init') === '1') return defs;
    defs.setAttribute('data-tc032-init', '1');

    // Filters
    const propSh = N('filter', { id: 'propRimShadow', x: '-30%', y: '-40%', width: '160%', height: '190%', 'color-interpolation-filters': 'sRGB' }, defs);
    N('feDropShadow', { dx: '0', dy: '4', stdDeviation: '6', 'flood-color': '#091026', 'flood-opacity': '0.16' }, propSh);

    const cardSh = N('filter', { id: 'cardShadow', x: '-25%', y: '-35%', width: '150%', height: '180%', 'color-interpolation-filters': 'sRGB' }, defs);
    N('feDropShadow', { dx: '0', dy: '6', stdDeviation: '10', 'flood-color': '#091026', 'flood-opacity': '0.22' }, cardSh);

    const dofFar = N('filter', { id: 'dofFar', x: '-35%', y: '-35%', width: '170%', height: '170%', 'color-interpolation-filters': 'sRGB' }, defs);
    N('feGaussianBlur', { stdDeviation: '4.2' }, dofFar);

    const dofMid = N('filter', { id: 'dofMid', x: '-25%', y: '-25%', width: '150%', height: '150%', 'color-interpolation-filters': 'sRGB' }, defs);
    N('feGaussianBlur', { stdDeviation: '1.6' }, dofMid);

    const dofOts = N('filter', { id: 'dofOts', x: '-30%', y: '-30%', width: '160%', height: '160%', 'color-interpolation-filters': 'sRGB' }, defs);
    N('feGaussianBlur', { stdDeviation: '3.4' }, dofOts);

    const softFeather = N('filter', { id: 'softFeatherShadow', x: '-60%', y: '-120%', width: '220%', height: '340%', 'color-interpolation-filters': 'sRGB' }, defs);
    N('feGaussianBlur', { stdDeviation: '6.5' }, softFeather);

    // Practical & Atmospheric Radial Halos
    addRadGrad(defs, 'tcGlowGold3200', '50%', '50%', '50%', [
      ['0%', '#FFF3C4', '0.64'], ['38%', '#F4B942', '0.26'], ['100%', '#F4B942', '0']
    ]);
    addRadGrad(defs, 'tcGlowTealMonitor', '50%', '50%', '50%', [
      ['0%', '#5CE1E6', '0.52'], ['45%', '#2796A3', '0.20'], ['100%', '#057A7C', '0']
    ]);
    addRadGrad(defs, 'tcGlowCyanSoft', '50%', '50%', '50%', [
      ['0%', '#5CE1E6', '0.38'], ['52%', '#2796A3', '0.14'], ['100%', '#1F2855', '0']
    ]);
    addRadGrad(defs, 'tcGlowSunAmber', '50%', '50%', '50%', [
      ['0%', '#FFE49B', '0.80'], ['42%', '#F4B942', '0.30'], ['100%', '#F4B942', '0']
    ]);
    addRadGrad(defs, 'tcGlowCrisis', '50%', '50%', '50%', [
      ['0%', '#D9534F', '0.42'], ['55%', '#5B1A33', '0.16'], ['100%', '#1E0F29', '0']
    ]);
    addRadGrad(defs, 'tcFloorContact', '50%', '50%', '50%', [
      ['0%', '#091026', '0.34'], ['62%', '#091026', '0.12'], ['100%', '#091026', '0']
    ]);

    // Season Sky & Floor Gradients
    addLinGrad(defs, 'tcSkyKB1', '0', '0', '0', '1', [
      ['0%', '#4A96C2'], ['56%', '#8ECDE8'], ['100%', '#E6F2FA']
    ]);
    addLinGrad(defs, 'tcSkyKB2', '0', '0', '0', '1', [
      ['0%', '#1D5075'], ['58%', '#539DC2'], ['100%', '#CFE3EE']
    ]);
    addLinGrad(defs, 'tcSkyKB3', '0', '0', '0', '1', [
      ['0%', '#213761'], ['48%', '#8D8694'], ['84%', '#F4B942'], ['100%', '#F3E3C8']
    ]);
    addLinGrad(defs, 'tcSkyDusk', '0', '0', '0', '1', [
      ['0%', '#0E1329'], ['48%', '#1F2855'], ['82%', '#5E4B6E'], ['100%', '#E2A44B']
    ]);
    addLinGrad(defs, 'tcFloorKB1', '0', '0', '0', '1', [
      ['0%', '#2B567E'], ['45%', '#204266'], ['100%', '#132B45']
    ]);
    addLinGrad(defs, 'tcFloorKB2', '0', '0', '0', '1', [
      ['0%', '#1D3E5E'], ['45%', '#142B45'], ['100%', '#0B1A2E']
    ]);
    addLinGrad(defs, 'tcFloorKB3', '0', '0', '0', '1', [
      ['0%', '#2C3F63'], ['45%', '#1D2A45'], ['100%', '#10182B']
    ]);
    addLinGrad(defs, 'tcBeamMorning', '0', '0', '0.6', '1', [
      ['0%', '#FFFBE8', '0.20'], ['60%', '#E6F2FA', '0.07'], ['100%', '#E6F2FA', '0']
    ]);
    addLinGrad(defs, 'tcBeamNoon', '0', '0', '0', '1', [
      ['0%', '#E8F9FF', '0.18'], ['60%', '#CFE3EE', '0.06'], ['100%', '#CFE3EE', '0']
    ]);
    addLinGrad(defs, 'tcBeamGolden', '0', '0', '0.8', '1', [
      ['0%', '#FFD87A', '0.26'], ['58%', '#F4B942', '0.10'], ['100%', '#F4B942', '0']
    ]);

    // Darma Batik Geometric Pattern (0% stroke!)
    const batikPat = N('pattern', { id: 'tcBatikDarmaPat', width: '24', height: '24', patternUnits: 'userSpaceOnUse' }, defs);
    R(0, 0, 24, 24, '#163368', 0, batikPat);
    PA('M 12 2 L 22 12 L 12 22 L 2 12 Z', '#214D8C', batikPat);
    CI(12, 12, 3.4, '#2796A3', batikPat);
    CI(0, 0, 2.4, '#F4B942', batikPat, { opacity: '0.85' });
    CI(24, 0, 2.4, '#F4B942', batikPat, { opacity: '0.85' });
    CI(0, 24, 2.4, '#F4B942', batikPat, { opacity: '0.85' });
    CI(24, 24, 2.4, '#F4B942', batikPat, { opacity: '0.85' });

    // Subtle Blueprint Grid Pattern
    const gridPat = N('pattern', { id: 'tcBlueprintPat', width: '64', height: '64', patternUnits: 'userSpaceOnUse' }, defs);
    PA('M 64 0 L 0 0 L 0 64', 'none', gridPat, { stroke: 'rgba(92,225,230,0.08)', 'stroke-width': '1' });

    // Corkboard subtle texture pattern
    const corkPat = N('pattern', { id: 'tcCorkPat', width: '28', height: '28', patternUnits: 'userSpaceOnUse' }, defs);
    R(0, 0, 28, 28, '#C98A55', 0, corkPat);
    CI(6, 7, 1.4, '#B57643', corkPat, { opacity: '0.55' });
    CI(19, 13, 1.8, '#D79D6B', corkPat, { opacity: '0.45' });
    CI(11, 22, 1.2, '#A86B3A', corkPat, { opacity: '0.50' });
    CI(24, 24, 1.1, '#B57643', corkPat, { opacity: '0.45' });

    return defs;
  }

  function createStage(svgEl, id, opts = {}) {
    const svg = svgEl || document.getElementById('scene') || document.querySelector('svg');
    initTc032Defs(svg);
    const root = G({ id: id || 'stageRoot' }, svg);
    const bgFar   = G({ 'data-layer': 'bgFar' }, root);
    const bgMid   = G({ 'data-layer': 'bgMid' }, root);
    const hero    = G({ 'data-layer': 'hero' }, root);
    const lighting = G({ 'data-layer': 'lighting', 'pointer-events': 'none' }, root);
    const fgBokeh = G({ 'data-layer': 'fgBokeh', 'pointer-events': 'none' }, root);
    const ui      = G({ 'data-layer': 'ui' }, root);
    return { svg, root, bgFar, bgMid, hero, lighting, fgBokeh, ui };
  }

  // Reusable Season Lighting Overlay (Key, Fill, Rim, Practical, Flag/Gobo, Volumetric)
  function applySeasonLighting(stage, season = 'KB1', opts = {}) {
    const L = SEASON_LIGHTING[season] || SEASON_LIGHTING.KB1;
    const g = stage.lighting || stage.hero;
    const floorY = opts.floorY || 790;

    if (season === 'KB1') {
      // NE softbox morning sunbeams + bright morning fill wash
      PA('M 1120 0 L 1880 0 L 1480 ' + floorY + ' L 680 ' + floorY + ' Z', 'url(#tcBeamMorning)', g, { opacity: '0.88' });
      PA('M 540 0 L 1080 0 L 720 ' + floorY + ' L 180 ' + floorY + ' Z', 'url(#tcBeamMorning)', g, { opacity: '0.60' });
      EL(1180, 240, 620, 320, 'url(#tcGlowCyanSoft)', g, { opacity: '0.36' });
    } else if (season === 'KB2') {
      // Crisp 6000K top-down noon light cones directly beneath ceiling panels
      [420, 960, 1500].forEach((lx) => {
        PA(`M ${lx - 130} 48 L ${lx + 130} 48 L ${lx + 190} ${floorY} L ${lx - 190} ${floorY} Z`, 'url(#tcBeamNoon)', g, { opacity: '0.68' });
      });
    } else if (season === 'KB3') {
      // Low western 3800K amber sun sweeping smoothly from left/west -> right + window gobo stripes + dust motes
      PA('M 0 0 L 420 0 L 1860 ' + floorY + ' L 420 ' + floorY + ' Z', 'url(#tcBeamGolden)', g, { opacity: '0.86' });
      // Flag/Cutter Window Mullion Gobo Slats projected across floor & right wall
      const goboG = G({ opacity: '0.18' }, g);
      for (let i = 0; i < 6; i++) {
        const gx = 160 + i * 240;
        PA(`M ${gx} ${floorY - 400} L ${gx + 66} ${floorY - 400} L ${gx + 340} ${floorY + 140} L ${gx + 260} ${floorY + 140} Z`, '#141B36', goboG);
      }
      // Floating Golden Dust Motes inside sunbeams
      for (let i = 0; i < 24; i++) {
        const mx = 220 + ((i * 197) % 1380);
        const my = 160 + ((i * 113) % 560);
        const mr = 1.8 + (i % 3) * 1.1;
        CI(mx, my, mr, i % 2 === 0 ? '#FFE8A3' : '#F4B942', g, { opacity: (0.28 + (i % 4) * 0.12).toFixed(2) });
      }
    }
    return L;
  }

  function addTagPill(parent, x, y, text, bg = TC032_PALETTE.SLATE_CARD, fg = TC032_PALETTE.WHITE, opts = {}) {
    const clean = sanText(text);
    const sz = opts.size || 15;
    const h = opts.h || 34;
    const padX = opts.padX || 20;
    const w = opts.w || Math.max(118, Math.round(clean.length * sz * 0.62 + padX * 2 + (opts.dotColor ? 18 : 0)));
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    R(-w / 2, -h / 2, w, h, bg, h / 2, g, { filter: opts.noShadow ? null : 'url(#propRimShadow)' });
    if (opts.dotColor) {
      CI(-w / 2 + 16, 0, 5, opts.dotColor, g);
      TX(9, Math.round(sz * 0.35), clean, sz, fg, g, { weight: 600, 'letter-spacing': '0.038em' });
    } else {
      TX(0, Math.round(sz * 0.35), clean, sz, fg, g, { weight: 600, 'letter-spacing': '0.038em' });
    }
    return g;
  }

  global.TC032 = global.TC032 || {};
  Object.assign(global.TC032, {
    TC032_PALETTE,
    SEASON_LIGHTING,
    TC032_SVG_PATHS,
    clamp01,
    lerp,
    easeInOutCubic,
    sanText,
    N, G, R, CI, EL, PA, LN, TX, TXS, USE, J,
    nextClipId,
    addLinGrad,
    addRadGrad,
    initTc032Defs,
    createStage,
    applySeasonLighting,
    addTagPill
  });
})(typeof window !== 'undefined' ? window : globalThis);
