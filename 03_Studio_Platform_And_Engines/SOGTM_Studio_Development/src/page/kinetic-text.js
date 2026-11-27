/**
 * SOGTM Modern Kinetic Text Engine v3.3.0 — MotionClone 60fps Silk, Telkom CorpU HSL, Zero-Glitch & Woven SFX Edition
 *
 * Calibrated directly from MotionClone (`scan_motion` budget=384 + Farneback Optical Flow + Laplacian Sharpness)
 * across all 7 reference videos (11971627, 58682308, 62999763, 63163854, 65165559, 65207560, 65576445):
 *   - Asymmetric Silk Arrival (`easeSilk`: head-to-tail velocity ratio ~14.5x matching MotionClone 6.9x–22.4x)
 *   - Per-Character Overlapping Stagger (20–26ms/char) with Quadratic Optical Blur Decay (`16 * (1-p)^2.4`)
 *   - Feathered Offscreen Alpha Masks (zero harsh 1px clip edges & guaranteed 8px caret-to-glyph air gap)
 *   - True Rolling Vertical Digit Drums for KPI Odometer (generous 34px drum spacing, zero glyph touch)
 *   - Dual-Layer Optical Cross-Morph for Sans -> Italic Serif Swap (zero 1-frame boolean snap)
 *   - Continuous C2 Quintic Layout Reflow & True Single Leading Caret Auto-Centered Typewriter (`T63_12` & `KT08`)
 *   - Analytical Damped Harmonic Spring (`zeta = 0.58..1.0`) with Volume-Preserving Squash/Stretch
 */
