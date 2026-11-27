/* ============================================================================
   TC-032 LEVEL 3 · "STUDIO STRATEGI AKUN B2B" — CORE ENGINE, PALETTE, DEFS & LIGHTING
   Reusable SVG 2D Animation SOGTM Style Kit (1920x1080 · 30fps · 0% Stroke Chars)
   ============================================================================ */
(function (global) {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const XL = 'http://www.w3.org/1999/xlink';

  const TC032_PALETTE = {
    // Brand (Telkom CorpU HSL Corridor Hue 178°–232°) + B2B Accents
    NAVY:       '#1F2855',
    DEEP:       '#081126',
    TEAL:       '#057A7C',
    TEAL2:      '#2796A3',
    CYAN:       '#5CE1E6',
    WHITE:      '#FDFEFE',
    PURE_WHITE: '#FFFFFF',
    GOLD:       '#F4B942',
    LEAF_KB1:   '#2EB3C0',
    LEAF_KB3:   '#E2A44B',
    DANGER:     '#D9534F',

    // Daylight & Phase Fills (Cool Mist Daylight #EBF3F5 -> #F3F8FA -> #E5EEF6)
    FILL_KB1:    '#EBF3F5',
    FILL_KB2:    '#E5EEF6',
    FILL_KB3:    '#F3E3C8',
    CRISIS_PLUM: '#1E0F29',

    // Neutral / Architectural Supports
    SLATE_CARD:  '#15254E',
    SLATE_BG:    '#0E1A38',
    SLATE_STEEL: '#3A4256',
    WOOD_WARM:   '#C98A55',
    WOOD_DARK:   '#8A5630',
    SOIL_DARK:   '#102042',
    SOIL_RICH:   '#15254E',
    INK_MUTED:   '#6E8198'
  };

  const SEASON_LIGHTING = {
    KB1: {
      id: 'KB1',
      label: 'KB1 · Fase Pemetaan Akun',
      shortLabel: 'Fase Pemetaan · Pagi',
      time: 'Pagi 08:00',
      keyDir: 'NE',
      keyColor: '#FFF5D6',
      fillColor: '#EBF3F5',
      rimColor: '#5CE1E6',
      practicalColor: '#F4B942',
      skyTop: '#128C94',
      skyMid: '#8ECDE8',
      skyBot: '#EBF3F5',
      wallUpper: '#EBF3F5',
      wallLower: '#15254E',
      floorTop: '#DCE7F0',
      floorBot: '#B8CADB',
      foliageMain: '#2EB3C0',
      foliageShade: '#057A7C',
      gobo: false
    },
    KB2: {
      id: 'KB2',
      label: 'KB2 · Fase Eksekusi Interaksi',
      shortLabel: 'Fase Eksekusi · Siang',
      time: 'Siang 12:30',
      keyDir: 'TOP',
      keyColor: '#F2FAFF',
      fillColor: '#E5EEF6',
      rimColor: '#2796A3',
      practicalColor: '#5CE1E6',
      skyTop: '#057A7C',
      skyMid: '#519BBF',
      skyBot: '#E5EEF6',
      wallUpper: '#E5EEF6',
      wallLower: '#122246',
      floorTop: '#D0DFEC',
      floorBot: '#A8BFD4',
      foliageMain: '#2796A3',
      foliageShade: '#035457',
      gobo: false
    },
    KB3: {
      id: 'KB3',
      label: 'KB3 · Fase Evaluasi & Kemitraan',
      shortLabel: 'Fase Evaluasi · Sore',
      time: 'Golden Hour 16:45',
      keyDir: 'WEST',
      keyColor: '#F4B942',
      fillColor: '#F3E3C8',
      rimColor: '#5CE1E6',
      practicalColor: '#F4B942',
      skyTop: '#15254E',
      skyMid: '#5A7898',
      skyBot: '#F4B942',
      wallUpper: '#E8EEF5',
      wallLower: '#18264C',
      floorTop: '#CFDCE8',
      floorBot: '#9FB3C8',
      foliageMain: '#F4B942',
      foliageShade: '#C98A55',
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
    const safeWeight = Math.min(700, a.weight || 600);
    const safeTrack = a['letter-spacing'] || '0.036em';
    const isItalic = !!a.italic;
    const noWbw = !!a.noWbw;
    const rest = Object.assign({}, a);
    delete rest.weight;
    delete rest.anchor;
    delete rest.italic;
    delete rest.noWbw;
    if (isItalic) rest['font-style'] = 'italic';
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
    const cleanStr = sanText(text);
    const rawTokens = cleanStr.trim().split(/\s+/).filter(Boolean);
    // Group standalone connectors/symbols (·, &, ✓, ✗, →, ≠) with their preceding or following word so word-by-word reveals natural semantic words
    const mergedTokens = [];
    for (let i = 0; i < rawTokens.length; i++) {
      const tk = rawTokens[i];
      if (/^[·&✓✗→≠|+−-]$/.test(tk) && mergedTokens.length > 0) {
        mergedTokens[mergedTokens.length - 1] += ' ' + tk;
      } else {
        mergedTokens.push(tk);
      }
    }
    const isSemanticWord = mergedTokens.length > 1 || (mergedTokens.length === 1 && /[a-zA-Z]{3,}/.test(cleanStr));
    if (!noWbw && isSemanticWord) {
      t.setAttribute('data-wbw-count', String(mergedTokens.length));
      mergedTokens.forEach((wStr, wIdx) => {
        if (wIdx > 0) t.appendChild(document.createTextNode(' '));
        const tsp = N('tspan', { 'class': 'tc-wbw', 'data-widx': String(wIdx) }, t);
        tsp.textContent = wStr;
      });
    } else {
      t.textContent = cleanStr;
    }
    return t;
  };
  const TXS = (x, y, text, size, fill, p = null, a = {}) => TX(x, y, text, size, fill, p, Object.assign({ anchor: 'start' }, a || {}));

  function animateWbwTree(rootEl, dt, staggerSec = 0.14, wordDur = 0.16) {
    if (!rootEl || !rootEl.querySelectorAll) return;
    const allSpans = rootEl.querySelectorAll('tspan.tc-wbw');
    if (!allSpans.length) return;
    const isManagedRoot = rootEl.getAttribute && rootEl.getAttribute('data-wbw-managed') === '1';
    const validSpans = [];
    for (let i = 0; i < allSpans.length; i++) {
      const sp = allSpans[i];
      if (isManagedRoot) {
        const closestMgr = sp.closest ? sp.closest('[data-wbw-managed="1"]') : rootEl;
        if (closestMgr && closestMgr !== rootEl) continue;
      }
      validSpans.push(sp);
    }
    if (!validSpans.length) return;
    const effStagger = Math.min(staggerSec, 0.54 / Math.max(1, validSpans.length));
    for (let i = 0; i < validSpans.length; i++) {
      const sp = validSpans[i];
      const wDt = dt - i * effStagger;
      if (wDt <= 0) {
        sp.setAttribute('opacity', '0');
      } else if (wDt >= wordDur) {
        sp.setAttribute('opacity', '1');
      } else {
        const u = easeOutCubic(clamp01(wDt / wordDur));
        sp.setAttribute('opacity', u.toFixed(3));
      }
    }
  }

  function easeOutCubic(x) {
    const c = clamp01(x);
    return 1 - Math.pow(1 - c, 3);
  }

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

    const apFlt = N('filter', {
      id: 'appleTextContrastGlow',
      x: '-30%', y: '-40%', width: '160%', height: '185%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    N('feDropShadow', { dx: '0', dy: '2', stdDeviation: '2.6', 'flood-color': '#060E24', 'flood-opacity': '0.96' }, apFlt);
    N('feDropShadow', { dx: '0', dy: '5', stdDeviation: '9.5', 'flood-color': '#060E24', 'flood-opacity': '0.82' }, apFlt);

    // Practical & Atmospheric Radial Halos
    addRadGrad(defs, 'tcGlowGold3200', '50%', '50%', '50%', [
      ['0%', '#FFF3C4', '0.64'], ['38%', '#F4B942', '0.26'], ['100%', '#F4B942', '0']
    ]);
    addRadGrad(defs, 'dirWarmPool', '50%', '50%', '50%', [
      ['0%', '#FFD57E', '0.55'], ['55%', '#FF9F1C', '0.18'], ['100%', '#0B142E', '0']
    ]);
    addLinGrad(defs, 'dirAmberLampCone', '0', '0', '0', '1', [
      ['0%', '#FFCF70', '0.50'], ['55%', '#FFA73B', '0.19'], ['100%', '#FFA73B', '0']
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

    // Daylight & Phase Sky & Floor Gradients (Telkom CorpU Cool Mist Daylight #EBF3F5 -> #F3F8FA -> #E5EEF6 & Deep Navy-Teal)
    addLinGrad(defs, 'tcSkyKB1', '0', '0', '0', '1', [
      ['0%', '#0E2448'],
      ['26%', '#057A7C'],
      ['56%', '#2796A3'],
      ['80%', '#CFE8EE'],
      ['100%', '#EBF3F5']
    ]);
    addLinGrad(defs, 'tcSkyKB2', '0', '0', '0', '1', [
      ['0%', '#0B1A38'], ['52%', '#128C94'], ['100%', '#E5EEF6']
    ]);
    addLinGrad(defs, 'tcSkyKB3', '0', '0', '0', '1', [
      ['0%', '#0E1A38'], ['48%', '#27486E'], ['84%', '#F4B942'], ['100%', '#F3E3C8']
    ]);
    addLinGrad(defs, 'tcSkyDusk', '0', '0', '0', '1', [
      ['0%', '#081126'], ['48%', '#15254E'], ['82%', '#057A7C'], ['100%', '#F4B942']
    ]);
    addLinGrad(defs, 'tcFloorKB1', '0', '0', '0', '1', [
      ['0%', '#DCE7F0'], ['48%', '#C8D8E6'], ['100%', '#AEBFD1']
    ]);
    addLinGrad(defs, 'tcFloorKB2', '0', '0', '0', '1', [
      ['0%', '#D0DFEC'], ['48%', '#B8CCE0'], ['100%', '#98B2CA']
    ]);
    addLinGrad(defs, 'tcFloorKB3', '0', '0', '0', '1', [
      ['0%', '#CFDCE8'], ['48%', '#B5C6D8'], ['100%', '#94A9C0']
    ]);
    addLinGrad(defs, 'tcBeamMorning', '0', '0', '0.6', '1', [
      ['0%', '#FFFBE8', '0.24'], ['60%', '#EBF3F5', '0.09'], ['100%', '#EBF3F5', '0']
    ]);
    addLinGrad(defs, 'tcBeamNoon', '0', '0', '0', '1', [
      ['0%', '#E8F9FF', '0.20'], ['60%', '#E5EEF6', '0.07'], ['100%', '#E5EEF6', '0']
    ]);
    addLinGrad(defs, 'tcBeamGolden', '0', '0', '0.8', '1', [
      ['0%', '#FFD87A', '0.28'], ['58%', '#F4B942', '0.11'], ['100%', '#F4B942', '0']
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
    PA('M 64 0 L 0 0 L 0 64', 'none', gridPat, { stroke: 'rgba(92,225,230,0.09)', 'stroke-width': '1' });

    // Glass Account Strategy Matrix Pattern (replaces old brown corkboard texture!)
    const corkPat = N('pattern', { id: 'tcCorkPat', width: '32', height: '32', patternUnits: 'userSpaceOnUse' }, defs);
    R(0, 0, 32, 32, '#102144', 0, corkPat);
    PA('M 32 0 L 0 0 L 0 32', 'none', corkPat, { stroke: 'rgba(92,225,230,0.14)', 'stroke-width': '1' });
    CI(16, 16, 1.5, '#2EB3C0', corkPat, { opacity: '0.45' });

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
    const st = { svg, root, bgFar, bgMid, hero, lighting, fgBokeh, ui, _updaters: [] };
    root.__tc032Stage = st;
    return st;
  }

  function findStageForNode(node) {
    let cur = node;
    while (cur) {
      if (cur.__tc032Stage) return cur.__tc032Stage;
      cur = cur.parentNode;
    }
    return null;
  }

  function registerStageUpdater(node, fn) {
    const st = findStageForNode(node);
    if (st && Array.isArray(st._updaters)) {
      st._updaters.push(fn);
    }
  }

  // Dynamic 2-Way Rack-Focus Filter Pair (Foreground <-> Background World, like S07 #s07FocusCharDyn & #s07FocusExtDyn)
  function createRackFocusPair(stage, idPrefix, initFgBlur = 0.0, initBgBlur = 4.2) {
    const defs = document.getElementById('masterDefs') || document.querySelector('defs');
    if (!defs) return null;
    const fgId = `${idPrefix}_fgFocusDyn`;
    const bgId = `${idPrefix}_bgFocusDyn`;
    let fgBlurNode = document.getElementById(`${fgId}_node`);
    if (!fgBlurNode) {
      const f1 = N('filter', { id: fgId, x: '-35%', y: '-35%', width: '170%', height: '170%', 'color-interpolation-filters': 'sRGB' }, defs);
      fgBlurNode = N('feGaussianBlur', { id: `${fgId}_node`, in: 'SourceGraphic', stdDeviation: String(initFgBlur) }, f1);
    }
    let bgBlurNode = document.getElementById(`${bgId}_node`);
    if (!bgBlurNode) {
      const f2 = N('filter', { id: bgId, x: '-35%', y: '-35%', width: '170%', height: '170%', 'color-interpolation-filters': 'sRGB' }, defs);
      bgBlurNode = N('feGaussianBlur', { id: `${bgId}_node`, in: 'SourceGraphic', stdDeviation: String(initBgBlur) }, f2);
    }
    return {
      fgFilterUrl: `url(#${fgId})`,
      bgFilterUrl: `url(#${bgId})`,
      fgBlurNode,
      bgBlurNode,
      setRack(fgStd, bgStd) {
        const fVal = Math.max(0, Number(fgStd) || 0);
        const bVal = Math.max(0, Number(bgStd) || 0);
        fgBlurNode.setAttribute('stdDeviation', fVal < 0.06 ? '0' : fVal.toFixed(2));
        bgBlurNode.setAttribute('stdDeviation', bVal < 0.06 ? '0' : bVal.toFixed(2));
      }
    };
  }

  /* ============================================================================
     APPLE KEYNOTE TEXT ANIMATION ENGINE (`drawAppleKeynoteText`) + `wordLt()`
     Ported from TC002_L3_KB3_LU1/_engine_header_kb3_lu1.js (lines 1164-1568)
     - 1. Landing: Silky quintic S-curve deceleration (`appleSCurve`), 0% overshoot
     - 2. Distance: Short +19px travel inside micro-mask + 4.8px -> 0.0px optical focus
     - 3. Timing: Word-by-word stagger locked 1:1 to spoken VO timestamps + Stabilo sweep
  ============================================================================ */
  let __apMeasureCanvas = null;
  function measureAppleTextPx(str, fontSize, isAllCaps = false, fontWeight = 600) {
    if (!str) return 0;
    let px = str.length * fontSize * (isAllCaps ? 0.66 : 0.56);
    if (typeof document !== 'undefined') {
      if (!__apMeasureCanvas) __apMeasureCanvas = document.createElement('canvas');
      const ctx = __apMeasureCanvas.getContext('2d');
      if (ctx) {
        ctx.font = `${fontWeight} ${fontSize}px Poppins, -apple-system, BlinkMacSystemFont, sans-serif`;
        const m = ctx.measureText(str);
        const trackPx = str.length * fontSize * (isAllCaps ? 0.095 : 0.024);
        px = Math.max(px * 0.84, m.width + trackPx);
      }
    }
    return Math.ceil(px);
  }

  function appleSCurve(x) {
    const u = clamp01(x);
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    const sIn = u * u * (3 - 2 * u);
    const longTail = 1 - Math.pow(1 - u, 4.2);
    return 0.22 * sIn + 0.78 * longTail;
  }

  function lerpHexColor(hexA, hexB, t) {
    const u = clamp01(t);
    const pa = parseInt(String(hexA || '#FFFFFF').replace('#', ''), 16) || 0;
    const pb = parseInt(String(hexB || '#FFFFFF').replace('#', ''), 16) || 0;
    const r = Math.round(((pa >> 16) & 255) + (((pb >> 16) & 255) - ((pa >> 16) & 255)) * u);
    const g = Math.round(((pa >> 8) & 255) + (((pb >> 8) & 255) - ((pa >> 8) & 255)) * u);
    const b = Math.round((pa & 255) + ((pb & 255) - (pa & 255)) * u);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  let __appleFltSeq = 0;
  function ensureAppleTextShadowFilter() {
    const defs = document.getElementById('masterDefs') || document.querySelector('defs');
    if (!defs) return null;
    if (!document.getElementById('appleTextContrastGlow')) {
      const flt = N('filter', {
        id: 'appleTextContrastGlow',
        x: '-30%', y: '-40%', width: '160%', height: '185%',
        'color-interpolation-filters': 'sRGB'
      }, defs);
      N('feDropShadow', { dx: '0', dy: '2', stdDeviation: '2.6', 'flood-color': '#060E24', 'flood-opacity': '0.96' }, flt);
      N('feDropShadow', { dx: '0', dy: '5', stdDeviation: '9.5', 'flood-color': '#060E24', 'flood-opacity': '0.82' }, flt);
    }
    return 'url(#appleTextContrastGlow)';
  }

  function drawAppleKeynoteText(parent, x, y, spec, stageB = 0) {
    const align = spec.align || 'left'; // 'left' | 'center' | 'right'
    const variant = spec.variant || 'riseBlur'; // 'riseBlur' | 'trackSweep' | 'irisFocusScale'
    const titleSize = spec.titleSize || 30;
    const brandTealHex = '#5CE1E6';   // Luminous Brand Teal-Cyan for negative-space readability
    const baseTitleHex = '#FDFEFE';   // Brand Pure White
    const lightWordHex = '#D8E6F3';   // Soft Brand Slate-White for Regular 400 connectors
    const useStabilo = !!(spec.stabilo || spec.useStabilo);
    const stabiloHex = spec.stabiloHex || '#5CE1E6';
    const stabiloInkHex = spec.stabiloInkHex || '#0B1633';
    const wordStabiloTimes = spec.wordStabiloTimes || null;
    const highlightSet = new Set((spec.highlights || []).map((w) => String(w).toLowerCase().replace(/[.,:;!?()"'«»“”‘’]/g, '')));
    const stabiloWordSet = spec.stabiloWords
      ? new Set((spec.stabiloWords || []).map((w) => String(w).toLowerCase().replace(/[.,:;!?()"'«»“”‘’]/g, '')))
      : null;
    const italicSet = new Set((spec.italics || []).map((w) => String(w).toLowerCase().replace(/[.,:;!?()"'«»“”‘’]/g, '')));
    const LIGHT_CONNECTORS = new Set([
      'apakah', 'ada', 'dan', 'di', 'ke', 'ini', 'itu', 'yang', 'dari', 'bagi',
      'atau', 'sebagai', 'dengan', 'juga', 'hanya', 'mana', 'seberapa', 'kita', 'apa', 'pada', 'setiap', 'sambil', 'untuk', 'dalam', 'serta'
    ]);
    const tIn = stageB + (spec.tIn !== undefined ? spec.tIn : 0.35);
    const tOut = spec.tOut !== undefined && spec.tOut !== null ? (stageB + spec.tOut) : null;
    const defs = document.getElementById('masterDefs') || document.querySelector('defs');
    const shadowRef = ensureAppleTextShadowFilter();

    const rootG = G({
      transform: 'translate(' + x + ',' + y + ')',
      opacity: '0',
      'data-self-tf': '1',
      'data-is-char': '1',
      filter: shadowRef || undefined
    }, parent);

    const animatedWords = [];
    const lineLayouts = [];
    const mkBlurFilter = () => {
      if (!defs) return null;
      const fid = 'apWordBlur_' + (++__appleFltSeq);
      const flt = N('filter', { id: fid, x: '-25%', y: '-35%', width: '150%', height: '175%', 'color-interpolation-filters': 'sRGB' }, defs);
      const gb = N('feGaussianBlur', { stdDeviation: '0' }, flt);
      return { fid, gb };
    };

    function buildWordLine(lineStr, yBase, fSize, startDelay, staggerSec, lineStabLocalT = null, lineWordTimes = null) {
      if (!lineStr) return { count: 0, lastWordT: tIn };
      const clipId = 'apLineClip_' + (++__appleFltSeq);
      if (defs) {
        const cp = N('clipPath', { id: clipId }, defs);
        const clipX = align === 'center' ? -940 : (align === 'right' ? -1700 : -48);
        N('rect', { x: clipX, y: yBase - fSize * 1.72, width: 1880, height: fSize * 2.96 }, cp);
      }
      const lineMaskG = G(defs ? { 'clip-path': 'url(#' + clipId + ')', 'data-self-tf': '1' } : { 'data-self-tf': '1' }, rootG);
      const tokens = String(lineStr).trim().split(/\s+/).filter(Boolean);
      const spacePx = Math.max(useStabilo ? 11 : 9, Math.round(fSize * (useStabilo ? 0.38 : 0.34)));

      let hiSeen = 0;
      const wordStyles = tokens.map((tk, idx) => {
        const cleanToken = tk.replace(/[.,:;!?()"'«»“”‘’]/g, '').toLowerCase();
        const isHi = highlightSet.has(cleanToken) || highlightSet.has(tk.toLowerCase());
        const hasStab = useStabilo && isHi && (!stabiloWordSet || stabiloWordSet.has(cleanToken) || stabiloWordSet.has(tk.toLowerCase()));
        const explicitIt = italicSet.has(cleanToken) || italicSet.has(tk.toLowerCase());
        const isConn = !isHi && !explicitIt && LIGHT_CONNECTORS.has(cleanToken);
        if (isHi) hiSeen++;
        const isIt = explicitIt || (!isHi && idx === tokens.length - 1 && /[?]/.test(tk)) || (!hasStab && isHi && hiSeen >= 2 && idx === tokens.length - 1);
        const wgt = isHi ? (isIt ? 600 : 700) : (isConn ? 400 : 600);
        const startHex = isConn ? lightWordHex : baseTitleHex;
        const tgtHex = (isHi && !hasStab) ? brandTealHex : (isConn ? lightWordHex : baseTitleHex);
        return { tk, cleanToken, isHi, hasStab, isIt, wgt, startHex, tgtHex };
      });

      const widths = wordStyles.map((ws) => Math.ceil(measureAppleTextPx(ws.tk, fSize, false, ws.wgt) * 1.05) + (ws.isIt ? 5 : 0) + 2);
      const totalW = widths.reduce((a, b) => a + b, 0) + Math.max(0, tokens.length - 1) * spacePx;
      let curX = align === 'center' ? -totalW / 2 : (align === 'right' ? -totalW : 0);
      // Borderless floating Apple Keynote typography in negative space (0% rigid box by default!)
      const scrimPadX = Math.round(fSize * 0.72);
      const scrimH = Math.round(fSize * 1.42);
      const scrimY = yBase - Math.round(fSize * 0.98);
      const scrimRect = spec.withScrim ? R(
        curX - scrimPadX,
        scrimY,
        totalW + scrimPadX * 2,
        scrimH,
        spec.scrimHex || 'rgba(12, 23, 52, 0.72)',
        Math.round(scrimH * 0.5),
        lineMaskG,
        { opacity: '0' }
      ) : null;
      const lineEntries = [];
      let hiChainIdx = 0;

      // Resolve word-by-word timestamps locked 1:1 to spoken VO words (or conversational 0.25s word-by-word cadence)
      const blkList = Array.isArray(global.TC032_BLOCK_WORDS) ? global.TC032_BLOCK_WORDS : [];
      const shotBlk = blkList.find((b) => Math.abs((b.start || 0) - stageB) < 0.35) || null;
      const voPool = (shotBlk && Array.isArray(shotBlk.words)) ? shotBlk.words : [];
      let voSearchCursor = 0;

      const computedWordTimes = wordStyles.map((ws, idx) => {
        if (Array.isArray(lineWordTimes) && lineWordTimes[idx] !== undefined) {
          const rawT = Number(lineWordTimes[idx]);
          return (stageB > 0.5 && rawT >= stageB - 0.15) ? rawT : (stageB + rawT);
        }
        // Try matching token to spoken VO word in shotBlk
        if (ws.cleanToken && ws.cleanToken.length >= 2 && voPool.length > 0) {
          for (let k = voSearchCursor; k < voPool.length; k++) {
            const vw = String(voPool[k].w || '').toLowerCase().replace(/[^a-z0-9]/g, '');
            if (vw && (vw === ws.cleanToken || vw.startsWith(ws.cleanToken) || ws.cleanToken.startsWith(vw))) {
              voSearchCursor = k + 1;
              return Math.max(tIn + startDelay, Number(voPool[k].t0) - 0.06);
            }
          }
        }
        return null;
      });

      // Fill any unmatched connector/symbol words by interpolating smoothly word-by-word (0.24s stagger, monotonically increasing)
      let prevT = tIn + startDelay;
      const hasExplicitTimes = Array.isArray(lineWordTimes) && lineWordTimes.length > 0;
      for (let i = 0; i < computedWordTimes.length; i++) {
        if (computedWordTimes[i] !== null) {
          const minStep = hasExplicitTimes ? 0.04 : 0.10;
          const nudgeStep = hasExplicitTimes ? 0.05 : 0.14;
          if (computedWordTimes[i] < prevT + minStep && i > 0) {
            computedWordTimes[i] = prevT + nudgeStep;
          }
          prevT = computedWordTimes[i];
        } else {
          // Look ahead for next matched anchor word
          let nextAnchorIdx = -1;
          for (let j = i + 1; j < computedWordTimes.length; j++) {
            if (computedWordTimes[j] !== null) { nextAnchorIdx = j; break; }
          }
          if (nextAnchorIdx !== -1 && computedWordTimes[nextAnchorIdx] > prevT + 0.12) {
            const spanCount = nextAnchorIdx - i + 1;
            const step = Math.min(staggerSec, (computedWordTimes[nextAnchorIdx] - prevT) / spanCount);
            computedWordTimes[i] = prevT + Math.max(0.11, step);
          } else {
            computedWordTimes[i] = (i === 0) ? prevT : (prevT + staggerSec);
          }
          prevT = computedWordTimes[i];
        }
      }

      wordStyles.forEach((ws, idx) => {
        const wPx = widths[idx];
        const cx = curX + wPx / 2;
        const bf = mkBlurFilter();
        const wg = G({
          transform: 'translate(' + cx.toFixed(1) + ',' + yBase.toFixed(1) + ')',
          opacity: '0',
          'data-self-tf': '1',
          filter: bf ? 'url(#' + bf.fid + ')' : undefined
        }, lineMaskG);
        const letterSp = ws.wgt >= 700 ? '0.026em' : '0.032em';

        const tWord = computedWordTimes[idx];
        let stabObj = null;
        if (ws.hasStab && defs) {
          const prevIsStab = idx > 0 && wordStyles[idx - 1].hasStab;
          const nextIsStab = idx < wordStyles.length - 1 && wordStyles[idx + 1].hasStab;
          if (!prevIsStab) hiChainIdx = 0;
          else hiChainIdx++;

          const padL = prevIsStab ? Math.ceil(spacePx * 0.58) + 2 : 9;
          const padR = nextIsStab ? Math.ceil(spacePx * 0.58) + 2 : 9;
          const yTop = -Math.round(fSize * 0.80);
          const hBar = Math.round(fSize * 1.06);
          const stabClipId = 'apStabClip_' + (++__appleFltSeq);
          const scp = N('clipPath', { id: stabClipId }, defs);
          const stabClipRect = N('rect', {
            x: String(-wPx / 2 - padL - 12),
            y: String(yTop - 8),
            width: '0',
            height: String(hBar + 16)
          }, scp);

          // Place skewed stabilo highlight bar BEHIND the single text node (0 duplicate text elements -> 0 QC overlap!)
          const stabWrapG = G({ 'clip-path': 'url(#' + stabClipId + ')' }, wg);
          const barRx = (prevIsStab && nextIsStab) ? 0 : ((prevIsStab || nextIsStab) ? 3 : 6);
          const stabBar = R(-wPx / 2 - padL, yTop, wPx + padL + padR, hBar, stabiloHex, barRx, stabWrapG, {
            opacity: '0.96',
            transform: 'skewX(-6)'
          });

          let tSweep = tWord + 0.14;
          if (wordStabiloTimes && wordStabiloTimes[ws.cleanToken] !== undefined) {
            tSweep = stageB + wordStabiloTimes[ws.cleanToken];
          } else if (lineStabLocalT !== null && lineStabLocalT !== undefined) {
            tSweep = stageB + lineStabLocalT + hiChainIdx * 0.16;
          }
          stabObj = {
            clipRect: stabClipRect,
            bar: stabBar,
            padL,
            padR,
            fullClipW: wPx + padL + padR + 20,
            tSweep
          };
        }

        const tel = TX(0, 0, ws.tk, fSize, ws.startHex, wg, {
          weight: ws.wgt,
          italic: ws.isIt,
          noWbw: true,
          'letter-spacing': letterSp
        });

        const entry = {
          wg,
          tel,
          gb: bf ? bf.gb : null,
          cx,
          extraPad: ws.isIt ? 5 : 0,
          yBase,
          tWord,
          baseHex: ws.startHex,
          targetHex: ws.tgtHex,
          isHi: ws.isHi,
          stabObj
        };
        animatedWords.push(entry);
        lineEntries.push(entry);
        curX += wPx + spacePx;
      });

      lineLayouts.push({
        entries: lineEntries,
        spacePx,
        align,
        scrimRect,
        scrimPadX,
        tLineStart: computedWordTimes[0] || (tIn + startDelay),
        measured: false
      });
      return { count: tokens.length, lastWordT: computedWordTimes[computedWordTimes.length - 1] || (tIn + startDelay) };
    }

    const baseStag = spec.staggerSec || 0.24;
    const titleY = Math.round(titleSize * 0.82);
    const line1Info = buildWordLine(spec.title, titleY, titleSize, 0.00, baseStag, spec.tStabilo !== undefined ? spec.tStabilo : null, spec.wordTimes || null);

    if (spec.title2) {
      const title2Y = titleY + Math.round(titleSize * (useStabilo ? 1.48 : 1.38));
      const autoDelay2 = Math.max(line1Info.count * baseStag + 0.16, (line1Info.lastWordT - tIn) + 0.22);
      const delay2 = spec.title2Delay !== undefined ? spec.title2Delay : autoDelay2;
      buildWordLine(spec.title2, title2Y, titleSize, delay2, baseStag, spec.tStabilo2 !== undefined ? spec.tStabilo2 : null, spec.wordTimes2 || null);
    }

    function updateAppleText(t) {
      for (let li = 0; li < lineLayouts.length; li++) {
        const ll = lineLayouts[li];
        if (!ll.measured && ll.entries.length > 0) {
          const liveW = ll.entries.map((e) => {
            const v = (e.tel && e.tel.getComputedTextLength) ? e.tel.getComputedTextLength() : 0;
            return v > 1 ? Math.ceil(v) + (e.extraPad || 0) + 2 : 0;
          });
          if (liveW.every((v) => v > 1)) {
            const tot = liveW.reduce((a, b) => a + b, 0) + Math.max(0, liveW.length - 1) * ll.spacePx;
            const startX = ll.align === 'center' ? -tot / 2 : (ll.align === 'right' ? -tot : 0);
            let xCursor = startX;
            if (ll.scrimRect) {
              ll.scrimRect.setAttribute('x', (startX - ll.scrimPadX).toFixed(1));
              ll.scrimRect.setAttribute('width', (tot + ll.scrimPadX * 2).toFixed(1));
            }
            for (let k = 0; k < ll.entries.length; k++) {
              const ent = ll.entries[k];
              const wLive = liveW[k];
              ent.cx = xCursor + wLive / 2;
              if (ent.stabObj) {
                const so = ent.stabObj;
                so.bar.setAttribute('x', (-wLive / 2 - so.padL).toFixed(1));
                so.bar.setAttribute('width', (wLive + so.padL + so.padR).toFixed(1));
                so.clipRect.setAttribute('x', (-wLive / 2 - so.padL - 10).toFixed(1));
                so.fullClipW = wLive + so.padL + so.padR + 20;
              }
              xCursor += wLive + ll.spacePx;
            }
            ll.measured = true;
          }
        }
        if (ll.scrimRect) {
          const uScrim = easeOutCubic(clamp01((t - ll.tLineStart) / 0.36));
          ll.scrimRect.setAttribute('opacity', uScrim.toFixed(3));
        }
      }
      const firstWordT = animatedWords.length ? animatedWords[0].tWord : tIn;
      if (t < Math.min(tIn, firstWordT) - 0.08) {
        rootG.setAttribute('opacity', '0');
        return;
      }
      if (tOut !== null && t > tOut + 0.52) {
        rootG.setAttribute('opacity', '0');
        return;
      }
      let outOp = 1.0, outDx = 0.0, outDy = 0.0;
      if (tOut !== null && t > tOut) {
        const uOut = appleSCurve((t - tOut) / 0.44);
        outOp = 1 - uOut;
        if (variant === 'trackSweep') outDx = 16 * uOut;
        else outDy = -12 * uOut;
      }
      rootG.setAttribute('opacity', outOp.toFixed(3));
      rootG.setAttribute('transform', 'translate(' + (x + outDx).toFixed(1) + ',' + (y + outDy).toFixed(1) + ')');

      for (let i = 0; i < animatedWords.length; i++) {
        const aw = animatedWords[i];
        const dt = t - aw.tWord;
        if (dt <= 0) {
          aw.wg.setAttribute('opacity', '0');
          if (aw.stabObj) aw.stabObj.clipRect.setAttribute('width', '0');
          continue;
        }
        let uStab = 0;
        if (aw.stabObj) {
          uStab = appleSCurve((t - aw.stabObj.tSweep) / 0.32);
          aw.stabObj.clipRect.setAttribute('width', (aw.stabObj.fullClipW * uStab).toFixed(1));
        }
        if (variant === 'trackSweep') {
          const uMove = appleSCurve(dt / 0.34);
          const uOp = easeOutCubic(clamp01(dt / 0.18));
          const uBlur = appleSCurve(dt / 0.24);
          const dx = (1 - uMove) * 18.0;
          const sc = 1.04 - 0.04 * uMove;
          aw.wg.setAttribute('opacity', uOp.toFixed(3));
          aw.wg.setAttribute('transform', 'translate(' + (aw.cx + dx).toFixed(2) + ',' + aw.yBase.toFixed(2) + ') scale(' + sc.toFixed(4) + ')');
          if (aw.gb) {
            const blurPx = (1 - uBlur) * 4.2;
            aw.gb.setAttribute('stdDeviation', blurPx < 0.08 ? '0' : blurPx.toFixed(2));
          }
          if (aw.stabObj) {
            aw.tel.setAttribute('fill', lerpHexColor(aw.baseHex, stabiloInkHex, clamp01((uStab - 0.12) / 0.50)));
          } else {
            const uCol = easeInOutCubic(clamp01(dt / 0.32));
            aw.tel.setAttribute('fill', lerpHexColor('#9CB3C9', aw.isHi ? aw.targetHex : aw.baseHex, uCol));
          }
        } else if (variant === 'irisFocusScale') {
          const uMove = appleSCurve(dt / 0.36);
          const uOp = easeOutCubic(clamp01(dt / 0.18));
          const uBlur = appleSCurve(dt / 0.26);
          const dy = (1 - uMove) * 14.0;
          const sc = 1.08 - 0.08 * uMove;
          aw.wg.setAttribute('opacity', uOp.toFixed(3));
          aw.wg.setAttribute('transform', 'translate(' + aw.cx.toFixed(2) + ',' + (aw.yBase + dy).toFixed(2) + ') scale(' + sc.toFixed(4) + ')');
          if (aw.gb) {
            const blurPx = (1 - uBlur) * 5.2;
            aw.gb.setAttribute('stdDeviation', blurPx < 0.08 ? '0' : blurPx.toFixed(2));
          }
          if (aw.stabObj) {
            aw.tel.setAttribute('fill', lerpHexColor(aw.baseHex, stabiloInkHex, clamp01((uStab - 0.12) / 0.50)));
          } else if (aw.isHi) {
            const uCol = easeInOutCubic(clamp01((dt - 0.06) / 0.32));
            aw.tel.setAttribute('fill', lerpHexColor(aw.baseHex, aw.targetHex, uCol));
          }
        } else {
          // Crisp Word-by-Word 'riseBlur': +18px short micro-rise + S-curve settle + 4.2px -> 0px optical focus per word!
          const uMove = appleSCurve(dt / 0.32);
          const uOp = easeOutCubic(clamp01(dt / 0.18));
          const uBlur = appleSCurve(dt / 0.24);
          const dy = (1 - uMove) * 18.0;
          const sc = 0.94 + 0.06 * uMove;
          aw.wg.setAttribute('opacity', uOp.toFixed(3));
          aw.wg.setAttribute('transform', 'translate(' + aw.cx.toFixed(1) + ',' + (aw.yBase + dy).toFixed(2) + ') scale(' + sc.toFixed(4) + ')');
          if (aw.gb) {
            const blurPx = (1 - uBlur) * 4.2;
            aw.gb.setAttribute('stdDeviation', blurPx < 0.08 ? '0' : blurPx.toFixed(2));
          }
          if (aw.stabObj) {
            aw.tel.setAttribute('fill', lerpHexColor(aw.baseHex, stabiloInkHex, clamp01((uStab - 0.12) / 0.50)));
          } else if (aw.isHi) {
            const uCol = easeInOutCubic(clamp01((dt - 0.06) / 0.30));
            aw.tel.setAttribute('fill', lerpHexColor(aw.baseHex, aw.targetHex, uCol));
          }
        }
      }
    }

    rootG.update = updateAppleText;
    registerStageUpdater(parent, updateAppleText);
    return rootG;
  }

  function wordLt(code, substr, fallbackSec = 0.5, occurrence = 1) {
    const src = global.TC032_BLOCK_WORDS || global.BLOCK_META;
    if (!src) return fallbackSec;
    const arr = Array.isArray(src) ? src : (src.blocks || src.scenes || []);
    const blk = arr.find((b) => (b.code || b.id) === code);
    if (!blk || !Array.isArray(blk.words)) return fallbackSec;
    const target = String(substr || '').toLowerCase();
    let seen = 0;
    for (let i = 0; i < blk.words.length; i++) {
      const clean = String(blk.words[i].w || blk.words[i].word || '').toLowerCase().replace(/[.,:;!?()"'«»]/g, '');
      if (clean === target || clean.includes(target)) {
        seen++;
        if (seen >= occurrence) {
          const ltVal = blk.words[i].ltStart ?? blk.words[i].lt_s ?? ((blk.words[i].t0 ?? blk.words[i].start ?? fallbackSec) - (blk.start || 0));
          return Math.max(0.08, ltVal - 0.08);
        }
      }
    }
    return fallbackSec;
  }

  // Reusable Micro-Physics Helpers (Ported from TC002_L3_KB3_LU1: fxSteamWisps, drawDirectorClock, drawMotifMug)
  function fxSteamWisps(parent, x, y, stageStartT = 0, stageEndT = 999, color = 'rgba(253,254,254,0.62)', scale = 1.0) {
    const host = G({ transform: `translate(${x},${y}) scale(${scale})`, 'pointer-events': 'none' }, parent);
    const wisps = [0, 1, 2].map((i) => {
      // Zero-stroke filled organic steamribbon capsule so it is 100% safe even inside [data-is-char="1"]
      const el = PA('M -2 0 C -6 -10 4 -20 -1 -30 C 3 -20 -3 -10 2 0 Z', color, host, { opacity: '0' });
      return { el, ph: i * 0.33, dx: (i - 1) * 7 };
    });
    registerStageUpdater(parent, (t) => {
      if (t < stageStartT || t > stageEndT) {
        host.setAttribute('opacity', '0');
        return;
      }
      host.setAttribute('opacity', '1');
      for (const w of wisps) {
        const cyc = ((t * 0.55) + w.ph) % 1;
        const dy = -cyc * 26;
        const sway = Math.sin(t * 2.8 + w.ph * 6.2) * 4.5;
        const op = Math.sin(cyc * Math.PI) * 0.78;
        const sc = 0.85 + cyc * 0.45;
        w.el.setAttribute('opacity', op.toFixed(2));
        w.el.setAttribute('transform', `translate(${(w.dx + sway).toFixed(1)},${dy.toFixed(1)}) scale(${sc.toFixed(2)})`);
      }
    });
    return host;
  }

  function drawDirectorClock(parent, x, y, r = 24, mode = 'calm', stageStartT = 0) {
    const g = G({ transform: `translate(${x},${y})` }, parent);
    CI(0, 4, r + 3, 'rgba(4,9,24,0.34)', g);
    CI(0, 0, r, '#1E355E', g);
    CI(0, 0, r - 4.5, '#F5F7FB', g);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const d1 = r - 9.5, d2 = r - 6;
      CI(Math.cos(a) * ((d1 + d2) * 0.5), Math.sin(a) * ((d1 + d2) * 0.5), i % 3 === 0 ? 1.8 : 1.1, '#1F2855', g);
    }
    const hourH = G({}, g);
    R(-1.8, -(r * 0.44), 3.6, r * 0.44, '#1F2855', 1.8, hourH);
    const minH = G({}, g);
    R(-1.4, -(r * 0.66), 2.8, r * 0.66, '#2796A3', 1.4, minH);
    const secH = G({}, g);
    R(-1.0, -(r * 0.74), 2.0, r * 0.82, mode === 'panic' ? '#D9534F' : '#F4B942', 1.0, secH);
    CI(0, 0, 3.2, '#1F2855', g);

    registerStageUpdater(parent, (t) => {
      const lt = Math.max(0, t - stageStartT);
      const sp = mode === 'panic' ? 180 : 36;
      hourH.setAttribute('transform', `rotate(${(240 + lt * 2).toFixed(1)})`);
      minH.setAttribute('transform', `rotate(${(48 + lt * (sp * 0.08)).toFixed(1)})`);
      secH.setAttribute('transform', `rotate(${(lt * sp).toFixed(1)})`);
    });
    return g;
  }

  function drawMotifMug(parent, x, y, sc = 1.0, mode = 'warmSteam', stageStartT = 0) {
    const g = G({ transform: `translate(${x},${y}) scale(${sc})` }, parent);
    EL(0, 2, 16, 4.5, 'rgba(5,10,25,0.32)', g);
    R(8, -19, 8, 12, '#F4B942', 4, g);
    R(10, -16, 4, 6, '#182B52', 2, g);
    R(-11, -24, 22, 24, '#F4B942', 5, g);
    R(-11, -7, 22, 7, '#D99B26', 3, g);
    EL(0, -23, 9, 2.5, '#4A2C1D', g);
    if (mode === 'warmSteam' || mode === 'freshTea') {
      fxSteamWisps(g, 0, -26, stageStartT, stageStartT + 300, 'rgba(253,254,254,0.65)', 0.75);
    }
    return g;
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
    easeOutCubic,
    sanText,
    N, G, R, CI, EL, PA, LN, TX, TXS, USE, J,
    animateWbwTree,
    nextClipId,
    addLinGrad,
    addRadGrad,
    initTc032Defs,
    createStage,
    findStageForNode,
    registerStageUpdater,
    createRackFocusPair,
    measureAppleTextPx,
    appleSCurve,
    lerpHexColor,
    ensureAppleTextShadowFilter,
    drawAppleKeynoteText,
    wordLt,
    fxSteamWisps,
    drawDirectorClock,
    drawMotifMug,
    applySeasonLighting,
    addTagPill
  });
})(typeof window !== 'undefined' ? window : globalThis);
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

  // Cast Specification Table (1:1 Bible §1 — Main Protagonist Rani is Female matching Female VO!)
  const CAST_SPECS = {
    raka: {
      id: 'raka', name: 'Rani', role: 'Pengelola Hubungan',
      isFemale: true,
      scaleMul: 1.00, shoulderW: 45, hairStyle: 'rani',
      glasses: 'thin_teal', mustache: false,
      jacket: '#057A7C', jacketShade: '#045D5F', lapel: '#2796A3',
      inner: '#FDFEFE', pantsA: '#1F2855', pantsB: '#161E42', shoe: '#0E1329',
      lanyard: true, satchel: true, defaultPose: 'idle'
    },
    nadia: {
      id: 'nadia', name: 'Nadia', role: 'Team Lead',
      isFemale: true,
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
    riko: {
      id: 'riko', name: 'Riko', role: 'Staf Operasional',
      scaleMul: 0.98, shoulderW: 45, hairStyle: 'joko',
      glasses: null, mustache: false,
      jacket: '#3B5878', jacketShade: '#2A415B', lapel: '#52769C', inner: '#E6F2FA',
      pantsA: '#1F2855', pantsB: '#161E42', shoe: '#0E1329',
      defaultPose: 'idle'
    },
    sinta: {
      id: 'sinta', name: 'Sinta', role: 'Admin Mitra',
      isFemale: true,
      scaleMul: 0.97, shoulderW: 44, hairStyle: 'sanggul',
      glasses: null, mustache: false,
      jacket: '#2796A3', jacketShade: '#1B6F79', lapel: '#5CE1E6', inner: '#FDFEFE',
      pantsA: '#1F2855', pantsB: '#161E42', shoe: '#0E1329',
      defaultPose: 'holdFolder'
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
  CAST_SPECS.rani = CAST_SPECS.raka;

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

  // Zero-stroke 5-finger chibi hand capsule builder (Compact proportional human-chibi scale: 22 units total length)
  function drawLinelessHand(parent, sideSign = 1, handStyle = 'relaxed') {
    const hf = G(sideSign < 0 ? {} : { transform: 'scale(-1,1)' }, parent);
    CI(0, 0, 9.2, '#FDFEFE', hf);
    PA('M -9.5 -2 L 9.5 -2 L 10 3 C 11.8 7 11.8 13 9 17.5 C 5.5 21.5 -6.5 21.5 -10.5 17.5 C -13 13 -12 6 -9.5 3 Z', '#FDFEFE', hf);

    // Thumb (filled capsule, 0% stroke)
    const thRot = handStyle === 'wave' || handStyle === 'openPalm' ? 66 : (handStyle === 'grip' ? 42 : 52);
    const thG = G({ transform: `translate(-9.5, 4.5) rotate(${thRot})` }, hf);
    R(-2.5, 0, 5.0, 10.5, '#FDFEFE', 2.5, thG);

    // 4 fingers (filled capsules, 0% stroke, proportional length)
    const curls = handStyle === 'point'
      ? [0.02, 0.78, 0.82, 0.85]
      : (handStyle === 'openPalm' || handStyle === 'wave'
        ? [0.04, 0.04, 0.06, 0.10]
        : (handStyle === 'grip' ? [0.68, 0.72, 0.76, 0.80] : [0.28, 0.30, 0.32, 0.36]));
    const spread = handStyle === 'wave' ? 0.52 : (handStyle === 'openPalm' ? 0.28 : 0.05);
    const fMeta = [[-9.6, 15.5, 10.2], [-4.8, 17.8, 11.4], [-0.2, 18.2, 11.0], [4.4, 16.0, 9.2]];
    fMeta.forEach(([kx, ky, len], i) => {
      const ci = curls[i];
      const ang = 15 + (1.5 - i) * 9 * spread + ci * 36;
      const L = len * (1 - 0.40 * ci);
      const fg = G({ transform: `translate(${kx},${ky}) rotate(${ang.toFixed(1)})` }, hf);
      R(-2.3, 0, 4.6, L, '#FDFEFE', 2.3, fg);
    });
    return hf;
  }

  // Props attached cleanly inside hand/arm (0% floating, locked to Size Comparison Chart human scale!)
  function attachPhoneToHand(handEl, nearEar = false) {
    // Locked scale: 16x30 units (~8x15 cm smartphone)
    const pg = G({ transform: nearEar ? 'translate(0, 12) rotate(180)' : 'translate(0, -8) rotate(-6)' }, handEl);
    R(-8.5, -24, 17, 32, '#0E1329', 4.5, pg);
    R(-6.5, -20.5, 13, 23.5, '#1E3C75', 2.5, pg);
    R(-4.8, -17, 9.5, 4.2, '#5CE1E6', 1.8, pg);
    R(-4.8, -10.5, 7, 3.5, '#F4B942', 1.8, pg);
    R(-10, -7, 5, 10, '#FDFEFE', 2.5, pg);
    R(5, -12, 5, 5, '#FDFEFE', 2.5, pg);
    R(5, -5.5, 5, 5, '#FDFEFE', 2.5, pg);
    return pg;
  }

  function attachLeafFolder(handEl, sideSign = 1) {
    // Locked scale: 44x56 units (~22x30 cm A4 folder)
    const fg = G({ transform: `translate(${sideSign * 3}, 11) rotate(${sideSign * -8})` }, handEl);
    R(-22, -18, 44, 56, '#FDFEFE', 6, fg, { filter: 'url(#propRimShadow)' });
    R(-22, -18, 10, 56, '#057A7C', 3.5, fg);
    R(-6, -6, 21, 4, '#1F2855', 2, fg, { opacity: '0.35' });
    // Green leaf mark (Map program bertanda daun)
    PA('M 3 12 C -8 8 -10 -3 3 -7 C 15 -3 15 8 3 12 Z', '#7BC67E', fg);
    PA('M 3 12 L 3 -5', '#057A7C', fg);
    // Wrapping fingers over top-inner edge
    R(-10, -21, 20, 7.5, '#FDFEFE', 3.8, fg);
    return fg;
  }

  function attachHelmetInHand(handEl) {
    // Locked scale: White safety helmet carried naturally by brim (~28 cm dome)
    const hg = G({ transform: 'translate(3, 18) rotate(48)' }, handEl);
    PA('M -28 8 C -28 -20 28 -20 28 8 Z', '#FDFEFE', hg, { filter: 'url(#propRimShadow)' });
    PA('M -8 -12 L 8 -12 L 11 8 L -11 8 Z', '#E6F2FA', hg);
    R(-3.5, -14, 7, 22, '#057A7C', 2.5, hg);
    R(-32, 5.5, 64, 6.5, '#DCE8F2', 3.2, hg);
    R(-32, 5.5, 64, 2.5, '#057A7C', 1.2, hg);
    R(-10, 1.5, 20, 7.5, '#FDFEFE', 3.8, hg);
    return hg;
  }

  function attachClipboardInHand(handEl) {
    // Locked scale: 40x52 units (~21x28 cm clipboard)
    const cg = G({ transform: 'translate(-2, 8) rotate(-8)' }, handEl);
    R(-20, -15, 40, 52, '#8A5630', 5, cg, { filter: 'url(#propRimShadow)' });
    R(-16, -9, 32, 40, '#FDFEFE', 2.5, cg);
    R(-8.5, -18.5, 17, 6.5, '#057A7C', 2.5, cg);
    R(-11, -2.5, 22, 3.8, '#2796A3', 1.8, cg);
    R(-11, 5, 18, 3.8, '#1F2855', 1.8, cg, { opacity: '0.45' });
    R(-11, 12.5, 20, 3.8, '#7BC67E', 1.8, cg);
    R(-11, 20, 15, 3.8, '#1F2855', 1.8, cg, { opacity: '0.35' });
    return cg;
  }

  function attachTabletInHand(handEl) {
    // Locked scale: 42x56 units (~20x27 cm tablet)
    const tg = G({ transform: 'translate(0, -14) rotate(-5)' }, handEl);
    R(-21, -28, 42, 56, '#0E1329', 6, tg, { filter: 'url(#propRimShadow)' });
    R(-17, -23, 34, 44, '#162D5E', 3.5, tg);
    R(-13, -18, 26, 5.5, '#057A7C', 2, tg);
    R(-13, -8, 11.5, 14.5, '#5CE1E6', 2, tg);
    R(1.5, -8, 11.5, 14.5, '#F4B942', 2, tg);
    R(-13, 10.5, 26, 5.5, '#7BC67E', 2, tg);
    R(-23, 1.5, 6, 11.5, '#FDFEFE', 3, tg);
    R(17, -3.5, 6, 11.5, '#FDFEFE', 3, tg);
    return tg;
  }

  function attachWaterCanInHand(handEl) {
    // Locked scale: B2B Account Strategy Tablet & Stylus Dock (~28 cm executive tablet folio, 0% stroke!)
    const wg = G({ transform: 'translate(14, 8) rotate(56)' }, handEl);
    R(-22, -26, 44, 52, '#0E1A38', 7, wg);
    R(-19, -22, 38, 44, '#132B56', 4.5, wg);
    R(-15, -18, 30, 7, '#057A7C', 2.5, wg);
    R(-15, -7, 8, 18, '#2EB3C0', 2, wg);
    R(-4, -12, 8, 23, '#5CE1E6', 2, wg);
    R(7, -15, 8, 26, '#F4B942', 2, wg);
    R(-15, 14, 30, 4, '#2796A3', 2, wg);
    // Digital stylus docked on right bezel
    R(21, -18, 4.5, 34, '#5CE1E6', 2.2, wg);
    R(21, -20, 4.5, 5, '#F4B942', 2, wg);
    return wg;
  }

  // 3-Layer Anatomical Upright Magnifying Glass Grip (Locked to realistic human scale: outer r=32 / 64 units diameter ≈ 21cm botanical loupe, NOT oversized!)
  function attachMagnifierInHand(handEl) {
    const mg = G({ transform: 'translate(2, 5) rotate(84)' }, handEl);
    // Layer 1 (Back): Porcelain palm bowl behind the wooden handle
    CI(-1.5, 0, 9.8, '#FDFEFE', mg);
    PA('M -10 -9.5 L 6.5 -9.5 C 11 -9.5 12 11 6.5 12.5 L -10 11 C -13.5 8 -13.5 -6.5 -10 -9.5 Z', '#FDFEFE', mg);
    // Soft optical inspection halo behind lens
    CI(0, -76, 40, 'rgba(92,225,230,0.16)', mg);
    // Layer 2 (Middle): Proportional wooden handle pommel, shaft & brass collar
    R(-5.5, 10, 11, 13, '#6E4223', 4, mg);
    R(-5.5, -36, 11, 48, '#8A5630', 5, mg);
    R(-2.8, -33, 3.2, 42, '#C98A55', 1.6, mg);
    R(-8.0, -44, 16, 8.5, '#F4B942', 2.8, mg);
    // Optical lens rim (outer r=32, inner r=24.5) & semi-transparent glass (0% stroke, reveals & frames the root node underneath!)
    PA('M 0 -108 A 32 32 0 1 0 0 -44 A 32 32 0 1 0 0 -108 Z M 0 -100.5 A 24.5 24.5 0 1 1 0 -51.5 A 24.5 24.5 0 1 1 0 -100.5 Z', '#057A7C', mg, { filter: 'url(#cardShadow)', 'fill-rule': 'evenodd' });
    PA('M 0 -104.5 A 28.5 28.5 0 1 0 0 -47.5 A 28.5 28.5 0 1 0 0 -104.5 Z M 0 -100.5 A 24.5 24.5 0 1 1 0 -51.5 A 24.5 24.5 0 1 1 0 -100.5 Z', '#2796A3', mg, { 'fill-rule': 'evenodd' });
    CI(0, -76, 24.5, 'rgba(92,225,230,0.24)', mg);
    PA('M -15 -91 Q 3 -101 18 -88 Q 3 -96 -15 -87 Z', '#FFFFFF', mg, { opacity: '0.86' });
    CI(-11, -63, 2.6, '#FFFFFF', mg, { opacity: '0.70' });
    // Layer 3 (Front): 4 curled chibi fingers + thumb wrapping horizontally across the front of the wooden handle!
    [-16, -9.5, -3, 3.5].forEach((fy, fi) => {
      const fw = fi === 1 ? 14.5 : 13.2;
      R(-4.8, fy, fw, 6.2, '#DCE7F3', 3.1, mg);
      R(-4.4, fy + 0.4, fw - 0.8, 5.4, '#FDFEFE', 2.7, mg);
    });
    // Thumb locking over top-left of handle grip
    R(-10, -13, 13, 7.0, '#FDFEFE', 3.5, mg, { transform: 'rotate(-18 -4 -9)' });
    return mg;
  }

  // Canonical Head Renderer (Front 0° & 3/4 ±42°) — True 2.5D Turnaround Parallax Layers (head scale strictly 0.255, proportional neck!)
  function buildFrontOr34Head(parent, spec, gDir = 0, opts = {}) {
    const headG = G({ transform: 'translate(0, -144)' }, parent);
    const turnX = gDir * 8.5;
    const htg = G({ transform: `translate(${turnX.toFixed(1)}, 0)` }, headG);

    const hairBackShiftG  = G({}, htg);
    const neckG           = G({}, htg);
    const faceShiftG      = G({}, htg);
    const featuresShiftG  = G({}, htg);
    const hairFrontShiftG = G({}, htg);

    // Proportional porcelain neck connecting chin (y=0) to collar (y=+10 in headG -> -134 in torso)
    R(-12.5, -14, 25, 22, '#FDFEFE', 6, neckG);
    PA('M -12.5 -4 Q 0 2 12.5 -4 L 12.5 3 Q 0 8 -12.5 3 Z', '#C9D8E8', neckG, { opacity: '0.78' });

    const svgWrap = (targetG, fn) => {
      const wg = G({ transform: 'scale(0.255) translate(-3435.80, -856.87)' }, targetG);
      fn(wg);
      return wg;
    };

    const hairCol = '#1F2855';

    // 1. Back hair dome per character (Parallax Layer 1: hairBackShiftG)
    if (spec.hairStyle === 'rani') {
      svgWrap(hairBackShiftG, (wg) => PA(S.NADIA_HAIR_BACK, hairCol, wg));
    } else if (spec.hairStyle === 'nadia') {
      // Distinct Team Lead Nadia silhouette: sleek tapered updo + prominent low side-chignon bun (no wide flared bob bells!)
      const bunSide = gDir <= 0 ? 1 : -1;
      CI(bunSide * 66, -34, 28, hairCol, hairBackShiftG);
      CI(bunSide * 68, -34, 20, '#2C3B78', hairBackShiftG, { opacity: '0.45' });
      CI(bunSide * 48, -42, 7, '#F4B942', hairBackShiftG);
      PA('M -78 -44 C -88 -112 -56 -168 0 -168 C 56 -168 88 -112 78 -44 C 72 -12 52 4 0 6 C -52 4 -72 -12 -78 -44 Z', hairCol, hairBackShiftG);
    } else if (spec.hairStyle === 'hijab_laras') {
      // Hijab outer rounded dome behind face & neck
      PA('M -86 -52 C -94 -138 -52 -174 0 -174 C 52 -174 94 -138 86 -52 C 84 -10 72 14 54 18 L -54 18 C -72 14 -84 -10 -86 -52 Z', spec.hijab, hairBackShiftG);
      PA('M -72 -58 C -76 -120 -42 -152 0 -152 C 42 -152 76 -120 72 -58 C 70 -18 54 8 0 12 C -54 8 -70 -18 -72 -58 Z', spec.hijabShade, hairBackShiftG);
    } else if (spec.hairStyle === 'sanggul') {
      // Prominent high sanggul chignon bun sitting visibly above/behind crown!
      CI(gDir * -14, -172, 33, hairCol, hairBackShiftG);
      CI(gDir * -14, -172, 26, '#293570', hairBackShiftG, { opacity: '0.42' });
      // Gold hairpin accent
      R(gDir * -14 - 22, -176, 44, 5, '#F4B942', 2.5, hairBackShiftG, { transform: 'rotate(-14)' });
      svgWrap(hairBackShiftG, (wg) => PA(S.RAKA_HAIR_BACK, hairCol, wg));
    } else {
      svgWrap(hairBackShiftG, (wg) => PA(S.RAKA_HAIR_BACK, hairCol, wg));
    }

    // 2. Canonical #FDFEFE Face Bowl (Parallax Layer 2: faceShiftG, scale 0.255, 0% stroke!)
    svgWrap(faceShiftG, (wg) => PA(S.FACE_HERO, '#FDFEFE', wg));

    // Rim highlight on face edge if seasonal rim specified
    if (opts.rimColor) {
      PA('M 54 -128 C 76 -108 78 -56 64 -24', opts.rimColor, faceShiftG, { opacity: '0.28' });
    }

    // 3. Facial Features (Parallax Layer 3: featuresShiftG — Eyes, Eyelids, Brows, Mustache, Glasses, Mouth — 0% stroke!)
    const exL = -25.5 + gDir * 12.5;
    const exR =  25.5 + gDir * 12.5;
    const rxL = 7.2 + gDir * 0.8;
    const rxR = 7.2 - gDir * 0.8;
    const ecy = -53.0;

    const eyesWrapG = G({}, featuresShiftG);
    const eyeLEl = EL(exL, ecy, rxL, 11.2, '#1F2855', eyesWrapG);
    const eyeREl = EL(exR, ecy, rxR, 11.2, '#1F2855', eyesWrapG);
    if (spec.isFemale || spec.hairStyle === 'rani' || spec.hairStyle === 'nadia' || spec.hairStyle === 'hijab_laras' || spec.hairStyle === 'sanggul') {
      PA(`M ${(exL - rxL + 1.2).toFixed(1)} ${(ecy - 5.5).toFixed(1)} C ${(exL - rxL - 4.2).toFixed(1)} ${(ecy - 8.2).toFixed(1)} ${(exL - rxL - 4.8).toFixed(1)} ${(ecy - 11.2).toFixed(1)} ${(exL - rxL + 2.4).toFixed(1)} ${(ecy - 9.2).toFixed(1)} Z`, '#1F2855', eyesWrapG);
      PA(`M ${(exR + rxR - 1.2).toFixed(1)} ${(ecy - 5.5).toFixed(1)} C ${(exR + rxR + 4.2).toFixed(1)} ${(ecy - 8.2).toFixed(1)} ${(exR + rxR + 4.8).toFixed(1)} ${(ecy - 11.2).toFixed(1)} ${(exR + rxR - 2.4).toFixed(1)} ${(ecy - 9.2).toFixed(1)} Z`, '#1F2855', eyesWrapG);
    }
    const pupilL = CI(exL + (gDir >= 0 ? 1.8 : -1.5), ecy - 4.0, 2.2, '#FFFFFF', eyesWrapG);
    const pupilR = CI(exR + (gDir >= 0 ? 1.8 : -1.5), ecy - 4.0, 2.2, '#FFFFFF', eyesWrapG);

    // 2-Stage Natural Eyelid Blink Groups (0% stroke!)
    const lidHalfG = G({ opacity: '0' }, featuresShiftG);
    PA(`M ${(exL - 10).toFixed(1)} ${(ecy - 2).toFixed(1)} C ${(exL - 10).toFixed(1)} ${(ecy - 14).toFixed(1)} ${(exL + 10).toFixed(1)} ${(ecy - 14).toFixed(1)} ${(exL + 10).toFixed(1)} ${(ecy - 2).toFixed(1)} Z`, '#FDFEFE', lidHalfG);
    PA(`M ${(exR - 10).toFixed(1)} ${(ecy - 2).toFixed(1)} C ${(exR - 10).toFixed(1)} ${(ecy - 14).toFixed(1)} ${(exR + 10).toFixed(1)} ${(ecy - 14).toFixed(1)} ${(exR + 10).toFixed(1)} ${(ecy - 2).toFixed(1)} Z`, '#FDFEFE', lidHalfG);

    const lidFullG = G({ opacity: '0' }, featuresShiftG);
    EL(exL, ecy, rxL + 2.2, 12.6, '#FDFEFE', lidFullG);
    EL(exR, ecy, rxR + 2.2, 12.6, '#FDFEFE', lidFullG);
    R(exL - 8.5, ecy - 1.5, 17, 3.2, '#1F2855', 1.6, lidFullG);
    R(exR - 8.5, ecy - 1.5, 17, 3.2, '#1F2855', 1.6, lidFullG);

    // Expressive Brows with independent left/right groups for 2.5D brow deformation (filled paths, 0% stroke!)
    const browsWrapG = G({}, featuresShiftG);
    const browLG = G({}, browsWrapG);
    const browRG = G({}, browsWrapG);
    const bY = ecy - 18.5;
    if (opts.mood === 'worried') {
      PA(`M ${(exL - 10).toFixed(1)} ${(bY + 3).toFixed(1)} Q ${exL.toFixed(1)} ${(bY - 2).toFixed(1)} ${(exL + 10).toFixed(1)} ${(bY - 4).toFixed(1)} L ${(exL + 9).toFixed(1)} ${(bY - 0.5).toFixed(1)} Q ${exL.toFixed(1)} ${(bY + 1).toFixed(1)} ${(exL - 9).toFixed(1)} ${(bY + 5.5).toFixed(1)} Z`, '#1F2855', browLG);
      PA(`M ${(exR - 10).toFixed(1)} ${(bY - 4).toFixed(1)} Q ${exR.toFixed(1)} ${(bY - 2).toFixed(1)} ${(exR + 10).toFixed(1)} ${(bY + 3).toFixed(1)} L ${(exR + 9).toFixed(1)} ${(bY + 5.5).toFixed(1)} Q ${exR.toFixed(1)} ${(bY + 1).toFixed(1)} ${(exR - 9).toFixed(1)} ${(bY - 0.5).toFixed(1)} Z`, '#1F2855', browRG);
    } else {
      PA(`M ${(exL - 11).toFixed(1)} ${(bY + 1).toFixed(1)} Q ${exL.toFixed(1)} ${(bY - 6).toFixed(1)} ${(exL + 10).toFixed(1)} ${(bY + 1).toFixed(1)} L ${(exL + 9).toFixed(1)} ${(bY + 4).toFixed(1)} Q ${exL.toFixed(1)} ${(bY - 2.5).toFixed(1)} ${(exL - 10).toFixed(1)} ${(bY + 4).toFixed(1)} Z`, '#1F2855', browLG);
      PA(`M ${(exR - 10).toFixed(1)} ${(bY + 1).toFixed(1)} Q ${exR.toFixed(1)} ${(bY - 6).toFixed(1)} ${(exR + 11).toFixed(1)} ${(bY + 1).toFixed(1)} L ${(exR + 10).toFixed(1)} ${(bY + 4).toFixed(1)} Q ${exR.toFixed(1)} ${(bY - 2.5).toFixed(1)} ${(exR - 9).toFixed(1)} ${(bY + 4).toFixed(1)} Z`, '#1F2855', browRG);
    }

    // Pak Darma Mustache (berkumis — clean lineless crescent) & Mouth
    const mx = gDir * 12.5;
    if (spec.mustache) {
      PA(
        `M ${mx - 15} -30 C ${mx - 10} -37 ${mx - 2} -37 ${mx} -33 C ${mx + 2} -37 ${mx + 10} -37 ${mx + 15} -30 ` +
        `C ${mx + 12} -27 ${mx + 4} -28 ${mx} -30 C ${mx - 4} -28 ${mx - 12} -27 ${mx - 15} -30 Z`,
        '#1F2855',
        featuresShiftG
      );
      drawFilledSmile(featuresShiftG, mx, -22, 11, 2.2, '#1F2855');
    } else if (opts.mood === 'worried') {
      drawFilledSmile(featuresShiftG, mx, -23, 12, -3.5, '#1F2855');
    } else {
      drawFilledSmile(featuresShiftG, mx, -26, 15, 4.8, '#1F2855');
    }

    // Eyeglasses (filled evenodd frames — 0% stroke!)
    if (spec.glasses === 'thin_teal') {
      const lw = 28 + gDir * 2.0, rw = 28 - gDir * 2.0;
      const lx = exL - lw / 2, rx = exR - rw / 2, gy = ecy - 10.5;
      R(lx + 1, gy + 1, lw - 2, 19, 'rgba(92,225,230,0.14)', 4, featuresShiftG);
      R(rx + 1, gy + 1, rw - 2, 19, 'rgba(92,225,230,0.14)', 4, featuresShiftG);
      drawFilledFrameRect(featuresShiftG, lx, gy, lw, 21, 5, 2.3, '#2796A3');
      drawFilledFrameRect(featuresShiftG, rx, gy, rw, 21, 5, 2.3, '#2796A3');
      R(lx + lw - 0.5, gy + 8.5, Math.max(2, rx - (lx + lw) + 1), 2.3, '#2796A3', 1, featuresShiftG);
    } else if (spec.glasses === 'thick_navy') {
      const lw = 30 + gDir * 2.0, rw = 30 - gDir * 2.0;
      const lx = exL - lw / 2, rx = exR - rw / 2, gy = ecy - 11.5;
      R(lx + 2, gy + 2, lw - 4, 19, 'rgba(207,227,238,0.22)', 3, featuresShiftG);
      R(rx + 2, gy + 2, rw - 4, 19, 'rgba(207,227,238,0.22)', 3, featuresShiftG);
      drawFilledFrameRect(featuresShiftG, lx, gy, lw, 23, 4.5, 4.2, '#1F2855');
      drawFilledFrameRect(featuresShiftG, rx, gy, rw, 23, 4.5, 4.2, '#1F2855');
      R(lx + lw - 0.5, gy + 8, Math.max(2, rx - (lx + lw) + 1), 4.0, '#1F2855', 1.5, featuresShiftG);
    }

    // 4. Front Hair / Bangs / Hijab Frame (Parallax Layer 4: hairFrontShiftG)
    if (spec.hairStyle === 'rani') {
      svgWrap(hairFrontShiftG, (wg) => PA(S.NADIA_BANGS, hairCol, wg));
      // Signature Protagonist Rani Teal-Cyan & Gold Hair Barrette Clip
      const clipX = -62 + gDir * 6;
      R(clipX, -110, 22, 6, '#5CE1E6', 3, hairFrontShiftG, { transform: `rotate(-14 ${clipX + 11} -107)` });
      CI(clipX + 20, -112.5, 3.6, '#F4B942', hairFrontShiftG);
    } else if (spec.hairStyle === 'nadia') {
      // Sleek asymmetric side-parted executive bangs framing Nadia's chignon updo (unmistakably distinct from Rani's bob!)
      PA('M -76 -48 C -88 -114 -54 -168 0 -168 C 56 -168 88 -114 76 -48 C 66 -92 38 -116 14 -120 C -18 -96 -52 -84 -76 -48 Z', hairCol, hairFrontShiftG);
      PA('M -22 -140 C 16 -138 48 -116 68 -82 C 34 -102 -8 -106 -38 -94 Z', '#2C3B78', hairFrontShiftG, { opacity: '0.45' });
      // Team Lead Nadia Gold-Plum Hair Barrette Clip
      const clipX = 42 + gDir * 6;
      R(clipX, -108, 20, 5.5, '#F4B942', 2.8, hairFrontShiftG, { transform: `rotate(16 ${clipX + 10} -105)` });
      CI(clipX + 2, -110, 3.4, '#C69FE0', hairFrontShiftG);
    } else if (spec.hairStyle === 'hijab_laras') {
      // Hijab top forehead curve framing face cleanly in oval
      PA('M -84 -58 C -86 -136 -46 -170 0 -170 C 46 -170 86 -136 84 -58 C 72 -96 42 -118 0 -118 C -42 -118 -72 -96 -84 -58 Z', spec.hijab, hairFrontShiftG);
      PA('M -74 -64 C -68 -114 -36 -136 0 -136 C 36 -136 68 -114 74 -64 C 58 -94 32 -112 0 -112 C -32 -112 -58 -94 -74 -64 Z', spec.hijabShade, hairFrontShiftG, { opacity: '0.68' });
    } else if (spec.hairStyle === 'bram') {
      // Neat swept executive hair + greying silver temples (#9AA6B8)
      PA('M -76 -48 C -88 -108 -56 -166 0 -166 C 58 -166 88 -112 76 -48 C 68 -96 34 -116 -6 -112 C -46 -108 -68 -86 -76 -48 Z', hairCol, hairFrontShiftG);
      // Side sweep accent
      PA('M -18 -140 C 16 -138 48 -118 68 -84 C 34 -102 -8 -106 -36 -96 Z', '#2B366B', hairFrontShiftG, { opacity: '0.45' });
      // Grey temples (rambut beruban di pelipis)
      PA('M -78 -54 C -82 -76 -78 -98 -68 -108 C -65 -88 -66 -68 -70 -50 Z', '#A7B4C7', hairFrontShiftG);
      PA('M 78 -54 C 82 -76 78 -98 68 -108 C 65 -88 66 -68 70 -50 Z', '#A7B4C7', hairFrontShiftG);
    } else if (spec.hairStyle === 'darma') {
      // Senior parted hair (higher forehead)
      PA('M -76 -52 C -86 -110 -54 -164 0 -164 C 54 -164 86 -110 76 -52 C 64 -92 36 -112 10 -112 C -14 -112 -46 -98 -76 -52 Z', hairCol, hairFrontShiftG);
    } else if (spec.hairStyle === 'sanggul') {
      // Sleek side-parted hair with face-framing wisps
      PA('M -76 -46 C -86 -108 -54 -164 0 -164 C 54 -164 86 -108 76 -46 C 64 -94 34 -116 6 -114 C -26 -112 -58 -92 -76 -46 Z', hairCol, hairFrontShiftG);
    } else if (spec.hairStyle === 'joko') {
      // Short sporty cropped bangs
      PA('M -74 -58 C -84 -114 -52 -164 0 -164 C 52 -164 84 -114 74 -58 C 62 -92 34 -106 0 -106 C -34 -106 -62 -92 -74 -58 Z', hairCol, hairFrontShiftG);
      PA('M -28 -106 L -12 -92 L 2 -106 L 16 -93 L 32 -106 Z', hairCol, hairFrontShiftG);
    } else {
      // Raka canonical center-parted curtain hair
      svgWrap(hairFrontShiftG, (wg) => PA(S.RAKA_BANGS, hairCol, wg));
    }

    // 5. Bird's-Eye / Drone View Overhead Hair Crown Dome (fades in smoothly as uDrone -> 1.0, stays strictly on top crown y <= -124 so forehead is 100% clear & no duplicate hair clip!)
    const droneCrownG = G({ opacity: '0' }, hairFrontShiftG);
    const crownCol = spec.hairStyle === 'hijab_laras' ? spec.hijab : hairCol;
    const crownShade = spec.hairStyle === 'hijab_laras' ? spec.hijabShade : '#2C3B78';
    EL(0, -148, 68, 22, crownCol, droneCrownG);
    PA('M -52 -140 C -22 -158 22 -158 52 -140 C 24 -148 -24 -148 -52 -140 Z', crownShade, droneCrownG, { opacity: '0.62' });
    if (spec.hairStyle === 'nadia' || spec.hairStyle === 'sanggul') {
      CI(0, -162, 26, crownCol, droneCrownG);
      R(-18, -164, 36, 4.5, '#F4B942', 2.2, droneCrownG);
    }

    return {
      headG, htg,
      hairBackShiftG, faceShiftG, featuresShiftG, hairFrontShiftG, droneCrownG,
      eyeLEl, eyeREl, pupilL, pupilR,
      lidHalfG, lidFullG, browsWrapG, browLG, browRG, eyesWrapG,
      exL, exR, ecy, baseGDir: gDir
    };
  }

  // Canonical Side-Profile Renderer (±90°, 0% stroke, aligned 1:1 to floor=0, collar=-334, eye=-387, crown=-500)
  function drawCharacterSide(parent, x, y, sc, spec, pose = 'idle', dir = 1, opts = {}) {
    const effSc = sc * spec.scaleMul;
    const place = G({
      transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${(effSc * dir).toFixed(4)},${effSc.toFixed(4)})`,
      'data-is-char': '1'
    }, parent);
    const g = G({}, place);

    EL(0, 5, 56, 10, 'url(#tcFloorContact)', g);

    // 1. Wide straight-flared side trousers + forward rounded-toe side shoes flush on floor y=0 (0% stroke)
    const drawSideLeg = (hipX, pCol, sCol, thighRot, shinRot) => {
      const tg = G({ transform: `translate(${hipX}, -192) rotate(${thighRot})` }, g);
      PA('M -23 -10 C -23 -24 21 -24 21 -10 L 23 94 C 23 106 -24 106 -24 94 Z', pCol, tg);
      const sg = G({ transform: `translate(0, 92) rotate(${shinRot})` }, tg);
      CI(0, 0, 22.5, pCol, sg);
      const fg = G({ transform: 'translate(0, 88) rotate(0)' }, sg);
      PA('M -24 -12 L 18 -12 C 34 -12 42 -1 37 11 C 24 12 -14 12 -24 11 C -27 6 -26 -6 -24 -12 Z', sCol, fg);
      PA('M -23 -8 L 22 -8 L 25 81 C 10 84 -12 84 -26 81 Z', pCol, sg);
      return { tg, sg, fg, hipX };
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
      return { ag, fg, shX, shY, baseAR: aRot, baseFR: fRot };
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
    if (spec.hairStyle === 'rani') {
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
    if (spec.isFemale || spec.hairStyle === 'rani' || spec.hairStyle === 'nadia' || spec.hairStyle === 'hijab_laras' || spec.hairStyle === 'sanggul') {
      PA('M 42.5 -60.5 C 37.5 -63.5 37.0 -66.5 44.2 -63.8 Z', '#1F2855', hEl);
    }
    CI(48.8, -56.8, 2.1, '#FFFFFF', hEl);
    const sideLidFullG = G({ opacity: '0' }, hEl);
    EL(47, -53, 7.6, 12.6, '#FDFEFE', sideLidFullG);
    R(39.5, -54.5, 15, 3.2, '#1F2855', 1.6, sideLidFullG);
    const sideBrowEl = PA('M 35.5 -71.5 Q 46 -77.5 56.5 -72.0 L 55.5 -68.2 Q 46 -73.2 36.5 -68.4 Z', '#1F2855', hEl);

    if (spec.mustache) {
      PA('M 42 -30 C 48 -36 58 -36 62 -30 C 57 -27 48 -27 42 -30 Z', '#1F2855', hEl);
    }
    drawFilledSmile(hEl, 53, -18.5, 11, 2.8, '#1F2855');

    // Hair Dome (with crown dip, temple sideburn, pointed nape tuft, C-ear!)
    if (spec.hairStyle === 'rani') {
      PA('M -96 0 C -106 -54 -90 -174 -14 -189.5 C 0 -183 12 -188 26 -188 C 68 -182 82 -126 83 -74 L 64 -73 L 22 -72 C 21 -32 20 -4 18 2 Q -38 5 -96 0 Z', hairCol, hEl);
      R(-14, -108, 22, 6, '#5CE1E6', 3, hEl, { transform: 'rotate(-12 -3 -105)' });
      CI(6, -110, 3.6, '#F4B942', hEl);
    } else if (spec.hairStyle === 'nadia') {
      PA(
        'M -18 -8 L -34 0 L -39 -12 C -76 -24 -96 -56 -96 -94 ' +
        'C -96 -140 -58 -168 -14 -166 C -4 -165 2 -159 8 -160 C 18 -165 32 -166 46 -162 ' +
        'C 74 -152 84 -122 82 -86 C 81 -72 76 -60 70 -54 C 66 -72 53 -90 34 -98 ' +
        'C 26 -78 18 -58 10 -44 L 2 -44 L 2 -58 L -6 -26 L -18 -8 Z',
        hairCol,
        hEl
      );
      CI(-86, -54, 28, hairCol, hEl);
      CI(-88, -54, 20, '#2C3B78', hEl, { opacity: '0.45' });
      R(-16, -108, 20, 5.5, '#F4B942', 2.8, hEl, { transform: 'rotate(-12 -6 -105)' });
      PA('M 1 -58 C -14 -64 -24 -54 -22 -40 C -21 -28 -10 -23 0 -26 Z', '#FDFEFE', hEl);
      PA('M -4 -50 C -11 -52 -15 -45 -14 -38 C -13 -33 -8 -31 -4 -33 Z', '#CFDCEB', hEl, { opacity: '0.75' });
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
      root: place, place, torso: tEl,
      parts: {
        isSide: true, effSc, dir, rootEl: g, torso: tEl, torsoY: -192,
        headG: hEl, lidFullG: sideLidFullG, browsWrapG: sideBrowEl,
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
      CI(0, 0, 15.5, col, ag);
      PA('M -15.5 0 L 15.5 0 L 15 54 L -15 54 Z', col, ag);
      const fg = G({ transform: `translate(0, 54) rotate(${foreRot})` }, ag);
      CI(0, 0, 15, col, fg);
      PA('M -15 0 L 15 0 L 12.5 46 L -12.5 46 Z', col, fg);
      const hg = G({ transform: `translate(0, 44)` }, fg);
      CI(0, 0, 9.5, '#FDFEFE', hg);
      PA('M -9.5 -2 L 9.5 -2 L 10.5 14 C 10.5 20.5 -10.5 20.5 -10.5 14 Z', '#FDFEFE', hg);
      PA(sx > 0 ? 'M -9.5 3 C -15 5 -16.5 11 -12 14.5 L -7.5 11 Z' : 'M 9.5 3 C 15 5 16.5 11 12 14.5 L 7.5 11 Z', '#E4ECF5', hg);
      R(-18, 35, 36, 13, cuff, 6, fg);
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
      // +140° Rear 3/4 OTS: lower-right cheek & jaw rim peeking cleanly out of sculpted hair (0% stroke)
      PA('M -8 -24 L 68 -88 L 78 -48 C 76 -14 48 2 14 2 L -16 2 Z', '#FDFEFE', hEl);
      if (spec.hairStyle === 'rani' || spec.hairStyle === 'nadia') {
        PA('M -90 2 C -104 -54 -94 -168 -8 -176 C 48 -180 94 -136 88 -72 L 66 -58 C 60 -20 48 2 18 5 Q -36 8 -90 2 Z', hairCol, hEl);
      } else {
        PA('M -68 -36 C -96 -74 -92 -162 -8 -166 C 4 -159 10 -159 18 -165 C 72 -166 94 -116 86 -72 Q 76 -50 54 -56 C 46 -24 22 -2 -12 -2 L -22 8 L -32 -4 C -50 -8 -60 -20 -68 -36 Z', hairCol, hEl);
        CI(52, -46, 13, '#FDFEFE', hEl);
        CI(52, -46, 6, '#CFDCEB', hEl, { opacity: '0.75' });
      }
      if (spec.glasses === 'thin_teal') {
        R(50, -59, 20, 3, '#2796A3', 1.5, hEl, { transform: 'rotate(-8 50 -59)' });
      }
    } else {
      // 180° Full Rear: symmetrical cheek crescents + clean neck + plush wide hair dome + 2 pointed nape tufts!
      PA('M -64 -38 C -52 -10 -32 0 -16 2 L -17 8 L 17 8 L 16 2 C 32 0 52 -10 64 -38 Z', '#FDFEFE', hEl);
      if (spec.hairStyle === 'rani' || spec.hairStyle === 'nadia') {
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

    const isDroneView = fNorm === 'drone' || fNorm === 'bird';
    const gDir = (fNorm === 'front' || isDroneView) ? 0 : dir;
    const effSc = sc * spec.scaleMul;
    const isSeated = effPose === 'seated' || effPose === 'typingSeated';
    const isCrouch = effPose === 'kneel' || effPose === 'crouch';

    const place = G({
      transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${effSc.toFixed(4)})`,
      'data-is-char': '1'
    }, parent);
    const rootEl = G({}, place);

    // Ground contact shadow
    let shadowEl = null;
    if (!isSeated) {
      shadowEl = EL(0, 6, 72, 13, 'url(#tcFloorContact)', rootEl);
    }

    // 1. Legs or Seated Chair + Bent Knees (0% stroke!)
    let legL = null, legR = null;
    const legsWrapG = G({}, rootEl);
    if (isSeated) {
      const chairG = G({}, legsWrapG);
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
      const hipBaseY = isCrouch ? -180 : -192;
      const drawStandLeg = (sx, pCol, thR, shR) => {
        const tg = G({ transform: `translate(${sx}, ${hipBaseY}) rotate(${thR})` }, legsWrapG);
        PA('M -21 -12 C -21 -26 21 -26 21 -12 L 22 88 C 22 104 -22 104 -22 88 Z', pCol, tg);
        const sg = G({ transform: `translate(0, 86) rotate(${shR})` }, tg);
        CI(0, 0, 22.5, pCol, sg);
        PA('M -21 -10 C -21 -22 21 -22 21 -10 L 23 84 C 23 87 -23 87 -23 84 Z', pCol, sg);
        const fg = G({ transform: `translate(0, 84) rotate(0)` }, sg);
        PA('M -24 -14 L 24 -14 C 27 8 19 22 0 22 C -19 22 -27 8 -24 -14 Z', spec.shoe, fg);
        return { tg, sg, fg, sx };
      };
      const isWalk = effPose === 'walk';
      legL = drawStandLeg(-28, spec.pantsA, isCrouch ? -22 : (isWalk ? 16 : 0), isCrouch ? 42 : (isWalk ? 8 : 0));
      legR = drawStandLeg(28, spec.pantsB, isCrouch ? -18 : (isWalk ? -16 : 0), isCrouch ? 36 : (isWalk ? 14 : 0));
    }

    // 2. Torso container (seated drops hip to -122, crouch drops hip to -180 with forward lean while feet stay planted at y=0)
    const torsoY = isSeated ? -122 : (isCrouch ? -180 : -192);
    const tEl = G({ transform: `translate(0, ${torsoY})${isCrouch ? ' rotate(12)' : ''}` }, rootEl);

    const buildFrontArm = (sideSign, col, poseCfg) => {
      const sx = sideSign * spec.shoulderW;
      const ag = G({ transform: `translate(${sx}, -126) rotate(${poseCfg.armR})` }, tEl);
      CI(0, 0, 15.5, col, ag);
      PA('M -15.5 0 L 15.5 0 L 15 54 L -15 54 Z', col, ag);
      CI(0, 54, 15, col, ag);

      const fg = G({ transform: `translate(0, 54) rotate(${poseCfg.foreR})` }, ag);
      CI(0, 0, 15, col, fg);
      PA('M -15 0 L 15 0 L 12.2 48 L -12.2 48 Z', col, fg);
      CI(0, 48, 12.2, col, fg);

      const hg = G({ transform: `translate(0, 48) rotate(${poseCfg.handR || 0})` }, fg);
      if (poseCfg.prop !== 'magnifier') {
        drawLinelessHand(hg, sideSign, poseCfg.hand || 'relaxed');
      }
      if (poseCfg.prop === 'phoneEar') attachPhoneToHand(hg, true);
      if (poseCfg.prop === 'folder') attachLeafFolder(hg, sideSign);
      if (poseCfg.prop === 'helmet') attachHelmetInHand(hg);
      if (poseCfg.prop === 'clipboard') attachClipboardInHand(hg);
      if (poseCfg.prop === 'tablet') attachTabletInHand(hg);
      if (poseCfg.prop === 'waterCan') attachWaterCanInHand(hg);
      if (poseCfg.prop === 'magnifier') attachMagnifierInHand(hg);

      // Clean cuff lip on jacket/blazer sleeves
      if (!spec.isSafetyVest && spec.id !== 'darma') {
        R(-14.5, 40, 29, 7.5, spec.jacketShade, 3.5, fg);
      }
      return { ag, fg, hg, sx, poseCfg, sideSign };
    };

    // Pose table for left/right arms
    const armColL = spec.isSafetyVest ? spec.shirtBase : spec.jacket;
    const armColR = spec.isSafetyVest ? spec.shirtShade : spec.jacketShade;

    let poseL = { armR: 19, foreR: -8, hand: 'relaxed' };
    let poseR = { armR: -19, foreR: 8, hand: 'relaxed' };

    if (effPose === 'presentRight') {
      poseR = { armR: -66, foreR: -18, hand: 'openPalm' };
      poseL = { armR: 18, foreR: -10, hand: 'relaxed' };
    } else if (effPose === 'holdMagnifier') {
      poseR = { armR: -52, foreR: -14, hand: 'grip', prop: 'magnifier' };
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

    const chObj = {
      root: place, place, torso: tEl,
      parts: {
        isSide: false, effSc, dir, rootEl, shadowEl, legsWrapG, torso: tEl, torsoY,
        uDrone: 0,
        headG: headPack.headG, htg: headPack.htg,
        hairBackShiftG: headPack.hairBackShiftG,
        faceShiftG: headPack.faceShiftG,
        featuresShiftG: headPack.featuresShiftG,
        hairFrontShiftG: headPack.hairFrontShiftG,
        droneCrownG: headPack.droneCrownG,
        eyeLEl: headPack.eyeLEl, eyeREl: headPack.eyeREl,
        pupilL: headPack.pupilL, pupilR: headPack.pupilR,
        exL: headPack.exL, exR: headPack.exR, ecy: headPack.ecy,
        lidHalfG: headPack.lidHalfG, lidFullG: headPack.lidFullG,
        browsWrapG: headPack.browsWrapG, browLG: headPack.browLG, browRG: headPack.browRG,
        eyesWrapG: headPack.eyesWrapG,
        baseGDir: headPack.baseGDir,
        legL, legR, armL: armPackL, armR: armPackR
      }
    };
    chObj.setDronePitch = (u) => setCharDronePitch(chObj, u);
    if (isDroneView || opts.uDrone !== undefined) {
      setCharDronePitch(chObj, isDroneView ? 0.92 : opts.uDrone);
    }
    return chObj;
  }

  // Smooth Continuous Eye-Level (u=0.0) <-> Bird's-Eye / Drone View (u=1.0) Character Perspective Controller
  // 100% Uniform Scale (`scale(U)`) + proportional 2.5D vertical parallax (0% non-uniform scaleY squashing!)
  function setCharDronePitch(ch, rawU) {
    if (!ch || !ch.parts) return;
    const u = T.clamp01(Number(rawU) || 0);
    const p = ch.parts;
    p.uDrone = u;
    if (p.rootEl) {
      const uSc = 1 - 0.03 * u;
      p.rootEl.setAttribute('transform', u > 0.005 ? `scale(${uSc.toFixed(4)})` : 'translate(0,0)');
    }
    if (p.shadowEl) {
      p.shadowEl.setAttribute('rx', T.lerp(72, 78, u).toFixed(1));
      p.shadowEl.setAttribute('ry', T.lerp(13, 20, u).toFixed(1));
      p.shadowEl.setAttribute('cy', T.lerp(6, 4, u).toFixed(1));
    }
    if (p.legsWrapG) {
      p.legsWrapG.removeAttribute('transform');
    }
    if (p.torso) {
      const tY = p.torsoY + T.lerp(0, 8, u);
      p.torso.setAttribute('transform', `translate(0, ${tY.toFixed(1)})`);
    }
    if (p.headG) {
      const hY = (p.isSide ? -142 : -144) + T.lerp(0, 7, u);
      p.headG.setAttribute('transform', `translate(0, ${hY.toFixed(1)})`);
    }
    if (p.hairBackShiftG) {
      p.hairBackShiftG.setAttribute('transform', `translate(0, ${(-2.5 * u).toFixed(1)})`);
    }
    if (p.faceShiftG) {
      p.faceShiftG.setAttribute('transform', `translate(0, ${(2 * u).toFixed(1)})`);
    }
    if (p.featuresShiftG) {
      p.featuresShiftG.setAttribute('transform', `translate(0, ${(3.5 * u).toFixed(1)})`);
    }
    if (p.droneCrownG) {
      p.droneCrownG.setAttribute('opacity', (u * 0.88).toFixed(2));
      p.droneCrownG.setAttribute('transform', `translate(0, ${(-4 + u * 4).toFixed(1)})`);
    }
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
    const L1 = opts.L1 || 98;
    const L2 = opts.L2 || 90;
    const shDx = opts.shDx !== undefined ? opts.shDx : 66;
    const shDy = opts.shDy !== undefined ? opts.shDy : -10;
    const sleeveCol = opts.sleeveCol || '#057A7C';
    const sleeveShade = opts.sleeveShade || '#045D5F';
    const bendSign = opts.bendSign !== undefined ? opts.bendSign : 1;

    const root = G({ 'data-qc-role': 'topdown_raka' }, parent);

    // 1. Cast Shadows on Desk Surface (2-bone articulated upperShadowG + foreShadowG so shadow bends cleanly at elbow!)
    const bodyShadowG = G({ 'data-qc-bleed': '1' }, root);
    const armShadowG = G({ 'data-qc-bleed': '1' }, root);
    const upperShadowG = G({}, armShadowG);
    const armShadowPath = PA(`M -6 -16 L ${L1} -14 L ${L1} 14 L -6 16 Z`, 'rgba(9,14,34,0.20)', upperShadowG);
    CI(L1, 0, 14, 'rgba(9,14,34,0.20)', upperShadowG);
    const foreShadowG = G({}, armShadowG);
    PA(`M 0 -14 L ${L2} -11 L ${L2} 11 L 0 14 Z`, 'rgba(9,14,34,0.20)', foreShadowG);
    CI(L2, 0, 11, 'rgba(9,14,34,0.20)', foreShadowG);

    // 2. Proportional 2-Bone Top-Down Arm (Upper Arm L1 + Forearm L2 with real elbow joint — 0% rubber stretching!)
    const armG = G({ 'data-qc-bleed': '1' }, root);
    const upperG = G({}, armG);
    CI(0, 0, 17, sleeveCol, upperG);
    const sleeveMainPath = PA(`M 0 -17 L ${L1} -15 L ${L1} 15 L 0 17 Z`, sleeveCol, upperG);
    const sleeveShadePath = PA(`M 0 -17 L ${L1} -15 L ${L1} -5 L 0 -6 Z`, sleeveShade, upperG, { opacity: '0.35' });
    CI(L1, 0, 15, sleeveCol, upperG);

    const foreG = G({}, armG);
    CI(0, 0, 15, sleeveCol, foreG);
    PA(`M 0 -15 L ${L2 - 10} -12.5 L ${L2 - 10} 12.5 L 0 15 Z`, sleeveCol, foreG);
    PA(`M 0 -15 L ${L2 - 10} -12.5 L ${L2 - 10} -4 L 0 -5 Z`, sleeveShade, foreG, { opacity: '0.32' });
    const cuffWrapG = G({ transform: `translate(${L2 - 10}, 0)` }, foreG);
    R(-8, -13.5, 9, 27, sleeveShade, 4, cuffWrapG);
    R(0, -12, 10, 24, '#FDFEFE', 4, cuffWrapG);

    // Sculpted Proportional Top-Down Chibi Hand anchored cleanly at wrist (L2) — 0% stroke!
    const handG = G({ transform: `translate(${L2}, 0)` }, foreG);
    const propBackG = G({}, handG);
    PA('M -3 -11.5 C 5 -13 13.5 -12.5 17 -9 C 21 -4 21 4 17 9 C 13.5 12.5 5 13 -3 11.5 Z', '#FDFEFE', handG);
    R(1, 5, 14.5, 7.5, '#FDFEFE', 3.8, handG, { transform: 'rotate(24 3 9)' });
    [[-9.2, 15.0, 6.2], [-3.0, 17.2, 6.4], [3.2, 15.0, 6.2]].forEach(([fy, fLen, fH]) => {
      R(6.8, fy, fLen, fH, '#FDFEFE', fH * 0.5, handG);
    });
    const propFrontG = G({}, handG);

    // 3. Top-Down Sculpted Shoulders, Left Resting Arm with White Cuff, V-Collar & Proportional Hair Crown
    const bodyG = G({ 'data-is-char': '1', 'data-qc-asset': 'rani_topdown_body' }, root);
    if (!opts.hideBody) {
      EL(4, 14, 102, 48, 'rgba(9,14,34,0.24)', bodyShadowG);
      const lArmG = G({ transform: 'translate(-68, 12) rotate(-14)' }, bodyG);
      PA('M -12.5 8 C -14 -10 -11.5 -26 -9.5 -36 L 10 -36 C 12.5 -26 13.5 -10 12 8 Z', sleeveCol, lArmG);
      PA('M -12.5 8 C -14 -10 -11.5 -26 -9.5 -36 L -2.5 -36 L -4.5 8 Z', sleeveShade, lArmG, { opacity: '0.35' });
      R(-10, -40, 20, 7, sleeveShade, 3.5, lArmG);
      R(-8.5, -46, 17, 7.5, '#FDFEFE', 3.5, lArmG);
      CI(0, -52, 9.5, '#FDFEFE', lArmG);
      R(4, -54, 7, 10, '#FDFEFE', 3.5, lArmG, { transform: 'rotate(22 7.5 -49)' });

      PA('M -82 22 C -86 -14 -64 -38 -36 -40 L 36 -40 C 64 -38 86 -14 82 22 C 76 48 -76 48 -82 22 Z', sleeveCol, bodyG);
      PA('M -82 22 C -86 -14 -64 -38 -36 -40 L -10 -40 L -14 42 C -52 41 -76 33 -82 22 Z', sleeveShade, bodyG, { opacity: '0.45' });
      PA('M -23 -37 C -11 -46 11 -46 23 -37 L 17 -21 C 7 -27 -7 -27 -17 -21 Z', '#FDFEFE', bodyG);
      PA('M -44 -36 L 48 40 L 37 46 L -54 -30 Z', '#0E1329', bodyG);

      const headG = G({ transform: 'translate(0, -14)' }, bodyG);
      EL(0, 6, 52, 44, 'rgba(9,14,34,0.24)', headG);
      PA('M -21 -35 C -10 -44 10 -44 21 -35 L 15 -26 L -15 -26 Z', '#FDFEFE', headG);
      R(-16, -42, 12, 4.5, '#2796A3', 2, headG);
      R(4, -42, 12, 4.5, '#2796A3', 2, headG);
      R(-4, -40.5, 8, 2.8, '#2796A3', 1.4, headG);
      PA('M -46 14 C -51 -25 -29 -42 -4 -37.5 C 0 -35 3 -35 7 -37.5 C 30 -42 51 -25 46 14 C 43 34 25 41 0 41 C -25 41 -43 34 -46 14 Z', '#1F2855', headG);
      PA('M -28 -18 C -10 -28 10 -28 28 -18 C 10 -23 -10 -23 -28 -18 Z', '#2C3B78', headG, { opacity: '0.48' });
      R(-36, -13, 14, 4.2, '#5CE1E6', 2, headG, { transform: 'rotate(-22 -29 -11)' });
      CI(-23, -16, 2.6, '#F4B942', headG);
    }

    return {
      root, bodyShadowG, bodyG, armShadowG, upperShadowG, foreShadowG, armShadowPath, armG, upperG, foreG, sleeveMainPath, sleeveShadePath, cuffWrapG, handG, propBackG, propFrontG,
      L1, L2, shDx, shDy, bendSign, lastSolve: null
    };
  }

  function updateTopDownRakaIK(rig, bx, by, wx, wy, opts = {}) {
    if (!rig) return null;
    // Automatically keep seated shoulder within natural human reach of target wrist (wx, wy) so arm NEVER stretches!
    const rad = ((opts.bodyDeg || 0) * Math.PI) / 180;
    const rawSx = bx + rig.shDx * Math.cos(rad) - rig.shDy * Math.sin(rad);
    const rawSy = by + rig.shDx * Math.sin(rad) + rig.shDy * Math.cos(rad);
    const maxReach = (rig.L1 + rig.L2) * 0.94;
    const rawDist = Math.hypot(wx - rawSx, wy - rawSy);
    let adjBx = bx, adjBy = by;
    if (rawDist > maxReach && !opts.lockBodyPos) {
      const pull = rawDist - maxReach;
      const angToTarget = Math.atan2(wy - rawSy, wx - rawSx);
      adjBx += Math.cos(angToTarget) * pull * 0.65;
      adjBy += Math.sin(angToTarget) * pull * 0.45;
    }

    const bodyRot = opts.bodyDeg || 0;
    const tfBody = `translate(${adjBx.toFixed(1)},${adjBy.toFixed(1)}) rotate(${bodyRot.toFixed(2)})`;
    rig.bodyG.setAttribute('transform', tfBody);
    if (rig.bodyShadowG) rig.bodyShadowG.setAttribute('transform', tfBody);
    const sx = adjBx + rig.shDx * Math.cos(rad) - rig.shDy * Math.sin(rad);
    const sy = adjBy + rig.shDx * Math.sin(rad) + rig.shDy * Math.cos(rad);
    const sol = solveTwoBoneIK(sx, sy, wx, wy, rig.L1, rig.L2, opts.bendSign !== undefined ? opts.bendSign : rig.bendSign);

    rig.upperG.setAttribute('transform', `translate(${sol.sx.toFixed(1)},${sol.sy.toFixed(1)}) rotate(${sol.armDeg.toFixed(2)})`);
    rig.foreG.setAttribute('transform', `translate(${sol.ex.toFixed(1)},${sol.ey.toFixed(1)}) rotate(${sol.foreDeg.toFixed(2)})`);
    if (rig.upperShadowG && rig.foreShadowG) {
      rig.upperShadowG.setAttribute('transform', `translate(${(sol.sx + 5).toFixed(1)},${(sol.sy + 10).toFixed(1)}) rotate(${sol.armDeg.toFixed(2)})`);
      rig.foreShadowG.setAttribute('transform', `translate(${(sol.ex + 5).toFixed(1)},${(sol.ey + 10).toFixed(1)}) rotate(${sol.foreDeg.toFixed(2)})`);
    } else if (rig.armShadowG) {
      rig.armShadowG.setAttribute('transform', `translate(${(sol.sx + 5).toFixed(1)},${(sol.sy + 10).toFixed(1)}) rotate(${sol.armDeg.toFixed(2)})`);
    }

    const handRelDeg = opts.handWorldDeg !== undefined ? (opts.handWorldDeg - sol.foreDeg) : (opts.handRelDeg || -8);
    rig.handG.setAttribute('transform', `translate(${rig.L2.toFixed(1)},0) rotate(${handRelDeg.toFixed(2)})`);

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

  // ============================================================================
  // CANONICAL SCALED SUPPORTING PROPS (Locked to Size Comparison Chart 1:1)
  // 100cm = 303 canonical units (Character height 165cm = 500 canonical units)
  // ============================================================================
  const SCALING_SPECS = {
    unitPerCm: 3.03,
    characterHeightCm: 165,
    characterUnits: 500,
    headUnits: 156,
    neckUnits: 14,
    torsoUnits: 142,
    upperArmL1: 54,
    forearmL2: 48,
    handUnits: 22,
    thighUnits: 86,
    shinUnits: 84,
    footUnits: 20,
    props: {
      magnifier: { name: 'Kaca Pembesar Diagnosa', cm: '21 cm', units: 68 },
      waterCan:  { name: 'Tablet Strategi Akun',   cm: '28 cm', units: 84 },
      bucket:    { name: 'Koper Dokumen B2B',      cm: '28 cm', units: 85 },
      potLarge:  { name: 'Pohon Dekorasi Studio',  cm: '58 cm', units: 175 },
      potSmall:  { name: 'Terminal Data Portabel', cm: '20 cm', units: 62 },
      stake:     { name: 'Suar Peran B2B',         cm: '55 cm', units: 166 },
      folder:    { name: 'Map / Buku Strategi',    cm: '30 cm', units: 90 },
      parcel:    { name: 'Parsel Hadiah',          cm: '28 cm', units: 86 },
      phone:     { name: 'Ponsel Kerja',           cm: '15 cm', units: 46 },
      mug:       { name: 'Cangkir Kopi',           cm: '11 cm', units: 34 },
      shredder:  { name: 'Penghancur Kertas',      cm: '72 cm', units: 218 },
      desk:      { name: 'Meja Kerja Eksekutif',   cm: '75 cm', units: 227 }
    }
  };

  function drawGardenBucket(parent, x, y, sc = 1.0, opts = {}) {
    // Grounded at y=0: Sleek B2B Executive Account Dossier Case / Briefcase (~28x24cm, 0% garden bucket!)
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${sc})` }, parent);
    const bodyCol = opts.color || '#15254E';
    const shadeCol = opts.shade || '#0E1A38';
    const rimCol = opts.rim || '#057A7C';
    EL(0, 3, 28, 5.5, 'rgba(9,14,34,0.28)', g);
    // Top ergonomic leather/metal briefcase handle
    PA('M -12 -42 V -52 C -12 -56 12 -56 12 -52 V -42', 'none', g, { stroke: '#C98A55', 'stroke-width': '4.2', 'stroke-linecap': 'round' });
    // Main executive dossier briefcase body
    R(-26, -42, 52, 42, bodyCol, 7, g);
    R(-26, -42, 16, 42, shadeCol, 6, g, { opacity: '0.52' });
    // Teal anodized top flap trim & brass dual latches
    R(-26, -42, 52, 11, rimCol, 5, g);
    R(-15, -34, 6, 8, '#F4B942', 2, g);
    R(9, -34, 6, 8, '#F4B942', 2, g);
    // Glowing cyan B2B telemetry badge on front face
    R(-12, -20, 24, 9, '#102042', 3, g);
    CI(-6, -15.5, 2.2, '#5CE1E6', g);
    R(-1, -17, 10, 3, '#2EB3C0', 1.5, g);
    return g;
  }

  function drawSeedlingPot(parent, x, y, sc = 1.0, stage = 0) {
    // Grounded at y=0: Portable B2B Telemetry Dock & Signal Pod (~20x18cm, 0% terracotta plant pot!)
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${sc})` }, parent);
    EL(0, 2.5, 18, 4.5, 'rgba(9,14,34,0.26)', g);
    PA('M -17 -26 L 17 -26 L 14 0 C 6 2.5 -6 2.5 -14 0 Z', '#15254E', g);
    PA('M -17 -26 L -4 -26 L -3 1 C -8 1 -12 0.5 -14 0 Z', '#0E1A38', g, { opacity: '0.55' });
    R(-19, -32, 38, 7, '#057A7C', 3.5, g);
    EL(0, -31.5, 14, 3.0, '#5CE1E6', g, { opacity: '0.75' });
    if (global.TC032 && global.TC032.drawMeteranPlant) {
      global.TC032.drawMeteranPlant(g, 0, -32, 0.54, stage, { withMound: false });
    }
    return g;
  }

  function drawPropMagnifier(parent, x, y, sc = 1.0, deg = -24) {
    // Standalone B2B Diagnostic Magnifying Loupe locked to attachMagnifierInHand scale (outer r=32, handle=48)
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${sc}) rotate(${deg})` }, parent);
    CI(0, -68, 36, 'rgba(92,225,230,0.16)', g);
    R(-5.5, 0, 11, 12, '#0E1A38', 4, g);
    R(-5.5, -34, 11, 42, '#15254E', 5, g);
    R(-2.8, -31, 3.2, 36, '#2796A3', 1.6, g);
    R(-8.0, -41, 16, 8, '#F4B942', 2.6, g);
    PA('M 0 -100 A 30 30 0 1 0 0 -40 A 30 30 0 1 0 0 -100 Z M 0 -93 A 23 23 0 1 1 0 -47 A 23 23 0 1 1 0 -93 Z', '#057A7C', g, { 'fill-rule': 'evenodd' });
    PA('M 0 -96.5 A 26.5 26.5 0 1 0 0 -43.5 A 26.5 26.5 0 1 0 0 -96.5 Z M 0 -93 A 23 23 0 1 1 0 -47 A 23 23 0 1 1 0 -93 Z', '#2796A3', g, { 'fill-rule': 'evenodd' });
    CI(0, -70, 23, 'rgba(92,225,230,0.24)', g);
    PA('M -14 -84 Q 3 -94 17 -81 Q 3 -89 -14 -80 Z', '#FFFFFF', g, { opacity: '0.86' });
    return g;
  }

  function drawPropWaterCan(parent, x, y, sc = 1.0) {
    // Grounded at y=0: Sleek B2B Account Strategy Tablet on Brushed Aluminum Stand (~28cm, 0% garden watering can!)
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${sc})` }, parent);
    EL(0, 3, 28, 6, 'rgba(9,14,34,0.28)', g);
    // Brushed metal desk stand base
    PA('M -16 0 L -8 -14 L 8 -14 L 16 0 Z', '#6E8198', g);
    R(-24, -44, 48, 34, '#0E1A38', 6, g);
    R(-21, -41, 42, 28, '#15254E', 4, g);
    R(-17, -37, 34, 6, '#057A7C', 2, g);
    // Mini B2B relationship bar chart on screen
    R(-15, -24, 7, 9, '#2796A3', 1.5, g);
    R(-5, -27, 7, 12, '#2EB3C0', 1.5, g);
    R(5, -29, 7, 14, '#5CE1E6', 1.5, g);
    CI(14, -22, 3.5, '#F4B942', g);
    return g;
  }

  global.TC032 = global.TC032 || {};
  Object.assign(global.TC032, {
    CAST_SPECS,
    SCALING_SPECS,
    drawCharacter,
    setCharDronePitch,
    solveTwoBoneIK,
    drawTopDownRakaIK,
    updateTopDownRakaIK,
    drawGardenBucket,
    drawSeedlingPot,
    drawPropMagnifier,
    drawPropWaterCan
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* ============================================================================
   TC-032 LEVEL 3 · "STUDIO STRATEGI AKUN B2B" — REUSABLE HUD & CONTINUITY MOTIFS
   1. Indikator Sinyal Hubungan B2B (8 levels: U, -3..+3 Telemetry Towers & Beacons)
   2. Zona Batas Kewenangan & Gerbang Eskalasi (dashed teal #2796A3 + open east gate)
   3. Peta Strategi Akun (9-Module Glass Strategy Wall)
   4. Rencana Interaksi 1 Halaman (7-element structured single-page B2B charter)
   5. Agenda Strategi Akun Bumper ("Minggu ke-2 · Fase Pemetaan")
   6. Stepper HUD (top-left x=54, y=44)
   7. Name+Role Capsule (0% stroke, Poppins, 1-3 words)
   ============================================================================ */
(function (global) {
  'use strict';

  const T = global.TC032;
  const { TC032_PALETTE: P, G, R, CI, EL, PA, LN, TX, TXS, sanText } = T;

  // Individual 2.5D B2B Relationship Signal Beacon & Telemetry Spire (0% plant, 0% soil! Supports Eye-Level <-> Bird's-Eye / Drone radar morph!)
  function drawMeteranPlant(parent, x, y, sc = 1.0, stage = 0, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${sc})` }, parent);

    // Architectural Deep Navy & Teal Telemetry Pedestal Base at y=0
    if (opts.withMound !== false) {
      const ringCol = stage === -3 || stage === -2 ? '#D9534F' : (stage === -1 ? '#E2A44B' : (stage === 'U' || stage === 'u' ? '#F4B942' : '#2EB3C0'));
      EL(0, 2, 38, 10, '#0E1A38', g);
      EL(0, 0, 34, 8, '#15254E', g);
      EL(0, -1, 26, 5.5, ringCol, g, { opacity: '0.55' });
    }

    const elevG = G({}, g);
    if (stage === 'U' || stage === 'u') {
      // Unmapped Account Beacon: Pulsing Amber Telemetry Core + Floating "?" Signal Node
      R(-16, -22, 32, 20, '#15254E', 6, elevG);
      R(-12, -18, 24, 12, '#1F2855', 4, elevG);
      CI(0, -12, 4.5, '#F4B942', elevG);
      LN('M 0 -22 L 0 -32', '#F4B942', 2.6, elevG, { 'stroke-dasharray': '3 3' });
      CI(0, -48, 17, '#15254E', elevG, { filter: 'url(#propRimShadow)' });
      CI(0, -48, 14, '#0E1A38', elevG);
      TX(0, -41, '?', 21, '#F4B942', elevG, { weight: 600 });
    } else if (stage === -3) {
      // Critical Resistance (-3): Low Crimson Alert Pylon + Red Warning Cross Beacon
      R(-16, -24, 32, 22, '#3B1525', 6, elevG);
      R(-12, -18, 24, 6, '#D9534F', 3, elevG);
      CI(0, -42, 14, '#D9534F', elevG);
      LN('M -5 -47 L 5 -37 M 5 -47 L -5 -37', '#FFFFFF', 2.8, elevG);
    } else if (stage === -2) {
      // Strong Skepticism (-2): Dual Low Crimson-Amber Warning Bars
      R(-18, -32, 36, 30, '#2A1832', 6, elevG);
      R(-12, -14, 24, 5, '#D9534F', 2.5, elevG);
      R(-12, -24, 16, 5, '#E2A44B', 2.5, elevG);
      CI(0, -44, 9, '#D9534F', elevG);
    } else if (stage === -1) {
      // Passive / Hesitant (-1): Amber Signal Column
      R(-18, -38, 36, 36, '#1A2648', 6, elevG);
      R(-11, -16, 22, 6, '#E2A44B', 3, elevG);
      R(-11, -28, 18, 6, '#F4B942', 3, elevG);
      CI(0, -48, 9, '#E2A44B', elevG);
    } else if (stage === 0) {
      // Neutral Baseline (0): Balanced Slate-Cyan Telemetry Pod + 1 Signal Arc
      R(-18, -42, 36, 40, '#15254E', 7, elevG);
      R(-18, -42, 36, 6, '#2796A3', 3, elevG);
      R(-11, -26, 22, 7, '#8FA4BC', 3.5, elevG);
      R(-11, -15, 22, 7, '#5CE1E6', 3.5, elevG, { opacity: '0.65' });
      CI(0, -54, 10, '#8FA4BC', elevG);
      CI(0, -54, 4.5, '#FDFEFE', elevG);
    } else if (stage === 1) {
      // Open / Receptive (+1): Ascending 2-Tier Teal-Cyan Signal Tower + Glowing Wave Arc
      R(-20, -58, 40, 56, '#15254E', 8, elevG);
      R(-20, -58, 40, 7, '#2EB3C0', 3.5, elevG);
      R(-13, -18, 26, 7, '#057A7C', 3.5, elevG);
      R(-13, -31, 26, 7, '#2EB3C0', 3.5, elevG);
      R(-13, -44, 26, 7, '#5CE1E6', 3.5, elevG);
      PA('M -16 -68 Q 0 -80 16 -68', 'none', elevG, { stroke: '#5CE1E6', 'stroke-width': '3.2', 'stroke-linecap': 'round' });
      CI(0, -68, 8, '#2EB3C0', elevG);
    } else if (stage === 2) {
      // Active Supporter (+2): 3-Tier Luminous Teal-Cyan Spire + Dual Signal Arcs & Gold Core
      R(-22, -74, 44, 72, '#15254E', 9, elevG);
      R(-22, -74, 44, 8, '#5CE1E6', 4, elevG);
      R(-14, -18, 28, 8, '#057A7C', 4, elevG);
      R(-14, -32, 28, 8, '#2796A3', 4, elevG);
      R(-14, -46, 28, 8, '#2EB3C0', 4, elevG);
      R(-14, -60, 28, 8, '#5CE1E6', 4, elevG);
      PA('M -18 -84 Q 0 -98 18 -84', 'none', elevG, { stroke: '#5CE1E6', 'stroke-width': '3.4', 'stroke-linecap': 'round' });
      PA('M -26 -92 Q 0 -110 26 -92', 'none', elevG, { stroke: '#F4B942', 'stroke-width': '2.8', 'stroke-linecap': 'round' });
      CI(0, -84, 10, '#5CE1E6', elevG);
      CI(0, -84, 4.5, '#F4B942', elevG);
    } else if (stage === 3) {
      // Strategic Partner / Champion (+3): Full 4-Tier Executive Spire + Golden Crown Node & Signal Aura
      CI(0, -78, 34, 'rgba(92,225,230,0.22)', elevG);
      R(-24, -86, 48, 84, '#0E1A38', 10, elevG);
      R(-24, -86, 48, 9, '#F4B942', 4.5, elevG);
      R(-16, -20, 32, 8, '#057A7C', 4, elevG);
      R(-16, -35, 32, 8, '#2796A3', 4, elevG);
      R(-16, -50, 32, 8, '#2EB3C0', 4, elevG);
      R(-16, -65, 32, 8, '#5CE1E6', 4, elevG);
      CI(0, -100, 14, '#F4B942', elevG);
      CI(0, -100, 6.5, '#FDFEFE', elevG);
      PA('M -24 -108 Q 0 -126 24 -108', 'none', elevG, { stroke: '#5CE1E6', 'stroke-width': '3.5', 'stroke-linecap': 'round' });
    }

    // Bird's-Eye / Drone View Overhead Concentric B2B Radar Ring Rosette (fades in as uDrone -> 1.0)
    const droneG = G({ opacity: '0' }, g);
    EL(0, -8, 36, 22, '#0E1A38', droneG, { opacity: '0.78' });
    if (stage === 'U' || stage === 'u') {
      CI(0, -10, 15, '#15254E', droneG);
      CI(0, -10, 9, '#F4B942', droneG);
    } else if (stage <= -1) {
      CI(0, -10, 18, '#3B1525', droneG);
      CI(0, -10, 10, stage === -1 ? '#E2A44B' : '#D9534F', droneG);
    } else if (stage === 0) {
      CI(0, -12, 20, '#15254E', droneG);
      CI(0, -12, 12, '#8FA4BC', droneG);
      CI(0, -12, 5, '#FDFEFE', droneG);
    } else if (stage === 1) {
      CI(0, -14, 24, '#057A7C', droneG);
      CI(0, -14, 15, '#2EB3C0', droneG);
      CI(0, -14, 7, '#5CE1E6', droneG);
    } else if (stage >= 2) {
      CI(0, -16, 28, '#057A7C', droneG);
      CI(0, -16, 20, '#2EB3C0', droneG);
      CI(0, -16, 12, '#5CE1E6', droneG);
      CI(0, -16, 6, '#F4B942', droneG);
    }

    g.setDronePitch = function (rawU) {
      const u = T.clamp01(Number(rawU) || 0);
      const elevScY = T.lerp(1.00, 0.46, u);
      elevG.setAttribute('transform', `scale(1, ${elevScY.toFixed(3)})`);
      droneG.setAttribute('opacity', (u * 0.94).toFixed(2));
      const dSc = T.lerp(0.65, 1.16, u);
      droneG.setAttribute('transform', `translate(0, ${(-6 * u).toFixed(1)}) scale(${dSc.toFixed(3)})`);
    };

    return g;
  }

  // HUD Motif 1: Full Meteran Sinyal Hubungan B2B (8 stages: U, -3..+3)
  function drawMeteranHubungan(parent, x, y, opts = {}) {
    const w = opts.w || 1120;
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    const stages = [
      { id: 'U',  lbl: 'U',  sub: 'Belum Kenal', col: '#F4B942', txt: '#0E1329' },
      { id: -3,   lbl: '-3', sub: 'Menolak',     col: '#D9534F', txt: '#FFFFFF' },
      { id: -2,   lbl: '-2', sub: 'Ragu',        col: '#D9534F', txt: '#FFFFFF' },
      { id: -1,   lbl: '-1', sub: 'Pasif',       col: '#E2A44B', txt: '#0E1329' },
      { id: 0,    lbl: '0',  sub: 'Netral',      col: '#8FA4BC', txt: '#0E1329' },
      { id: 1,    lbl: '+1', sub: 'Terbuka',     col: '#2EB3C0', txt: '#0E1329' },
      { id: 2,    lbl: '+2', sub: 'Pendukung',   col: '#2796A3', txt: '#FFFFFF' },
      { id: 3,    lbl: '+3', sub: 'Strategis',   col: '#057A7C', txt: '#FFFFFF' }
    ];

    // Continuous Deep Navy & Teal B2B Telemetry Console Track (0% brown soil!)
    const trackW = w - 80;
    R(-trackW / 2, 0, trackW, 38, '#0E1A38', 12, g);
    R(-trackW / 2, 0, trackW, 10, '#057A7C', 5, g);

    // Gradient progression track bar below console
    LN(`M ${-trackW / 2 + 40} 66 L ${trackW / 2 - 40} 66`, '#2796A3', 4, g);

    const step = trackW / stages.length;
    stages.forEach((st, idx) => {
      const cx = -trackW / 2 + step * (idx + 0.5);
      drawMeteranPlant(g, cx, 2, 1.0, st.id, { withMound: true });
      // Score badge
      R(cx - 26, 48, 52, 32, st.col, 16, g);
      TX(cx, 69, st.lbl, 15.5, st.txt, g, { weight: 600 });
      TX(cx, 102, st.sub, 12.5, '#EBF3F5', g, { weight: 500, 'letter-spacing': '0.032em' });
    });

    return g;
  }

  // HUD Motif 2: Zona Batas Kewenangan & Gerbang Eskalasi B2B
  function drawPagarKewenangan(parent, x, y, w = 440, h = 220, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    const hw = w / 2, hh = h / 2;

    // Zone interior
    R(-hw, -hh, w, h, 'rgba(5,122,124,0.18)', 18, g);

    // Dashed Teal Boundary (Zona Batas Kewenangan #2796A3) with open Escalation Gate on East (right)
    const gateHalf = 38;
    const fencePath =
      `M ${hw} ${-gateHalf} V ${-hh} H ${-hw} V ${hh} H ${hw} V ${gateHalf}`;
    LN(fencePath, '#2796A3', 5.5, g, { 'stroke-dasharray': '14 10' });
    LN(fencePath, '#5CE1E6', 2.0, g, { 'stroke-dasharray': '14 10', opacity: '0.75' });

    // Corner telemetry pylons
    [[-hw, -hh], [hw, -hh], [-hw, hh], [hw, hh]].forEach(([px, py]) => {
      R(px - 6, py - 10, 12, 20, '#057A7C', 4, g);
      R(px - 6, py - 10, 12, 5, '#5CE1E6', 2, g);
    });

    // East Escalation Gate Pylons + Open Swing Leaves + Conduit Nodes Outward
    R(hw - 8, -gateHalf - 12, 16, 20, '#F4B942', 4, g);
    R(hw - 8, gateHalf - 8, 16, 20, '#F4B942', 4, g);
    PA(`M ${hw} ${-gateHalf} L ${hw + 34} ${-gateHalf - 16} L ${hw + 34} ${-gateHalf + 4} L ${hw} ${-gateHalf + 12} Z`, '#2796A3', g);
    PA(`M ${hw} ${gateHalf} L ${hw + 34} ${gateHalf + 16} L ${hw + 34} ${gateHalf - 4} L ${hw} ${gateHalf - 12} Z`, '#2796A3', g);

    [hw + 52, hw + 92, hw + 132].forEach((sx, si) => {
      EL(sx, (si % 2 ? 7 : -7), 14, 9, '#5CE1E6', g, { opacity: '0.65' });
    });

    // Concise 1-3 word labels inside / gate / outside
    R(-110, -24, 180, 48, '#057A7C', 14, g);
    TX(-20, -2, 'Dalam Kewenangan', 13.5, '#FFFFFF', g, { weight: 600 });
    TX(-20, 16, 'Eksekusi Mandiri', 11.5, '#EBF3F5', g, { weight: 400 });

    R(hw + 16, -24, 134, 48, '#15254E', 14, g);
    TX(hw + 83, -2, 'Eskalasi', 14, '#F4B942', g, { weight: 600 });
    TX(hw + 83, 16, 'Ke Nadia', 11.5, '#EBF3F5', g, { weight: 400 });

    return g;
  }

  // HUD Motif 3: Peta Strategi Akun B2B (9-Module Glass Strategy Wall — replaces old brown corkboard!)
  function drawPapanMusim(parent, x, y, w = 440, h = 300, filledCount = 3, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    const hw = w / 2, hh = h / 2;

    // Outer anodized Deep Navy & Teal glass wall frame (0% brown wood corkboard!)
    R(-hw, -hh, w, h, '#0E1A38', 16, g, { filter: opts.noShadow ? null : 'url(#propRimShadow)' });
    R(-hw + 4, -hh + 4, w - 8, h - 8, '#057A7C', 14, g, { opacity: '0.55' });
    R(-hw + 12, -hh + 12, w - 24, h - 24, 'url(#tcCorkPat)', 10, g);

    // Top title bar
    R(-132, -hh - 14, 264, 28, '#15254E', 14, g);
    TX(0, -hh + 5, opts.title || 'Peta Strategi Akun', 13, '#5CE1E6', g, { weight: 600 });

    // 3x3 grid of 9 B2B Strategy Modules
    const cols = 3, rows = 3;
    const padX = 26, padY = 26;
    const gapX = 14, gapY = 12;
    const slotW = (w - padX * 2 - gapX * (cols - 1)) / cols;
    const slotH = (h - padY * 2 - gapY * (rows - 1)) / rows;
    const cardAccents = ['#057A7C', '#2796A3', '#2EB3C0', '#5CE1E6', '#057A7C', '#2796A3', '#F4B942', '#E2A44B', '#2EB3C0'];
    const cardNames = ['KB1 V1', 'KB1 V2', 'KB1 V3', 'KB2 V1', 'KB2 V2', 'KB2 V3', 'KB3 V1', 'KB3 V2', 'KB3 V3'];

    for (let i = 0; i < 9; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      const sx = -hw + padX + c * (slotW + gapX);
      const sy = -hh + padY + r * (slotH + gapY);

      if (i < filledCount) {
        // Docked completed B2B Strategy Module Card
        R(sx, sy, slotW, slotH, '#FDFEFE', 8, g, { filter: 'url(#propRimShadow)' });
        R(sx, sy, slotW, 22, cardAccents[i], 7, g);
        R(sx, sy + 12, slotW, 10, cardAccents[i], 0, g);
        TX(sx + slotW / 2, sy + 16.5, cardNames[i], 9.5, '#FFFFFF', g, { weight: 600 });
        // Mini telemetry bars inside module
        R(sx + 10, sy + 30, slotW - 20, 4.5, '#D4E4F2', 2, g);
        R(sx + 10, sy + 40, slotW - 34, 4.5, '#D4E4F2', 2, g);
        R(sx + 10, sy + 50, slotW - 26, 4.5, cardAccents[i], 2, g, { opacity: '0.75' });
        // Cyan LED lock node at top border
        CI(sx + slotW / 2, sy - 1, 5.0, '#5CE1E6', g);
        CI(sx + slotW / 2, sy - 1, 2.2, '#FFFFFF', g);
      } else {
        // Illuminated glass docking slot
        R(sx, sy, slotW, slotH, 'rgba(235,243,245,0.08)', 8, g, {
          stroke: 'rgba(92,225,230,0.34)',
          'stroke-width': '1.8',
          'stroke-dasharray': '5 4'
        });
        TX(sx + slotW / 2, sy + slotH / 2 + 5, String(i + 1), 13, 'rgba(92,225,230,0.65)', g, { weight: 600 });
      }
    }
    return g;
  }

  // HUD Motif 4: Kartu 1 Halaman (7-row structured B2B interaction charter)
  function drawKartuSatuHalaman(parent, x, y, sc = 1.0, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)}) scale(${sc})` }, parent);
    const w = 310, h = 400;
    const hw = w / 2, hh = h / 2;

    R(-hw, -hh, w, h, '#FDFEFE', 16, g, { filter: 'url(#cardShadow)' });
    R(-hw, -hh, w, 50, '#057A7C', 16, g);
    R(-hw, -hh + 28, w, 22, '#057A7C', 0, g);
    CI(-hw + 26, -hh + 25, 8, '#F4B942', g);
    TX(8, -hh + 31, opts.title || 'Rencana 1 Halaman', 15, '#FFFFFF', g, { weight: 600 });

    const rows = [
      { n: '1', k: 'Pihak & Peran',    v: 'Darma · Joko',    col: '#1F2855' },
      { n: '2', k: 'Skor & Target',    v: '0 → +1',          col: '#057A7C' },
      { n: '3', k: 'Pesan Utama',      v: 'Nilai Terukur',   col: '#2796A3' },
      { n: '4', k: 'Saluran',          v: 'Tatap Muka',      col: '#1F2855' },
      { n: '5', k: 'Penanggung Jawab', v: 'Rani · Nadia',    col: '#057A7C' },
      { n: '6', k: 'Bukti Berhasil',   v: 'Balas & Hadir',   col: '#2EB3C0' },
      { n: '7', k: 'Jadwal Tinjauan',  v: 'Tiap 2 Pekan',    col: '#F4B942' }
    ];

    rows.forEach((rw, idx) => {
      const ry = -hh + 64 + idx * 46;
      R(-hw + 16, ry, w - 32, 38, '#EBF3F5', 9, g);
      CI(-hw + 34, ry + 19, 11, rw.col, g);
      TX(-hw + 34, ry + 23.5, rw.n, 11.5, rw.col === '#F4B942' || rw.col === '#2EB3C0' ? '#0E1329' : '#FFFFFF', g, { weight: 600 });
      TXS(-hw + 54, ry + 23.5, rw.k, 12.5, '#15254E', g, { weight: 600 });
      TX(hw - 26, ry + 23, rw.v, 11, '#057A7C', g, { anchor: 'end', weight: 500 });
    });

    return g;
  }

  // HUD Motif 5: Agenda Strategi Akun B2B Bumper ("Minggu ke-2 · Fase Pemetaan")
  function drawKalenderMusimBumper(parent, x, y, weekText = 'Minggu ke-2', seasonText = 'Fase Pemetaan', opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    const w = opts.w || 430, h = opts.h || 176;
    const hw = w / 2, hh = h / 2;

    const cleanSeason = String(seasonText || '').replace(/Musim Tanam/i, 'Fase Pemetaan');

    // Card base
    R(-hw, -hh, w, h, '#FDFEFE', 20, g, { filter: 'url(#cardShadow)' });
    // Top Deep Navy & Teal header band
    R(-hw, -hh, w, 42, '#15254E', 20, g);
    R(-hw, -hh + 22, w, 20, '#15254E', 0, g);
    R(-hw, -hh + 38, w, 4, '#2EB3C0', 0, g);
    // Gold calendar binding rings
    [-hw + 54, -hw + 114, hw - 114, hw - 54].forEach((rx) => {
      R(rx - 5, -hh - 8, 10, 18, '#F4B942', 5, g);
    });

    TX(0, -hh + 27, 'AGENDA STRATEGI AKUN B2B', 13, '#5CE1E6', g, { weight: 600, 'letter-spacing': '0.065em' });

    // B2B Network Node Emblem on left (0% botanical leaf!)
    const compact = w < 380;
    const nodeBg = G({ transform: `translate(${-hw + (compact ? 38 : 54)}, ${compact ? 18 : 24}) scale(${compact ? 0.80 : 1})` }, g);
    CI(0, 0, 26, '#EBF3F5', nodeBg);
    LN('M -10 8 L 0 -10 L 11 8 Z', '#057A7C', 2.4, nodeBg);
    CI(0, -10, 5.5, '#057A7C', nodeBg);
    CI(-10, 8, 5, '#2EB3C0', nodeBg);
    CI(11, 8, 5, '#F4B942', nodeBg);

    // Main bumper text auto-fitted cleanly inside card width
    const fullStr = sanText(`${weekText} · ${cleanSeason}`);
    const availW = w - (compact ? 92 : 124);
    const mainSz = Math.min(compact ? 16.5 : 21, Math.floor(availW / (fullStr.length * 0.56)));
    const textX = compact ? 22 : 26;
    TX(textX, compact ? 12 : 14, fullStr, mainSz, '#15254E', g, { weight: 600, 'letter-spacing': '0.028em' });
    TX(textX, compact ? 38 : 46, 'Studio Strategi Hubungan B2B', compact ? 11.5 : 13.5, '#057A7C', g, { weight: 500 });

    return g;
  }

  // HUD Motif 6: Top-Left Stepper HUD (x=54, y=44)
  function drawStepperHud(parent, x = 54, y = 44, activeStep = 1, doneThrough = 0, totalSteps = 6, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    const pillW = 36 + totalSteps * 30;
    R(0, 0, pillW, 46, '#15254E', 23, g, { opacity: '0.94', filter: 'url(#propRimShadow)' });

    for (let i = 1; i <= totalSteps; i++) {
      const cx = 24 + (i - 1) * 30;
      const cy = 23;
      if (i < totalSteps) {
        R(cx + 9, cy - 1.5, 12, 3, i <= doneThrough ? '#2EB3C0' : '#2B4073', 1.5, g);
      }
      const isDone = i <= doneThrough;
      const isActive = i === activeStep;
      const bg = isDone ? '#2EB3C0' : (isActive ? '#F4B942' : '#2A4073');
      const fg = (isDone || isActive) ? '#0E1329' : '#FDFEFE';
      if (isActive) CI(cx, cy, 15, 'rgba(244,185,66,0.28)', g);
      CI(cx, cy, 11.5, bg, g);
      TX(cx, cy + 4.5, String(i), 12.5, fg, g, { weight: 600 });
    }

    if (opts.subtitle) {
      if (opts.subtitleInline) {
        TXS(pillW + 16, 28, sanText(opts.subtitle), 13.5, '#F4B942', g, { weight: 600 });
      } else {
        TXS(14, 65, sanText(opts.subtitle), 12.5, '#F4B942', g, { weight: 600 });
      }
    }
    return g;
  }

  // Name + Role Capsule ABOVE Character (0% stroke, Poppins, 1-3 words per line)
  function drawNameRoleCapsule(parent, x, y, name, role, opts = {}) {
    const w = opts.w || 200;
    const h = opts.h || 58;
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(y)})` }, parent);
    R(-w / 2, -h / 2, w, h, opts.bg || '#15254E', 14, g, { filter: 'url(#propRimShadow)' });
    R(-w / 2, -h / 2, w, 5, opts.accent || '#5CE1E6', 2.5, g);
    TX(0, -4, sanText(name), 15.5, '#FDFEFE', g, { weight: 600, 'letter-spacing': '0.040em' });
    TX(0, 17, sanText(role), 12.0, opts.roleColor || '#5CE1E6', g, { weight: 500, 'letter-spacing': '0.034em' });
    return g;
  }

  global.TC032 = global.TC032 || {};
  Object.assign(global.TC032, {
    drawMeteranPlant,
    drawMeteranHubungan,
    drawPagarKewenangan,
    drawPapanMusim,
    drawKartuSatuHalaman,
    drawKalenderMusimBumper,
    drawStepperHud,
    drawNameRoleCapsule
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* ============================================================================
   TC-032 LEVEL 3 · "STUDIO STRATEGI AKUN B2B" — REUSABLE SET BUILDERS (SET A, B, C)
   - Set A: Studio Strategi Akun B2B (Cool Mist Daylight #EBF3F5..#F3F8FA + Deep Navy #15254E + Glass Strategy Wall)
   - Set B: Kompleks Operasional & Gudang Pintar PT Mitra Logistik (Unified Multi-Zone Enterprise Cutaway)
   - Set C: Hall Peta Ekosistem Buying Center & Radar Strategi Hubungan B2B (Non-Isometric Eye-Level <-> Bird's-Eye/Drone View)
   All set geometry keeps bottom zone y=850..1080 clear of important content!
   ============================================================================ */
(function (global) {
  'use strict';

  const T = global.TC032;
  const {
    TC032_PALETTE: P,
    SEASON_LIGHTING,
    clamp01, lerp, easeInOutCubic,
    G, R, CI, EL, PA, LN, TX, TXS,
    applySeasonLighting,
    drawCharacter,
    drawMeteranPlant,
    addTagPill
  } = T;

  // Helper: Draw Flat-2D Workstation Desk (open knee-well)
  function drawOfficeDesk(parent, x, floorY, w = 340, h = 132, opts = {}) {
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(floorY - h)})` }, parent);
    const hw = w / 2;
    const topCol = opts.topCol || '#C98A55';
    const bodyCol = opts.bodyCol || '#1B2D54';
    const legCol = opts.legCol || '#526885';

    // Directional shadow if requested
    if (opts.shadow === 'long_east') {
      PA(`M ${-hw + 20} ${h} L ${hw + 150} ${h} L ${hw + 195} ${h + 26} L ${-hw + 55} ${h + 26} Z`, 'rgba(9,14,34,0.34)', g);
    } else if (opts.shadow === 'short') {
      EL(0, h + 4, hw * 0.92, 9, 'rgba(9,14,34,0.38)', g);
    } else {
      PA(`M ${-hw - 28} ${h + 6} L ${hw + 10} ${h} L ${hw - 10} ${h + 18} L ${-hw - 42} ${h + 18} Z`, 'rgba(9,14,34,0.28)', g);
    }

    R(-hw + 16, 18, 16, h - 18, legCol, 4, g);
    R(hw - 32, 18, 16, h - 18, legCol, 4, g);
    R(-hw + 28, 22, w - 56, 48, bodyCol, 8, g);
    R(-hw, 0, w, 20, topCol, 8, g);
    R(-hw + 8, 3, w - 16, 4.5, 'rgba(255,255,255,0.22)', 2, g);
    if (opts.rimColor) {
      R(-hw + 4, 0, w - 8, 2.5, opts.rimColor, 1.2, g, { opacity: '0.65' });
    }
    return { g, topY: floorY - h };
  }

  function drawPlantPot(parent, x, floorY, sc = 1.0, leafCol = '#2EB3C0', shadeCol = '#057A7C') {
    // Sleek Architectural B2B Studio Telemetry & Acoustic Totem Column (replaces old garden plant pot!)
    const g = G({ transform: `translate(${Math.round(x)},${Math.round(floorY)}) scale(${sc})` }, parent);
    EL(0, 3, 34, 8, 'rgba(9,14,34,0.28)', g);
    PA('M -22 -48 L 22 -48 L 18 0 C 8 4 -8 4 -18 0 Z', '#15254E', g);
    R(-25, -54, 50, 8, '#057A7C', 4, g);
    // Vertical brushed navy-teal telemetry spire + glowing cyan signal rings
    R(-12, -132, 24, 78, '#0E1A38', 8, g);
    R(-7, -124, 14, 10, leafCol, 3, g);
    R(-7, -106, 14, 10, shadeCol, 3, g);
    R(-7, -88, 14, 10, '#5CE1E6', 3, g);
    CI(0, -144, 12, shadeCol, g);
    CI(0, -144, 5.5, '#5CE1E6', g);
    return g;
  }

  // ============================================================================
  // SET A — STUDIO STRATEGI AKUN B2B (Daylight Panoramic Account Command Studio)
  // Cool Mist Daylight (#EBF3F5 -> #F3F8FA) upper walls + Deep Navy (#15254E) wainscoting
  // North: Panoramic Corporate Skyline Window | West: Peta Strategi Akun (9-Module Glass Wall)
  // East: Ruang Strategi Nadia (Glass War-Room Pod) | Center-West: Rani's L-Shaped Executive Workstation
  // ============================================================================
  function buildSetA(stage, season = 'KB1', opts = {}) {
    const L = SEASON_LIGHTING[season] || SEASON_LIGHTING.KB1;
    const { bgFar, bgMid, hero } = stage;
    const backHorizonY = 665;
    const frontFloorEdge = 795;

    // 1. Exterior B2B Corporate Skyline behind North Panoramic Glass Wall (bgFar)
    R(0, 0, 1920, 1080, '#15254E', 0, bgFar);
    const skyGrad = season === 'KB1' ? 'url(#tcSkyKB1)' : (season === 'KB2' ? 'url(#tcSkyKB2)' : 'url(#tcSkyKB3)');
    R(360, 85, 1040, 490, skyGrad, 0, bgFar);

    // Distant Modern Enterprise Towers & Skybridge Silhouettes
    const skyBld = [
      [405, 200, 78, 330], [496, 155, 92, 375], [600, 225, 72, 305],
      [684, 140, 98, 390], [794, 190, 86, 340], [892, 150, 102, 380],
      [1006, 215, 82, 315], [1102, 165, 94, 365], [1210, 200, 88, 330], [1308, 230, 74, 300]
    ];
    // Corporate skybridge connecting towers
    R(496, 250, 286, 14, '#057A7C', 0, bgFar, { opacity: '0.52' });
    R(892, 235, 304, 14, '#2796A3', 0, bgFar, { opacity: '0.48' });
    skyBld.forEach(([bx, by, bw, bh], bi) => {
      const bCol = season === 'KB3' ? (bi % 2 ? '#1F2855' : '#27466E') : (bi % 2 ? '#15254E' : '#1E3A63');
      R(bx, by, bw, bh, bCol, 6, bgFar, { opacity: '0.82' });
      R(bx, by, bw, 8, bi % 2 ? '#2EB3C0' : '#057A7C', 3, bgFar, { opacity: '0.75' });
      for (let wy = by + 20; wy < 465; wy += 24) {
        R(bx + 12, wy, bw - 24, 8, season === 'KB3' ? '#F4B942' : '#5CE1E6', 2, bgFar, { opacity: season === 'KB3' ? '0.38' : '0.26' });
      }
    });

    // Sleek B2B Corporate Plaza & Reflective Cyan Water Terrace along lower window sill (0% park bushes!)
    R(360, 472, 1040, 68, '#0E1A38', 0, bgFar, { opacity: '0.90' });
    R(360, 472, 1040, 10, '#2EB3C0', 0, bgFar, { opacity: '0.68' });
    [450, 620, 790, 960, 1130, 1290].forEach((px) => {
      R(px - 28, 488, 56, 26, '#15254E', 6, bgFar);
      R(px - 20, 494, 40, 4, '#5CE1E6', 2, bgFar, { opacity: '0.65' });
    });

    // 2. Studio Strategi Akun Architectural Shell (Cool Mist Daylight Upper Walls + Deep Navy Wainscoting)
    // Back North Wall surrounding panoramic window
    R(380, 0, 1000, 98, '#EBF3F5', 0, bgMid);
    R(380, 520, 1000, backHorizonY - 520, '#15254E', 0, bgMid);
    R(380, 520, 1000, 8, '#057A7C', 0, bgMid);
    // Anodized Deep Navy window frame mullions across North Wall
    R(380, 96, 1000, 14, '#0E1A38', 0, bgMid);
    R(380, 514, 1000, 16, '#0E1A38', 0, bgMid);
    [388, 635, 880, 1125, 1368].forEach((mx) => {
      R(mx - 7, 96, 14, 430, '#0E1A38', 2, bgMid);
    });
    // Subtle daylight glass reflection streaks
    PA('M 450 112 L 540 112 L 420 512 L 392 512 Z', '#FFFFFF', bgMid, { opacity: '0.14' });
    PA('M 940 112 L 1060 112 L 900 512 L 780 512 Z', '#FFFFFF', bgMid, { opacity: '0.11' });

    // Overhead acoustic ceiling soffit + linear architectural LED light strips
    PA('M 0 0 L 1920 0 L 1380 86 L 380 86 Z', '#0E1A38', bgMid);
    [540, 880, 1220].forEach((lx) => {
      R(lx - 95, 28, 190, 12, '#5CE1E6', 6, bgMid, { opacity: season === 'KB2' ? '0.85' : '0.48' });
      R(lx - 85, 31, 170, 6, '#FDFEFE', 3, bgMid, { opacity: '0.75' });
    });

    // West Wall (Left Perspective Wall: Cool Mist Daylight #EBF3F5 upper + Deep Navy #15254E lower wainscoting)
    PA(`M 0 0 L 385 86 L 385 ${backHorizonY} L 0 ${frontFloorEdge} Z`, '#EBF3F5', bgMid);
    PA(`M 0 565 L 385 520 L 385 ${backHorizonY} L 0 ${frontFloorEdge} Z`, '#15254E', bgMid);
    LN('M 0 565 L 385 520', '#2EB3C0', 4, bgMid);
    PA(`M 0 ${frontFloorEdge} L 385 ${backHorizonY} L 385 ${backHorizonY - 22} L 0 ${frontFloorEdge - 28} Z`, '#0E1A38', bgMid);

    // East Wall (Right Perspective Wall: Cool Mist Daylight #E5EEF6 upper + Deep Navy #15254E lower wainscoting)
    PA(`M 1375 86 L 1920 0 L 1920 ${frontFloorEdge} L 1375 ${backHorizonY} Z`, '#E5EEF6', bgMid);
    PA(`M 1375 520 L 1920 565 L 1920 ${frontFloorEdge} L 1375 ${backHorizonY} Z`, '#15254E', bgMid);
    LN('M 1375 520 L 1920 565', '#2EB3C0', 4, bgMid);
    PA(`M 1375 ${backHorizonY} L 1920 ${frontFloorEdge} L 1920 ${frontFloorEdge - 28} L 1375 ${backHorizonY - 22} Z`, '#0E1A38', bgMid);

    // Light Slate-Terrazzo Studio Floor Plane extending cleanly across y = 665..1080 (bottom zone 850..1080 stays open floor!)
    const floorFill = season === 'KB1' ? 'url(#tcFloorKB1)' : (season === 'KB2' ? 'url(#tcFloorKB2)' : 'url(#tcFloorKB3)');
    PA(`M 0 ${frontFloorEdge} L 385 ${backHorizonY} L 1375 ${backHorizonY} L 1920 ${frontFloorEdge} L 1920 1080 L 0 1080 Z`, floorFill, bgMid);
    // Subtle perspective architectural floor grid seams
    [480, 680, 880, 1080, 1280].forEach((fx) => {
      const bx = 960 + (fx - 960) * 1.48;
      LN(`M ${fx} ${backHorizonY} L ${bx} 1080`, 'rgba(21,37,78,0.10)', 2, bgMid);
    });
    // Deep Navy & Cyan Executive Area Rug under Rani's Workstation (cleanly above y=835!)
    PA('M 480 822 L 560 726 L 1060 726 L 1140 822 Z', '#15254E', bgMid, { opacity: '0.90' });
    PA('M 495 816 L 568 733 L 1052 733 L 1125 816 Z', 'none', bgMid, { stroke: '#2EB3C0', 'stroke-width': '2.5', opacity: '0.65' });

    // 3. WEST WALL: Peta Strategi Akun B2B (9-Module Glass Strategy Wall in 2.5D perspective — 0% brown corkboard!)
    {
      const pmG = G({}, bgMid);
      // Perspective anodized navy-teal glass frame on left wall: x = 38..336, top y = 170..218, bot y = 550..505
      PA('M 38 170 L 336 218 L 336 510 L 38 560 Z', '#0E1A38', pmG, { filter: 'url(#propRimShadow)' });
      PA('M 44 176 L 330 222 L 330 504 L 44 552 Z', '#057A7C', pmG, { opacity: '0.65' });
      PA('M 52 186 L 322 229 L 322 496 L 52 541 Z', 'url(#tcCorkPat)', pmG);
      // Header plate: Peta Strategi Akun
      PA('M 102 162 L 270 189 L 270 217 L 102 190 Z', '#15254E', pmG);
      TX(186, 193, 'Peta Strategi Akun', 12.5, '#5CE1E6', pmG, { weight: 600 });

      const filledCards = opts.papanFilled !== undefined ? opts.papanFilled : (season === 'KB1' ? 1 : (season === 'KB2' ? 5 : 8));
      const cardCols = ['#057A7C', '#2796A3', '#2EB3C0', '#5CE1E6', '#057A7C', '#2796A3', '#F4B942', '#E2A44B', '#2EB3C0'];
      for (let idx = 0; idx < 9; idx++) {
        const c = idx % 3;
        const r = Math.floor(idx / 3);
        const u0 = 0.08 + c * 0.30, u1 = u0 + 0.25;
        const v0 = 0.10 + r * 0.29, v1 = v0 + 0.23;
        const pt = (u, v) => {
          const px = 52 + (322 - 52) * u;
          const topY = 186 + (229 - 186) * u;
          const botY = 541 + (496 - 541) * u;
          return [px, topY + (botY - topY) * v];
        };
        const p00 = pt(u0, v0), p10 = pt(u1, v0), p11 = pt(u1, v1), p01 = pt(u0, v1);
        const pStr = `M ${p00[0].toFixed(1)} ${p00[1].toFixed(1)} L ${p10[0].toFixed(1)} ${p10[1].toFixed(1)} L ${p11[0].toFixed(1)} ${p11[1].toFixed(1)} L ${p01[0].toFixed(1)} ${p01[1].toFixed(1)} Z`;
        if (idx < filledCards) {
          PA(pStr, '#FDFEFE', pmG);
          const pTop = pt(u0, v0 + 0.06), pTopR = pt(u1, v0 + 0.06);
          PA(`M ${p00[0].toFixed(1)} ${p00[1].toFixed(1)} L ${p10[0].toFixed(1)} ${p10[1].toFixed(1)} L ${pTopR[0].toFixed(1)} ${pTopR[1].toFixed(1)} L ${pTop[0].toFixed(1)} ${pTop[1].toFixed(1)} Z`, cardCols[idx], pmG);
          const pinP = pt((u0 + u1) / 2, v0 + 0.015);
          CI(pinP[0], pinP[1], 4.2, '#5CE1E6', pmG);
        } else {
          PA(pStr, 'rgba(92,225,230,0.08)', pmG, { stroke: 'rgba(92,225,230,0.38)', 'stroke-width': '1.5', 'stroke-dasharray': '4 3' });
        }
      }
    }

    // 4. EAST WALL: Pod Strategi Nadia (Glass War-Room Partition + Account Telemetry Wall) + Doorway to War-Room A2
    {
      const nadiaRoomG = G({}, bgMid);
      PA('M 1388 180 L 1735 128 L 1735 678 L 1388 660 Z', '#102042', nadiaRoomG);
      // Wall-mounted B2B Account Telemetry Radar inside Nadia's Pod
      PA('M 1425 225 L 1525 212 L 1525 320 L 1425 330 Z', '#15254E', nadiaRoomG);
      CI(1475, 270, 26, 'none', nadiaRoomG, { stroke: '#2EB3C0', 'stroke-width': '2.2' });
      CI(1475, 270, 12, '#5CE1E6', nadiaRoomG, { opacity: '0.55' });
      // Nadia seated cleanly inside the right glass bay
      stage.setANadia = drawCharacter(nadiaRoomG, 1650, 676, 0.48, 'nadia', 'typingSeated', -1, { chairAccent: '#5CE1E6' });
      drawOfficeDesk(nadiaRoomG, 1598, 678, 154, 78, { topCol: '#C98A55', bodyCol: '#15254E' });
      R(1542, 542, 46, 36, '#0E1329', 4, nadiaRoomG);
      R(1546, 546, 38, 28, '#057A7C', 2, nadiaRoomG);

      // Translucent Glass Curtain + Teal Anodized Mullions
      PA('M 1384 164 L 1742 108 L 1742 746 L 1384 672 Z', 'rgba(92,225,230,0.14)', nadiaRoomG);
      PA('M 1420 160 L 1495 148 L 1435 680 L 1392 672 Z', '#FFFFFF', nadiaRoomG, { opacity: '0.12' });
      PA('M 1380 158 L 1748 100 L 1748 116 L 1380 174 Z', '#0E1A38', nadiaRoomG);
      R(1378, 160, 14, 515, '#0E1A38', 2, nadiaRoomG);
      R(1542, 134, 12, 575, '#0E1A38', 2, nadiaRoomG);
      R(1736, 104, 16, 646, '#0E1A38', 2, nadiaRoomG);
      R(1524, 390, 8, 66, '#5CE1E6', 4, nadiaRoomG);
      addTagPill(nadiaRoomG, 1560, 154, 'Pod Strategi Nadia', '#15254E', '#5CE1E6', { size: 12, h: 28, w: 154 });

      // Far Southeast edge: Doorway trim to Ruang Strategi A2
      PA('M 1785 110 L 1900 88 L 1900 785 L 1785 756 Z', '#0E1A38', nadiaRoomG);
      PA('M 1798 135 L 1888 118 L 1888 776 L 1798 750 Z', '#15254E', nadiaRoomG);
      addTagPill(nadiaRoomG, 1844, 210, 'War-Room B2B', '#057A7C', '#FDFEFE', { size: 11, h: 26, w: 118 });
    }

    // 5. Studio Telemetry Column + Wall Clock + B2B Dossier Credenza near Back Wall
    T.drawDirectorClock(bgMid, 348, 128, 22, 'calm', 0);
    const plantG = drawPlantPot(hero, 435, 692, 0.92, L.foliageMain, L.foliageShade);
    const credG = G({ transform: 'translate(1225, 592)' }, hero);
    R(-95, 0, 190, 74, '#15254E', 8, credG);
    R(-102, -8, 204, 12, '#057A7C', 4, credG);
    R(-76, 16, 64, 42, '#1F2855', 5, credG);
    R(12, 16, 64, 42, '#1F2855', 5, credG);
    R(-64, 28, 40, 6, '#5CE1E6', 3, credG);
    R(24, 28, 40, 6, '#2EB3C0', 3, credG);

    // 6. CENTER-WEST: Meja Eksekutif Rani + Rani Seated + 5 B2B Desk Props (Ultrawide CRM Monitor, Ponsel, Agenda, Lampu, Cangkir)
    const deskX = 765, deskFloorY = 788;

    if (season === 'KB3') {
      PA('M 540 786 L 940 786 L 1220 826 L 690 826 Z', 'rgba(10,14,34,0.26)', hero);
    } else if (season === 'KB2') {
      EL(deskX, deskFloorY + 4, 215, 11, 'rgba(8,14,32,0.32)', hero);
    } else {
      PA('M 520 792 L 940 786 L 890 818 L 460 818 Z', 'rgba(10,16,38,0.22)', hero);
    }

    if (!opts.noRaka) {
      stage.raka = drawCharacter(hero, 690, deskFloorY, 0.72, 'raka',
        opts.rakaPose || 'typingSeated',
        opts.rakaFacing !== undefined ? opts.rakaFacing : 1,
        {
          chairAccent: L.rimColor,
          rimColor: L.rimColor,
          ...(opts.rakaOpts || {})
        }
      );
    }

    const deskTopY = deskFloorY - 128; // y = 660
    let lampCone = null;
    if (!opts.noDesk) {
      drawOfficeDesk(hero, deskX, deskFloorY, 420, 128, {
        topCol: '#C98A55',
        bodyCol: '#15254E',
        rimColor: '#2EB3C0',
        shadow: season === 'KB3' ? 'long_east' : (season === 'KB2' ? 'short' : 'soft_sw')
      });

      EL(625, deskTopY - 22, 165, 82, 'url(#tcGlowGold3200)', hero, { opacity: season === 'KB2' ? '0.22' : '0.78' });
      if (season === 'KB2') {
        EL(775, deskTopY - 68, 210, 125, 'url(#tcGlowTealMonitor)', stage.lighting, { opacity: '0.88' });
      } else {
        EL(880, deskTopY - 56, 115, 70, 'url(#tcGlowTealMonitor)', hero, { opacity: '0.36' });
      }

      const lampG = G({ transform: `translate(588, ${deskTopY})` }, hero);
      lampCone = PA('M 27 -84 L -42 0 L 82 0 Z', 'url(#dirAmberLampCone)', lampG, { opacity: '0.68' });
      R(-18, -7, 36, 7, '#0E1A38', 3.5, lampG);
      PA('M -4 -7 L -16 -64 L 22 -96 L 28 -90 L -7 -60 L 4 -7 Z', '#057A7C', lampG);
      PA('M 12 -102 L 42 -86 L 30 -72 L 4 -86 Z', '#F4B942', lampG);
      CI(27, -84, 7, '#FFF5C8', lampG);

      const calG = G({ transform: `translate(648, ${deskTopY})` }, hero);
      PA('M -18 0 L -12 -32 L 16 -32 L 22 0 Z', '#FDFEFE', calG);
      PA('M -12 -32 L 16 -32 L 14 -21 L -14 -21 Z', '#057A7C', calG);
      R(-6, -15, 16, 4, '#15254E', 2, calG, { opacity: '0.55' });
      R(-6, -8, 12, 4, '#2EB3C0', 2, calG);

      const phG = G({ transform: `translate(735, ${deskTopY})` }, hero);
      PA('M -16 0 L -10 -7 L 18 -7 L 12 0 Z', '#0E1329', phG);
      PA('M -12 -1 L -8 -5.5 L 13 -5.5 L 9 -1 Z', '#5CE1E6', phG);

      const monG = G({ transform: `translate(885, ${deskTopY})` }, hero);
      R(-26, -7, 52, 7, '#6E87A4', 3.5, monG);
      R(-6, -28, 12, 23, '#526B87', 3, monG);
      R(-82, -126, 164, 102, '#0E1A38', 11, monG);
      R(-75, -119, 150, 88, '#132C5E', 7, monG);
      R(-64, -110, 128, 14, '#057A7C', 4, monG);
      R(-64, -88, 58, 46, '#15254E', 5, monG);
      CI(-35, -65, 13, '#2EB3C0', monG);
      CI(-35, -65, 6, '#5CE1E6', monG);
      R(4, -88, 58, 10, '#5CE1E6', 3, monG);
      R(4, -72, 46, 9, '#F4B942', 3, monG);
      R(4, -57, 52, 9, '#2EB3C0', 3, monG);

      const mugG = G({ transform: `translate(805, ${deskTopY})` }, hero);
      R(-11, -24, 22, 24, '#F4B942', 5, mugG);
      R(8, -19, 8, 12, '#F4B942', 4, mugG);
      R(10, -16, 4, 6, '#15254E', 2, mugG);
      T.fxSteamWisps(mugG, 0, -25, 0, 999, 'rgba(21,37,78,0.42)', 0.72);
    }

    applySeasonLighting(stage, season, { floorY: frontFloorEdge });

    stage._setA = { season, plantG, lampCone };
    return stage;
  }

  // ============================================================================
  // SET B — KOMPLEKS OPERASIONAL & GUDANG PINTAR PT MITRA LOGISTIK (Multi-Zone Cutaway)
  // Zone 1 (L2 Left): Executive Operations Control Suite (Pak Darma · Kepala Operasional)
  // Zone 2 (L2 Center): B2B Buying Center Boardroom & Gatekeeper Console (Admin Sinta)
  // Zone 3 (L2 Right): Daylight Procurement & Vendor Evaluation Suite (Bu Wulan)
  // Zone 4 (L1 Floor): Smart Logistics & Automated Dispatch Floor (Mas Joko + AGV/Forklift)
  // ============================================================================
  function buildSetB(stage, opts = {}) {
    const { bgFar, bgMid, hero, lighting } = stage;

    // Cool Mist Daylight Corporate-Industrial Campus Backdrop
    R(-600, -300, 3120, 1680, 'url(#tcSkyKB1)', 0, bgFar);
    [[-120, 220, 130, 620], [40, 250, 115, 570], [1760, 210, 135, 610], [1635, 300, 115, 520], [1920, 240, 145, 580]].forEach(([bx, by, bw, bh], bi) => {
      R(bx, by, bw, bh, bi % 2 ? '#15254E' : '#1E3C63', 6, bgFar, { opacity: '0.62' });
      R(bx, by, bw, 8, '#2EB3C0', 3, bgFar, { opacity: '0.72' });
    });
    R(-600, 780, 3120, 420, '#0E1A38', 0, bgMid);

    // Exterior paved dark-navy logistics apron anchored with building in hero (1.00x)
    R(-400, 826, 2720, 354, '#0E1A38', 0, hero);
    R(-400, 826, 2720, 6, '#2EB3C0', 0, hero, { opacity: '0.72' });

    // Main 2-Story Cutaway Architectural Shell (x=96..1824, y=104..828)
    const bX = 96, bW = 1728;
    R(bX, 104, bW, 724, '#0E1A38', 16, hero, { filter: 'url(#cardShadow)' });
    // Lantai 2 Interior Wall: Left Navy Control Suite + Right Cool Mist Daylight Procurement Suite
    R(bX + 18, 124, 1080, 344, '#15284E', 6, hero);
    R(1200, 124, 606, 344, '#EBF3F5', 6, hero);
    R(1200, 340, 606, 128, '#172D56', 0, hero);
    LN('M 1200 340 L 1806 340', '#2EB3C0', 3.5, hero);
    // Lantai 1 Smart Warehouse Interior Wall (y=492..814)
    R(bX + 18, 492, bW - 36, 322, '#122244', 6, hero);
    R(bX + 18, 492, bW - 36, 322, 'url(#tcBlueprintPat)', 6, hero, { opacity: '0.45' });

    // Structural Brushed Teal-Steel Trusses & Floor Slabs
    R(bX - 10, 100, bW + 20, 26, '#15254E', 8, hero);
    R(bX, 104, bW, 6, '#2EB3C0', 3, hero);
    R(bX - 10, 466, bW + 20, 28, '#15254E', 4, hero);
    R(bX, 474, bW, 8, '#057A7C', 2, hero, { opacity: '0.90' });
    R(bX - 10, 812, bW + 20, 20, '#15254E', 4, hero);

    if (opts.withStairs !== false) {
      // Illuminated Glass & Brushed-Teal Inter-Floor Data & Workflow Escalator/Stairwell at x=738..818
      R(738, 466, 80, 346, '#0E1A38', 2, hero);
      R(738, 452, 80, 16, '#057A7C', 2, hero);
      for (let stIdx = 0; stIdx < 10; stIdx++) {
        const sy = 482 + stIdx * 32;
        R(742, sy, 72, 10, '#1E3A68', 2, hero);
        R(742, sy, 72, 3, '#5CE1E6', 1, hero, { opacity: '0.75' });
      }
      LN('M 744 470 L 812 806', '#5CE1E6', 3.5, hero, { opacity: '0.65' });
    }

    // ---------- LANTAI 2 (UPSTAIRS — EXECUTIVE & PROCUREMENT SUITES) ----------
    // ZONE 1. Executive Operations Control Suite — Pak Darma (Left: x=122..720)
    R(122, 134, 598, 330, '#13254A', 6, hero);
    R(122, 134, 598, 18, '#EBF3F5', 2, hero, { opacity: '0.88' });
    R(280, 152, 160, 8, '#5CE1E6', 4, hero);
    EL(355, 290, 210, 120, 'url(#tcGlowCyanSoft)', hero, { opacity: '0.32' });

    // Multi-Screen Fleet & SLA Operations Telemetry Wall inside Darma's Command Suite
    R(148, 174, 168, 102, '#0E1A38', 8, hero);
    R(156, 182, 152, 12, '#057A7C', 3, hero);
    const darmaKpi1 = R(164, 212, 44, 40, '#2EB3C0', 4, hero);
    const darmaKpi2 = R(218, 212, 74, 40, '#F4B942', 4, hero, { opacity: '0.85' });

    // Pak Darma seated at his executive operations console
    const darmaChar = drawCharacter(hero, 430, 466, 0.50, 'darma', 'seated', -1, { chairAccent: '#F4B942' });
    drawOfficeDesk(hero, 375, 466, 230, 86, { topCol: '#C98A55', bodyCol: '#0E1A38', rimColor: '#2EB3C0' });
    R(315, 316, 84, 58, '#0E1329', 6, hero);
    R(321, 322, 72, 46, '#152E5E', 4, hero);
    const darmaMonBar = R(327, 332, 48, 8, '#5CE1E6', 2, hero);
    R(327, 346, 36, 8, '#F4B942', 2, hero);
    R(349, 374, 14, 7, '#6E87A4', 2, hero);
    R(428, 364, 56, 8, '#057A7C', 3, hero);
    R(430, 356, 52, 8, '#F4B942', 3, hero);

    // Smart-Glass Partition & Executive Access Lock over Darma's Suite
    R(122, 134, 598, 330, 'rgba(92, 225, 230, 0.12)', 4, hero);
    R(122, 290, 598, 38, 'rgba(235, 243, 245, 0.18)', 0, hero);
    [122, 495, 712].forEach((mx) => R(mx, 134, 10, 332, '#057A7C', 2, hero));
    R(495, 286, 10, 48, '#F4B942', 3, hero);
    CI(526, 282, 8, '#D9534F', hero);
    addTagPill(hero, 260, 162, 'Suite Ops Pak Darma', '#0E1A38', '#FDFEFE', { size: 12, h: 28, w: 174, dotColor: '#D9534F' });

    // ZONE 2. Center B2B Buying Center Boardroom & Gatekeeper Console (x=745..1185)
    R(776, 170, 200, 112, '#0E1A38', 10, hero);
    R(784, 178, 184, 16, '#057A7C', 4, hero);
    PA('M 798 250 L 848 214 L 896 230 L 952 198', 'none', hero, { stroke: '#5CE1E6', 'stroke-width': '3.2', 'stroke-linecap': 'round' });
    R(1025, 284, 92, 182, '#1A315A', 6, hero);
    R(1038, 302, 66, 36, '#057A7C', 4, hero);
    R(1038, 348, 66, 36, '#2796A3', 4, hero);
    R(1038, 394, 66, 36, '#15254E', 4, hero);
    const adminChar = drawCharacter(hero, 875, 466, 0.48, 'sinta', 'typingSeated', 1);
    drawOfficeDesk(hero, 925, 466, 185, 82, { topCol: '#C98A55', bodyCol: '#15254E', rimColor: '#5CE1E6' });
    R(945, 326, 68, 50, '#0E1329', 6, hero);
    R(950, 331, 58, 40, '#057A7C', 3, hero);

    // ZONE 3. Daylight Procurement & Vendor Evaluation Suite — Bu Wulan (x=1205..1790)
    R(1560, 158, 224, 210, '#CFE8EE', 10, hero);
    R(1560, 158, 224, 14, '#0E1A38', 4, hero);
    R(1668, 158, 10, 210, '#0E1A38', 2, hero);
    R(1560, 260, 224, 10, '#0E1A38', 2, hero);
    PA('M 1560 165 L 1784 165 L 1690 466 L 1410 466 Z', 'url(#tcBeamMorning)', lighting, { opacity: '0.52' });

    const wulanChar = drawCharacter(hero, 1510, 466, 0.48, 'wulan', 'phone', -1, { chairAccent: '#B5523B' });
    drawOfficeDesk(hero, 1360, 466, 215, 84, { topCol: '#C98A55', bodyCol: '#15254E', rimColor: '#F4B942' });
    R(1282, 318, 88, 58, '#0E1A38', 6, hero);
    R(1288, 324, 76, 46, '#152E5E', 4, hero);
    R(1294, 332, 28, 14, '#2EB3C0', 3, hero);
    R(1328, 332, 28, 14, '#F4B942', 3, hero);
    R(1294, 352, 62, 8, '#5CE1E6', 3, hero);
    const wulanDocG = G({ transform: 'translate(1414, 378)' }, hero);
    R(-22, -8, 44, 10, '#FDFEFE', 2, wulanDocG);
    R(-18, -13, 38, 6, '#057A7C', 2, wulanDocG);
    addTagPill(hero, 1435, 162, 'Suite Pengadaan Bu Wulan', '#15254E', '#FDFEFE', { size: 11.5, h: 28, w: 224, dotColor: '#B5523B' });

    // ---------- LANTAI 1 (DOWNSTAIRS — SMART LOGISTICS & AUTOMATED DISPATCH BAY) ----------
    [320, 620, 960, 1320].forEach((lx) => {
      R(lx - 48, 492, 96, 12, '#5CE1E6', 5, hero);
      PA(`M ${lx - 36} 504 L ${lx + 36} 504 L ${lx + 110} 812 L ${lx - 110} 812 Z`, 'url(#tcBeamNoon)', lighting, { opacity: '0.32' });
    });

    // A. Smart High-Bay Automated Pallet Racks 3 Lanes (x=130..750, y=522..812)
    for (let bay = 0; bay < 3; bay++) {
      const rx = 140 + bay * 204;
      const rw = 186;
      R(rx, 522, 12, 290, '#057A7C', 2, hero);
      R(rx + rw - 12, 522, 12, 290, '#057A7C', 2, hero);
      [588, 668, 746].forEach((sy, tier) => {
        R(rx, sy, rw, 10, '#2EB3C0', 2, hero);
        R(rx + 14, sy - 10, rw - 28, 10, '#1F2855', 2, hero);
        if ((bay + tier) % 2 === 0) {
          R(rx + 20, sy - 58, 66, 48, '#1E3C6E', 5, hero);
          R(rx + 26, sy - 50, 22, 8, '#5CE1E6', 2, hero);
          R(rx + 92, sy - 46, 68, 36, '#057A7C', 5, hero);
          R(rx + 98, sy - 38, 24, 6, '#F4B942', 2, hero);
        } else {
          R(rx + 22, sy - 48, 52, 38, '#2796A3', 5, hero);
          R(rx + 82, sy - 56, 40, 46, '#C98A55', 5, hero);
          R(rx + 128, sy - 44, 34, 34, '#15254E', 5, hero);
        }
      });
    }

    // B. Active Autonomous Electric Reach-Forklift in Center Aisle (x=790..1110, floor y=812)
    let forkliftG = null;
    {
      const fkG = G({ transform: 'translate(920, 812)' }, hero);
      forkliftG = fkG;
      EL(0, 2, 118, 10, 'rgba(8,14,32,0.42)', fkG);
      drawCharacter(fkG, -10, -44, 0.44, 'riko', 'seated', 1);
      R(54, -220, 14, 206, '#0E1A38', 3, fkG);
      R(68, -110, 62, 8, '#5CE1E6', 2, fkG);
      R(72, -120, 74, 10, '#15254E', 2, fkG);
      R(78, -164, 62, 44, '#057A7C', 4, fkG);
      R(84, -156, 20, 8, '#5CE1E6', 2, fkG);
      PA('M -88 -62 L 48 -62 L 54 -14 L -88 -14 Z', '#2EB3C0', fkG);
      R(-88, -62, 52, 48, '#15254E', 6, fkG);
      R(24, -84, 24, 48, '#15254E', 4, fkG);
      PA('M -54 -62 L -48 -154 L 32 -154 L 42 -62', 'none', fkG, { stroke: '#15254E', 'stroke-width': '7', 'stroke-linejoin': 'round' });
      CI(-54, -16, 18, '#0E1329', fkG);
      CI(-54, -16, 8, '#5CE1E6', fkG);
      CI(30, -20, 22, '#0E1329', fkG);
      CI(30, -20, 10, '#5CE1E6', fkG);
    }

    // C. Smart Dispatch Telemetry Kiosk + Mas Joko near East Loading Dock (x=1150..1520)
    drawOfficeDesk(hero, 1275, 812, 195, 92, { topCol: '#EBF3F5', bodyCol: '#15254E', rimColor: '#2EB3C0' });
    R(1210, 658, 76, 52, '#0E1329', 6, hero);
    R(1215, 663, 66, 42, '#057A7C', 3, hero);
    R(1222, 671, 48, 8, '#FDFEFE', 2, hero);
    R(1222, 685, 36, 7, '#F4B942', 2, hero);
    const jokoLed1 = CI(1272, 672, 3.2, '#5CE1E6', hero);
    const jokoLed2 = CI(1272, 684, 3.2, '#F4B942', hero);
    R(1306, 684, 46, 36, '#2796A3', 4, hero);
    R(1314, 692, 18, 10, '#FDFEFE', 2, hero);
    const jokoScanBeam = PA('M 1408 688 L 1320 688 L 1320 712 Z', 'rgba(92,225,230,0.40)', hero);

    const jokoChar = drawCharacter(hero, 1445, 812, 0.50, 'joko', 'holdHelmet', -1);
    addTagPill(hero, 1255, 536, 'Kiosk Dispatch Mas Joko', '#15254E', '#FDFEFE', { size: 11.5, h: 28, w: 208, dotColor: '#F28C28' });

    // D. East Smart Loading Dock Bay + Fleet Truck (x=1560..1810)
    R(1568, 530, 232, 282, '#EBF3F5', 6, hero);
    R(1568, 735, 232, 77, '#B8CADB', 0, hero);
    R(1690, 562, 110, 224, '#FDFEFE', 6, hero);
    R(1690, 562, 110, 42, '#057A7C', 4, hero);
    R(1698, 756, 16, 10, '#D9534F', 3, hero);
    R(1776, 756, 16, 10, '#D9534F', 3, hero);
    R(1568, 530, 232, 54, '#15254E', 4, hero);
    [542, 556, 570].forEach((sy) => R(1574, sy, 220, 4, '#2EB3C0', 2, hero));
    for (let sx = 1568; sx < 1800; sx += 28) {
      R(sx, 804, 14, 10, '#F4B942', 0, hero);
      R(sx + 14, 804, 14, 10, '#0E1329', 0, hero);
    }
    PA('M 1568 584 L 1800 584 L 1540 812 L 1160 812 Z', 'url(#tcBeamMorning)', lighting, { opacity: '0.88' });

    stage._setB = {
      darmaChar, adminChar, wulanChar, forkliftG, jokoChar,
      darmaKpi1, darmaKpi2, darmaMonBar, wulanDocG, jokoScanBeam, jokoLed1, jokoLed2
    };
    return stage;
  }

  // ============================================================================
  // SET C — HALL PETA EKOSISTEM BUYING CENTER & RADAR STRATEGI HUBUNGAN B2B
  // (NON-ISOMETRIC 2.5D PERSPECTIVE: EYE-LEVEL <-> BIRD'S-EYE / DRONE VIEW)
  // 100% ZERO grass, ZERO dirt beds, ZERO plants, ZERO water reservoir!
  // Grand Architectural B2B Strategy Floor with:
  //   - Cool Mist Daylight (#EBF3F5..#F3F8FA) Panoramic Atrium Clerestory Dome & Corporate Skyline
  //   - Deep Navy & Slate-Teal Strategy Hall Floor (#162A52 -> #0E1A38) with Cyan Telemetry Grid
  //   - Pusat Data Akun B2B (North Core Console) + Illuminated Fiber-Optic Communication Conduits
  //   - 5 Sculpted 2.5D Buying Center Department Hub Pods + 7-Level Relationship Signal Beacons
  //   - Zona Batas Kewenangan & Gerbang Eskalasi leading to Pos Strategi Nadia
  // ============================================================================
  function buildSetC(stage, season = 'KB1', opts = {}) {
    const L = SEASON_LIGHTING[season] || SEASON_LIGHTING.KB1;
    const { bgFar, bgMid, hero } = stage;
    const labelsLayer = opts.labelsParent || hero;
    const initDrone = opts.uDrone !== undefined ? opts.uDrone : 0.65;

    // 1. Panoramic Cool Mist Daylight Atrium Clerestory & Corporate Campus Skyline (bgFar)
    R(-400, -300, 2720, 1680, '#EBF3F5', 0, bgFar);
    const skyGroup = G({}, bgFar);
    R(-400, -250, 2720, 620, 'url(#tcSkyKB1)', 0, skyGroup, { opacity: '0.82' });
    CI(1685, 138, 220, 'url(#tcGlowSunAmber)', skyGroup, { opacity: '0.72' });
    CI(1685, 138, 60, 'rgba(255,252,240,0.82)', skyGroup);
    // Curved architectural atrium ceiling ribs across top clerestory
    PA('M -320 90 Q 960 -40 2240 90', 'none', skyGroup, { stroke: 'rgba(14,26,56,0.22)', 'stroke-width': '10' });
    PA('M -320 155 Q 960 25 2240 155', 'none', skyGroup, { stroke: 'rgba(5,122,124,0.24)', 'stroke-width': '6' });

    // Distant Enterprise Campus Skyline & Atrium Glass Facade (shifts cleanly with camera pitch)
    const horizonG = G({}, bgFar);
    [
      [90, 240, 110, 175], [220, 205, 125, 210], [365, 255, 95, 160],
      [1420, 230, 115, 185], [1555, 195, 135, 220], [1710, 245, 105, 170]
    ].forEach(([bx, by, bw, bh], bi) => {
      R(bx, by, bw, bh, bi % 2 ? '#15254E' : '#1E3C66', 6, horizonG, { opacity: '0.52' });
      R(bx, by, bw, 6, '#2EB3C0', 3, horizonG, { opacity: '0.65' });
    });
    // Atrium Mezzanine Balcony & Clerestory Mullion Band along North Horizon
    R(-400, 345, 2720, 44, '#DCE7F0', 0, horizonG);
    R(-400, 345, 2720, 8, '#057A7C', 0, horizonG);
    for (let mx = -240; mx <= 2160; mx += 160) {
      R(mx, 140, 8, 210, '#15254E', 2, horizonG, { opacity: '0.26' });
    }
    R(-400, 382, 2720, 14, '#0E1A38', 0, horizonG);

    // 2. Non-Isometric Full-Frame Architectural B2B Strategy Floor (bgMid — 0% green grass!)
    const topFloorCol = season === 'KB3' ? '#1E2D54' : '#182E58';
    const midFloorCol = season === 'KB3' ? '#162344' : '#132548';
    const botFloorCol = '#0B162E';

    const groundMidG = G({}, bgMid);
    // Upper Cool Mist Daylight Promenade & Deep Navy Strategy Hall Floor
    PA('M -400 370 Q 460 342 960 356 Q 1480 342 2320 368 L 2320 1280 L -400 1280 Z', topFloorCol, groundMidG);
    R(-400, 390, 2720, 890, midFloorCol, 0, groundMidG);
    R(-400, 390, 2720, 890, 'url(#tcBlueprintPat)', 0, groundMidG, { opacity: '0.68' });
    // Architectural Teal-Slate Zone Bays across the Strategy Floor
    PA('M -300 475 L 2220 475 L 2320 615 L -400 615 Z', '#1C3666', groundMidG, { opacity: '0.48' });
    PA('M -300 645 L 2220 645 L 2320 795 L -400 795 Z', '#1C3666', groundMidG, { opacity: '0.36' });
    // Sleek Brushed-Teal & Cyan Architectural Balustrade along North Mezzanine Edge
    const backFenceG = G({}, groundMidG);
    R(-120, 358, 420, 5, '#2796A3', 2, backFenceG, { opacity: '0.65' });
    R(-120, 367, 420, 5, '#5CE1E6', 2, backFenceG, { opacity: '0.45' });
    [-60, 50, 160, 270].forEach((fx) => R(fx, 350, 7, 26, '#15254E', 2, backFenceG, { opacity: '0.75' }));
    R(1480, 358, 520, 5, '#2796A3', 2, backFenceG, { opacity: '0.65' });
    R(1480, 367, 520, 5, '#5CE1E6', 2, backFenceG, { opacity: '0.45' });
    [1510, 1625, 1740, 1855].forEach((fx) => R(fx, 350, 7, 26, '#15254E', 2, backFenceG, { opacity: '0.75' }));
    // Calm Deep-Navy foreground floor apron at y=835..1080 so bottom subtitle zone is 100% clean
    PA('M -400 822 Q 480 802 960 822 Q 1460 840 2320 818 L 2320 1280 L -400 1280 Z', botFloorCol, bgMid, { opacity: '0.94' });
    LN('M -360 822 Q 480 802 960 822 Q 1460 840 2280 818', '#057A7C', 2.5, bgMid, { opacity: '0.55' });

    // 3. NORTH TERRACE: Pusat Data Akun B2B (Holographic B2B Account Core Console — replaces old Waduk Utama!)
    const mapG = G(opts.mapTransform ? { transform: opts.mapTransform } : {}, hero);
    const mapLabelsLayer = opts.mapTransform ? mapG : labelsLayer;
    const wadukG = G({}, mapG);
    const wadukOuter = PA('M 270 250 L 730 250 L 755 348 L 245 348 Z', '#0E1A38', wadukG, { filter: 'url(#propRimShadow)' });
    const wadukFrontWall = R(245, 344, 510, 16, '#15254E', 4, wadukG);
    const wadukRim = PA('M 276 255 L 724 255 L 746 342 L 254 342 Z', '#057A7C', wadukG);
    const wadukWater = PA('M 288 263 L 712 263 L 732 334 L 268 334 Z', '#10244A', wadukG);
    const wadukSheen = PA('M 304 270 L 696 270 L 712 324 L 288 324 Z', '#2EB3C0', wadukG, { opacity: '0.32' });
    const wMid = [500, 300];
    const wadukRip1 = EL(500, 300, 34, 10, 'none', wadukG, { stroke: '#5CE1E6', 'stroke-width': '2.0', opacity: '0.80' });
    const wadukRip2 = EL(500, 300, 56, 16, 'none', wadukG, { stroke: '#2EB3C0', 'stroke-width': '1.5', opacity: '0.50' });
    const wadukLbl = addTagPill(mapLabelsLayer, 500, 300, 'Pusat Data Akun', '#15254E', '#5CE1E6', { size: 11.5, h: 24, w: 148 });

    // Data Routing Gateway at Core East Outlet + B2B Executive Dossier Case & Telemetry Pod
    const sluiceG = G({ transform: 'translate(755, 315)' }, wadukG);
    R(-18, -28, 36, 36, '#0E1A38', 5, sluiceG);
    R(-22, -32, 44, 9, '#057A7C', 3, sluiceG);
    R(-12, -21, 24, 23, '#15254E', 3, sluiceG);
    CI(0, -27, 4, '#5CE1E6', sluiceG);
    const wadukBucketG = T.drawGardenBucket(wadukG, 212, 355, 0.56);
    const wadukPotG = T.drawSeedlingPot(wadukG, 178, 360, 0.60, 1);

    // Illuminated Fiber-Optic B2B Communication Conduits connecting Pusat Data Akun to the 5 Buying Center Hubs
    const canalsG = G({}, mapG);
    const canalMainBank = PA('M 742 336 L 772 336 L 795 765 L 755 765 Z', '#0E1A38', canalsG);
    const canalMainWater = PA('M 746 336 L 768 336 L 789 765 L 761 765 Z', '#057A7C', canalsG);
    const canalWestBank = PA('M 335 346 L 362 346 L 315 765 L 282 765 Z', '#0E1A38', canalsG);
    const canalWestWater = PA('M 339 346 L 358 346 L 310 765 L 287 765 Z', '#057A7C', canalsG);
    const canalHoriz1 = R(324, 520, 900, 14, '#057A7C', 6, canalsG);
    const canalHoriz2 = R(302, 684, 480, 16, '#057A7C', 6, canalsG);

    const canalFlows = [
      LN('M 757 344 L 775 755', '#5CE1E6', 2.6, canalsG, { 'stroke-dasharray': '12 16', opacity: '0.88' }),
      LN('M 348 352 L 298 755', '#5CE1E6', 2.4, canalsG, { 'stroke-dasharray': '10 14', opacity: '0.82' }),
      LN('M 335 527 L 1215 527', '#5CE1E6', 2.4, canalsG, { 'stroke-dasharray': '12 16', opacity: '0.85' }),
      LN('M 315 692 L 775 692', '#5CE1E6', 2.4, canalsG, { 'stroke-dasharray': '12 16', opacity: '0.85' })
    ];

    // Rotating B2B Sync Gyro-Node on West Conduit (replaces old wooden waterwheel!)
    const waterwheelPos = [324, 528];
    const waterwheelG = G({
      transform: `translate(${waterwheelPos[0]},${waterwheelPos[1]})`,
      ...(opts.noPlotQc ? {} : { 'data-qc-asset': 'waterwheel_setC' })
    }, canalsG);
    CI(0, 0, 22, '#0E1A38', waterwheelG, { stroke: '#057A7C', 'stroke-width': '4.5' });
    CI(0, 0, 14, 'none', waterwheelG, { stroke: '#5CE1E6', 'stroke-width': '2.5', 'stroke-dasharray': '6 4' });
    LN('M -22 0 L 22 0 M 0 -22 L 0 22 M -15 -15 L 15 15 M -15 15 L 15 -15', '#2EB3C0', 2.8, waterwheelG);
    CI(0, 0, 5.5, '#F4B942', waterwheelG);

    // 4. KB2 / KB3: Non-Isometric Server Hub & Archive Pod
    let pumpHouseG = null, harvestShedG = null;
    if (season === 'KB2' || season === 'KB3') {
      pumpHouseG = G({ transform: 'translate(920, 295)' }, mapG);
      R(-64, -44, 128, 56, '#EBF3F5', 6, pumpHouseG, { filter: 'url(#propRimShadow)' });
      R(-64, -44, 128, 14, '#057A7C', 4, pumpHouseG);
      PA('M -74 -42 L 0 -68 L 74 -42 Z', '#15254E', pumpHouseG);
      R(-22, -22, 44, 24, '#0E1329', 4, pumpHouseG);
      CI(-9, -10, 4, '#2EB3C0', pumpHouseG);
      CI(8, -10, 4, '#5CE1E6', pumpHouseG);
      addTagPill(pumpHouseG, 0, -84, 'Hub Otomasi CRM', '#057A7C', '#FDFEFE', { size: 11, h: 24, w: 132 });
    }
    if (season === 'KB3') {
      harvestShedG = G({ transform: 'translate(1690, 745)' }, mapG);
      R(-74, -52, 148, 64, '#EBF3F5', 6, harvestShedG, { filter: 'url(#propRimShadow)' });
      R(-74, -16, 148, 28, '#15254E', 4, harvestShedG);
      PA('M -84 -50 L 0 -86 L 84 -50 Z', '#057A7C', harvestShedG);
      R(-20, -28, 40, 40, '#F4B942', 4, harvestShedG);
      addTagPill(harvestShedG, 0, 30, 'Vault Kemitraan', '#15254E', '#F4B942', { size: 11, h: 24, w: 132 });
    }

    // 5. Non-Isometric Zona Batas Kewenangan (Authority Perimeter around East Stewardship Pods + Escalation Gate to Pos Nadia)
    const fenceG = G({}, mapG);
    const fenceZoneFill = PA('M 782 385 L 1565 385 L 1590 765 L 798 765 Z', 'rgba(5,122,124,0.16)', fenceG);
    const fenceLineTop = LN('M 782 385 L 1565 385', '#2EB3C0', 4.5, fenceG, { 'stroke-dasharray': '14 10' });
    const fenceLineLeft = LN('M 782 385 L 798 765', '#2EB3C0', 4.5, fenceG, { 'stroke-dasharray': '14 10' });
    const fenceLineBot = LN('M 798 765 L 1590 765', '#2EB3C0', 4.5, fenceG, { 'stroke-dasharray': '14 10' });
    const fenceLineRightA = LN('M 1565 385 L 1576 525', '#2EB3C0', 4.5, fenceG, { 'stroke-dasharray': '14 10' });
    const fenceLineRightB = LN('M 1582 615 L 1590 765', '#2EB3C0', 4.5, fenceG, { 'stroke-dasharray': '14 10' });
    const fencePosts = [false, false, false, false, true, true].map((isGate) => {
      return R(0, 0, 10, 24, isGate ? '#F4B942' : '#057A7C', 3, fenceG);
    });
    const gateStones = [1605, 1640, 1675, 1710].map((sx) => {
      return EL(sx, 570, 13, 5.5, '#5CE1E6', fenceG, { opacity: '0.78' });
    });
    const fenceLbl = addTagPill(mapLabelsLayer, 1145, 796, 'Zona Batas Kewenangan', '#057A7C', '#FDFEFE', { size: 11.5, h: 25, w: 184 });

    // 6. 5 Non-Isometric Horizontal B2B Buying Center Department Hub Pods
    // Each pod morphs smoothly between Eye-Level (tall brushed-navy podium wall, foreshortened glass deck) and Bird's-Eye / Drone View (wide overhead holographic glass deck!)
    const ovStages = opts.plotStages || {};
    const plots = [
      {
        id: 'keputusan',
        cx: 925, yEye: 524, yDrone: 438,
        signDx: 96, signDy: -52,
        role: 'Keputusan', sub: 'Darma',
        stage: ovStages.keputusan !== undefined ? ovStages.keputusan : (season === 'KB1' ? 0 : (season === 'KB2' ? 1 : 0))
      },
      {
        id: 'pembeli',
        cx: 1305, yEye: 524, yDrone: 438,
        signDx: 96, signDy: -52,
        role: 'Pembeli', sub: 'Wulan',
        stage: ovStages.pembeli !== undefined ? ovStages.pembeli : (season === 'KB1' ? -1 : (season === 'KB2' ? 1 : 2))
      },
      {
        id: 'pengaruh',
        cx: 495, yEye: 530, yDrone: 446,
        signDx: 96, signDy: -52,
        role: 'Pengaruh', sub: 'Tim Ops',
        stage: ovStages.pengaruh !== undefined ? ovStages.pengaruh : (season === 'KB1' ? 1 : (season === 'KB2' ? 2 : 3))
      },
      {
        id: 'pengguna',
        cx: 1115, yEye: 712, yDrone: 654,
        signDx: 96, signDy: -52,
        role: 'Pengguna', sub: 'Joko',
        stage: ovStages.pengguna !== undefined ? ovStages.pengguna : (season === 'KB1' ? 2 : (season === 'KB2' ? 2 : 3))
      },
      {
        id: 'penjaga',
        cx: 505, yEye: 712, yDrone: 654,
        signDx: 108, signDy: -52,
        role: 'Penjaga Akses', sub: 'Admin',
        stage: ovStages.penjaga !== undefined ? ovStages.penjaga : (season === 'KB1' ? 'U' : (season === 'KB2' ? 0 : 1))
      }
    ];

    const plotNodes = [];
    const plotPlants = [];
    plots.forEach((pl, pIdx) => {
      const bedG = G({}, mapG);
      const bedShadow = EL(0, 32, 128, 12, 'rgba(5,10,24,0.40)', bedG);
      const boxG = G(opts.noPlotQc ? {} : { 'data-qc-asset': `plot_${pl.id}` }, bedG);
      // Top holographic glass telemetry deck (foreshortened at Eye-Level, expands vertically into wide glass platform in Drone view — 0% brown dirt!)
      const topFrame = R(-116, -42, 232, 48, '#057A7C', 12, boxG, { filter: 'url(#propRimShadow)' });
      const topSoil = R(-106, -36, 212, 36, '#0E1A38', 9, boxG);
      const soilRing = EL(0, -18, 72, 12, '#2796A3', boxG, { opacity: '0.48' });
      // Front brushed Deep Navy architectural podium wall (tall 50px at Eye-Level, foreshortened 14px in Drone view)
      const frontWall = R(-116, 0, 232, 34, '#15254E', 8, boxG);
      const frontRim = R(-116, 0, 232, 9, '#2EB3C0', 4, boxG);
      const postL = R(-116, -2, 12, 36, '#0E1A38', 3, boxG);
      const postM = R(-6, -2, 12, 36, '#0E1A38', 3, boxG);
      const postR = R(104, -2, 12, 36, '#0E1A38', 3, boxG);

      let pEl = null, plObj = null;
      if (pl.stage !== null && pl.stage !== 'none') {
        pEl = drawMeteranPlant(bedG, 0, -14, 0.86, pl.stage, {
          withMound: true,
          leafCol: L.foliageMain,
          leafShade: L.foliageShade
        });
        if (!opts.noPlotQc) {
          pEl.setAttribute('data-qc-asset', `plant_${pl.id}`);
          pEl.setAttribute('data-qc-child', `plot_${pl.id}`);
        }
        plObj = { el: pEl, cx: 0, cy: -14, sc: 0.86, ph: pIdx * 1.15 };
        plotPlants.push(plObj);
      }

      let signG = null;
      if (!opts.noSignposts) {
        signG = G({
          transform: `translate(${pl.signDx}, ${pl.signDy})`,
          ...(opts.noPlotQc ? {} : { 'data-qc-asset': `sign_${pl.id}` })
        }, bedG);
        R(-3, -12, 6, 12, '#2EB3C0', 2, signG);
        const sw = Math.max(106, pl.role.length * 8.4 + 26);
        R(-sw / 2, -40, sw, 28, '#15254E', 8, signG, { filter: 'url(#propRimShadow)' });
        R(-sw / 2, -40, sw, 4.5, pl.stage === -1 ? '#D9534F' : '#5CE1E6', 2, signG);
        TX(0, -21, pl.role, 12, '#FDFEFE', signG, { weight: 600 });
      }

      plotNodes.push({
        pl, bedG, boxG, bedShadow, topFrame, topSoil, soilRing, frontWall, frontRim, postL, postM, postR, pEl, plObj, signG
      });
    });

    // Supporting Scaled B2B Props near lower strategy terrace (Telemetry Totem & Strategy Tablet Stand, tagged for QC!)
    const gardenPotG = T.drawPlantPot(mapG, 1615, 735, 0.56, L.foliageMain, L.foliageShade);
    const gardenCanG = T.drawPropWaterCan(mapG, 682, 748, 0.58);
    if (!opts.noPlotQc) {
      gardenPotG.setAttribute('data-qc-asset', 'pot_setC');
      gardenCanG.setAttribute('data-qc-asset', 'can_setC');
    }

    // Floating cyan-gold telemetry data particles across the Strategy Hall
    const spores = [];
    for (let i = 0; i < 12; i++) {
      const bx = 320 + ((i * 137) % 1280);
      const by = 220 + ((i * 89) % 460);
      const spEl = CI(bx, by, 2.2 + (i % 3) * 0.9, i % 2 === 0 ? '#5CE1E6' : '#F4B942', bgMid, { opacity: '0.42' });
      spores.push({ el: spEl, bx, by, ph: i * 0.65 });
    }

    // 7. Characters in Set C (Pos Strategi Nadia on East Terrace & Rani on the Buying Center Strategy Floor)
    let setCNadia = null, setCRaka = null, posNadiaG = null, nadiaShadow = null, nadiaPill = null;
    if (!opts.noNadia) {
      posNadiaG = G({ transform: 'translate(1755, 575)' }, hero);
      nadiaShadow = EL(0, 0, 34, 14, '#081126', posNadiaG, { opacity: '0.45' });
      setCNadia = drawCharacter(posNadiaG, 0, 0, 0.36, 'nadia', 'presentLeft', -1);
      nadiaPill = addTagPill(posNadiaG, 0, -205, 'Konsol Nadia', '#15254E', '#5CE1E6', { size: 11.5, h: 25, w: 118 });
    }

    if (!opts.noRaka) {
      setCRaka = drawCharacter(hero, 885, 682, 0.34, 'raka',
        season === 'KB1' ? 'waterCan' : (season === 'KB2' ? 'holdTablet' : 'holdFolder'),
        1
      );
    }

    // 8. Continuous Camera Pitch Controller: setCameraPitch(uDrone)
    // Smoothly morphs the entire non-isometric Set C B2B Strategy Floor between Eye-Level (0.0) and Bird's-Eye / Drone View (1.0)
    function setCameraPitch(rawU) {
      const u = clamp01(rawU);
      stage._setC.uDrone = u;

      const hY = lerp(425, 150, u);
      const hShift = hY - 360;
      horizonG.setAttribute('transform', `translate(0, ${hShift.toFixed(1)})`);
      groundMidG.setAttribute('transform', `translate(0, ${hShift.toFixed(1)})`);
      skyGroup.setAttribute('transform', `translate(0, ${(hShift * 0.42).toFixed(1)})`);

      const wTop = hY + lerp(10, 16, u);
      if (opts.mapTransform) {
        const mTr = String(opts.mapTransform).match(/translate\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)\s*scale\(\s*([-\d.]+)\s*\)/i);
        if (mTr) {
          const mDx = Number(mTr[1]) || 0;
          const mSc = Number(mTr[3]) || 1;
          const mDy = (hY + lerp(14, 16, u)) - wTop * mSc;
          mapG.setAttribute('transform', `translate(${mDx.toFixed(1)}, ${mDy.toFixed(1)}) scale(${mSc.toFixed(3)})`);
        }
      }
      const wDepth = lerp(28, 94, u);
      const wBot = wTop + wDepth;
      const wMidY = (wTop + wBot) * 0.5;
      const wWallH = lerp(18, 8, u);
      wadukOuter.setAttribute('d', `M 270 ${wTop.toFixed(1)} L 730 ${wTop.toFixed(1)} L 755 ${wBot.toFixed(1)} L 245 ${wBot.toFixed(1)} Z`);
      wadukFrontWall.setAttribute('y', (wBot - 3).toFixed(1));
      wadukFrontWall.setAttribute('height', wWallH.toFixed(1));
      wadukRim.setAttribute('d', `M 276 ${(wTop + 4).toFixed(1)} L 724 ${(wTop + 4).toFixed(1)} L 746 ${(wBot - 4).toFixed(1)} L 254 ${(wBot - 4).toFixed(1)} Z`);
      wadukWater.setAttribute('d', `M 288 ${(wTop + 9).toFixed(1)} L 712 ${(wTop + 9).toFixed(1)} L 732 ${(wBot - 9).toFixed(1)} L 268 ${(wBot - 9).toFixed(1)} Z`);
      wadukSheen.setAttribute('d', `M 304 ${(wTop + 13).toFixed(1)} L 696 ${(wTop + 13).toFixed(1)} L 712 ${(wBot - 14).toFixed(1)} L 288 ${(wBot - 14).toFixed(1)} Z`);
      wMid[0] = 500;
      wMid[1] = wMidY;
      wadukRip1.setAttribute('cy', wMidY.toFixed(1));
      wadukRip2.setAttribute('cy', wMidY.toFixed(1));
      wadukLbl.setAttribute('transform', `translate(500, ${wMidY.toFixed(1)})`);
      sluiceG.setAttribute('transform', `translate(755, ${(wBot - 8).toFixed(1)})`);
      wadukBucketG.setAttribute('transform', `translate(212, ${(wBot + 4).toFixed(1)}) scale(0.56)`);
      wadukPotG.setAttribute('transform', `translate(178, ${(wBot + 8).toFixed(1)}) scale(0.60)`);

      const backY = lerp(524, 438, u);
      const cTop = wBot - 2;
      const c1Y = lerp(588, 470, u);
      const c2Y = lerp(780, 694, u);
      const cBot = c2Y + 14;
      canalMainBank.setAttribute('d', `M 742 ${cTop.toFixed(1)} L 772 ${cTop.toFixed(1)} L 795 ${cBot.toFixed(1)} L 755 ${cBot.toFixed(1)} Z`);
      canalMainWater.setAttribute('d', `M 746 ${cTop.toFixed(1)} L 768 ${cTop.toFixed(1)} L 789 ${cBot.toFixed(1)} L 761 ${cBot.toFixed(1)} Z`);
      canalWestBank.setAttribute('d', `M 335 ${(cTop + 4).toFixed(1)} L 362 ${(cTop + 4).toFixed(1)} L 315 ${cBot.toFixed(1)} L 282 ${cBot.toFixed(1)} Z`);
      canalWestWater.setAttribute('d', `M 339 ${(cTop + 4).toFixed(1)} L 358 ${(cTop + 4).toFixed(1)} L 310 ${cBot.toFixed(1)} L 287 ${cBot.toFixed(1)} Z`);
      canalHoriz1.setAttribute('y', c1Y.toFixed(1));
      canalHoriz1.setAttribute('height', lerp(12, 16, u).toFixed(1));
      canalHoriz2.setAttribute('y', c2Y.toFixed(1));
      canalHoriz2.setAttribute('height', lerp(14, 18, u).toFixed(1));
      canalFlows[0].setAttribute('d', `M 757 ${(cTop + 6).toFixed(1)} L 775 ${(cBot - 8).toFixed(1)}`);
      canalFlows[1].setAttribute('d', `M 348 ${(cTop + 8).toFixed(1)} L 298 ${(cBot - 8).toFixed(1)}`);
      canalFlows[2].setAttribute('d', `M 335 ${(c1Y + 7).toFixed(1)} L 1215 ${(c1Y + 7).toFixed(1)}`);
      canalFlows[3].setAttribute('d', `M 315 ${(c2Y + 8).toFixed(1)} L 775 ${(c2Y + 8).toFixed(1)}`);
      waterwheelPos[0] = 324;
      waterwheelPos[1] = c1Y + 6;
      waterwheelG.setAttribute('transform', `translate(324, ${(c1Y + 6).toFixed(1)})`);

      if (pumpHouseG) pumpHouseG.setAttribute('transform', `translate(920, ${(wBot - 6).toFixed(1)})`);
      if (harvestShedG) harvestShedG.setAttribute('transform', `translate(1735, ${(cBot - 12).toFixed(1)})`);

      const fTop = backY - lerp(62, 134, u);
      const fBot = cBot + 2;
      const gTop = lerp(595, 505, u);
      const gBot = gTop + lerp(62, 80, u);
      fenceZoneFill.setAttribute('d', `M 782 ${fTop.toFixed(1)} L 1565 ${fTop.toFixed(1)} L 1590 ${fBot.toFixed(1)} L 798 ${fBot.toFixed(1)} Z`);
      fenceLineTop.setAttribute('d', `M 782 ${fTop.toFixed(1)} L 1565 ${fTop.toFixed(1)}`);
      fenceLineLeft.setAttribute('d', `M 782 ${fTop.toFixed(1)} L 798 ${fBot.toFixed(1)}`);
      fenceLineBot.setAttribute('d', `M 798 ${fBot.toFixed(1)} L 1590 ${fBot.toFixed(1)}`);
      fenceLineRightA.setAttribute('d', `M 1565 ${fTop.toFixed(1)} L 1576 ${gTop.toFixed(1)}`);
      fenceLineRightB.setAttribute('d', `M 1582 ${gBot.toFixed(1)} L 1590 ${fBot.toFixed(1)}`);
      const postCoords = [
        [782, fTop], [1565, fTop], [798, fBot], [1590, fBot], [1576, gTop], [1582, gBot]
      ];
      const postH = lerp(26, 15, u);
      fencePosts.forEach((fp, idx) => {
        fp.setAttribute('x', (postCoords[idx][0] - 5).toFixed(1));
        fp.setAttribute('y', (postCoords[idx][1] - postH + 2).toFixed(1));
        fp.setAttribute('height', postH.toFixed(1));
      });
      const stoneBaseY = (gTop + gBot) * 0.5;
      gateStones.forEach((stEl, si) => {
        stEl.setAttribute('cy', (stoneBaseY + (si % 2 ? 5 : -5)).toFixed(1));
        stEl.setAttribute('ry', lerp(4.2, 8.2, u).toFixed(1));
      });
      fenceLbl.setAttribute('transform', `translate(1145, ${(fBot + 18).toFixed(1)})`);
      if (opts.noFenceLabel) fenceLbl.setAttribute('opacity', '0');

      plotNodes.forEach((pn) => {
        const curY = lerp(pn.pl.yEye, pn.pl.yDrone, u);
        pn.pl.curX = pn.pl.cx;
        pn.pl.curY = curY;
        const topD = lerp(14, 90, u);
        const frontH = lerp(50, 14, u);
        pn.bedG.setAttribute('transform', `translate(${pn.pl.cx.toFixed(1)}, ${curY.toFixed(1)})`);
        pn.topFrame.setAttribute('y', (-topD).toFixed(1));
        pn.topFrame.setAttribute('height', (topD + 6).toFixed(1));
        pn.topSoil.setAttribute('y', (-topD + 5).toFixed(1));
        pn.topSoil.setAttribute('height', Math.max(8, topD - 5).toFixed(1));
        pn.soilRing.setAttribute('cy', (-topD * 0.5).toFixed(1));
        pn.soilRing.setAttribute('ry', Math.max(3.5, topD * 0.32).toFixed(1));
        pn.frontWall.setAttribute('height', frontH.toFixed(1));
        pn.postL.setAttribute('height', (frontH + 2).toFixed(1));
        pn.postM.setAttribute('height', (frontH + 2).toFixed(1));
        pn.postR.setAttribute('height', (frontH + 2).toFixed(1));
        pn.bedShadow.setAttribute('cy', (frontH + 3).toFixed(1));
        pn.bedShadow.setAttribute('ry', lerp(7, 18, u).toFixed(1));
        if (pn.signG) {
          pn.pl.signDy = -topD - 8;
          pn.signG.setAttribute('transform', `translate(${pn.pl.signDx}, ${pn.pl.signDy.toFixed(1)})`);
        }
        if (pn.plObj) {
          pn.plObj.cy = -topD * 0.44;
          pn.pEl.setAttribute('transform', `translate(0, ${pn.plObj.cy.toFixed(1)}) scale(0.88)`);
          if (typeof pn.pEl.setDronePitch === 'function') pn.pEl.setDronePitch(u);
        }
      });

      if (posNadiaG) {
        posNadiaG.setAttribute('transform', `translate(1755, ${(stoneBaseY - 12).toFixed(1)})`);
        if (nadiaShadow) nadiaShadow.setAttribute('ry', lerp(10, 22, u).toFixed(1));
        if (setCNadia && T.setCharDronePitch) T.setCharDronePitch(setCNadia, u);
      }
      if (setCRaka && setCRaka.place) {
        const rx = 885, ry = lerp(788, 682, u);
        setCRaka.place.setAttribute('transform', `translate(${rx}, ${ry.toFixed(1)}) scale(0.34)`);
        if (T.setCharDronePitch) T.setCharDronePitch(setCRaka, u);
      }
      gardenPotG.setAttribute('transform', `translate(1615, ${(fBot - 14).toFixed(1)}) scale(0.56)`);
      gardenCanG.setAttribute('transform', `translate(682, ${(c2Y - 8).toFixed(1)}) scale(0.58)`);
    }

    stage._getPlotPos = function (plotId, uOverride) {
      const u = uOverride !== undefined ? clamp01(uOverride) : (stage._setC ? stage._setC.uDrone : initDrone);
      const found = plots.find((p) => p.id === plotId) || plots[0];
      const cy = lerp(found.yEye, found.yDrone, u);
      return {
        cx: found.cx,
        cy,
        signX: found.cx + found.signDx,
        signY: cy + found.signDy
      };
    };

    stage._setCPlots = plots;
    stage._setC = {
      uDrone: initDrone,
      setCameraPitch,
      waterwheelG, waterwheelPos, setCNadia, setCRaka,
      wadukRip1, wadukRip2, wMid, canalFlows, plotPlants, spores, plotNodes
    };

    setCameraPitch(initDrone);
    applySeasonLighting(stage, season, { floorY: 820 });

    return stage;
  }

  global.TC032 = global.TC032 || {};
  Object.assign(global.TC032, {
    drawOfficeDesk,
    drawPlantPot,
    buildSetA,
    buildSetB,
    buildSetC
  });
})(typeof window !== 'undefined' ? window : globalThis);