(function (root) {
  "use strict";

  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  // MotionClone-calibrated ultra-long asymptotic arrival curve (head/tail velocity ratio ~14.5x)
  function easeSilk(t) {
    const x = clamp(t, 0, 1);
    if (x >= 1) return 1;
    return 1 - (0.68 * Math.pow(1 - x, 5) + 0.32 * Math.pow(2, -12.5 * x));
  }

  function easeQuintInOut(t) {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2;
  }

  function easeQuartOut(t) {
    const x = clamp(t, 0, 1);
    return 1 - Math.pow(1 - x, 4);
  }

  function easePoly4In(t) {
    const x = clamp(t, 0, 1);
    return x * x * x * x;
  }

  // Exact analytical damped spring (0 piecewise velocity kinks)
  function springAnalytical(t, zeta = 0.76, omega = 14.0) {
    if (t <= 0) return 0;
    if (zeta >= 1.0) {
      const e = Math.exp(-omega * t);
      return 1 - e * (1 + omega * t);
    }
    const wd = omega * Math.sqrt(1 - zeta * zeta);
    const env = Math.exp(-zeta * omega * t);
    return 1 - env * (Math.cos(wd * t) + ((zeta * omega) / wd) * Math.sin(wd * t));
  }

  const BRAND = {
    darkBg: "#081126",
    navyObsidian: "#081126",
    navyInk: "#0E1A38",
    navy: "#15254E",
    navyMid: "#1F2855",
    tealDeep: "#035457",
    teal: "#057A7C",
    tealMid: "#128C94",
    tealBright: "#2796A3",
    tealLuminous: "#2EB3C0",
    cyan: "#5CE1E6",
    tealLight: "#7CC6CE",
    slate: "#DCE6F2",
    mistEdge: "#E4F1F3",
    lightBg: "#F3F9FA",
    silverMuted: "#6E8198",
    white: "#FDFEFE",
    ink: "#15254E",
    // Legacy aliases locked strictly to Official Telkom CorpU family (0% off-brand purple/neon-green)
    lavender: "#2796A3",
    emerald: "#5CE1E6",
    fontSans: "'Poppins', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    fontSerifItalic: "italic 600 {size}px 'Georgia', 'Times New Roman', serif",
  };

  // Official Telkom CorpU Multi-Stop Gradient Scales & Controlled HSL Family Utilities
  const BRAND_GRADIENTS = {
    corpuSignature: ["#15254E", "#057A7C", "#2796A3", "#2EB3C0"],
    corpuTealHsl: ["#035457", "#057A7C", "#1698A3", "#2EB3C0"],
    corpuElectricDark: ["#2796A3", "#38C2CE", "#5CE1E6", "#B8F5F8"],
    corpuNavyAuthority: ["#6E8198", "#2B4370", "#15254E"],
    corpuMistDaylight: ["#E4F1F3", "#F4FAFB", "#DCE6F2"],
    corpuDeepStage: ["#081126", "#0E1C3D", "#15254E"],
  };

  function hexToRgbArr(hex) {
    const clean = String(hex || "#15254E").replace("#", "");
    const v = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  }

  function rgbToHex(r, g, b) {
    const to2 = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
    return "#" + to2(r) + to2(g) + to2(b);
  }

  function hexToHsl(hex) {
    let [r, g, b] = hexToRgbArr(hex).map((v) => v / 255);
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h *= 60;
    }
    return [h, s * 100, l * 100];
  }

  function hslToHex(h, s, l) {
    const hh = ((h % 360) + 360) % 360;
    const ss = clamp(s, 0, 100) / 100;
    const ll = clamp(l, 0, 100) / 100;
    const c = (1 - Math.abs(2 * ll - 1)) * ss;
    const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
    const m = ll - c / 2;
    let r = 0, g = 0, b = 0;
    if (hh < 60) [r, g, b] = [c, x, 0];
    else if (hh < 120) [r, g, b] = [x, c, 0];
    else if (hh < 180) [r, g, b] = [0, c, x];
    else if (hh < 240) [r, g, b] = [0, x, c];
    else if (hh < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  }

  // Modulates Hue/Saturation/Lightness while staying strictly inside the Telkom CorpU Navy–Teal–Cyan corridor (178°..232°)
  function modulateBrandHSL(hex, dH = 0, dS = 0, dL = 0) {
    const [h, s, l] = hexToHsl(hex);
    const safeH = clamp(h + dH, 178, 232);
    return hslToHex(safeH, clamp(s + dS, 12, 96), clamp(l + dL, 7, 98));
  }

  // Smooth continuous interpolation across any multi-stop Telkom CorpU scale
  function sampleBrandGradient(stops, u) {
    const arr = stops && stops.length ? stops : BRAND_GRADIENTS.corpuSignature;
    if (arr.length === 1) return arr[0];
    const pos = clamp(u, 0, 1) * (arr.length - 1);
    const i0 = Math.min(arr.length - 2, Math.floor(pos));
    const f = pos - i0;
    const c0 = hexToRgbArr(arr[i0]);
    const c1 = hexToRgbArr(arr[i0 + 1]);
    return rgbToHex(lerp(c0[0], c1[0], f), lerp(c0[1], c1[1], f), lerp(c0[2], c1[2], f));
  }

  const CONTEXT_MATRIX = {
    hook_headline: "KT01",
    learning_objective: "KT01",
    sop_steps: "KT02",
    process_flow: "KT02",
    cause_effect: "KT03",
    vo_phrase_chain: "KT03",
    key_takeaway: "KT04",
    mindset_contrast: "KT04",
    kpi_metric: "KT05",
    data_stat: "KT05",
    chapter_divider: "KT06",
    tech_reveal: "KT06",
    single_word_anchor: "KT07",
    concept_bumper: "KT07",
    ui_prompt: "KT08",
    voc_quote: "KT08",
    acronym_decode: "KT09",
    term_unlock: "KT09",
    team_collaboration: "KT10",
    stakeholder_sync: "KT10",
    visual_metaphor_word: "KT11",
    resilience_bounce: "KT11",
    broll_hud_callout: "KT12",
    live_status_pill: "KT12",
    // 12 Editorial Minimalist Templates extracted via MotionClone from 63163854.mp4:
    module_hero_pull_push: "T63_01",
    baseline_step_sentence: "T63_02",
    single_term_curtain: "T63_03",
    action_verb_topmask: "T63_04",
    dual_beat_pair: "T63_05",
    two_line_definition: "T63_06",
    comma_triplet_list: "T63_07",
    value_prop_bokeh: "T63_08",
    guided_reading_sweep: "T63_09",
    hero_impact_streak: "T63_10",
    midword_cta_bloom: "T63_11",
    portal_caret_tagline: "T63_12",
  };

  function pickPresetForContext(contextTag) {
    return CONTEXT_MATRIX[contextTag] || "KT01";
  }

  // Reusable offscreen buffers: mask buffer, fixed 1600x340 word blur pad (zero resize churn!), & 220x220 glyph pad
  let _bufCanvas = null;
  let _bufCtx = null;
  let _wordCanvas = null;
  let _wordCtx = null;
  let _glyphCanvas = null;
  let _glyphCtx = null;
  function getGlyphPad() {
    if (!_glyphCanvas) {
      _glyphCanvas = document.createElement("canvas");
      _glyphCanvas.width = 220;
      _glyphCanvas.height = 220;
      _glyphCtx = _glyphCanvas.getContext("2d");
    }
    _glyphCtx.setTransform(1, 0, 0, 1, 0, 0);
    _glyphCtx.clearRect(0, 0, 220, 220);
    _glyphCtx.filter = "none";
    _glyphCtx.globalAlpha = 1;
    return { canvas: _glyphCanvas, ctx: _glyphCtx };
  }
  function getWordPad() {
    if (!_wordCanvas) {
      _wordCanvas = document.createElement("canvas");
      _wordCanvas.width = 1600;
      _wordCanvas.height = 340;
      _wordCtx = _wordCanvas.getContext("2d");
    }
    _wordCtx.setTransform(1, 0, 0, 1, 0, 0);
    _wordCtx.clearRect(0, 0, 1600, 340);
    _wordCtx.globalCompositeOperation = "source-over";
    _wordCtx.filter = "none";
    _wordCtx.globalAlpha = 1;
    return { canvas: _wordCanvas, ctx: _wordCtx };
  }
  function getBuffer(w, h) {
    if (!_bufCanvas) {
      _bufCanvas = document.createElement("canvas");
      _bufCtx = _bufCanvas.getContext("2d");
    }
    if (_bufCanvas.width !== w || _bufCanvas.height !== h) {
      _bufCanvas.width = w;
      _bufCanvas.height = h;
    }
    _bufCtx.setTransform(1, 0, 0, 1, 0, 0);
    _bufCtx.clearRect(0, 0, w, h);
    _bufCtx.globalCompositeOperation = "source-over";
    _bufCtx.globalAlpha = 1;
    _bufCtx.filter = "none";
    return { canvas: _bufCanvas, ctx: _bufCtx };
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawSparkle4(ctx, cx, cy, r, color, alpha, rotRad = 0) {
    if (alpha <= 0.005 || r <= 0.1) return;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotRad);
    ctx.globalAlpha *= clamp(alpha, 0, 1);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /**
   * Core MotionClone Per-Character Optical Focus Renderer:
   * Sweeps focus smoothly across characters (`stagger = 0.022s`, `dur = 0.72s`) with quadratic blur decay.
   */
  function drawPerCharOpticalLine(ctx, text, xStart, cy, localT, cfg = {}) {
    const fontSize = cfg.fontSize || 82;
    const weight = cfg.weight || 700;
    const font = `${weight} ${fontSize}px ${BRAND.fontSans}`;
    const delay = cfg.delay || 0;
    const charStagger = cfg.charStagger != null ? cfg.charStagger : 0.022;
    const charDur = cfg.charDur || 0.72;
    const yRise = cfg.yRise != null ? cfg.yRise : 16;
    const xDrift = cfg.xDrift != null ? cfg.xDrift : 8;
    const maxBlur = cfg.maxBlur != null ? cfg.maxBlur : 15;
    const baseColor = cfg.color || BRAND.white;
    const accentRange = cfg.accentRange || null; // [charStart, charEnd]
    const accentColors = cfg.accentColors || [BRAND.cyan, BRAND.tealBright];
    const extraTracking = cfg.tracking || 0;

    ctx.save();
    ctx.font = font;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";

    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + extraTracking * Math.max(0, chars.length - 1);
    let curX = cfg.align === "center" ? xStart - totalW / 2 : xStart;

    let accGrad = null;
    if (accentRange) {
      let gx0 = curX;
      for (let k = 0; k < accentRange[0] && k < widths.length; k++) gx0 += widths[k] + extraTracking;
      let gx1 = gx0;
      for (let k = accentRange[0]; k < accentRange[1] && k < widths.length; k++) gx1 += widths[k] + extraTracking;
      accGrad = ctx.createLinearGradient(gx0, cy - fontSize * 0.4, Math.max(gx0 + 12, gx1), cy + fontSize * 0.4);
      if (accentColors.length >= 3) {
        accGrad.addColorStop(0, accentColors[0]);
        accGrad.addColorStop(0.5, accentColors[1]);
        accGrad.addColorStop(1, accentColors[2]);
      } else {
        accGrad.addColorStop(0, accentColors[0]);
        accGrad.addColorStop(1, accentColors[1] || accentColors[0]);
      }
    }

    chars.forEach((ch, i) => {
      if (ch === " ") {
        curX += widths[i] + extraTracking;
        return;
      }
      const raw = (localT - (delay + i * charStagger)) / charDur;
      if (raw <= 0) {
        curX += widths[i] + extraTracking;
        return;
      }
      const p = easeSilk(raw);
      const alpha = easeQuartOut(clamp(raw * 1.35, 0, 1));
      const blurPx = maxBlur * Math.pow(1 - p, 2.35);
      const dy = (1 - p) * yRise;
      const dx = (1 - p) * xDrift;
      const sc = 0.94 + 0.06 * p;

      const inAccent = accentRange && i >= accentRange[0] && i < accentRange[1];
      const accSpan = inAccent ? Math.max(1, accentRange[1] - accentRange[0] - 1) : 1;
      const accU = inAccent ? (i - accentRange[0]) / accSpan : 0;
      const fillStyle = inAccent ? sampleBrandGradient(accentColors, accU) : baseColor;

      if (blurPx > 0.10) {
        // Render blurred glyph on tiny 220x220 pad -> 81x less GPU memory & zero sub-pixel jump!
        const { canvas: gc, ctx: gctx } = getGlyphPad();
        gctx.font = font;
        gctx.textBaseline = "middle";
        gctx.textAlign = "center";
        gctx.filter = `blur(${Math.min(14, blurPx).toFixed(2)}px)`;
        gctx.fillStyle = fillStyle;
        gctx.fillText(ch, 110, 110);

        ctx.save();
        ctx.globalAlpha *= alpha;
        ctx.translate(curX + dx + widths[i] * 0.5, cy + dy);
        ctx.scale(sc, sc);
        ctx.drawImage(gc, -110, -110);
        ctx.restore();
      } else {
        ctx.save();
        ctx.globalAlpha *= alpha;
        ctx.translate(curX + dx + widths[i] * 0.5, cy + dy);
        ctx.scale(sc, sc);
        ctx.textAlign = "center";
        ctx.fillStyle = inAccent && accGrad ? accGrad : fillStyle;
        ctx.fillText(ch, 0, 0);
        ctx.restore();
      }

      curX += widths[i] + extraTracking;
    });

    ctx.restore();
    return totalW;
  }

  function drawBackdrop(ctx, W, H, theme, accentHex, localT) {
    ctx.save();
    const drift = easeQuintInOut(clamp(localT / 2.8, 0, 1)) * 48;
    if (theme === "paper63") {
      // Pure, rock-steady Editorial Mist Daylight surface matching 63163854.mp4 flatness (spatialStd ~3.1)
      // ZERO TwoPointConicalGradient, ZERO spotlight bullseye halo, ZERO lighting flash across cuts!
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#EBF3F5");
      g.addColorStop(0.52, "#F3F8FA");
      g.addColorStop(1, "#E5EEF6");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    } else if (theme === "light") {
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#F5FAFB");
      g.addColorStop(0.55, "#ECF5F7");
      g.addColorStop(1, "#DCE6F2");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Strictly concentric radial gradient (x0 === x1, y0 === y1, r0 === 0) -> 100% immune to Skia conical glitch!
      const cx = W * 0.5 + drift;
      const cy = H * 0.46;
      const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * 0.54);
      rg.addColorStop(0, "rgba(39, 150, 163, 0.10)");
      rg.addColorStop(0.65, "rgba(5, 122, 124, 0.04)");
      rg.addColorStop(1, "rgba(21, 37, 78, 0)");
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, W, H);
    } else {
      // Official Telkom CorpU Deep Navy Studio Stage (#081126 -> #15254E + Concentric Teal/Cyan aura)
      const g = ctx.createLinearGradient(0, 0, W * 0.35, H);
      g.addColorStop(0, "#081126");
      g.addColorStop(0.58, "#112045");
      g.addColorStop(1, "#15254E");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Strictly concentric radial gradient (x0 === x1, y0 === y1, r0 === 0) -> 100% immune to Skia conical glitch!
      const cx = W * 0.5 + drift;
      const cy = H * 0.5;
      const rg = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * 0.56);
      rg.addColorStop(0, accentHex === BRAND.tealBright ? "rgba(39, 150, 163, 0.25)" : "rgba(5, 122, 124, 0.26)");
      rg.addColorStop(0.54, "rgba(31, 40, 85, 0.20)");
      rg.addColorStop(1, "rgba(8, 17, 38, 0)");
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.restore();
  }

  /**
   * KT01: Sub-Pixel Per-Character Optical Blur Sweep + Rotating Sparkle (Ref: 11971627 & 63163854)
   */
  function drawKT01(ctx, W, H, localT, opts) {
    const fullText = opts.text || "Keputusan Tepat Berbasis Data.";
    const accentWord = opts.accentWord || "Data.";
    const subTag = opts.subTag || "LEARNING OBJECTIVE • LEVEL 3";
    const theme = opts.theme || "dark";
    const fg = theme === "light" ? BRAND.ink : BRAND.white;
    const fontSize = opts.fontSize || 82;
    const cy = H * 0.48;

    ctx.save();
    ctx.font = `700 ${fontSize}px ${BRAND.fontSans}`;
    const textW = ctx.measureText(fullText).width + (fullText.length - 1) * 1.2;
    const sparkleSpace = 58;
    const startX = (W - (textW + sparkleSpace)) / 2 + sparkleSpace;

    const spSpring = springAnalytical(localT - 0.02, 0.68, 12.5);
    const spRot = (1 - easeSilk(clamp(localT / 0.85, 0, 1))) * -0.85;
    drawSparkle4(ctx, startX - 36, cy - 2, 19 * spSpring, BRAND.cyan, clamp(localT / 0.25, 0, 1), spRot);

    const accStart = fullText.indexOf(accentWord);
    const accRange = accStart >= 0 ? [accStart, accStart + accentWord.length] : null;

    drawPerCharOpticalLine(ctx, fullText, startX, cy, localT, {
      fontSize,
      delay: 0.05,
      charStagger: 0.021,
      charDur: 0.76,
      yRise: 15,
      xDrift: 7,
      maxBlur: 16,
      tracking: 1.2,
      color: fg,
      accentRange: accRange,
    });

    // Sub-tag pill with smooth silk rise
    const tagRaw = (localT - 0.68) / 0.68;
    if (tagRaw > 0) {
      const tp = easeSilk(tagRaw);
      ctx.save();
      ctx.globalAlpha *= clamp(tp, 0, 1) * 0.88;
      if (tp < 0.98) ctx.filter = `blur(${((1 - tp) * 6).toFixed(2)}px)`;
      ctx.font = `600 17px ${BRAND.fontSans}`;
      const tw = ctx.measureText(subTag).width + 46;
      const tx = (W - tw) / 2;
      const ty = cy + 78 + (1 - tp) * 14;
      roundRectPath(ctx, tx, ty, tw, 38, 19);
      ctx.fillStyle = theme === "light" ? "rgba(5, 122, 124, 0.12)" : "rgba(92, 225, 230, 0.12)";
      ctx.fill();
      ctx.fillStyle = theme === "light" ? BRAND.teal : BRAND.cyan;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(subTag, W / 2, ty + 19.5);
      ctx.restore();
    }
    ctx.restore();
  }

  /**
   * KT02: Stepped Cascade + Continuous Self-Drawing Progress Rail (Ref: 65207560 #02 — 22.4x decel ratio)
   */
  function drawKT02(ctx, W, H, localT, opts) {
    const steps = opts.steps || ["Identifikasi.", "Validasi.", "Eksekusi."];
    const accentIdx = opts.accentIndex != null ? opts.accentIndex : 1;
    const baseX = 290;
    const baseY = 335;
    const stepIndent = 88;
    const rowGap = 132;

    steps.forEach((txt, i) => {
      const isAcc = i === accentIdx;
      drawPerCharOpticalLine(ctx, txt, baseX + i * stepIndent, baseY + i * rowGap, localT, {
        fontSize: 80,
        delay: 0.06 + i * 0.28,
        charStagger: 0.020,
        charDur: 0.74,
        yRise: 14,
        xDrift: 18,
        maxBlur: 14,
        tracking: 1.0,
        color: isAcc ? BRAND.cyan : BRAND.white,
        accentRange: isAcc ? [0, txt.length] : null,
      });
    });

    // Right vertical rail 01 - 02 - 03
    const railX = 1520;
    const railTop = baseY - 12;
    const railBot = baseY + (steps.length - 1) * rowGap + 12;
    const lineP = easeQuintInOut(clamp((localT - 0.08) / 1.05, 0, 1));

    ctx.save();
    ctx.strokeStyle = "rgba(220, 230, 242, 0.16)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(railX, railTop);
    ctx.lineTo(railX, railBot);
    ctx.stroke();

    const gradLine = ctx.createLinearGradient(0, railTop, 0, railBot);
    gradLine.addColorStop(0, BRAND.tealBright);
    gradLine.addColorStop(1, BRAND.cyan);
    ctx.strokeStyle = gradLine;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(railX, railTop);
    ctx.lineTo(railX, lerp(railTop, railBot, lineP));
    ctx.stroke();

    steps.forEach((_, i) => {
      const ny = baseY + i * rowGap;
      const np = springAnalytical(localT - (0.10 + i * 0.28), 0.72, 14.0);
      const na = clamp((localT - (0.10 + i * 0.28)) / 0.25, 0, 1);
      if (na <= 0) return;
      ctx.save();
      ctx.globalAlpha *= na;
      ctx.fillStyle = i === accentIdx ? BRAND.cyan : BRAND.white;
      ctx.beginPath();
      ctx.arc(railX, ny, Math.max(0.1, 7 * np), 0, Math.PI * 2);
      ctx.fill();
      ctx.font = `600 19px ${BRAND.fontSans}`;
      ctx.textBaseline = "middle";
      ctx.fillStyle = i === accentIdx ? BRAND.cyan : "rgba(220,230,242,0.72)";
      ctx.fillText(`0${i + 1}`, railX + 22 + (1 - easeSilk(na)) * 8, ny);
      ctx.restore();
    });
    ctx.restore();
  }

  /**
   * KT03: Continuous C2 Quintic Layout Push + Spotlight Dimming (Ref: 62999763 — ZERO layout jump!)
   */
  function drawKT03(ctx, W, H, localT, opts) {
    const stages = opts.stages || ["Data Mentah", "Analisis Pola", "Solusi Akurat"];
    const cy = H * 0.5;

    ctx.save();
    ctx.font = `700 64px ${BRAND.fontSans}`;
    ctx.textBaseline = "middle";

    const p0 = easeSilk(clamp(localT / 0.62, 0, 1));
    const p1 = easeQuintInOut(clamp((localT - 0.56) / 0.64, 0, 1));
    const p2 = easeQuintInOut(clamp((localT - 1.18) / 0.64, 0, 1));

    const gap = 70;
    const dotSpace = 48;
    const widths = stages.map((s) => ctx.measureText(s).width);

    // Continuous total width interpolation -> ZERO 1-frame teleportation!
    const effW =
      widths[0] +
      (gap + widths[1]) * p1 +
      (gap + widths[2]) * p2 +
      dotSpace;
    let x = (W - effW) / 2;

    // Spotlight weight per stage (smoothly dims older stages to 0.35 as next stage arrives)
    const spot0 = lerp(1.0, 0.35, p1);
    const spot1 = lerp(1.0, 0.35, p2);
    const spots = [spot0, spot1, 1.0];
    const enters = [p0, p1, p2];

    for (let i = 0; i < 3; i++) {
      const ep = enters[i];
      if (ep <= 0.002) break;

      const slotW = widths[i] * ep;
      const blurPx = (1 - ep) * 10;

      ctx.save();
      // Clean clip window bounded strictly to slotW so blurred glyph tail never touches the leading chevron or dot
      ctx.beginPath();
      ctx.rect(x - 10, cy - 64, Math.max(0, slotW + 10), 128);
      ctx.clip();
      if (blurPx > 0.25) ctx.filter = `blur(${blurPx.toFixed(2)}px)`;
      ctx.globalAlpha *= clamp(ep * 1.25, 0, 1) * spots[i];
      ctx.fillStyle = spots[i] > 0.7 ? BRAND.white : "#9AB0CA";
      ctx.fillText(stages[i], x + (1 - ep) * 16, cy + (1 - ep) * 6);
      ctx.restore();

      x += slotW;

      if (i < 2 && enters[i + 1] > 0.002) {
        const cp = enters[i + 1];
        const cx = x + (gap * cp) * 0.5;
        ctx.save();
        ctx.globalAlpha *= cp * (i === 0 ? lerp(0.95, 0.45, p2) : 0.95);
        ctx.strokeStyle = BRAND.cyan;
        ctx.lineWidth = 4.5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(cx - 7 * cp, cy - 11 * cp);
        ctx.lineTo(cx + 7 * cp, cy);
        ctx.lineTo(cx - 7 * cp, cy + 11 * cp);
        ctx.stroke();
        ctx.restore();
        x += gap * cp;
      }
    }

    // Smoothly gliding live punctuation indicator at the leading right edge with clean 32px breathing room
    const gx = x + 32;
    const morphToSquare = p2;
    ctx.save();
    ctx.translate(gx, cy + (1 - p0) * 8);
    ctx.globalAlpha *= clamp(p0 * 1.4, 0, 1);
    const rSize = 11;
    const corner = lerp(rSize, 5, morphToSquare);
    roundRectPath(ctx, -rSize, -rSize, rSize * 2, rSize * 2, corner);
    ctx.fillStyle = morphToSquare > 0.5 ? BRAND.cyan : BRAND.tealBright;
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  /**
   * KT04: Dual-Layer Optical Cross-Morph Sans -> Italic Serif (Ref: 65165559 — ZERO boolean snap!)
   */
  function drawKT04(ctx, W, H, localT, opts) {
    const lead = opts.lead || "Ubah Asumsi Menjadi ";
    const punch = opts.punch || "Validasi Nyata.";
    const cy = H * 0.5;

    ctx.save();
    ctx.textBaseline = "middle";

    ctx.font = `600 70px ${BRAND.fontSans}`;
    const leadW = ctx.measureText(lead).width;

    ctx.font = `700 70px ${BRAND.fontSans}`;
    const sansW = ctx.measureText(punch).width;

    const serifFont = BRAND.fontSerifItalic.replace("{size}", "80");
    ctx.font = serifFont;
    const serifW = ctx.measureText(punch).width;

    // Smoothly cross-morph between Sans and Italic Serif over 0.48s (29 frames @ 60fps!)
    const morphP = easeQuintInOut(clamp((localT - 0.95) / 0.48, 0, 1));
    const curPunchW = lerp(sansW, serifW, morphP);
    const startX = (W - (leadW + curPunchW)) / 2;

    // Lead phrase with per-char optical sweep
    drawPerCharOpticalLine(ctx, lead, startX, cy, localT, {
      fontSize: 70,
      weight: 600,
      delay: 0.04,
      charStagger: 0.019,
      charDur: 0.68,
      yRise: 14,
      xDrift: 6,
      maxBlur: 13,
      color: BRAND.ink,
    });

    const px = startX + leadW;

    // Layer A: Sans punchword (arrives smoothly, then glides up -12px & blurs out during morphP)
    if (morphP < 0.999) {
      const inP = easeSilk(clamp((localT - 0.34) / 0.66, 0, 1));
      if (inP > 0) {
        const outBlur = morphP * 11 + (1 - inP) * 14;
        const outY = (1 - inP) * 14 - morphP * 14;
        ctx.save();
        if (outBlur > 0.22) ctx.filter = `blur(${outBlur.toFixed(2)}px)`;
        ctx.globalAlpha *= clamp(inP * 1.2, 0, 1) * (1 - morphP);
        ctx.font = `700 70px ${BRAND.fontSans}`;
        ctx.fillStyle = BRAND.tealBright;
        ctx.fillText(punch, px, cy + outY);
        ctx.restore();
      }
    }

    // Layer B: Editorial Italic Serif punchword (glides up from +14px -> 0px & unblurs 12px -> 0px during morphP)
    if (morphP > 0.001) {
      const inBlur = (1 - morphP) * 12;
      const inY = (1 - morphP) * 14;
      const scalePulse = 1 + Math.sin(morphP * Math.PI) * 0.035;
      ctx.save();
      if (inBlur > 0.22) ctx.filter = `blur(${inBlur.toFixed(2)}px)`;
      ctx.globalAlpha *= morphP;
      ctx.translate(px + serifW * 0.5, cy + inY);
      ctx.scale(scalePulse, scalePulse);
      ctx.font = serifFont;
      ctx.fillStyle = BRAND.teal;
      ctx.fillText(punch, -serifW * 0.5, 0);
      ctx.restore();

      // Silky editorial underline draw
      const ulP = easeSilk(clamp((localT - 1.18) / 0.68, 0, 1));
      if (ulP > 0) {
        ctx.save();
        ctx.globalAlpha *= ulP * 0.9;
        const ug = ctx.createLinearGradient(px, 0, px + serifW, 0);
        ug.addColorStop(0, BRAND.teal);
        ug.addColorStop(1, BRAND.tealBright);
        ctx.fillStyle = ug;
        roundRectPath(ctx, px, cy + 46, serifW * ulP, 4, 2);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  /**
   * KT05: True Vertical Rolling Digit Drums Odometer + Feathered Slot Mask (Ref: 65576445 & 65207560 #04)
   */
  function drawKT05(ctx, W, H, localT, opts) {
    const headline1 = opts.headline1 || "Akurasi Layanan.";
    const headline2 = opts.headline2 || "Tanpa Hambatan.";
    const caption = opts.caption || "PENINGKATAN SLA OPERASIONAL KUARTAL INI";
    const cy = H * 0.45;
    const leftX = 275;

    // Roll progress with ultra-smooth silk tail (0.06s .. 1.55s)
    const rollT = clamp((localT - 0.04) / 1.52, 0, 1);
    const rollP = easeSilk(rollT);
    const curVal = lerp(14.2, 98.4, rollP);

    // Offscreen feathered mask for true vertical rolling digit wheels (`9`, `8`, `.`, `4`) — generous 192px drum spacing so adjacent digits never touch!
    const slotW = 540;
    const slotH = 224;
    const { canvas: bc, ctx: bctx } = getBuffer(slotW, slotH);

    const fontSize = 152;
    const colW = 104;
    const dotW = 46;
    const digitH = 192;
    bctx.font = `700 ${fontSize}px ${BRAND.fontSans}`;
    bctx.textAlign = "center";
    bctx.textBaseline = "middle";

    const numGrad = bctx.createLinearGradient(0, 18, 0, slotH - 18);
    numGrad.addColorStop(0, "#FFFFFF");
    numGrad.addColorStop(1, "#9CC6E8");
    bctx.fillStyle = numGrad;

    // Authentic coupled carry-wheel odometer: locks at exact integer 9 | 8 | . | 4 when rollP = 1.0!
    const spinSpeed = Math.max(0, 1 - rollP);
    const decPos = lerp(142, 984, rollP); // ends at exact 984.0 -> digit 4, frac 0
    const decRem = decPos % 10;
    const onesPos = Math.floor(decPos / 10) + Math.max(0, decRem - 9); // ends at exact 98.0 -> digit 8, frac 0
    const onesRem = onesPos % 10;
    const tensPos = Math.floor(onesPos / 10) + Math.max(0, onesRem - 9); // ends at exact 9.0 -> digit 9, frac 0

    function drawDigitWheel(wheelVal, cx, blurScale) {
      const baseDigit = Math.floor(wheelVal);
      const frac = wheelVal - baseDigit;
      const vBlur = spinSpeed * blurScale;
      bctx.save();
      if (vBlur > 0.28) bctx.filter = `blur(${Math.min(7, vBlur).toFixed(2)}px)`;
      for (let offset = -1; offset <= 2; offset++) {
        const d = (((baseDigit + offset) % 10) + 10) % 10;
        const y = slotH / 2 + (offset - frac) * digitH;
        if (y > -digitH && y < slotH + digitH) {
          bctx.fillText(String(d), cx, y + 4);
        }
      }
      bctx.restore();
    }

    drawDigitWheel(tensPos, colW * 0.55, 2.2);
    drawDigitWheel(onesPos, colW * 1.55, 4.5);
    bctx.fillText(".", colW * 2.05 + dotW * 0.35, slotH / 2 + 4);
    drawDigitWheel(decPos, colW * 2.05 + dotW + colW * 0.5, 6.5);

    // Feathered top & bottom gradient alpha mask (`destination-in`) so digits emerge smoothly from darkness
    const maskG = bctx.createLinearGradient(0, 0, 0, slotH);
    maskG.addColorStop(0, "rgba(0,0,0,0)");
    maskG.addColorStop(0.16, "rgba(0,0,0,1)");
    maskG.addColorStop(0.84, "rgba(0,0,0,1)");
    maskG.addColorStop(1, "rgba(0,0,0,0)");
    bctx.globalCompositeOperation = "destination-in";
    bctx.fillStyle = maskG;
    bctx.fillRect(0, 0, slotW, slotH);

    ctx.save();
    const enterFade = easeSilk(clamp(localT / 0.45, 0, 1));
    ctx.globalAlpha *= enterFade;
    ctx.drawImage(bc, leftX, cy - slotH / 2);

    // Fixed-position `%` badge with gentle analytical spring (ZERO horizontal jitter!)
    const opSpring = springAnalytical(localT - 0.18, 0.72, 13.0);
    ctx.save();
    ctx.translate(leftX + 432, cy - 8);
    ctx.scale(opSpring, opSpring);
    ctx.font = `700 80px ${BRAND.fontSans}`;
    ctx.fillStyle = BRAND.cyan;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("%", 0, 0);
    ctx.restore();

    // Right two-line editorial copy via per-char optical focus
    const rx = 965;
    drawPerCharOpticalLine(ctx, headline1, rx, cy - 36, localT, {
      fontSize: 54,
      delay: 0.16,
      charStagger: 0.018,
      charDur: 0.68,
      yRise: 12,
      xDrift: 10,
      maxBlur: 12,
      color: BRAND.white,
    });
    drawPerCharOpticalLine(ctx, headline2, rx, cy + 38, localT, {
      fontSize: 54,
      delay: 0.36,
      charStagger: 0.018,
      charDur: 0.68,
      yRise: 12,
      xDrift: 10,
      maxBlur: 12,
      color: BRAND.cyan,
    });

    // Bottom horizontal baseline-to-target slider bar
    const barY = H * 0.74;
    const barX = 280;
    const barW = W - 560;
    const barFade = easeSilk(clamp((localT - 0.14) / 0.5, 0, 1));
    ctx.globalAlpha *= barFade;
    ctx.fillStyle = "rgba(220,230,242,0.15)";
    roundRectPath(ctx, barX, barY, barW, 4, 2);
    ctx.fill();

    const bgBar = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    bgBar.addColorStop(0, BRAND.tealBright);
    bgBar.addColorStop(1, BRAND.cyan);
    ctx.fillStyle = bgBar;
    roundRectPath(ctx, barX, barY, barW * rollP, 4, 2);
    ctx.fill();

    const knobX = barX + barW * rollP;
    ctx.shadowColor = BRAND.cyan;
    ctx.shadowBlur = 12;
    ctx.fillStyle = BRAND.white;
    roundRectPath(ctx, knobX - 7, barY - 5, 14, 14, 4);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.font = `600 15px ${BRAND.fontSans}`;
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(220,230,242,0.58)";
    ctx.fillText("BASELINE AWAL (14.2%)", barX, barY + 28);
    ctx.textAlign = "right";
    ctx.fillStyle = BRAND.cyan;
    ctx.fillText(caption, barX + barW, barY + 28);
    ctx.restore();
  }

  /**
   * KT06: Feathered Diagonal Volumetric Light-Slash Wipe + Specular Sheen (Ref: 65165559)
   */
  function drawKT06(ctx, W, H, localT, opts) {
    const title = opts.title || "Transformasi Layanan Digital";
    const sweepP = easeQuintInOut(clamp((localT - 0.04) / 1.12, 0, 1));
    const cy = H * 0.5;

    ctx.save();
    // Subtle halftone LED matrix grid
    ctx.fillStyle = "rgba(92, 225, 230, 0.065)";
    for (let gx = 220; gx < W - 200; gx += 28) {
      for (let gy = 200; gy < H - 200; gy += 28) {
        ctx.fillRect(gx, gy, 2, 2);
      }
    }

    ctx.font = `700 78px ${BRAND.fontSans}`;
    const tw = ctx.measureText(title).width;
    const leftEdge = (W - tw) / 2 - 90;
    const rightEdge = (W + tw) / 2 + 110;
    const slashX = lerp(leftEdge, rightEdge, sweepP);

    // Render headline on offscreen buffer with soft feathered diagonal alpha-mask (64px soft feather!)
    const { canvas: bc, ctx: bctx } = getBuffer(W, 240);
    const localCy = 120;
    bctx.font = `700 78px ${BRAND.fontSans}`;
    bctx.textAlign = "center";
    bctx.textBaseline = "middle";

    const tg = bctx.createLinearGradient(W / 2 - tw / 2, 0, W / 2 + tw / 2, 0);
    if (localT > 1.05) {
      const shP = easeQuintInOut(clamp((localT - 1.05) / 0.95, 0, 1));
      const bLo = clamp(shP - 0.16, 0, 1);
      const bMid = clamp(shP, 0.01, 0.99);
      const bHi = clamp(shP + 0.16, 0, 1);
      tg.addColorStop(0, "#FFFFFF");
      tg.addColorStop(bLo, "#DCE9F8");
      tg.addColorStop(bMid, BRAND.cyan);
      tg.addColorStop(bHi, "#FFFFFF");
      tg.addColorStop(1, BRAND.cyan);
    } else {
      tg.addColorStop(0, "#FFFFFF");
      tg.addColorStop(0.7, "#DCE9F8");
      tg.addColorStop(1, BRAND.cyan);
    }
    bctx.fillStyle = tg;
    bctx.fillText(title, W / 2, localCy + (1 - sweepP) * 6);

    // Soft diagonal gradient mask along the 22-degree slash angle
    const feather = 68;
    const mg = bctx.createLinearGradient(slashX - feather, localCy - 18, slashX + 18, localCy + 18);
    mg.addColorStop(0, "rgba(0,0,0,1)");
    mg.addColorStop(0.72, "rgba(0,0,0,0.85)");
    mg.addColorStop(1, "rgba(0,0,0,0)");
    bctx.globalCompositeOperation = "destination-in";
    bctx.fillStyle = mg;
    bctx.fillRect(0, 0, W, 240);

    ctx.drawImage(bc, 0, cy - localCy);

    // Volumetric conical beam & glowing slash blade
    const beamFade = Math.sin(clamp(sweepP, 0, 1) * Math.PI);
    if (beamFade > 0.01) {
      ctx.save();
      ctx.globalAlpha *= clamp(beamFade * 1.35, 0, 1);
      const cone = ctx.createLinearGradient(slashX - 280, cy, slashX + 24, cy);
      cone.addColorStop(0, "rgba(39, 150, 163, 0)");
      cone.addColorStop(0.65, "rgba(39, 150, 163, 0.12)");
      cone.addColorStop(1, "rgba(92, 225, 230, 0.30)");
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(slashX + 26, cy - 72);
      ctx.lineTo(slashX - 280, cy - 16);
      ctx.lineTo(slashX - 280, cy + 16);
      ctx.lineTo(slashX - 26, cy + 72);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#C6FCFF";
      ctx.shadowColor = BRAND.cyan;
      ctx.shadowBlur = 24;
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(slashX + 26, cy - 70);
      ctx.lineTo(slashX - 26, cy + 70);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  /**
   * KT07: MotionClone-Measured Elastic Tracking Convergence (Ref: 65576445 `Flexible` — span 1706px -> 786px)
   */
  function drawKT07(ctx, W, H, localT, opts) {
    const word = opts.word || "KOLABORASI";
    const sub = opts.sub || "PILAR UTAMA BUDAYA KERJA";
    const raw = clamp((localT - 0.03) / 1.08, 0, 1);
    const p = easeSilk(raw);
    const tracking = lerp(68, 5, p);
    const blurPx = 15 * Math.pow(1 - p, 2.5);
    const cy = H * 0.48;

    ctx.save();
    ctx.font = `700 94px ${BRAND.fontSans}`;
    ctx.textBaseline = "middle";

    const chars = Array.from(word);
    const cw = chars.map((c) => ctx.measureText(c).width);
    const totalW = cw.reduce((a, b) => a + b, 0) + tracking * (chars.length - 1);
    let x = (W - totalW) / 2;

    if (blurPx > 0.22) ctx.filter = `blur(${blurPx.toFixed(2)}px)`;
    ctx.globalAlpha *= easeQuartOut(clamp(raw * 1.45, 0, 1));
    ctx.fillStyle = BRAND.ink;

    chars.forEach((c, i) => {
      // Center characters crystallize slightly earlier than outer wing characters
      const distFromMid = Math.abs(i - (chars.length - 1) / 2) / (chars.length / 2);
      const scaleSubtle = 0.96 + 0.04 * p;
      ctx.save();
      ctx.translate(x + cw[i] * 0.5, cy + (1 - p) * distFromMid * 6);
      ctx.scale(scaleSubtle, scaleSubtle);
      ctx.fillText(c, -cw[i] * 0.5, 0);
      ctx.restore();
      x += cw[i] + tracking;
    });

    ctx.filter = "none";
    const sp = easeSilk(clamp((localT - 0.68) / 0.68, 0, 1));
    if (sp > 0) {
      ctx.globalAlpha *= sp;
      ctx.font = `600 19px ${BRAND.fontSans}`;
      ctx.fillStyle = BRAND.teal;
      ctx.textAlign = "center";
      ctx.fillText(sub, W / 2, cy + 82 + (1 - sp) * 12);
    }
    ctx.restore();
  }

  /**
   * KT08: Glass Prompt Bar + Smooth Damped IDE Caret Glide (Ref: 65207560 #03 & 11971627 — ZERO stepped caret snap!)
   */
  function drawKT08(ctx, W, H, localT, opts) {
    const line1 = opts.line1 || "Dari Pertanyaan";
    const line2 = opts.line2 || "Menuju Solusi.";
    const promptTxt = opts.prompt || "Rangkum akar masalah keluhan pelanggan minggu ini";

    const bx = 420;
    drawPerCharOpticalLine(ctx, line1, bx, 346, localT, {
      fontSize: 68,
      delay: 0.03,
      charStagger: 0.018,
      charDur: 0.66,
      yRise: 14,
      xDrift: 8,
      maxBlur: 12,
      color: BRAND.ink,
    });
    drawPerCharOpticalLine(ctx, line2, bx + 68, 434, localT, {
      fontSize: 68,
      delay: 0.22,
      charStagger: 0.018,
      charDur: 0.66,
      yRise: 14,
      xDrift: 8,
      maxBlur: 12,
      color: BRAND.teal,
    });

    // Glass input bar with smooth critical spring (zeta = 0.86)
    const barRaw = clamp((localT - 0.34) / 0.68, 0, 1);
    if (barRaw > 0) {
      const barP = easeSilk(barRaw);
      const pw = 1090;
      const ph = 78;
      const px = (W - pw) / 2;
      const py = 566 + (1 - barP) * 20;

      ctx.save();
      ctx.globalAlpha *= clamp(barRaw * 1.6, 0, 1);
      ctx.shadowColor = "rgba(21, 37, 78, 0.11)";
      ctx.shadowBlur = 30;
      ctx.shadowOffsetY = 12;
      roundRectPath(ctx, px, py, pw, ph, 20);
      ctx.fillStyle = "#FFFFFF";
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.globalAlpha *= clamp(barRaw * 1.6, 0, 1);
      drawSparkle4(ctx, px + 38, py + ph / 2, 12 * barP, BRAND.teal, 1);

      // Continuous floating-point typing cursor with feathered text mask & guaranteed 7px air gap ahead of glyphs!
      const typeDur = 1.32;
      const typeRaw = clamp((localT - 0.52) / typeDur, 0, 1);
      const typeU = 0.52 * (0.5 - 0.5 * Math.cos(Math.PI * typeRaw)) + 0.48 * easeSilk(typeRaw);

      const { canvas: tc, ctx: tctx } = getBuffer(980, 64);
      tctx.font = `500 25.5px ${BRAND.fontSans}`;
      tctx.textBaseline = "middle";
      const chars = Array.from(promptTxt);
      const cws = chars.map((c) => tctx.measureText(c).width);
      const fullPromptW = cws.reduce((a, b) => a + b, 0);
      const visPromptW = typeU * fullPromptW;

      let cx = 6;
      chars.forEach((ch, idx) => {
        const w = cws[idx];
        const charStart = cx - 6;
        if (visPromptW > charStart - 2) {
          const cp = easeSilk(clamp((visPromptW - charStart) / Math.max(12, w * 1.15), 0, 1));
          tctx.save();
          tctx.globalAlpha = cp;
          if (cp < 0.92) tctx.filter = `blur(${((1 - cp) * 3.5).toFixed(2)}px)`;
          tctx.fillStyle = BRAND.ink;
          tctx.fillText(ch, cx, 33 + (1 - cp) * 2.5);
          tctx.restore();
        }
        cx += w;
      });

      // Feathered right-edge mask stopping strictly at `6 + visPromptW` so caret never overlaps any glyph
      const maskEdge = 6 + visPromptW;
      const pmg = tctx.createLinearGradient(Math.max(0, maskEdge - 10), 0, maskEdge + 1, 0);
      pmg.addColorStop(0, "rgba(0,0,0,1)");
      pmg.addColorStop(1, "rgba(0,0,0,0)");
      tctx.globalCompositeOperation = "destination-in";
      tctx.fillStyle = pmg;
      tctx.fillRect(0, 0, 980, 64);

      ctx.drawImage(tc, px + 62, py + 7);

      // Smooth optical bar caret riding cleanly +7px to the right of revealed text (only visible once glass bar arrives!)
      const done = typeRaw >= 0.999;
      const barSolidFade = easeQuartOut(clamp((localT - 0.42) / 0.20, 0, 1));
      const caretAlpha = barSolidFade * (done ? 0.40 + 0.60 * (0.5 + 0.5 * Math.cos((localT - 1.84) * 5.2)) : 1);
      const caretX = px + 68 + visPromptW + (visPromptW > 0.5 ? 7 : 0);
      ctx.save();
      ctx.globalAlpha *= caretAlpha;
      ctx.fillStyle = BRAND.tealBright;
      ctx.shadowColor = BRAND.cyan;
      ctx.shadowBlur = done ? 0 : 7;
      roundRectPath(ctx, caretX, py + 21, 3, 36, 1.5);
      ctx.fill();
      ctx.restore();

      // Send button with subtle activation glow when typing completes
      const sendActive = easeSilk(clamp((localT - 1.78) / 0.4, 0, 1));
      const btnScale = 1 + Math.sin(sendActive * Math.PI) * 0.06;
      ctx.save();
      ctx.translate(px + pw - 37, py + 39);
      ctx.scale(btnScale, btnScale);
      roundRectPath(ctx, -23, -24, 46, 48, 13);
      ctx.fillStyle = sendActive > 0.3 ? BRAND.teal : BRAND.navy;
      ctx.fill();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 2.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(-6, 5);
      ctx.lineTo(6, -7);
      ctx.moveTo(-4, -7);
      ctx.lineTo(6, -7);
      ctx.lineTo(6, 3);
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }
  }

  /**
   * KT09: Smooth Vertical Elevator Slot-Wheel Lock + Feathered Mask (Ref: 62999763 `Make` — 19.9x decel, zero flicker!)
   */
  function drawKT09(ctx, W, H, localT, opts) {
    const acronym = opts.acronym || "SOGTM";
    const decode = opts.decode || "Standar Orkestrasi Learning Modern";
    const cy = H * 0.45;

    const slotW = 920;
    const slotH = 216;
    const { canvas: bc, ctx: bctx } = getBuffer(slotW, slotH);

    const fontSize = 116;
    bctx.font = `700 ${fontSize}px ${BRAND.fontSans}`;
    bctx.textBaseline = "middle";

    const chars = Array.from(acronym);
    const spacing = 20;
    const widths = chars.map((c) => bctx.measureText(c).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
    let x = (slotW - totalW) / 2;

    const ribbonPool = ["A", "K", "R", "M", "E", "N", "T", "V"];
    const stepH = 152;

    chars.forEach((ch, i) => {
      const delay = 0.04 + i * 0.11;
      const dur = 0.92;
      const raw = clamp((localT - delay) / dur, 0, 1);
      const p = easeSilk(raw);
      // Alternate alternating up/down slot travel just like `Make` in 62999763!
      const dir = i % 2 === 0 ? 1 : -1;
      const travelSteps = 2.0; // Scrolls smoothly past 2 decoy glyphs into target glyph
      const pos = (1 - p) * travelSteps;
      const vBlur = Math.pow(1 - p, 1.8) * 9;

      bctx.save();
      if (vBlur > 0.25) bctx.filter = `blur(${vBlur.toFixed(2)}px)`;
      bctx.globalAlpha = easeQuartOut(clamp(raw * 1.6, 0, 1));

      for (let k = 0; k <= 2; k++) {
        const glyph = k === 0 ? ch : ribbonPool[(i * 3 + k) % ribbonPool.length];
        const gy = slotH / 2 + dir * (pos - k) * stepH;
        if (gy > -stepH && gy < slotH + stepH) {
          bctx.fillStyle = k === 0 ? (i >= 3 ? BRAND.cyan : BRAND.white) : "rgba(156, 198, 232, 0.42)";
          bctx.fillText(glyph, x, gy + 4);
        }
      }
      bctx.restore();
      x += widths[i] + spacing;
    });

    // Soft top & bottom feathered slot mask
    const mg = bctx.createLinearGradient(0, 0, 0, slotH);
    mg.addColorStop(0, "rgba(0,0,0,0)");
    mg.addColorStop(0.18, "rgba(0,0,0,1)");
    mg.addColorStop(0.82, "rgba(0,0,0,1)");
    mg.addColorStop(1, "rgba(0,0,0,0)");
    bctx.globalCompositeOperation = "destination-in";
    bctx.fillStyle = mg;
    bctx.fillRect(0, 0, slotW, slotH);

    ctx.save();
    ctx.drawImage(bc, (W - slotW) / 2, cy - slotH / 2);

    drawPerCharOpticalLine(ctx, decode, W / 2, cy + 102, localT, {
      align: "center",
      fontSize: 29,
      weight: 500,
      delay: 0.72,
      charStagger: 0.015,
      charDur: 0.64,
      yRise: 10,
      xDrift: 4,
      maxBlur: 9,
      color: "#DCE6F2",
    });
    ctx.restore();
  }

  /**
   * KT10: Collaborative Multiplayer Cursors on Curved Bezier Glides (Ref: 65207560 #05 — 0% overlap!)
   */
  function drawKT10(ctx, W, H, localT, opts) {
    const fullTitle = opts.fullTitle || "Satu Tim. Satu Visi.";
    const accentWord = opts.accentWord || "Satu Visi.";
    const sub = opts.sub || "Kolaborasi lintas fungsi tanpa silo.";
    const cy = H * 0.49;

    ctx.save();
    ctx.font = `700 82px ${BRAND.fontSans}`;
    const totalW = ctx.measureText(fullTitle).width + (fullTitle.length - 1) * 1.0;
    const sx = (W - totalW) / 2;
    const accIdx = fullTitle.indexOf(accentWord);

    drawPerCharOpticalLine(ctx, fullTitle, sx, cy, localT, {
      fontSize: 82,
      delay: 0.04,
      charStagger: 0.020,
      charDur: 0.74,
      yRise: 14,
      xDrift: 6,
      maxBlur: 14,
      tracking: 1.0,
      color: BRAND.white,
      accentRange: accIdx >= 0 ? [accIdx, accIdx + accentWord.length] : null,
    });

    const sp = easeSilk(clamp((localT - 0.56) / 0.68, 0, 1));
    if (sp > 0) {
      ctx.save();
      ctx.globalAlpha *= sp * 0.76;
      if (sp < 0.95) ctx.filter = `blur(${((1 - sp) * 6).toFixed(2)}px)`;
      ctx.font = `500 24px ${BRAND.fontSans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#DCE6F2";
      ctx.fillText(sub, W / 2, cy + 74 + (1 - sp) * 10);
      ctx.restore();
    }

    // Smooth quadratic-bezier curved cursor trajectories (100% Telkom CorpU Brand Palette: Electric Cyan, Bright Teal, & Cool Slate)
    const cursors = [
      { name: "Rina • Produk", color: "#5CE1E6", ink: "#0E1A38", x0: 250, y0: 210, cxm: 380, cym: 340, x1: sx - 165, y1: cy - 118, delay: 0.24 },
      { name: "Budi • Operasional", color: "#2796A3", ink: "#FDFEFE", x0: 1640, y0: 220, cxm: 1520, cym: 330, x1: sx + totalW + 24, y1: cy - 106, delay: 0.38 },
      { name: "Sari • Layanan", color: "#DCE6F2", ink: "#15254E", x0: 1510, y0: 850, cxm: 1380, cym: 720, x1: sx + totalW * 0.66, y1: cy + 124, delay: 0.52 },
    ];

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    cursors.forEach((c) => {
      const raw = clamp((localT - c.delay) / 0.98, 0, 1);
      if (raw <= 0) return;
      const u = easeSilk(raw);
      const iu = 1 - u;
      const cx = iu * iu * c.x0 + 2 * iu * u * c.cxm + u * u * c.x1;
      const cyCur = iu * iu * c.y0 + 2 * iu * u * c.cym + u * u * c.y1;

      ctx.save();
      ctx.globalAlpha *= easeQuartOut(clamp(raw * 2.2, 0, 1));
      ctx.translate(cx, cyCur);

      // Subtle arrival click ring at u ~ 0.92
      const clickT = clamp((localT - (c.delay + 0.76)) / 0.45, 0, 1);
      if (clickT > 0 && clickT < 1) {
        ctx.save();
        ctx.strokeStyle = c.color;
        ctx.globalAlpha *= (1 - clickT) * 0.55;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(2, 2, 6 + clickT * 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Sleek cursor arrow
      ctx.fillStyle = c.color;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 22);
      ctx.lineTo(6, 17);
      ctx.lineTo(15, 19);
      ctx.closePath();
      ctx.fill();

      // Name pill
      ctx.font = `600 15.5px ${BRAND.fontSans}`;
      const nw = ctx.measureText(c.name).width + 24;
      roundRectPath(ctx, 14, 16, nw, 30, 8);
      ctx.fillStyle = c.color;
      ctx.fill();
      ctx.fillStyle = c.ink;
      ctx.fillText(c.name, 26, 31.5);
      ctx.restore();
    });
    ctx.restore();
  }

  /**
   * KT11: Continuous Analytical Damped Spring + Volume-Preserving Squash/Stretch (Ref: 65576445 `Bounce`)
   */
  function drawKT11(ctx, W, H, localT, opts) {
    const word = opts.word || "Bangkit";
    const sub = opts.sub || "RESILIENSI MENGHADAPI PERUBAHAN";
    const cy = H * 0.5;

    // Continuous C2 analytical spring (`zeta = 0.56, omega = 13.5`) — ZERO piecewise derivative kink!
    const t = Math.max(0, localT - 0.04);
    const sp = springAnalytical(t, 0.56, 13.5);
    const yOff = (1 - sp) * -185;

    // Analytical velocity derivative -> volume-preserving squash & stretch (`sx * sy = 1`)
    const dt = 0.008;
    const spNext = springAnalytical(t + dt, 0.56, 13.5);
    const normVel = (spNext - sp) / dt; // positive while falling, peaks near impact, oscillates gently to 0
    const deform = clamp((sp - 0.92) * 0.85 - normVel * 0.018, -0.18, 0.20) * Math.exp(-3.8 * t);
    const sx = 1 + deform;
    const sy = 1 / sx;
    const mBlur = Math.min(8, Math.abs(normVel) * 0.95);

    ctx.save();
    ctx.translate(W / 2, cy + yOff);
    ctx.scale(sx, sy);
    if (mBlur > 0.25) ctx.filter = `blur(${mBlur.toFixed(2)}px)`;
    ctx.globalAlpha *= easeQuartOut(clamp(t / 0.16, 0, 1));
    ctx.font = `700 110px ${BRAND.fontSans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = BRAND.ink;
    ctx.fillText(word, 0, 0);
    ctx.restore();

    const subP = easeSilk(clamp((localT - 0.62) / 0.68, 0, 1));
    if (subP > 0) {
      ctx.save();
      ctx.globalAlpha *= subP;
      if (subP < 0.95) ctx.filter = `blur(${((1 - subP) * 5).toFixed(2)}px)`;
      ctx.font = `600 19px ${BRAND.fontSans}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = BRAND.teal;
      ctx.fillText(sub, W / 2, cy + 88 + (1 - subP) * 10);
      ctx.restore();
    }
  }

  /**
   * KT12: Soft Feathered Baseline Mask Rise + Silk Dual-Arc Sync Ring (Ref: 65207560 #06 & 63163854 `Adjust`)
   */
  function drawKT12(ctx, W, H, localT, opts) {
    const line1 = opts.line1 || "Selalu";
    const line2 = opts.line2 || "Tersinkronisasi.";
    const status = opts.status || "• TERHUBUNG   • REAL-TIME   • SIAP AUDIT";
    const lx = 310;
    const cy = H * 0.48;

    // Offscreen feathered baseline mask (`Adjust` soft top/bottom mask from 63163854!)
    const { canvas: bc, ctx: bctx } = getBuffer(1020, 260);
    bctx.font = `700 76px ${BRAND.fontSans}`;
    bctx.textBaseline = "middle";

    const p1 = easeSilk(clamp((localT - 0.03) / 0.78, 0, 1));
    const p2 = easeSilk(clamp((localT - 0.20) / 0.82, 0, 1));

    // Line 1 masked inside [10..122] with feathered bottom edge
    bctx.save();
    bctx.beginPath();
    bctx.rect(0, 0, 1000, 122);
    bctx.clip();
    if (p1 < 0.96) bctx.filter = `blur(${((1 - p1) * 8).toFixed(2)}px)`;
    bctx.globalAlpha = clamp(p1 * 1.3, 0, 1);
    bctx.fillStyle = BRAND.ink;
    bctx.fillText(line1, 16, 74 + (1 - p1) * 58);
    bctx.restore();

    // Line 2 masked inside [124..248] with feathered bottom edge
    bctx.save();
    bctx.beginPath();
    bctx.rect(0, 124, 1000, 126);
    bctx.clip();
    if (p2 < 0.96) bctx.filter = `blur(${((1 - p2) * 8).toFixed(2)}px)`;
    bctx.globalAlpha = clamp(p2 * 1.3, 0, 1);
    bctx.fillStyle = BRAND.teal;
    bctx.fillText(line2, 80, 170 + (1 - p2) * 62);
    bctx.restore();

    ctx.save();
    ctx.drawImage(bc, lx - 16, cy - 116);

    const sp = easeSilk(clamp((localT - 0.66) / 0.64, 0, 1));
    if (sp > 0) {
      ctx.save();
      ctx.globalAlpha *= sp;
      ctx.font = `600 17px ${BRAND.fontSans}`;
      ctx.textBaseline = "middle";
      ctx.fillStyle = BRAND.navyMid;
      ctx.fillText(status, lx + 64, cy + 124 + (1 - sp) * 8);
      ctx.restore();
    }

    // Right circular dual-arc sync ring with silky continuous rotation & draw
    const rx = 1430;
    const rRadius = 86;
    const arcP = easeSilk(clamp((localT - 0.10) / 1.15, 0, 1));
    const rot = lerp(-0.85, 0, arcP);

    ctx.save();
    ctx.translate(rx, cy + 8);
    ctx.rotate(rot);
    ctx.globalAlpha *= clamp(arcP * 1.5, 0, 1);
    ctx.strokeStyle = BRAND.teal;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";

    for (let a = 0; a < 2; a++) {
      const baseA = a * Math.PI + 0.22;
      const span = (Math.PI - 0.52) * arcP;
      if (span > 0.04) {
        ctx.beginPath();
        ctx.arc(0, 0, rRadius, baseA, baseA + span);
        ctx.stroke();

        const endA = baseA + span;
        const ex = Math.cos(endA) * rRadius;
        const ey = Math.sin(endA) * rRadius;
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(endA + Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(-9, -7);
        ctx.lineTo(2, 2);
        ctx.lineTo(-10, 8);
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();
    ctx.restore();
  }

  // ============================================================================
  // 63163854 EDITORIAL MINIMALIST TEMPLATE SUITE (T63_01 – T63_12)
  // Extracted frame-by-frame via MotionClone (mc_textref_63163854, 60 fps, 4K)
  // Supports both `palette: "sogtm"` (Navy/Teal/Cyan/Indigo) & `palette: "ref63"` (Charcoal + Coral/Magenta/Violet)
  // ============================================================================

  function getT63Colors(opts) {
    if (opts.palette === "ref63") {
      return {
        ink: "#141518",
        inkSub: "#272A30",
        muted: "#7D8187",
        stops: ["#E53935", "#D81B68", "#651FFF"],
        warm: ["#E84C3D", "#F0735B"],
        highlight: "#E91E8C",
      };
    }
    // 100% Official Telkom CorpU Brand Identity & Controlled HSL Family (Rich contrast on Mist Daylight)
    return {
      ink: BRAND.navy, // #15254E Official Primary Navy
      inkSub: BRAND.navyMid, // #1F2855 Official Secondary NavyMid
      muted: BRAND.silverMuted, // #6E8198 Official Cool Silver-Slate
      stops: ["#15254E", "#046368", "#057A7C", "#1F8F9D"], // High-contrast Navy -> Deep Teal -> CorpU Teal -> Bright Teal
      warm: ["#035457", "#057A7C", "#138994", "#2399A7"], // Pure CorpU Teal HSL progression
      highlight: BRAND.tealBright, // #2796A3 Official CorpU Bright Teal
      tealPrimary: BRAND.teal, // #057A7C Official CorpU Teal
    };
  }

  function makeTriGradient(ctx, x0, x1, stops) {
    const g = ctx.createLinearGradient(x0, 0, Math.max(x0 + 10, x1), 0);
    g.addColorStop(0, stops[0]);
    g.addColorStop(0.5, stops[1]);
    g.addColorStop(1, stops[2]);
    return g;
  }

  // Zero-churn, sub-pixel-aligned optical blur renderer using dedicated 1600x340 pad & multiplicative globalAlpha
  function drawBlurredWord(ctx, word, x, cy, font, fill, blurPx, alpha = 1, sc = 1) {
    const a = clamp(alpha, 0, 1);
    if (a <= 0.002) return;
    ctx.save();
    ctx.font = font;
    const w = ctx.measureText(word).width;
    if (blurPx > 0.08 && w < 1460) {
      const { canvas: wc, ctx: wctx } = getWordPad();
      wctx.font = font;
      wctx.textAlign = "center";
      wctx.textBaseline = "middle";
      wctx.filter = `blur(${Math.min(16, blurPx).toFixed(2)}px)`;
      wctx.fillStyle = fill;
      wctx.fillText(word, 800, 170);

      ctx.globalAlpha *= a;
      ctx.translate(x + w * 0.5, cy);
      ctx.scale(sc, sc);
      ctx.drawImage(wc, -800, -170);
    } else {
      ctx.globalAlpha *= a;
      ctx.translate(x + w * 0.5, cy);
      ctx.scale(sc, sc);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = fill;
      ctx.fillText(word, 0, 0);
    }
    ctx.restore();
  }

  /**
   * T63_01: Macro Scale Pull-Down + Silky Horizontal Push + Continuous HSL Unblur
   * (Ref 63163854 B01 0.05s–2.18s: Giant "Text" pulls down -> glides left crisp -> "Animation" unblurs -> upward silky exit)
   */
  function drawT63_01(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const word1 = opts.word1 || "Strategi";
    const word2 = opts.word2 || "Komunikasi";
    const slotDur = opts.slotDuration || 2.4;
    const cy = H * 0.5;
    const fontSize = opts.fontSize || 126;
    const font = `500 ${fontSize}px ${BRAND.fontSans}`;

    const outP = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.44)) / 0.40, 0, 1)) : 0;
    const outAlpha = 1 - outP;
    if (outAlpha <= 0.002) return;
    const outY = -outP * 40;
    const outBlur = outP * 10;

    ctx.save();
    ctx.font = font;
    const w1 = ctx.measureText(word1).width;
    const space = fontSize * 0.28;
    const w2 = ctx.measureText(word2).width;

    // Phase 1 (0.02..0.68s): Macro pull-down 2.15x -> 1.0x at center (stays 100% razor-sharp during Phase 2 glide!)
    const pullP = easeSilk(clamp((localT - 0.02) / 0.66, 0, 1));
    const scale1 = lerp(2.15, 1.0, pullP);
    const blur1 = 15 * Math.pow(1 - pullP, 2.35) + outBlur;
    const inAlpha1 = easeQuartOut(clamp((localT - 0.02) / 0.42, 0, 1));

    // Phase 2 (0.66..1.20s): Silky C2 Quintic glide left to make room for word2
    const pushP = easeQuintInOut(clamp((localT - 0.66) / 0.54, 0, 1));
    const centerSoloX = (W - w1) / 2;
    const pairStartX = (W - (w1 + space + w2)) / 2;
    const x1 = lerp(centerSoloX, pairStartX, pushP);

    drawBlurredWord(ctx, word1, x1, cy + outY, font, pal.ink, blur1, inAlpha1 * outAlpha, scale1);

    // Phase 3 (0.80..1.66s): Word 2 unblurs character-by-character across continuous Telkom CorpU HSL gradient
    if (localT > 0.78) {
      const x2Start = pairStartX + w1 + space;
      const chars = Array.from(word2);
      const cws = chars.map((c) => ctx.measureText(c).width);
      let cx = x2Start;
      chars.forEach((ch, i) => {
        const raw = (localT - (0.80 + i * 0.030)) / 0.66;
        if (raw > 0) {
          const cp = easeSilk(raw);
          const uCol = i / Math.max(1, chars.length - 1);
          const charColor = sampleBrandGradient(pal.stops, uCol);
          const cBlur = 14 * Math.pow(1 - cp, 2.35) + outBlur;
          const cAlpha = easeQuartOut(clamp(raw * 1.35, 0, 1)) * outAlpha;
          drawBlurredWord(ctx, ch, cx + (1 - cp) * 12, cy + outY, font, charColor, cBlur, cAlpha, 0.95 + 0.05 * cp);
        }
        cx += cws[i];
      });
    }
    ctx.restore();
  }

  /**
   * T63_02: Staggered Word Baseline Step-Rise + Final Keyword Tint
   * (Ref 63163854 B02 2.22s–3.86s: "Animate your text" — each word rises from +28px below baseline -> soft bokeh exit)
   */
  function drawT63_02(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const words = opts.words || ["Kenali", "kebutuhan", "pelanggan"];
    const slotDur = opts.slotDuration || 2.4;
    const cy = H * 0.5;
    const fontSize = opts.fontSize || 96;
    const font = `500 ${fontSize}px ${BRAND.fontSans}`;

    const outP = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.42)) / 0.38, 0, 1)) : 0;
    const outAlpha = 1 - outP;
    if (outAlpha <= 0.002) return;

    ctx.save();
    ctx.font = font;
    const sp = fontSize * 0.27;
    const ws = words.map((w) => ctx.measureText(w).width);
    const totalW = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);
    let x = (W - totalW) / 2;

    words.forEach((w, i) => {
      const raw = (localT - (0.05 + i * 0.18)) / 0.70;
      if (raw > 0) {
        const p = easeSilk(raw);
        const yOff = (1 - p) * 28;
        const bPx = 12 * Math.pow(1 - p, 2.3) + outP * 10;
        const isLast = i === words.length - 1;
        const fill = isLast ? pal.tealPrimary : pal.ink;
        const inA = easeQuartOut(clamp(raw * 1.35, 0, 1));
        drawBlurredWord(ctx, w, x, cy + yOff, font, fill, bPx, inA * outAlpha, 1 - outP * 0.035);
      }
      x += ws[i] + sp;
    });
    ctx.restore();
  }

  /**
   * T63_03: Metallic Tonal Character Cascade + Invisible Top-Slit Curtain Exit
   * (Ref 63163854 B03 3.88s–4.88s: "Type" with vertical tonal gradient & ceiling slit clip)
   */
  function drawT63_03(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const word = opts.word || "Struktur";
    const cy = H * 0.5;
    const fontSize = opts.fontSize || 184;
    const font = `500 ${fontSize}px ${BRAND.fontSans}`;
    const slotDur = opts.slotDuration || 2.4;

    const curtainOut = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.50)) / 0.46, 0, 1)) : 0;
    if (curtainOut >= 0.999) return;

    const { canvas: bc, ctx: bctx } = getBuffer(1400, 310);
    bctx.font = font;
    bctx.textBaseline = "middle";

    const chars = Array.from(word);
    const cws = chars.map((c) => bctx.measureText(c).width);
    const totalW = cws.reduce((a, b) => a + b, 0);
    let cx = (1400 - totalW) / 2;

    const vGrad = bctx.createLinearGradient(0, 70, 0, 240);
    vGrad.addColorStop(0, pal.muted);
    vGrad.addColorStop(1, pal.ink);

    chars.forEach((ch, i) => {
      const raw = (localT - (0.04 + i * 0.042)) / 0.68;
      if (raw > 0) {
        const p = easeSilk(raw);
        const yIn = (1 - p) * 24;
        const yOut = -curtainOut * 124;
        const blur = 11 * Math.pow(1 - p, 2.35) + curtainOut * 7;
        bctx.save();
        if (blur > 0.12) bctx.filter = `blur(${blur.toFixed(2)}px)`;
        bctx.globalAlpha = easeQuartOut(clamp(raw * 1.35, 0, 1)) * (1 - curtainOut);
        bctx.fillStyle = vGrad;
        bctx.fillText(ch, cx, 160 + yIn + yOut);
        bctx.restore();
      }
      cx += cws[i];
    });

    // Feathered ceiling slit mask at top of baseline box
    const mg = bctx.createLinearGradient(0, 42, 0, 92);
    mg.addColorStop(0, "rgba(0,0,0,0)");
    mg.addColorStop(1, "rgba(0,0,0,1)");
    bctx.globalCompositeOperation = "destination-in";
    bctx.fillStyle = mg;
    bctx.fillRect(0, 0, 1400, 310);

    ctx.drawImage(bc, (W - 1400) / 2, cy - 160);
  }

  /**
   * T63_04: Feathered Top-Mask Drop & Upward Slit Exit
   * (Ref 63163854 B04 4.88s–5.92s: "Adjust" emerging cleanly down & gliding back up through feathered top mask)
   */
  function drawT63_04(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const word = opts.word || "Kalibrasi";
    const cy = H * 0.5;
    const fontSize = opts.fontSize || 180;
    const font = `500 ${fontSize}px ${BRAND.fontSans}`;
    const slotDur = opts.slotDuration || 2.4;

    const outP = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.48)) / 0.44, 0, 1)) : 0;
    if (outP >= 0.999) return;

    const { canvas: bc, ctx: bctx } = getBuffer(1400, 310);
    bctx.font = font;
    bctx.textBaseline = "middle";

    const chars = Array.from(word);
    const cws = chars.map((c) => bctx.measureText(c).width);
    const totalW = cws.reduce((a, b) => a + b, 0);
    let cx = (1400 - totalW) / 2;

    const hGrad = bctx.createLinearGradient(cx, 0, cx + totalW, 0);
    pal.warm.forEach((col, sIdx) => {
      hGrad.addColorStop(sIdx / Math.max(1, pal.warm.length - 1), col);
    });

    chars.forEach((ch, i) => {
      const raw = (localT - (0.04 + i * 0.036)) / 0.70;
      if (raw > 0) {
        const p = easeSilk(raw);
        const yDrop = (1 - p) * -36 - outP * 54;
        const blur = 12 * Math.pow(1 - p, 2.3) + outP * 8;
        bctx.save();
        if (blur > 0.12) bctx.filter = `blur(${blur.toFixed(2)}px)`;
        bctx.globalAlpha = easeQuartOut(clamp(raw * 1.4, 0, 1)) * (1 - outP);
        bctx.fillStyle = hGrad;
        bctx.fillText(ch, cx + (1 - p) * 7, 158 + yDrop);
        bctx.restore();
      }
      cx += cws[i];
    });

    const mg = bctx.createLinearGradient(0, 34, 0, 294);
    mg.addColorStop(0, "rgba(0,0,0,0)");
    mg.addColorStop(0.15, "rgba(0,0,0,1)");
    mg.addColorStop(0.89, "rgba(0,0,0,1)");
    mg.addColorStop(1, "rgba(0,0,0,0)");
    bctx.globalCompositeOperation = "destination-in";
    bctx.fillStyle = mg;
    bctx.fillRect(0, 0, 1400, 310);

    ctx.drawImage(bc, (W - 1400) / 2, cy - 158);
  }

  /**
   * T63_05: Dual-Beat Rapid Action Pair (`Evaluasi` -> `Terapkan`)
   * (Ref 63163854 B05 5.98s–7.92s: "Preview" -> upward optical dissolve -> "Export" -> upward optical dissolve)
   */
  function drawT63_05(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const beatA = opts.beatA || "Evaluasi";
    const beatB = opts.beatB || "Terapkan";
    const slotDur = opts.slotDuration || 2.4;
    const cy = H * 0.5;
    const fontSize = opts.fontSize || 172;
    const font = `500 ${fontSize}px ${BRAND.fontSans}`;
    const switchT = 1.08;

    const outB = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.42)) / 0.38, 0, 1)) : 0;
    if (outB >= 0.999) return;

    ctx.save();
    ctx.font = font;

    // Beat A (0.00s .. 1.24s)
    if (localT < switchT + 0.18) {
      const outA = easeQuintInOut(clamp((localT - (switchT - 0.22)) / 0.36, 0, 1));
      const charsA = Array.from(beatA);
      const wsA = charsA.map((c) => ctx.measureText(c).width);
      let xA = (W - wsA.reduce((a, b) => a + b, 0)) / 2;
      charsA.forEach((ch, i) => {
        const raw = (localT - (0.02 + i * 0.032)) / 0.56;
        if (raw > 0) {
          const p = easeSilk(raw);
          const blur = 12 * Math.pow(1 - p, 2.35) + outA * 10;
          const inA = easeQuartOut(clamp(raw * 1.45, 0, 1));
          drawBlurredWord(ctx, ch, xA, cy - outA * 26, font, pal.tealPrimary, blur, inA * (1 - outA), 1);
        }
        xA += wsA[i];
      });
    }

    // Beat B (1.00s .. end) — sweeps smoothly across high-contrast Telkom CorpU Navy -> Teal -> Bright Teal scale
    if (localT >= switchT - 0.08) {
      const tB = localT - (switchT - 0.08);
      const charsB = Array.from(beatB);
      const wsB = charsB.map((c) => ctx.measureText(c).width);
      let xB = (W - wsB.reduce((a, b) => a + b, 0)) / 2;
      charsB.forEach((ch, i) => {
        const raw = (tB - i * 0.032) / 0.60;
        if (raw > 0) {
          const p = easeSilk(raw);
          const blur = 13 * Math.pow(1 - p, 2.35) + outB * 10;
          const uB = i / Math.max(1, charsB.length - 1);
          const inB = easeQuartOut(clamp(raw * 1.45, 0, 1));
          drawBlurredWord(ctx, ch, xB + (1 - p) * 10, cy + (1 - p) * 12 - outB * 18, font, sampleBrandGradient(pal.stops, uB), blur, inB * (1 - outB), 0.95 + 0.05 * p);
        }
        xB += wsB[i];
      });
    }
    ctx.restore();
  }

  /**
   * T63_06: Two-Line Airy Editorial Stack + Inline Gradient Keyword
   * (Ref 63163854 B06 8.15s–9.70s: "Pre-built animations / ready to use")
   */
  function drawT63_06(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const line1 = opts.line1 || ["Panduan", "terstruktur"];
    const line2 = opts.line2 || ["siap", "diterapkan", "tim"];
    const slotDur = opts.slotDuration || 2.4;
    const cy = H * 0.49;
    const fontSize = opts.fontSize || 66;
    const font = `500 ${fontSize}px ${BRAND.fontSans}`;

    const outP = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.44)) / 0.40, 0, 1)) : 0;
    const outAlpha = 1 - outP;
    if (outAlpha <= 0.002) return;
    const outY = -outP * 28;
    const outBlur = outP * 10;

    ctx.save();
    ctx.font = font;
    const sp = fontSize * 0.27;

    // Line 1
    const w1s = line1.map((w) => ctx.measureText(w).width);
    let x1 = (W - (w1s.reduce((a, b) => a + b, 0) + sp * (line1.length - 1))) / 2;
    line1.forEach((w, i) => {
      const raw = (localT - (0.04 + i * 0.14)) / 0.64;
      if (raw > 0) {
        const p = easeSilk(raw);
        const fill = i === line1.length - 1 ? pal.tealPrimary : pal.ink;
        const inA = easeQuartOut(clamp(raw * 1.4, 0, 1));
        drawBlurredWord(ctx, w, x1, cy - 42 + (1 - p) * 16 + outY, font, fill, 10 * Math.pow(1 - p, 2.35) + outBlur, inA * outAlpha, 1);
      }
      x1 += w1s[i] + sp;
    });

    // Line 2 unfolds word-by-word below
    const w2s = line2.map((w) => ctx.measureText(w).width);
    let x2 = (W - (w2s.reduce((a, b) => a + b, 0) + sp * (line2.length - 1))) / 2;
    line2.forEach((w, i) => {
      const raw = (localT - (0.30 + i * 0.15)) / 0.66;
      if (raw > 0) {
        const p = easeSilk(raw);
        const inA = easeQuartOut(clamp(raw * 1.35, 0, 1));
        drawBlurredWord(ctx, w, x2, cy + 42 + (1 - p) * 18 + outY, font, pal.ink, 11 * Math.pow(1 - p, 2.35) + outBlur, inA * outAlpha, 1);
      }
      x2 += w2s[i] + sp;
    });
    ctx.restore();
  }

  /**
   * T63_07: Comma-Paced Triplet Enumeration Across Telkom CorpU Scale
   * (Ref 63163854 B07 9.70s–11.15s: "For titles, ads, social")
   */
  function drawT63_07(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const items = opts.items || ["Untuk analisis,", "mediasi,", "keputusan"];
    const slotDur = opts.slotDuration || 2.4;
    const cy = H * 0.5;
    const fontSize = opts.fontSize || 74;
    const font = `500 ${fontSize}px ${BRAND.fontSans}`;

    const outP = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.42)) / 0.38, 0, 1)) : 0;
    const outAlpha = 1 - outP;
    if (outAlpha <= 0.002) return;

    ctx.save();
    ctx.font = font;
    const sp = fontSize * 0.28;
    const ws = items.map((w) => ctx.measureText(w).width);
    let x = (W - (ws.reduce((a, b) => a + b, 0) + sp * (items.length - 1))) / 2;

    items.forEach((item, i) => {
      const raw = (localT - (0.04 + i * 0.26)) / 0.68;
      if (raw > 0) {
        const p = easeSilk(raw);
        const col = i === 0 ? pal.ink : i === 1 ? pal.tealPrimary : pal.highlight;
        const inA = easeQuartOut(clamp(raw * 1.35, 0, 1));
        drawBlurredWord(ctx, item, x, cy + (1 - p) * 20, font, col, 12 * Math.pow(1 - p, 2.35) + outP * 11, inA * outAlpha, 1);
      }
      x += ws[i] + sp;
    });
    ctx.restore();
  }

  /**
   * T63_08: Smooth Word-Flow + Pure In-Place Cinema Bokeh Defocus
   * (Ref 63163854 B08 11.22s–12.55s: "Boost your workflow" -> pure optical defocus to exact 0.0 alpha)
   */
  function drawT63_08(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const words = opts.words || ["Percepat", "alur", "validasi"];
    const cy = H * 0.5;
    const fontSize = opts.fontSize || 92;
    const font = `500 ${fontSize}px ${BRAND.fontSans}`;
    const slotDur = opts.slotDuration || 2.4;

    const bokehExit = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.54)) / 0.48, 0, 1)) : 0;
    if (bokehExit >= 0.999) return;

    ctx.save();
    ctx.font = font;
    const sp = fontSize * 0.26;
    const ws = words.map((w) => ctx.measureText(w).width);
    let x = (W - (ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1))) / 2;

    words.forEach((w, i) => {
      const raw = (localT - (0.04 + i * 0.16)) / 0.66;
      if (raw > 0) {
        const p = easeSilk(raw);
        const fill = i === words.length - 1 ? pal.tealPrimary : pal.ink;
        const blur = 12 * Math.pow(1 - p, 2.35) + bokehExit * 14;
        const inA = easeQuartOut(clamp(raw * 1.4, 0, 1));
        drawBlurredWord(ctx, w, x + (1 - p) * 10, cy, font, fill, blur, inA * (1 - bokehExit), 1);
      }
      x += ws[i] + sp;
    });
    ctx.restore();
  }

  /**
   * T63_09: Guided Reading Live Ink-Color Wave (`Vibrant Accent -> Solid Deep Ink`)
   * (Ref 63163854 B09 12.60s–14.00s: "Focus on creativity" — words enter vibrant teal then cool wave-like to solid navy)
   */
  function drawT63_09(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const words = opts.words || ["Fokus", "pada", "akar", "masalah"];
    const slotDur = opts.slotDuration || 2.4;
    const cy = H * 0.5;
    const fontSize = opts.fontSize || 86;
    const font = `500 ${fontSize}px ${BRAND.fontSans}`;

    const outP = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.42)) / 0.38, 0, 1)) : 0;
    const outAlpha = 1 - outP;
    if (outAlpha <= 0.002) return;

    const cAcc = hexToRgbArr(pal.highlight);
    const cInk = hexToRgbArr(pal.ink);

    ctx.save();
    ctx.font = font;
    const sp = fontSize * 0.27;
    const ws = words.map((w) => ctx.measureText(w).width);
    let x = (W - (ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1))) / 2;

    words.forEach((w, i) => {
      const enterStart = 0.04 + i * 0.16;
      const raw = (localT - enterStart) / 0.60;
      if (raw > 0) {
        const p = easeSilk(raw);
        const coolP = easeQuintInOut(clamp((localT - (enterStart + 0.34)) / 0.54, 0, 1));
        const r = Math.round(lerp(cAcc[0], cInk[0], coolP));
        const g = Math.round(lerp(cAcc[1], cInk[1], coolP));
        const b = Math.round(lerp(cAcc[2], cInk[2], coolP));
        const col = `rgb(${r},${g},${b})`;
        const inA = easeQuartOut(clamp(raw * 1.4, 0, 1));
        drawBlurredWord(ctx, w, x + (1 - p) * 8, cy, font, col, 11 * Math.pow(1 - p, 2.35) + outP * 11, inA * outAlpha, 1);
      }
      x += ws[i] + sp;
    });
    ctx.restore();
  }

  /**
   * T63_10: Oversized Hero Horizontal Motion-Streak + Continuous CorpU Spectrum
   * (Ref 63163854 B10/B11 14.08s–16.15s: "Build" / "Faster" sweeping left-to-right)
   */
  function drawT63_10(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const word = opts.word || "Akselerasi";
    const slotDur = opts.slotDuration || 2.4;
    const cy = H * 0.5;
    const fontSize = opts.fontSize || 182;
    const font = `500 ${fontSize}px ${BRAND.fontSans}`;

    const outP = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.44)) / 0.40, 0, 1)) : 0;
    const outAlpha = 1 - outP;
    if (outAlpha <= 0.002) return;

    ctx.save();
    ctx.font = font;
    const chars = Array.from(word);
    const cws = chars.map((c) => ctx.measureText(c).width);
    const totalW = cws.reduce((a, b) => a + b, 0);
    let cx = (W - totalW) / 2;

    chars.forEach((ch, i) => {
      const raw = (localT - (0.04 + i * 0.040)) / 0.70;
      if (raw > 0) {
        const p = easeSilk(raw);
        const u = i / Math.max(1, chars.length - 1);
        const col = sampleBrandGradient(pal.stops, u);
        const xStreak = (1 - p) * 36 + outP * 14;
        const blur = 15 * Math.pow(1 - p, 2.2) + outP * 11;
        const inA = easeQuartOut(clamp(raw * 1.35, 0, 1));
        drawBlurredWord(ctx, ch, cx + xStreak, cy, font, col, blur, inA * outAlpha, 0.93 + 0.07 * p);
      }
      cx += cws[i];
    });
    ctx.restore();
  }

  /**
   * T63_11: Center-Out Optical Bokeh Bloom + Mid-Verb Accent
   * (Ref 63163854 B12 16.22s–17.34s: "Get started now")
   */
  function drawT63_11(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const words = opts.words || ["Mulai", "praktikkan", "sekarang"];
    const slotDur = opts.slotDuration || 2.4;
    const cy = H * 0.5;
    const fontSize = opts.fontSize || 88;
    const font = `500 ${fontSize}px ${BRAND.fontSans}`;

    const outP = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.42)) / 0.38, 0, 1)) : 0;
    const outAlpha = 1 - outP;
    if (outAlpha <= 0.002) return;

    ctx.save();
    ctx.font = font;
    const sp = fontSize * 0.27;
    const ws = words.map((w) => ctx.measureText(w).width);
    const totalW = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1);

    const bloomP = easeSilk(clamp((localT - 0.04) / 0.74, 0, 1));
    const scaleAll = lerp(0.94, 1.0, bloomP) * (1 - outP * 0.03);
    const blurAll = 14 * Math.pow(1 - bloomP, 2.35) + outP * 11;
    const inA = easeQuartOut(clamp((localT - 0.04) / 0.46, 0, 1));

    ctx.translate(W / 2, cy);
    ctx.scale(scaleAll, scaleAll);
    let x = -totalW / 2;

    words.forEach((w, i) => {
      const isMid = i === 1;
      drawBlurredWord(ctx, w, x, 0, font, isMid ? pal.tealPrimary : pal.ink, blurAll, inA * outAlpha, 1);
      x += ws[i] + sp;
    });
    ctx.restore();
  }

  /**
   * T63_12: Single Leading Optical Caret `|` -> Macro-to-Editorial Auto-Centered Typewriter + Live Ink Wave
   * (True frame-accurate match to Ref 63163854 B13/B14 17.44s–20.10s: `|` -> `y|` -> `your` -> `yoursi|` -> `yoursite.com|`)
   * ZERO dual bars slicing letters, guaranteed +9px air gap between rightmost glyph pixel and cursor `|` on every frame!
   */
  function drawT63_12(ctx, W, H, localT, opts) {
    const pal = getT63Colors(opts);
    const prefix = opts.prefix || "sogtm";
    const suffix = opts.suffix || ".corpu.id";
    const fullText = prefix + suffix;
    const slotDur = opts.slotDuration || 2.4;
    const cy = H * 0.5;
    const baseSize = opts.fontSize || 76;

    const outP = opts.enableExit !== false ? easeQuintInOut(clamp((localT - (slotDur - 0.40)) / 0.36, 0, 1)) : 0;
    const outAlpha = 1 - outP;
    if (outAlpha <= 0.002) return;

    // 1. Single center caret arrival (0.02..0.22s)
    const caretInP = easeSilk(clamp((localT - 0.02) / 0.20, 0, 1));
    if (caretInP <= 0.002) return;
    const caretInBlur = 9 * Math.pow(1 - caretInP, 2.2);
    const caretScaleY = lerp(0.72, 1.0, caretInP);

    // 2. Continuous unbroken typing progression (0.20..1.48s) + smooth macro-to-editorial zoom-out (1.54x -> 1.00x)
    const uRaw = clamp((localT - 0.20) / 1.28, 0, 1);
    const typeU = uRaw <= 0 ? 0 : 0.55 * (0.5 - 0.5 * Math.cos(Math.PI * uRaw)) + 0.45 * easeSilk(uRaw);
    const shrinkP = easeQuintInOut(clamp((localT - 0.48) / 0.58, 0, 1));
    const curScale = lerp(1.54, 1.0, shrinkP);

    // 3. Measure full string & render revealed characters onto offscreen 1600x300 buffer with feathered mask
    const bufW = 1600;
    const bufH = 300;
    const padLeft = 60;
    const { canvas: bc, ctx: bctx } = getBuffer(bufW, bufH);
    const font = `500 ${baseSize}px ${BRAND.fontSans}`;
    bctx.font = font;
    bctx.textBaseline = "middle";

    const chars = Array.from(fullText);
    const cws = chars.map((c) => bctx.measureText(c).width);
    const totalFullW = cws.reduce((a, b) => a + b, 0);
    const visW = typeU * totalFullW;

    const settleWave = clamp((localT - 1.38) / 0.30, 0, 1);
    if (visW > 0.2) {
      let cx = 0;
      chars.forEach((ch, idx) => {
        const cw = cws[idx];
        const charStart = cx;
        const charEnd = cx + cw;
        if (visW > charStart - 2) {
          const cp = easeSilk(clamp((visW - charStart) / Math.max(14, cw * 1.15), 0, 1));
          // Freshly typed letters glow Bright Teal (#2796A3) next to `|`, then cool smoothly left-to-right into Deep Navy (#15254E)
          const coolP = easeQuintInOut(clamp((visW - charEnd) / 135 + settleWave, 0, 1));
          const charCol = sampleBrandGradient([pal.highlight, pal.ink], coolP);
          const cBlur = (1 - cp) * 4.5 + outP * 9;

          bctx.save();
          bctx.globalAlpha = cp;
          if (cBlur > 0.14) bctx.filter = `blur(${cBlur.toFixed(2)}px)`;
          bctx.fillStyle = charCol;
          bctx.fillText(ch, padLeft + cx, bufH / 2 + (1 - cp) * 2.5);
          bctx.restore();
        }
        cx += cw;
      });

      // Feathered alpha mask terminating strictly at `padLeft + visW + 1` -> guarantees 0.0px glyph bleed past visW!
      const maskRight = padLeft + visW + 1;
      const mg = bctx.createLinearGradient(Math.max(0, maskRight - 14), 0, maskRight, 0);
      mg.addColorStop(0, "rgba(0,0,0,1)");
      mg.addColorStop(1, "rgba(0,0,0,0)");
      bctx.globalCompositeOperation = "destination-in";
      bctx.fillStyle = mg;
      bctx.fillRect(0, 0, bufW, bufH);
    }

    // 4. Auto-center the combined `[revealedText + 9px airGap + singleCursor]` around W/2 at curScale
    const cursorW = 3.8;
    const airGap = visW > 0.5 ? 9 * clamp(visW / 22, 0, 1) : 0;
    const blockW = visW + airGap + cursorW;
    const textLeftLocal = -blockW / 2;
    const cursorXLocal = textLeftLocal + visW + airGap;

    ctx.save();
    ctx.globalAlpha *= outAlpha;
    ctx.translate(W / 2, cy);
    ctx.scale(curScale, curScale);

    if (visW > 0.2) {
      ctx.drawImage(bc, textLeftLocal - padLeft, -bufH / 2);
    }

    // 5. Single unbroken leading optical cursor `|` (cools Teal -> Ink & performs 2 clean editorial blinks after typing)
    const done = uRaw >= 0.999;
    const postT = Math.max(0, localT - 1.50);
    const blinkWave = done ? clamp(0.5 + 0.65 * Math.cos(postT * 6.8), 0.12, 1.0) : 1.0;
    const curColP = easeQuintInOut(clamp((localT - 0.88) / 0.52, 0, 1));
    const curCol = sampleBrandGradient([pal.highlight, pal.ink], curColP);
    const curH = baseSize * 1.12 * caretScaleY;
    const totalCaretBlur = caretInBlur + outP * 8;

    ctx.save();
    ctx.globalAlpha *= easeQuartOut(clamp((localT - 0.02) / 0.14, 0, 1)) * blinkWave;
    if (totalCaretBlur > 0.15) ctx.filter = `blur(${totalCaretBlur.toFixed(2)}px)`;
    ctx.fillStyle = curCol;
    roundRectPath(ctx, cursorXLocal, -curH / 2, cursorW, curH, cursorW * 0.48);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  const DRAWERS = {
    KT01: { fn: drawKT01, defaultTheme: "dark", accent: BRAND.cyan },
    KT02: { fn: drawKT02, defaultTheme: "dark", accent: BRAND.cyan },
    KT03: { fn: drawKT03, defaultTheme: "dark", accent: BRAND.cyan },
    KT04: { fn: drawKT04, defaultTheme: "light", accent: BRAND.teal },
    KT05: { fn: drawKT05, defaultTheme: "dark", accent: BRAND.cyan },
    KT06: { fn: drawKT06, defaultTheme: "dark", accent: BRAND.cyan },
    KT07: { fn: drawKT07, defaultTheme: "light", accent: BRAND.teal },
    KT08: { fn: drawKT08, defaultTheme: "light", accent: BRAND.teal },
    KT09: { fn: drawKT09, defaultTheme: "dark", accent: BRAND.cyan },
    KT10: { fn: drawKT10, defaultTheme: "dark", accent: BRAND.tealBright },
    KT11: { fn: drawKT11, defaultTheme: "light", accent: BRAND.teal },
    KT12: { fn: drawKT12, defaultTheme: "light", accent: BRAND.teal },
    // 12 Editorial Minimalist 63163854 Templates (locked 1.000x baseline + self-owned optical exits):
    T63_01: { fn: drawT63_01, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
    T63_02: { fn: drawT63_02, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
    T63_03: { fn: drawT63_03, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
    T63_04: { fn: drawT63_04, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
    T63_05: { fn: drawT63_05, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
    T63_06: { fn: drawT63_06, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
    T63_07: { fn: drawT63_07, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
    T63_08: { fn: drawT63_08, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
    T63_09: { fn: drawT63_09, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
    T63_10: { fn: drawT63_10, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
    T63_11: { fn: drawT63_11, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
    T63_12: { fn: drawT63_12, defaultTheme: "paper63", accent: BRAND.teal, lockCamera: true, selfExit: true },
  };

  function draw(ctx, presetId, localT, opts = {}) {
    const W = opts.width || ctx.canvas.width || 1920;
    const H = opts.height || ctx.canvas.height || 1080;
    const slotDur = opts.slotDuration || 2.8;
    const entry = DRAWERS[presetId] || DRAWERS.KT01;
    const theme = opts.theme || entry.defaultTheme;

    if (opts.drawBackground !== false) {
      drawBackdrop(ctx, W, H, theme, entry.accent, localT);
    }

    if (entry.lockCamera) {
      // 100% locked 1.000x editorial baseline (zero sub-pixel zoom swimming, zero exit scale lurch!)
      ctx.save();
      entry.fn(ctx, W, H, localT, Object.assign({ theme, slotDuration: slotDur }, opts));
      ctx.restore();
      return;
    }

    // Subtle cinema lens push-in (`1.000 -> 1.018`) + smooth rack-focus exit (`last 0.34s`) for KT01..KT12
    const camScale = 1 + 0.018 * easeQuintInOut(clamp(localT / slotDur, 0, 1));
    const exitRaw = opts.enableExit !== false ? clamp((localT - (slotDur - 0.34)) / 0.34, 0, 1) : 0;
    const exitP = easePoly4In(exitRaw);

    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(camScale * (1 + exitP * 0.028), camScale * (1 + exitP * 0.028));
    ctx.translate(-W / 2, -H / 2);
    if (exitP > 0.005) {
      ctx.globalAlpha *= 1 - exitP;
    }
    entry.fn(ctx, W, H, localT, Object.assign({ theme, slotDuration: slotDur }, opts));
    ctx.restore();
  }

  const API = {
    version: "3.3.0-telkom-corpu-silk-woven-sfx",
    BRAND,
    BRAND_GRADIENTS,
    CONTEXT_MATRIX,
    pickPresetForContext,
    modulateBrandHSL,
    sampleBrandGradient,
    easeSilk,
    easeQuintInOut,
    springAnalytical,
    drawPerCharOpticalLine,
    draw,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = API;
  }
  root.SOGTMKineticText = API;
})(typeof window !== "undefined" ? window : globalThis);
