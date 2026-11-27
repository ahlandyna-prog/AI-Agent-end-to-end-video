import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const s1 = fs.readFileSync(path.join(__dirname, 'assets/svg/design-01.svg'), 'utf8');
const s2 = fs.readFileSync(path.join(__dirname, 'assets/svg/design-02.svg'), 'utf8');

function extractBetween(str, startMarker, endMarker) {
  const i = str.indexOf(startMarker);
  if (i === -1) throw new Error('Start marker not found: ' + startMarker);
  const j = str.indexOf(endMarker, i);
  if (j === -1) throw new Error('End marker not found: ' + endMarker);
  return str.slice(i, j) + '</g>';
}

function cleanHeadGroup(xml) {
  return xml
    .replace(/\sid="[^"]+"/g, '')
    .replace(/<path class="st[56]"[\s\S]*?\/>/g, '');
}

// Extract Girl 5 head expressions from design-01.svg (Zero stroke!)
const girlNormalRaw = cleanHeadGroup(extractBetween(s1, '<g id="HEAD_', '</g>\r\n\t</g>\r\n</g>\r\n<g id="expression">'));
const girlPokerRaw  = cleanHeadGroup(extractBetween(s1, '<g id="poker_', '</g>\r\n\t\t<g id="SAD_'));
const girlSadRaw    = cleanHeadGroup(extractBetween(s1, '<g id="SAD_', '</g>\r\n\t\t<g id="HAPPY_'));
const girlHappyRaw  = cleanHeadGroup(extractBetween(s1, '<g id="HAPPY_', '</g>\r\n\t\t<g id="Angry_'));
const girlAngryRaw  = cleanHeadGroup(extractBetween(s1, '<g id="Angry_', '</g>\r\n\t</g>\r\n</g>\r\n<g id="Layer_4">'));

// Extract Boy 5 head expressions from design-02.svg (Zero stroke!)
const boyNormalRaw = cleanHeadGroup(extractBetween(s2, '<g id="HEAD_', '</g>\r\n\t</g>\r\n</g>\r\n<g id="expression">'));
const boyPokerRaw  = cleanHeadGroup(extractBetween(s2, '<g id="poker">', '</g>\r\n\t\t<g id="SAD">'));
const boySadRaw    = cleanHeadGroup(extractBetween(s2, '<g id="SAD">', '</g>\r\n\t\t<g id="HAPPY">'));
const boyHappyRaw  = cleanHeadGroup(extractBetween(s2, '<g id="HAPPY">', '</g>\r\n\t\t<g id="Angry">'));
const boyAngryRaw  = cleanHeadGroup(extractBetween(s2, '<g id="Angry">', '</g>\r\n\t</g>\r\n</g>\r\n<g id="Layer_4">'));

const html = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>TC-271 L3 KB1 LU1 — Dari Analisis Kebutuhan Pelanggan Menuju Requirement Solusi CRM</title>
<style>
  @font-face {
    font-family: 'Poppins';
    src: url('assets/fonts/Poppins-Regular.ttf') format('truetype');
    font-weight: 400;
  }
  @font-face {
    font-family: 'Poppins';
    src: url('assets/fonts/Poppins-Medium.ttf') format('truetype');
    font-weight: 500;
  }
  @font-face {
    font-family: 'Poppins';
    src: url('assets/fonts/Poppins-SemiBold.ttf') format('truetype');
    font-weight: 600;
  }
  @font-face {
    font-family: 'Poppins';
    src: url('assets/fonts/Poppins-Bold.ttf') format('truetype');
    font-weight: 700;
  }
  @font-face {
    font-family: 'Poppins';
    src: url('assets/fonts/Poppins-ExtraBold.ttf') format('truetype');
    font-weight: 800;
  }

  /* Enforce User Color Palette (#1F2855, #2796A3, #969799, #FDFEFE) & ZERO Stroke on SVG Character Heads */
  .st1, .st3 { fill: #1F2855 !important; stroke: none !important; }
  .st2, .st4 { fill: #FDFEFE !important; stroke: none !important; }
  .st7 { fill: #969799 !important; stroke: none !important; }
  .st5, .st6, .st46 { stroke: none !important; fill: none !important; display: none !important; }

  :root {
    --c-navy: #1F2855;
    --c-teal: #2796A3;
    --c-slate: #969799;
    --c-white: #FDFEFE;
    --bg-deep: #151C3E;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; user-select: none; -webkit-font-smoothing: subpixel-antialiased; text-rendering: optimizeLegibility; }
  svg text, .react-typewriter-title-pill, .react-typewriter-title-text { font-family: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif; transform: translate3d(0,0,0); -webkit-font-smoothing: subpixel-antialiased; text-rendering: optimizeLegibility; backface-visibility: hidden; }
  #grainyGradientMesh {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 39;
    opacity: 0.82;
    mix-blend-mode: soft-light;
    background:
      radial-gradient(ellipse 68% 58% at 16% 18%, rgba(92, 225, 230, 0.46) 0%, rgba(39, 150, 163, 0.20) 46%, transparent 76%),
      radial-gradient(ellipse 64% 56% at 84% 22%, rgba(39, 150, 163, 0.48) 0%, rgba(31, 40, 85, 0.24) 52%, transparent 78%),
      radial-gradient(ellipse 74% 54% at 50% 88%, rgba(22, 32, 76, 0.52) 0%, rgba(39, 150, 163, 0.18) 50%, transparent 80%),
      radial-gradient(circle at 76% 74%, rgba(255, 213, 107, 0.24) 0%, transparent 48%),
      linear-gradient(135deg, rgba(31, 40, 85, 0.30) 0%, rgba(39, 150, 163, 0.24) 48%, rgba(16, 24, 58, 0.36) 100%);
  }
  #grainLayer {
    opacity: 0.28 !important;
    mix-blend-mode: overlay !important;
    background-size: 180px 180px !important;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='linear' slope='1.65' intercept='-0.32'/%3E%3CfeFuncG type='linear' slope='1.65' intercept='-0.32'/%3E%3CfeFuncB type='linear' slope='1.65' intercept='-0.32'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E") !important;
  }
  #grainFineLayer {
    position: absolute;
    inset: -40px;
    pointer-events: none;
    z-index: 40;
    opacity: 0.20;
    mix-blend-mode: soft-light;
    background-size: 140px 140px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='nf'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.28' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23nf)'/%3E%3C/svg%3E");
  }
  html, body {
    width: 100%; height: 100%;
    background: #0D122A;
    overflow: hidden;
    font-family: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
  }

  #stage {
    position: absolute;
    left: 50%; top: 50%;
    width: 1920px; height: 1080px;
    overflow: hidden;
    background: var(--bg-deep);
    transform-origin: 50% 50%;
  }

  /* Grainy Gradient Film Overlay (Deterministic) */
  #grainLayer {
    position: absolute;
    inset: -80px;
    pointer-events: none;
    z-index: 40;
    opacity: 0.15;
    mix-blend-mode: overlay;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  /* Cinematic Optical Vignette */
  #vignetteLayer {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 41;
    background: radial-gradient(78% 74% at 50% 50%, transparent 60%, rgba(15, 20, 48, 0.42) 100%);
  }

  /* Optional Safe Margin Guide Overlay (?guides=1) */
  #safeGuide {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 90;
    display: none;
  }
  #safeGuide .action-safe {
    position: absolute;
    left: 192px; right: 192px; top: 108px; bottom: 108px;
    border: 2px dashed rgba(39, 150, 163, 0.65);
    border-radius: 12px;
  }
  #safeGuide .title-safe {
    position: absolute;
    left: 288px; right: 288px; top: 162px; bottom: 162px;
    border: 2px dotted rgba(253, 254, 254, 0.55);
    border-radius: 8px;
  }
  #safeGuide .safe-tag {
    position: absolute;
    left: 202px; top: 116px;
    font: 700 13px 'JetBrains Mono', monospace;
    color: #FDFEFE;
    background: rgba(31, 40, 85, 0.88);
    padding: 4px 10px;
    border-radius: 6px;
    letter-spacing: 0.04em;
  }

  #dbg {
    position: fixed;
    left: 50%; bottom: 16px;
    transform: translateX(-50%);
    display: none;
    gap: 12px; align-items: center;
    padding: 10px 18px;
    border-radius: 14px;
    background: rgba(31, 40, 85, 0.94);
    border: 1px solid rgba(150,151,153,0.35);
    color: #FDFEFE;
    font: 700 13px 'JetBrains Mono', monospace;
    z-index: 100;
  }
  #dbg input { width: 460px; cursor: pointer; }
  #dbg button {
    background: #2796A3; color: #FDFEFE; border: none;
    padding: 6px 14px; border-radius: 8px; font-weight: 700; cursor: pointer;
  }
</style>
</head>
<body>
<div id="stage">
  <svg id="scene" width="1920" height="1080" viewBox="0 0 1920 1080" style="position:absolute;inset:0;overflow:hidden" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <defs id="masterDefs">
      <!-- Authentic Studio Vector Heads from design-01.svg & design-02.svg (ZERO Stroke!) -->
      <g id="tpl-girl-normal" transform="scale(0.255) translate(-3435.8,-856.87)">${girlNormalRaw}</g>
      <g id="tpl-girl-poker"  transform="scale(0.270) translate(-810.71,-941.90)">${girlPokerRaw}</g>
      <g id="tpl-girl-sad"    transform="scale(0.270) translate(-1904.01,-1912.39)">${girlSadRaw}</g>
      <g id="tpl-girl-happy"  transform="scale(0.270) translate(-810.71,-1912.39)">${girlHappyRaw}</g>
      <g id="tpl-girl-angry"  transform="scale(0.270) translate(-1904.01,-941.90)">${girlAngryRaw}</g>

      <g id="tpl-boy-normal" transform="scale(0.255) translate(-3435.8,-856.87)">${boyNormalRaw}</g>
      <g id="tpl-boy-poker"  transform="scale(0.270) translate(-810.71,-941.90)">${boyPokerRaw}</g>
      <g id="tpl-boy-sad"    transform="scale(0.270) translate(-1904.01,-1912.39)">${boySadRaw}</g>
      <g id="tpl-boy-happy"  transform="scale(0.270) translate(-810.71,-1912.39)">${boyHappyRaw}</g>
      <g id="tpl-boy-angry"  transform="scale(0.270) translate(-1904.01,-941.90)">${boyAngryRaw}</g>

      <!-- 1. Depth of Field (DoF) Optical Blur Filters (Rule 2) -->
      <filter id="dofFar" x="-45%" y="-45%" width="190%" height="190%">
        <feGaussianBlur stdDeviation="5.2" />
      </filter>
      <filter id="dofMid" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="2.2" />
      </filter>
      <filter id="dofBokeh" x="-45%" y="-45%" width="190%" height="190%">
        <feGaussianBlur stdDeviation="10.0" />
      </filter>

      <!-- 2. Directional Motion Blur Filters (Rule 5) -->
      <filter id="mbDiagSwat" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="12 6" />
      </filter>
      <!-- Kinetic typography directional blur (parallel to the vertical slide-up vector; drops to 0 on landing) -->
      <filter id="kbV1" x="-30%" y="-120%" width="160%" height="340%"><feGaussianBlur stdDeviation="0 2.6" /></filter>
      <filter id="kbV2" x="-30%" y="-120%" width="160%" height="340%"><feGaussianBlur stdDeviation="0 5.5" /></filter>
      <filter id="kbV3" x="-30%" y="-120%" width="160%" height="340%"><feGaussianBlur stdDeviation="0 9.5" /></filter>
      <filter id="whipTransitionBlur" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur id="whipBlurNode" stdDeviation="0 0" />
      </filter>

      <!-- 3. Pure Soft Feathered Character Drop Shadow (ZERO STROKE on characters!) -->
      <filter id="charContourRim" x="-60%" y="-50%" width="220%" height="220%" color-interpolation-filters="sRGB">
        <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#090E24" flood-opacity="0.32" result="sh1" />
        <feDropShadow in="sh1" dx="0" dy="5" stdDeviation="8" flood-color="#090E24" flood-opacity="0.16" result="sh2" />
        <!-- rim light: thin cool-cyan edge on the upper-left silhouette (light from the window bloom) -->
        <feOffset in="SourceAlpha" dx="2.4" dy="2.4" result="rimOff" />
        <feComposite in="SourceAlpha" in2="rimOff" operator="out" result="rimEdge" />
        <feFlood flood-color="#8CF1F4" flood-opacity="0.6" result="rimCol" />
        <feComposite in="rimCol" in2="rimEdge" operator="in" result="rimLit" />
        <feMerge><feMergeNode in="sh2" /><feMergeNode in="rimLit" /></feMerge>
      </filter>

      <!-- 4. Soft Feathered Prop Rim Light + Elevation Shadow -->
      <filter id="propRimShadow" x="-60%" y="-160%" width="220%" height="420%" color-interpolation-filters="sRGB">
        <feDropShadow dx="0" dy="5" stdDeviation="7" flood-color="#0E1535" flood-opacity="0.13" />
      </filter>

      <!-- 5. White Catalog / Collage Sticker Cutout Feathered Shadow -->
      <filter id="collageCutoutShadow" x="-60%" y="-160%" width="220%" height="420%" color-interpolation-filters="sRGB">
        <feDropShadow dx="0" dy="5" stdDeviation="8" flood-color="#1F2855" flood-opacity="0.12" />
      </filter>

      <!-- 5b. Dedicated Gaussian Feather Filters for Contact & Inner Shading Shadows -->
      <filter id="waterSoft" x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation="1.8" /></filter>
      <filter id="softFeatherShadow" x="-80%" y="-250%" width="260%" height="600%">
        <feGaussianBlur stdDeviation="8.5" />
      </filter>
      <filter id="softInnerShade" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4.2" />
      </filter>
      <radialGradient id="floorContactGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#090E24" stop-opacity="0.40" />
        <stop offset="55%" stop-color="#090E24" stop-opacity="0.16" />
        <stop offset="100%" stop-color="#090E24" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="silShadeGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1F2855" stop-opacity="0" />
        <stop offset="45%" stop-color="#1F2855" stop-opacity="0.06" />
        <stop offset="100%" stop-color="#1F2855" stop-opacity="0.18" />
      </linearGradient>

      <!-- 6. Soft Glow -->
      <filter id="warmGlow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="8" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <!-- 7. Master Gradients (Strictly User Palette: #1F2855, #2796A3, #969799, #FDFEFE) -->
      <linearGradient id="coolStageSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1F2855" />
        <stop offset="52%" stop-color="#2796A3" />
        <stop offset="100%" stop-color="#B8CBD2" />
      </linearGradient>
      <linearGradient id="coolFloorGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1F2855" />
        <stop offset="100%" stop-color="#121836" />
      </linearGradient>
      <radialGradient id="warmStageSpot" cx="50%" cy="44%" r="55%">
        <stop offset="0%" stop-color="#E2F2F7" stop-opacity="0.55" />
        <stop offset="55%" stop-color="#2796A3" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#1F2855" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="tealStageSpot" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#5CE1E6" stop-opacity="0.38" />
        <stop offset="60%" stop-color="#2796A3" stop-opacity="0.16" />
        <stop offset="100%" stop-color="#1F2855" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="charBackHalo" cx="50%" cy="44%" r="50%">
        <stop offset="0%" stop-color="#E6F5FA" stop-opacity="0.68" />
        <stop offset="52%" stop-color="#2796A3" stop-opacity="0.26" />
        <stop offset="100%" stop-color="#2796A3" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="tealGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38A8C2" />
        <stop offset="100%" stop-color="#2796A3" />
      </linearGradient>
      <linearGradient id="navyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2B376E" />
        <stop offset="100%" stop-color="#1F2855" />
      </linearGradient>
      <linearGradient id="slateGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#B0B2B5" />
        <stop offset="100%" stop-color="#969799" />
      </linearGradient>
      <linearGradient id="catalogPaperGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F5F7F9" />
        <stop offset="100%" stop-color="#E4E8EC" />
      </linearGradient>
      <pattern id="catalogGridPat" width="80" height="80" patternUnits="userSpaceOnUse">
        <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(31,40,85,0.065)" stroke-width="1.5" />
        <circle cx="80" cy="80" r="2" fill="rgba(39,150,163,0.16)" />
      </pattern>
      <!-- Plain Architectural Wall Gradients & Subtle Thin Concrete Texture (Scene 02) -->
      <linearGradient id="concreteWallBase" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E315C" />
        <stop offset="46%" stop-color="#286F82" />
        <stop offset="100%" stop-color="#4A8F9E" />
      </linearGradient>
      <radialGradient id="concreteWallLight" cx="50%" cy="44%" r="60%">
        <stop offset="0%" stop-color="#CFE8EF" stop-opacity="0.52" />
        <stop offset="55%" stop-color="#7BBBC7" stop-opacity="0.24" />
        <stop offset="100%" stop-color="#1F2855" stop-opacity="0" />
      </radialGradient>
      <filter id="concreteWallTex" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
        <!-- Soft plaster clouding -->
        <feTurbulence type="fractalNoise" baseFrequency="0.015 0.018" numOctaves="4" seed="14" result="plasterNoise" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.88  0 0 0 0 0.93  0 0 0 0 0.95  0 0 0 0.09 0" in="plasterNoise" result="plasterWash" />
        <!-- Fine micro-concrete grain -->
        <feTurbulence type="fractalNoise" baseFrequency="0.16 0.18" numOctaves="3" seed="29" result="fineGrain" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.16  0 0 0 0 0.30  0 0 0 0.065 0" in="fineGrain" result="fineSpeckle" />
        <feMerge result="texLayer">
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="plasterWash" />
          <feMergeNode in="fineSpeckle" />
        </feMerge>
        <feComposite in="texLayer" in2="SourceGraphic" operator="in" />
      </filter>
      <!-- Feathered & Smooth Volumetric Spotlight Gradients & Blur Filters (Scene 02) -->
      <linearGradient id="spotConeGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FDFEFE" stop-opacity="0.46" />
        <stop offset="36%" stop-color="#DDF6FA" stop-opacity="0.30" />
        <stop offset="78%" stop-color="#5CE1E6" stop-opacity="0.14" />
        <stop offset="100%" stop-color="#2796A3" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="spotCoreGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.58" />
        <stop offset="45%" stop-color="#E6FAFD" stop-opacity="0.32" />
        <stop offset="88%" stop-color="#5CE1E6" stop-opacity="0.10" />
        <stop offset="100%" stop-color="#5CE1E6" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="spotWallHalo" cx="50%" cy="46%" r="50%">
        <stop offset="0%" stop-color="#E8FAFD" stop-opacity="0.56" />
        <stop offset="52%" stop-color="#6CE5EA" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#2796A3" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="spotFloorPool" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#8CF0F5" stop-opacity="0.42" />
        <stop offset="55%" stop-color="#2796A3" stop-opacity="0.18" />
        <stop offset="100%" stop-color="#1F2855" stop-opacity="0" />
      </radialGradient>
      <filter id="spotFeatherWide" x="-65%" y="-30%" width="230%" height="160%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="28 18" />
      </filter>
      <filter id="spotFeatherCore" x="-55%" y="-25%" width="210%" height="150%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="15 10" />
      </filter>
    </defs>

    <g id="worldRoot" filter="url(#whipTransitionBlur)"></g>
  </svg>

  <div id="cinematicLightLayer" style="position:absolute;inset:0;pointer-events:none;z-index:39;mix-blend-mode:screen;opacity:0.65;"></div>
  <div id="grainyGradientMesh"></div>
  <div id="grainLayer"></div>
  <div id="grainFineLayer"></div>
  <div id="vignetteLayer"></div>

  <div id="safeGuide">
    <div class="action-safe"></div>
    <div class="title-safe"></div>
    <div class="safe-tag">Safe Margin: 10% Action Safe (Teal) · 15% Title Safe (Putih)</div>
  </div>

  <div id="dbg">
    <button id="dPlay">Pause</button>
    <input id="dScrub" type="range" min="0" max="22000" value="0">
    <span id="dClock">0.00s / 220.0s</span>
  </div>
</div>

<audio id="vo" src="vo/audio_master.wav" preload="auto"></audio>
<script>window.addEventListener("error",function(e){(window.__errs=window.__errs||[]).push(e.message+" @"+e.lineno);});</script>
<script src="assets/gsap.min.js"></script>
<script>
const NS = 'http://www.w3.org/2000/svg';
const XL = 'http://www.w3.org/1999/xlink';
const W = 1920, H = 1080, DUR = 260.0;
const $ = (s, r = document) => r.querySelector(s);
const worldRoot = $('#worldRoot');

function fit() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  $('#stage').style.transform = \`translate(-50%, -50%) scale(\${s})\`;
}
addEventListener('resize', fit);
fit();

const qParams = new URLSearchParams(location.search);
if (qParams.has('guides')) {
  $('#safeGuide').style.display = 'block';
}

/* ---------- SVG Builder Helpers ---------- */
function N(tag, attrs = {}, parent = worldRoot) {
  const el = document.createElementNS(NS, tag);
  for (const k in attrs) {
    if (k === 'href') {
      el.setAttributeNS(XL, 'href', attrs[k]);
      el.setAttribute('href', attrs[k]);
    } else {
      el.setAttribute(k, attrs[k]);
    }
  }
  if (parent) parent.appendChild(el);
  return el;
}
const G = (a = {}, p = worldRoot) => N('g', a, p);
const R = (x, y, w, h, fill, rx = 0, p = worldRoot, a = {}) => N('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), rx, fill, ...a }, p);
const CI = (cx, cy, r, fill, p = worldRoot, a = {}) => N('circle', { cx, cy, r, fill, ...a }, p);
const EL = (cx, cy, rx, ry, fill, p = worldRoot, a = {}) => N('ellipse', { cx, cy, rx, ry, fill, ...a }, p);
const PA = (d, fill, p = worldRoot, a = {}) => N('path', { d, fill: fill || 'none', ...a }, p);
const LN = (d, stroke, sw, p = worldRoot, a = {}) => N('path', { d, fill: 'none', stroke, 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...a }, p);
const TX = (x, y, text, size, fill, p = worldRoot, a = {}) => {
  const safeWeight = Math.min(700, a.weight || 600);
  const safeTrack = a['letter-spacing'] || '0.036em';
  const rest = Object.assign({}, a);
  delete rest.weight;
  delete rest.anchor;
  const t = N('text', { x: Math.round(x), y: Math.round(y), 'font-size': Math.round(size), fill, 'font-weight': safeWeight, 'letter-spacing': safeTrack, 'text-anchor': a.anchor || 'middle', 'font-family': "'Poppins', sans-serif", style: 'font-kerning:normal;transform:translate3d(0,0,0);-webkit-font-smoothing:subpixel-antialiased;text-rendering:optimizeLegibility;', ...rest }, p);
  t.textContent = text;
  return t;
};
const IMG = (href, x, y, w, h, p = worldRoot, a = {}) => N('image', { href, x, y, width: w, height: h, preserveAspectRatio: a.ratio || 'xMidYMid slice', ...a }, p);
const USE = (href, p = worldRoot, a = {}) => N('use', { href, ...a }, p);

function J(el, tx = 0, ty = 0) {
  const j = {
    el, tx, ty, x: 0, y: 0, r: 0, sx: 1, sy: 1,
    apply() {
      el.setAttribute('transform', \`translate(\${(j.tx + j.x).toFixed(2)},\${(j.ty + j.y).toFixed(2)}) rotate(\${j.r.toFixed(2)}) scale(\${j.sx.toFixed(3)},\${j.sy.toFixed(3)})\`);
    }
  };
  j.apply();
  return j;
}

/* ---------- Multi-Plane Parallax Scene Container ---------- */
const STAGES = [];
function createStage(id, startT, endT, mode = 'dark') {
  const root = G({ id, 'data-mode': mode }, worldRoot);
  root.style.display = 'none';

  if (mode === 'dark') {
    R(-600, -400, 3120, 1880, 'url(#coolStageSky)', 0, root);
    EL(960, 460, 1040, 520, 'url(#warmStageSpot)', root);
  } else {
    R(-600, -400, 3120, 1880, 'url(#catalogPaperGrad)', 0, root);
    R(-600, -400, 3120, 1880, 'url(#catalogGridPat)', 0, root);
  }

  const bgFar = G({ filter: mode === 'dark' ? 'url(#dofFar)' : 'url(#dofMid)' }, root);
  const bgMid = G({ filter: mode === 'dark' ? 'url(#dofMid)' : 'none' }, root);
  const hero = G({}, root);
  const fgBokeh = G({ filter: 'url(#dofBokeh)', opacity: mode === 'dark' ? 0.65 : 0.38 }, root);
  const ui = G({}, root);

  if (mode !== 'dark') {
    // Deep Indigo Navy (#1F2855) perspective stage floor runner in White Catalog scenes
    // so Raka & Nadia keep their exact #FDFEFE white trousers with strong Value Contrast!
    PA('M -200 960 L 300 785 L 1620 785 L 2120 960 L 2120 1180 L -200 1180 Z', 'url(#coolFloorGrad)', bgMid);
    LN('M 300 785 L 1620 785', '#2796A3', 3.5, bgMid, { opacity: 0.8 });
  }

  const st = {
    id, startT, endT, mode, root, bgFar, bgMid, hero, fgBokeh, ui,
    cam: { x: 960, y: 540, z: 1.10, ox: 0, oy: 0 },
    applyCam() {
      const cx = (st.cam.x + st.cam.ox) - 960;
      const cy = (st.cam.y + st.cam.oy) - 540;
      const z = st.cam.z;
      const zFar = 1 + (z - 1) * 0.35;
      const zMid = 1 + (z - 1) * 0.65;
      const zFg = 1 + (z - 1) * 1.35;

      bgFar.setAttribute('transform', \`translate(\${(960 - (960 + cx * 0.25) * zFar).toFixed(2)}, \${(540 - (540 + cy * 0.25) * zFar).toFixed(2)}) scale(\${zFar.toFixed(4)})\`);
      bgMid.setAttribute('transform', \`translate(\${(960 - (960 + cx * 0.55) * zMid).toFixed(2)}, \${(540 - (540 + cy * 0.55) * zMid).toFixed(2)}) scale(\${zMid.toFixed(4)})\`);
      hero.setAttribute('transform', \`translate(\${(960 - (960 + cx * 1.00) * z).toFixed(2)}, \${(540 - (540 + cy * 1.00) * z).toFixed(2)}) scale(\${z.toFixed(4)})\`);
      fgBokeh.setAttribute('transform', \`translate(\${(960 - (960 + cx * 1.45) * zFg).toFixed(2)}, \${(540 - (540 + cy * 1.45) * zFg).toFixed(2)}) scale(\${zFg.toFixed(4)})\`);
    }
  };
  st.applyCam();
  STAGES.push(st);
  return st;
}

/* ---------- CUSTOM SCENE-SPECIFIC 2.5D ENVIRONMENTS (Not tied to design-03.svg!) ---------- */
function buildCustomSceneBg(stage, theme = 'skyline_office') {
  const { bgFar, bgMid, fgBokeh } = stage;

  if (theme === 'skyline_office') {
    // Scene 01: Executive Corporate Skyline Suite — Panoramic city skyline window + luminous teal glass
    R(180, 70, 1560, 680, '#D6EDF5', 22, bgFar, { opacity: 0.72 });
    // Distant city skyline buildings in #969799 & #2796A3
    const bld = [ [260,340,130,410], [420,250,150,500], [610,310,120,440], [770,210,170,540], [980,280,140,470], [1160,230,160,520], [1360,300,130,450], [1520,260,140,490] ];
    bld.forEach((b, i) => {
      R(b[0], b[1], b[2], b[3], i % 2 ? '#969799' : '#2796A3', 6, bgFar, { opacity: 0.35 });
    });
    // Window Mullions in bgMid
    for (let x of [180, 690, 1230, 1740]) {
      R(x - 10, 60, 20, 710, '#1F2855', 0, bgMid, { opacity: 0.45 });
    }
    R(160, 410, 1600, 14, '#969799', 0, bgMid, { opacity: 0.45 });
  } else if (theme === 'crm_atrium') {
    // Scene 02: Plain Wall with Subtle Thin Concrete Texture (No circle strokes or dome arches)
    bgMid.setAttribute('filter', 'none');
    const wallG = G({ filter: 'url(#concreteWallTex)' }, bgMid);
    R(-400, -260, 2720, 1240, 'url(#concreteWallBase)', 0, wallG);
    EL(960, 430, 1180, 540, 'url(#concreteWallLight)', wallG);
  } else if (theme === 'data_vault') {
    // Scene 03: Historical Data Vault & Telemetry Gallery — Perspective arches & glowing data conduits
    R(140, 80, 1640, 680, '#D6EDF5', 24, bgFar, { opacity: 0.58 });
    for (let i = 0; i < 6; i++) {
      const ax = 220 + i * 290;
      R(ax, 100, 36, 670, '#969799', 8, bgMid, { opacity: 0.48 });
      R(ax + 54, 150, 200, 160, '#2796A3', 14, bgMid, { opacity: 0.25 });
      R(ax + 54, 340, 200, 160, '#1F2855', 14, bgMid, { opacity: 0.18 });
    }
  } else if (theme === 'command_bridge') {
    // Scene 05: CRM Channel Command Bridge — Circular holo-deck with angled telemetry pillars
    EL(960, 420, 880, 390, '#D8EFF5', bgFar, { opacity: 0.65 });
    PA('M 180 120 L 340 770 L 240 770 L 100 120 Z', '#1F2855', bgMid, { opacity: 0.35 });
    PA('M 1740 120 L 1580 770 L 1680 770 L 1820 120 Z', '#1F2855', bgMid, { opacity: 0.35 });
    CI(960, 430, 360, 'none', bgMid, { stroke: '#2796A3', 'stroke-width': 4, 'stroke-dasharray': '18 14', opacity: 0.45 });
  } else if (theme === 'horizon_observatory') {
    // Scene 06: Panoramic Horizon Observatory — Wide interconnected network horizon
    EL(960, 440, 920, 410, '#E2F3F8', bgFar, { opacity: 0.70 });
    for (let i = 0; i < 7; i++) {
      const gx = 260 + i * 230;
      LN(\`M \${gx} 770 L 960 220\`, '#2796A3', 2.5, bgMid, { opacity: 0.32 });
    }
    PA('M 180 580 Q 960 340 1740 580', 'none', bgMid, { stroke: '#969799', 'stroke-width': 4, opacity: 0.45 });
  } else if (theme === 'transit_concourse') {
    // Scene 07: Express Transit Concourse — Modern station roof trusses & skylight panels
    R(120, 90, 1680, 670, '#DCEFF5', 20, bgFar, { opacity: 0.64 });
    PA('M 100 180 Q 960 60 1820 180', 'none', bgMid, { stroke: '#1F2855', 'stroke-width': 12, opacity: 0.38 });
    for (let i = 0; i < 7; i++) {
      const tx = 240 + i * 240;
      LN(\`M \${tx} 130 L \${tx - 50} 770\`, '#969799', 5, bgMid, { opacity: 0.35 });
      LN(\`M \${tx} 130 L \${tx + 50} 770\`, '#2796A3', 4, bgMid, { opacity: 0.28 });
    }
  } else if (theme === 'radar_tower') {
    // Scene 08: CRM Radar & Navigation Observatory — Concentric sonar rings in sky dome
    EL(960, 430, 860, 420, '#D6EDF5', bgFar, { opacity: 0.62 });
    for (let r of [180, 310, 440, 570]) {
      CI(960, 460, r, 'none', bgMid, { stroke: '#2796A3', 'stroke-width': 3, 'stroke-dasharray': '14 12', opacity: 0.38 });
    }
    LN('M 960 80 L 960 770', '#969799', 2.5, bgMid, { opacity: 0.35 });
    LN('M 260 460 L 1660 460', '#969799', 2.5, bgMid, { opacity: 0.35 });
  } else if (theme === 'acoustic_studio') {
    // Scene 09: Acoustic Soundwave Hall — Equalizer wave bars & concentric sound ripples
    EL(960, 450, 880, 420, '#DFEFF5', bgFar, { opacity: 0.66 });
    for (let i = 0; i < 22; i++) {
      const wx = 250 + i * 68;
      const wh = 90 + Math.sin(i * 0.85) * 65 + Math.cos(i * 1.4) * 45;
      R(wx, 450 - wh / 2, 26, wh, i % 2 ? '#2796A3' : '#969799', 13, bgMid, { opacity: 0.32 });
    }
  } else if (theme === 'ops_center') {
    // Scene 11: CRM Analytics Operations Center — Telemetry columns & widescreen command deck
    R(160, 80, 1600, 680, '#D4EBF3', 24, bgFar, { opacity: 0.58 });
    for (let x of [240, 560, 1360, 1660]) {
      R(x - 55, 120, 110, 640, '#1F2855', 14, bgMid, { opacity: 0.28 });
      for (let k = 0; k < 6; k++) {
        R(x - 32, 160 + k * 54, 64, 12, k % 2 ? '#2796A3' : '#969799', 6, bgMid, { opacity: 0.52 });
      }
    }
  } else if (theme === 'harmony_pavilion') {
    // Scene 12: Grand CRM Harmony Pavilion — Orbital integration rings & luminous skylight
    EL(960, 430, 940, 450, '#E2F3F8', bgFar, { opacity: 0.72 });
    CI(960, 410, 320, 'none', bgMid, { stroke: '#2796A3', 'stroke-width': 4, opacity: 0.38 });
    CI(960, 410, 460, 'none', bgMid, { stroke: '#969799', 'stroke-width': 3, 'stroke-dasharray': '20 14', opacity: 0.42 });
  }

  // Deep Indigo Navy (#1F2855) Perspective Stage Floor in bgMid so #FDFEFE white trousers pop naturally!
  PA('M -200 950 L 380 768 L 1540 768 L 2120 950 L 2120 1180 L -200 1180 Z', 'url(#coolFloorGrad)', bgMid);
  LN('M 380 768 L 1540 768', '#2796A3', 3.5, bgMid, { opacity: 0.72 });

  // Foreground out-of-focus Bokeh framing elements outside safe margin (User Palette: #2796A3, #969799)
  CI(85, 135, 55, '#2796A3', fgBokeh, { opacity: 0.32 });
  CI(1835, 945, 75, '#969799', fgBokeh, { opacity: 0.28 });
  CI(115, 960, 62, '#2796A3', fgBokeh, { opacity: 0.25 });
}

/* ---------- ANIMATED CROWD SILHOUETTES (Reference Image 2: Iconic Head-and-Shoulders Bust, White/Grey Tones + Shadow Play + DoF) ---------- */
const ALL_SILHOUETTES = [];
function silTone(i, h0, mode = 'white_dof') {
  const hues = [205, 220, 192, 235, 180, 212, 245, 198];
  const h = (h0 === undefined) ? hues[i % hues.length] : (h0 + ((i * 13) % 25) - 12);
  if (mode === 'white_dof') {
    const sat = 12 + (i * 5) % 10;
    const l = 88 + (i * 3) % 10; // 88%..97% luminous white with subtle cool hue tint
    return 'hsl(' + h + ',' + sat + '%,' + l + '%)';
  }
  const sat = 8 + (i * 6) % 10;
  const l = 74 + (i * 5) % 18; // 74%..91% soft grey-white with hue/saturation variation
  return 'hsl(' + h + ',' + sat + '%,' + l + '%)';
}

/* Exact Reference Image 2 Bust Silhouette:
   - Floating circular head (r=26 at cy=-74)
   - Clean neck gap (y=-48 to y=-38)
   - Smooth rounded dome shoulder/chest bust (no legs!), flat bottom edge with soft corner radius
   - Subtle 3D crescent shadow play + drop shadow */
function silBust(parent, col, a) {
  const g = G(Object.assign({ filter: 'url(#charContourRim)' }, a || {}), parent);
  EL(0, 29, 56, 12, 'url(#floorContactGrad)', g, { filter: 'url(#softFeatherShadow)' });
  PA('M -56 18 C -56 -20 -31 -38 0 -38 C 31 -38 56 -20 56 18 C 56 23 52 26 46 26 L -46 26 C -52 26 -56 23 -56 18 Z', col, g);
  PA('M 10 -36 C 34 -32 54 -15 54 18 C 54 22 50 24 44 24 L 16 24 C 28 4 24 -22 10 -36 Z', 'url(#silShadeGrad)', g, { filter: 'url(#softInnerShade)' });
  PA('M -48 8 C -46 -16 -26 -32 -2 -34', 'none', g, { stroke: '#FDFEFE', 'stroke-width': 3.2, 'stroke-linecap': 'round', opacity: 0.68 });
  CI(0, -74, 26, col, g);
  PA('M 6 -98 A 25 25 0 0 1 6 -50 A 21 24 0 0 0 6 -98 Z', 'url(#silShadeGrad)', g, { filter: 'url(#softInnerShade)' });
  PA('M -17 -86 A 21 21 0 0 1 -2 -96', 'none', g, { stroke: '#FDFEFE', 'stroke-width': 2.8, 'stroke-linecap': 'round', opacity: 0.72 });
  return g;
}

function buildSilhouetteCrowd(parent, x, y, count = 5, scale = 1.0, paletteMode = 'mixed', spacing = 74) {
  const wrap = G({ transform: \`translate(\${x},\${y}) scale(\${scale})\` }, parent);
  const items = [];
  const startX = -((count - 1) * spacing) / 2;

  for (let i = 0; i < count; i++) {
    const isCenter = i === Math.floor(count / 2);
    const px = startX + i * spacing;
    const py = Math.abs(i - (count - 1) / 2) * 7;
    const sc = isCenter ? 1.06 : 0.94;
    const col = silTone(i, undefined, paletteMode === 'light' ? 'grey_tint' : 'white_dof');
    const g = G({ transform: \`translate(\${px},\${py}) scale(\${sc})\`, opacity: isCenter ? 0.96 : 0.84 }, wrap);
    silBust(g, col);
    items.push({ el: g, baseX: px, baseY: py, sc, phase: i * 0.9 });
  }
  ALL_SILHOUETTES.push({ wrap, items });
  return wrap;
}

/* ---------- PERFECTED STUDIO CHARACTER RIG (design-01.svg & design-02.svg + True 3D Rear-View Rig) ----------
   - ZERO STROKE (0px outline) on characters!
   - Consistent wardrobe colors from Scene 01 to Scene 12 using User's Color Palette (#1F2855, #2796A3, #969799, #FDFEFE):
     * Raka (Boy - design-02.svg): #2796A3 Vibrant Teal sweater, #1F2855 Navy cuffs, #FDFEFE White flared pants, #1F2855 Navy shoes
     * Nadia (Girl - design-01.svg): #1F2855 Deep Indigo Navy sweater, #2796A3 Teal cuffs, #FDFEFE White flared pants, #1F2855 Navy shoes
------------------------------------------------------------------------------------- */
const ALL_CHARS = [];

function createPerfectedChar(parent, x, groundY, scale = 1.0, opts = {}) {
  const {
    role = 'raka', // 'raka' | 'nadia' | 'boss_m' | 'boss_f'
    facing = 1,    // 1 = right-facing 3/4, -1 = left-facing 3/4
    back = false   // true = true 3D rear-angle perspective rig (head, back torso, dorsal hands, rear legs & shoe heels)
  } = opts;

  const isBoss = role === 'boss_m' || role === 'boss_f';
  const who = (role === 'raka' || role === 'boss_m') ? 'boy' : 'girl';

  const sweaterMain  = role === 'raka' ? '#2796A3' : (role === 'boss_f' ? '#1E7A85' : '#1F2855');
  const sweaterShade = role === 'raka' ? '#1E7A85' : (role === 'boss_f' ? '#165E68' : '#151C3E');
  const cuffCol      = (role === 'raka' || role === 'boss_f') ? '#1F2855' : '#2796A3';
  const pinCol       = role === 'raka' ? '#969799' : (isBoss ? '#5CE1E6' : '#2796A3');
  const pantsFront   = '#FDFEFE';
  const pantsRear    = '#E2E7EC';
  const shoeCol      = '#1F2855';

  const backHalo = EL(x, groundY - 210 * scale, 145 * scale, 165 * scale, 'url(#charBackHalo)', parent);
  const floorShadow = EL(x, groundY + 7, 92 * scale, 22 * scale, 'url(#floorContactGrad)', parent, { filter: 'url(#softFeatherShadow)', opacity: 0.88 });

  const place = G({
    transform: \`translate(\${x},\${groundY}) scale(\${scale})\`,
    filter: 'url(#charContourRim)'
  }, parent);

  const rootEl = G({}, place);
  const root = J(rootEl, 0, 0);

  if (back) {
    // TRUE 3D REAR-ANGLE PERSPECTIVE RIG (Seen from behind looking forward into depth)
    for (const side of ['L', 'R']) {
      const sx = side === 'L' ? -31 : 31;
      const pCol = side === 'L' ? '#F3F6F9' : '#E6ECF2';

      const tEl = G({}, rootEl);
      const thigh = J(tEl, sx, -192);
      // Rear thigh with inner-seam shadow
      PA('M -24 -12 C -24 -28 24 -28 24 -12 L 25 88 C 25 104 -25 104 -25 88 Z', pCol, tEl);
      PA(side === 'L' ? 'M 10 -10 L 24 -10 L 24 86 L 12 86 Z' : 'M -24 -10 L -10 -10 L -12 86 L -24 86 Z', '#CFD9E4', tEl, { opacity: 0.55 });

      const sEl = G({}, tEl);
      const shin = J(sEl, 0, 86);
      CI(0, 0, 26.5, pCol, sEl);
      // Back-of-knee horizontal articulation creases
      PA('M -18 -2 Q 0 5 18 -2', 'none', sEl, { stroke: '#BCC8D6', 'stroke-width': 3.2, 'stroke-linecap': 'round' });
      PA('M -14 6 Q 0 11 14 6', 'none', sEl, { stroke: '#BCC8D6', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
      // Rear calf flaring down to ankle cuff
      PA('M -24 -8 C -24 -22 24 -22 24 -8 L 29 82 C 29 86 -29 86 -29 82 Z', pCol, sEl);
      R(-28, 74, 56, 8, '#CFD9E4', 4, sEl);

      // Rear-View Shoe: Heel counter + pull-tab + dark under-sole block visible from behind!
      const fEl = G({}, sEl);
      const foot = J(fEl, 0, 84);
      PA('M -30 -16 C -30 -24 30 -24 30 -16 L 32 10 C 32 24 -32 24 -32 10 Z', shoeCol, fEl);
      // Rear heel counter arch & pull tab
      PA('M -22 6 C -22 -12 22 -12 22 6 Z', '#28346B', fEl);
      R(-6, -20, 12, 13, '#38A8C2', 4, fEl);
      // Thick rear shoe sole & heel tread (clearly shows back of foot, not front toe!)
      PA('M -33 6 L 33 6 C 34 22 22 28 0 28 C -22 28 -34 22 -33 6 Z', '#0B1028', fEl);
      LN('M -24 12 L 24 12', '#2796A3', 3.5, fEl, { opacity: 0.75 });

      if (side === 'L') {
        root.Lthigh = thigh; root.Lshin = shin; root.Lfoot = foot;
      } else {
        root.Rthigh = thigh; root.Rshin = shin; root.Rfoot = foot;
      }
    }

    const tEl = G({}, rootEl);
    const torso = J(tEl, 0, -192);

    // Build Rear-Perspective Arms BEFORE the back torso (Seamless connected capsule limb, ZERO cuff box, ZERO stroke!)
    const buildBackArm = (side) => {
      const s = side === 'L' ? -1 : 1;
      const swCol = side === 'L' ? sweaterShade : sweaterMain;
      const aEl = G({}, tEl);
      const arm = J(aEl, 48 * s, -124);
      CI(0, 0, 18, swCol, aEl);
      PA('M -18 0 L 18 0 L 17.5 64 L -17.5 64 Z', swCol, aEl);
      CI(0, 64, 17.5, swCol, aEl);

      const fEl = G({}, aEl);
      const fore = J(fEl, 0, 64);
      CI(0, 0, 17.5, swCol, fEl);
      PA('M -17.5 0 L 17.5 0 L 13.5 56 L -13.5 56 Z', swCol, fEl);
      CI(0, 56, 13.5, swCol, fEl);

      // Dorsal (back-of-hand) view seamlessly connected to the wrist
      const hEl = G({}, fEl);
      const hand = J(hEl, 0, 54);
      CI(0, 0, 11.5, '#FDFEFE', hEl);
      PA('M -11.5 -2 L 11.5 -2 L 14 18 C 14 26 -14 26 -14 18 Z', '#FDFEFE', hEl);
      PA(s > 0 ? 'M -12 4 C -20 6 -23 14 -16 18 L -10 14 Z' : 'M 12 4 C 20 6 23 14 16 18 L 10 14 Z', '#E8EFF5', hEl);
      return { arm, fore, hand };
    };

    const lArmPack = buildBackArm('L');
    const rArmPack = buildBackArm('R');

    // Back of Sweater Torso (Clean minimalist back without collar crease or back seams!)
    PA('M -48 -144 C -60 -136 -64 -98 -68 -46 L -74 8 C -36 18 36 18 74 8 L 68 -46 C 64 -98 60 -136 48 -144 Z', sweaterMain, tEl);

    // True Rear-View Head & Hair (Thin hair lines at 20% opacity)
    const hEl = G({}, tEl);
    const head = J(hEl, 0, -142);
    const headTurnG = G({}, hEl);
    const hairCol = '#1F2855', hairDeep = '#141B3D', shine = '#5CE1E6';
    // Back of neck cylinder
    R(-17, -28, 34, 28, '#FDFEFE', 10, headTurnG);
    // Symmetrical ear tips peeking from behind
    // Ears: Nadia keeps symmetrical ear tips; Raka (and the male boss) has hair that covers the ears, so only a tiny edge peeks out
    if (role === 'nadia') {
      EL(-57, -62, 10, 14, '#FDFEFE', headTurnG);
      EL(57, -62, 10, 14, '#FDFEFE', headTurnG);
    } else {
      // Raka: ears sit just outside the hair edge so a small part of each ear peeks out (rest is covered by side-hair locks drawn after the hair mass)
      EL(-62, -58, 12, 15, '#FDFEFE', headTurnG);
      EL(62, -58, 12, 15, '#FDFEFE', headTurnG);
      EL(-65, -56, 6, 9, '#E8EFF5', headTurnG, { opacity: 0.9 });
      EL(65, -56, 6, 9, '#E8EFF5', headTurnG, { opacity: 0.9 });
    }

    if (role === 'nadia') {
      // Nadia's full back-of-head rounded bob haircut
      PA('M -66 -66 C -74 -130 -40 -154 0 -154 C 40 -154 74 -130 66 -66 L 70 -14 C 42 -2 -42 -2 -70 -14 Z', hairCol, headTurnG);
      PA('M -64 -26 C -32 -14 32 -14 64 -26 L 70 -14 C 42 -2 -42 -2 -70 -14 Z', hairDeep, headTurnG, { opacity: 0.35 });
      // Thin subtle hair lines at 20% opacity
      PA('M 0 -148 L 0 -20', 'none', headTurnG, { stroke: shine, 'stroke-width': 2.0, 'stroke-linecap': 'round', opacity: 0.20 });
      PA('M -42 -120 C -18 -136 18 -136 42 -120', 'none', headTurnG, { stroke: shine, 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: 0.20 });
      PA('M -50 -76 C -44 -48 -36 -28 -28 -16', 'none', headTurnG, { stroke: shine, 'stroke-width': 2.0, 'stroke-linecap': 'round', opacity: 0.20 });
      PA('M 50 -76 C 44 -48 36 -28 28 -16', 'none', headTurnG, { stroke: shine, 'stroke-width': 2.0, 'stroke-linecap': 'round', opacity: 0.20 });
    } else {
      // Raka's sculpted back-of-head mens tapered haircut
      PA('M -62 -68 C -68 -126 -38 -148 0 -148 C 38 -148 68 -126 62 -68 C 60 -40 42 -20 0 -20 C -42 -20 -60 -40 -62 -68 Z', hairCol, headTurnG);
      // side hair locks overlapping the ears so they are mostly hidden (only a sliver shows)
      [-1, 1].forEach((sd) => {
        // main side lock: sweeps down over the upper/front half of the ear and ends in a pointed tip over the ear
        PA('M ' + (sd * 62) + ' -98 C ' + (sd * 68) + ' -88 ' + (sd * 71) + ' -74 ' + (sd * 69) + ' -62 C ' + (sd * 68) + ' -56 ' + (sd * 65) + ' -52 ' + (sd * 62) + ' -50 L ' + (sd * 56) + ' -56 C ' + (sd * 58) + ' -70 ' + (sd * 56) + ' -84 ' + (sd * 54) + ' -98 Z', hairCol, headTurnG);
        // two thinner strands crossing the ear for hair texture
        PA('M ' + (sd * 71) + ' -70 C ' + (sd * 72) + ' -62 ' + (sd * 66) + ' -58 ' + (sd * 58) + ' -52', 'none', headTurnG, { stroke: hairCol, 'stroke-width': 5, 'stroke-linecap': 'round' });
        PA('M ' + (sd * 69) + ' -80 C ' + (sd * 68) + ' -70 ' + (sd * 62) + ' -64 ' + (sd * 54) + ' -58', 'none', headTurnG, { stroke: hairCol, 'stroke-width': 4, 'stroke-linecap': 'round' });
        // subtle light strand texture lines on the lock (same 20% opacity style as the rest of the hair)
        PA('M ' + (sd * 66) + ' -92 C ' + (sd * 70) + ' -80 ' + (sd * 69) + ' -68 ' + (sd * 64) + ' -58', 'none', headTurnG, { stroke: shine, 'stroke-width': 1.8, 'stroke-linecap': 'round', opacity: 0.28 });
        PA('M ' + (sd * 60) + ' -94 C ' + (sd * 62) + ' -82 ' + (sd * 61) + ' -72 ' + (sd * 58) + ' -62', 'none', headTurnG, { stroke: shine, 'stroke-width': 1.6, 'stroke-linecap': 'round', opacity: 0.22 });
      });
      PA('M -42 -42 C -26 -24 26 -24 42 -42 L 32 -20 C 16 -14 -16 -14 -32 -20 Z', hairDeep, headTurnG, { opacity: 0.35 });
      // Thin subtle hair lines at 20% opacity
      PA('M -36 -108 C -14 -126 20 -124 38 -106', 'none', headTurnG, { stroke: shine, 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: 0.20 });
      PA('M -40 -70 C -20 -82 20 -82 40 -70', 'none', headTurnG, { stroke: shine, 'stroke-width': 2.0, 'stroke-linecap': 'round', opacity: 0.20 });
      PA('M -26 -38 C -10 -28 12 -28 26 -38', 'none', headTurnG, { stroke: shine, 'stroke-width': 1.8, 'stroke-linecap': 'round', opacity: 0.20 });
    }

    const lidG = G({ display: 'none' }, headTurnG);
    const charObj = {
      role, who, back: true, place, root, floorShadow, backHalo, baseX: x, baseY: groundY, scale, facing,
      torso, head, faces: {}, lidG,
      Larm: lArmPack.arm, Lfore: lArmPack.fore, Lhand: lArmPack.hand,
      Rarm: rArmPack.arm, Rfore: rArmPack.fore, Rhand: rArmPack.hand,
      Lthigh: root.Lthigh, Lshin: root.Lshin, Lfoot: root.Lfoot,
      Rthigh: root.Rthigh, Rshin: root.Rshin, Rfoot: root.Rfoot,
      anim: {
        mode: 'backWalk',
        walkStartT: 0,
        walkDist: 0,
        walkDur: 1,
        actionStartT: 0,
        expr: 'normal',
        phaseOffset: role === 'raka' ? 0.0 : 1.4
      }
    };
    ALL_CHARS.push(charObj);
    return charObj;
  }

  // Rear & Front Flared Legs (Exact organic flared silhouette of design-01.svg & design-02.svg, ZERO stroke!)
  for (const side of ['R', 'L']) {
    const isFront = (facing >= 0 && side === 'L') || (facing < 0 && side === 'R');
    const sx = side === 'L' ? -32 : 32;
    const pCol = isFront ? pantsFront : pantsRear;

    const tEl = G({}, rootEl);
    const thigh = J(tEl, sx, -192);
    PA('M -24 -12 C -24 -28 24 -28 24 -12 L 26 88 C 26 106 -26 106 -26 88 Z', pCol, tEl);

    const sEl = G({}, tEl);
    const shin = J(sEl, 0, 86);
    CI(0, 0, 27.5, pCol, sEl);
    PA('M -25 -10 C -25 -24 25 -24 25 -10 L 31 86 C 31 89 -31 89 -31 86 Z', pCol, sEl);

    const fEl = G({}, sEl);
    const foot = J(fEl, 0, 84);
    PA('M -34 -18 L 34 -18 C 37 8 27 30 0 30 C -27 30 -37 8 -34 -18 Z', shoeCol, fEl);

    if (side === 'L') {
      root.Lthigh = thigh; root.Lshin = shin; root.Lfoot = foot;
    } else {
      root.Rthigh = thigh; root.Rshin = shin; root.Rfoot = foot;
    }
  }

  // Torso Container (Pelvis pivot at 0, -192)
  const tEl = G({}, rootEl);
  const torso = J(tEl, 0, -192);

  // Arm Builder (100% Seamless Connected Capsule Arm + Wrist + 5-Finger Hand Rig: ZERO cuff box, ZERO stroke, ZERO elbow seam!)
  const buildArm = (side, isFront) => {
    const s = side === 'L' ? -1 : 1;
    const swCol = isFront ? sweaterMain : sweaterShade;
    const aEl = G({}, tEl);
    const arm = J(aEl, 46 * s, -126);
    CI(0, 0, 18, swCol, aEl);
    PA('M -18 0 L 18 0 L 17.5 66 L -17.5 66 Z', swCol, aEl);
    CI(0, 66, 17.5, swCol, aEl);

    const fEl = G({}, aEl);
    const fore = J(fEl, 0, 66);
    CI(0, 0, 17.5, swCol, fEl);
    PA('M -17.5 0 L 17.5 0 L 13.5 58 L -13.5 58 Z', swCol, fEl);
    CI(0, 58, 13.5, swCol, fEl);

    const hEl = G({}, fEl);
    const hand = J(hEl, 0, 56);
    const handFlip = G(s < 0 ? {} : { transform: 'scale(-1,1)' }, hEl);
    // Seamless white wrist + organic palm + persistent 5-finger hand rig (palm + 4 fingers + thumb)
    CI(0, 0, 11.5, '#FDFEFE', handFlip);
    PA('M -11.5 -2 L 11.5 -2 L 12 4 C 14.5 9 14.5 17 11 22.5 C 6.5 27.5 -8.5 27.5 -13.5 22.5 C -17 17 -15.5 8 -11.5 4 Z', '#FDFEFE', handFlip);
    const thumbG = G({ transform: 'translate(-12.5, 6)' }, handFlip);
    const thumbLn = LN('M 0 0 L 0 12', '#FDFEFE', 6.0, thumbG, { 'stroke-linecap': 'round' });
    const fingerRig = [[-12.5, 20, 12.5], [-6.5, 23.5, 14.5], [-0.5, 24.5, 14.0], [5.5, 21.5, 11.5]].map((k) => {
      const g = G({ transform: 'translate(' + k[0] + ',' + k[1] + ')' }, handFlip);
      return { g, kx: k[0], ky: k[1], len: k[2], ln: LN('M 0 0 L 0 ' + k[2], '#FDFEFE', 5.6, g, { 'stroke-linecap': 'round' }) };
    });
    hand.rig = { fingers: fingerRig, thumbG, thumbLn, pose: null, lastT: null };
    return { arm, fore, hand };
  };

  // Draw Rear Arm behind torso, Front Arm in front of torso
  const rArmPack = buildArm('R', false);
  PA('M -46 -144 C -58 -136 -62 -98 -68 -46 L -76 8 C -36 18 36 18 76 8 L 68 -46 C 62 -98 58 -136 46 -144 Z', sweaterMain, tEl);
  if (isBoss) {
    // Executive suit V-shirt collar, tie & lapel trim on the exact same studio torso rig
    PA('M -22 -144 L 0 -92 L 22 -144 Z', '#FDFEFE', tEl);
    PA('M -5 -134 L 5 -134 L 7 -94 L 0 -84 L -7 -94 Z', role === 'boss_m' ? '#2796A3' : '#1F2855', tEl);
    PA('M -28 -143 L -6 -90 M 28 -143 L 6 -90', 'none', tEl, { stroke: role === 'boss_m' ? '#38A8C2' : '#1F2855', 'stroke-width': 3.2, 'stroke-linecap': 'round' });
    CI(28 * facing, -108, 7.5, '#5CE1E6', tEl);
  } else {
    PA('M -16 -144 L 16 -144 C 8 -126 -8 -126 -16 -144 Z', '#FDFEFE', tEl);
    CI(24 * facing, -108, 6.5, pinCol, tEl);
  }
  const lArmPack = buildArm('L', true);

  // Authentic Studio Vector Head from design-01.svg / design-02.svg (ZERO stroke!)
  const hEl = G({}, tEl);
  const head = J(hEl, 0, -142);
  const headTurnG = G({ transform: \`translate(\${facing * 4}, 0)\` }, hEl);
  const faces = {};
  for (const expr of ['normal', 'happy', 'poker', 'sad', 'angry']) {
    const eg = G({ opacity: expr === 'normal' ? 1 : 0 }, headTurnG);
    USE(\`#tpl-\${who}-\${expr}\`, eg);
    faces[expr] = eg;
  }
  if (isBoss) {
    const glCol = role === 'boss_m' ? '#2796A3' : '#1F2855';
    R(-42, -64, 28, 17, 'none', 5, headTurnG, { stroke: glCol, 'stroke-width': 3.2 });
    R(14, -64, 28, 17, 'none', 5, headTurnG, { stroke: glCol, 'stroke-width': 3.2 });
    LN('M -14 -56 L 14 -56', glCol, 2.8, headTurnG);
  }

  // Drawn Frame-by-Frame Blinking Eyelids (2-stage: half-lid in-between cel + full-closed cel)
  const lidHalfG = G({ opacity: 0 }, headTurnG);
  PA('M -36 -55 Q -25.5 -66 -15 -55 Z', '#FDFEFE', lidHalfG);
  PA('M 15 -55 Q 25.5 -66 36 -55 Z', '#FDFEFE', lidHalfG);
  PA('M -35 -55 Q -25.5 -52 -15 -55', 'none', lidHalfG, { stroke: '#1F2855', 'stroke-width': 3.4, 'stroke-linecap': 'round' });
  PA('M 15 -55 Q 25.5 -52 35 -55', 'none', lidHalfG, { stroke: '#1F2855', 'stroke-width': 3.4, 'stroke-linecap': 'round' });

  const lidG = G({ opacity: 0 }, headTurnG);
  EL(-25.5, -53, 11, 13, '#FDFEFE', lidG);
  EL(25.5, -53, 11, 13, '#FDFEFE', lidG);
  LN('M -35 -53 L -15 -53', '#1F2855', 3.8, lidG);
  LN('M 15 -53 L 35 -53', '#1F2855', 3.8, lidG);

  const charObj = {
    role, who, back: false, place, root, floorShadow, backHalo, baseX: x, baseY: groundY, scale, facing,
    torso, head, faces, lidG, lidHalfG,
    Larm: lArmPack.arm, Lfore: lArmPack.fore, Lhand: lArmPack.hand,
    Rarm: rArmPack.arm, Rfore: rArmPack.fore, Rhand: rArmPack.hand,
    Lthigh: root.Lthigh, Lshin: root.Lshin, Lfoot: root.Lfoot,
    Rthigh: root.Rthigh, Rshin: root.Rshin, Rfoot: root.Rfoot,
    anim: {
      mode: 'idle',
      walkStartT: 0,
      walkDist: 0,
      walkDur: 1,
      actionStartT: 0,
      expr: 'normal',
      phaseOffset: role === 'raka' ? 0.0 : 1.4
    }
  };
  ALL_CHARS.push(charObj);
  return charObj;
}

/* ---------- LEMO-OPUSCAR MONOTONE CUBIC HERMITE SPLINE + DRAWN POSE ENGINE ---------- */
/* Hand pose targets for the persistent 5-finger rig: c = curl per finger (index..pinky), s = fan spread, th = thumb opening */
const HAND_POSES = [
  { c: [0.32, 0.34, 0.36, 0.4], s: 0.0, th: 0.18 },   // 0 relaxed natural hand: fingers together, softly curled
  { c: [0.1, 0.1, 0.12, 0.16], s: 0.25, th: 0.5 },    // 1 open presenter palm (gentle)
  { c: [0.0, 0.85, 0.88, 0.9], s: 0.15, th: 0.3 },    // 2 index point
  { c: [0.04, 0.04, 0.05, 0.08], s: 0.55, th: 0.75 }  // 3 open wave hand
];
function setHandCel(hand, celIdx, t) {
  const r = hand && hand.rig;
  if (!r) return;
  const tgt = HAND_POSES[celIdx] || HAND_POSES[0];
  if (!r.pose) r.pose = { c: tgt.c.slice(), s: tgt.s, th: tgt.th };
  // Smooth time-based blend toward the target pose (tau = 70 ms): no pops between poses, finger count stays 5
  let k = 1;
  if (r.lastT !== null && t !== undefined) {
    const dt = t - r.lastT;
    if (dt === 0) k = 0; else if (dt > 0 && dt < 0.25) k = 1 - Math.exp(-dt / 0.07);
  }
  if (t !== undefined) r.lastT = t;
  const P = r.pose;
  for (let i = 0; i < 4; i++) P.c[i] += (tgt.c[i] - P.c[i]) * k;
  P.s += (tgt.s - P.s) * k;
  P.th += (tgt.th - P.th) * k;
  r.fingers.forEach((f, i) => {
    const ang = 26 + (1.5 - i) * 9 * P.s + P.c[i] * 42;
    const L = f.len * (1 - 0.5 * P.c[i]);
    f.ln.setAttribute('d', 'M 0 0 L 0 ' + L.toFixed(2));
    f.g.setAttribute('transform', 'translate(' + f.kx + ',' + f.ky + ') rotate(' + ang.toFixed(2) + ')');
  });
  r.thumbG.setAttribute('transform', 'translate(-13,6) rotate(' + (48 + P.th * 36).toFixed(2) + ')');
  r.thumbLn.setAttribute('d', 'M 0 0 L 0 ' + (11 * (0.85 + 0.15 * P.th)).toFixed(2));
}

function evaluateCharAt(ch, t) {
  const tCel = Math.floor(t * 12) / 12;
  const ph = ch.anim.phaseOffset;
  const breath = Math.sin((t + ph) * 2.4);
  const breathLag = Math.sin((t + ph - 0.14) * 2.4);
  const microSway = Math.cos((t + ph) * 1.5);

  let rx = 0, ry = breath * -2.2;
  let torsoR = microSway * 1.3;
  let headR = breathLag * -2.0 + microSway * 1.6;
  let lArmR = 20 + breath * 2.0, lForeR = 10 + breathLag * 2.5, lHandR = 0;
  let rArmR = -20 - breath * 2.0, rForeR = -10 - breathLag * 2.5, rHandR = 0;
  let lThighR = 0, lShinR = 0, lFootR = 0;
  let rThighR = 0, rShinR = 0, rFootR = 0;
  let lShinY = 86, rShinY = 86, lFootY = 84, rFootY = 84;
  let lCel = 0, rCel = 0;

  const mode = ch.anim.mode;
  ch.groundOff = 0;
  ch.jumpRel = 0;

  if (mode === 'backWalk') {
    const cyc = Math.sin((t + ph) * 4.2);
    const cycCos = Math.cos((t + ph) * 4.2);
    const liftL = Math.max(0, cyc);
    const liftR = Math.max(0, -cyc);
    ry = -Math.abs(cyc) * 6.5 + breath * -1.5;
    torsoR = cyc * 2.4;
    headR = -cyc * 1.8 + Math.sin((t + ph) * 1.6) * 2.0;

    lThighR = cyc * 5.5;
    rThighR = -cyc * 5.5;
    lShinY = 86 - liftL * 22;
    rShinY = 86 - liftR * 22;
    lFootY = 84 - liftL * 12;
    rFootY = 84 - liftR * 12;
    lShinR = -liftL * 6;
    rShinR = liftR * 6;

    lArmR = 16 + cyc * 12;
    lForeR = 12 + Math.max(0, -cycCos) * 14;
    rArmR = -54 + Math.sin((t + ph) * 2.6) * 6;
    rForeR = -28 + Math.cos((t + ph) * 2.6) * 6;
  } else if (mode === 'typing') {
    // Typing keyposes blended continuously (smoothstep between consecutive keyposes) so the arms never snap/stutter
    const lPoses = [[-26, -33, -4, 1], [-31, -41, -10, 3], [-23, -27, 8, 2], [-27, -34, 0, 0], [-29, -37, -6, 1], [-24, -28, 7, 2], [-30, -39, -8, 3], [-25, -31, 4, 1]];
    const rPoses = [[-34, -30, 6, 2], [-38, -37, -8, 1], [-41, -42, -12, 3], [-31, -25, 9, 2], [-35, -32, 0, 0], [-39, -39, -9, 3], [-32, -26, 8, 2], [-36, -33, -3, 1]];
    const pf = (t + ph) * 8, i0 = ((Math.floor(pf) % 8) + 8) % 8, i1 = (i0 + 1) % 8, fu = pf - Math.floor(pf), su = fu * fu * (3 - 2 * fu);
    const mix = (P, j) => P[i0][j] + (P[i1][j] - P[i0][j]) * su;
    torsoR = 3 + breath * 1.1;
    headR = 4 + Math.sin(t * 2.6) * 1.8;
    lArmR = mix(lPoses, 0); lForeR = mix(lPoses, 1); lHandR = mix(lPoses, 2); lCel = 0;
    rArmR = mix(rPoses, 0); rForeR = mix(rPoses, 1); rHandR = mix(rPoses, 2); rCel = 0;
  } else if (mode === 'swat') {
    const s = Math.sin(t * 10);
    torsoR = -5 + s * 4;
    headR = -6 + s * 3;
    lArmR = -25; lForeR = -30; lCel = 1;
    rArmR = -88 + s * 28;
    rForeR = -25 + Math.cos(t * 10) * 22;
    rCel = 3;
  } else if (mode === 'walk') {
    let isMoving = false, env = 0, wFreq = 8.2, wT0 = ch.anim.walkStartT, hop = false, ryBase = 0;
    const wp = ch.anim.wp;
    if (wp) {
      let seg = wp.length - 2;
      for (let i = 0; i < wp.length - 1; i++) { if (t < wp[i + 1].t) { seg = i; break; } }
      const a = wp[seg], b = wp[seg + 1];
      const pr = Math.max(0, Math.min(1, (t - a.t) / (b.t - a.t)));
      const sm = pr * pr * pr * (pr * (pr * 6 - 15) + 10);
      rx = a.x + (b.x - a.x) * sm;
      const yy = (a.y || 0) + ((b.y || 0) - (a.y || 0)) * sm;
      const jmp = (a.jump || 0) * Math.sin(pr * Math.PI);
      ryBase = yy - jmp;
      ch.groundOff = ((a.ypx || 0) + ((b.ypx || 0) - (a.ypx || 0)) * sm);
      ch.jumpRel = jmp * ch.scale;
      isMoving = a.x !== b.x && pr > 0.01 && pr < 0.99;
      hop = isMoving && (a.jump || 0) > 0;
      const speed = Math.abs(b.x - a.x) * ch.scale / Math.max(0.01, (b.t - a.t));
      wFreq = Math.min(12, 3.5 + speed * 0.032);
      env = isMoving ? Math.min(1, Math.min(pr * 5, (1 - pr) * 5)) : 0;
      wT0 = a.t;
    } else {
      const elapsed = Math.max(0, Math.min(ch.anim.walkDur, t - ch.anim.walkStartT));
      const prog = ch.anim.walkDur > 0 ? elapsed / ch.anim.walkDur : 1;
      const smoothProg = prog * prog * prog * (prog * (prog * 6 - 15) + 10);
      rx = smoothProg * ch.anim.walkDist;
      isMoving = prog > 0.01 && prog < 0.99;
      env = isMoving ? Math.min(1, Math.min(prog * 8, (1 - prog) * 8)) : 0;
    }
    const cyc = isMoving ? Math.sin((t - wT0) * wFreq) : 0;
    const cycCos = isMoving ? Math.cos((t - wT0) * wFreq) : 0;

    ry = ryBase - Math.abs(cyc) * 8.5 * env + Math.sin((t - wT0) * wFreq * 2) * 1.8 * env + breath * -1.5;
    torsoR = 3.2 * env + cyc * 2.4 * env;
    headR = -1.5 * env - cycCos * 2.2 * env;

    lThighR = cyc * 23 * env;
    rThighR = -cyc * 23 * env;
    lShinR = Math.max(0, -cycCos) * 28 * env;
    rShinR = Math.max(0, cycCos) * 28 * env;
    lFootR = (-cyc * 11 + Math.max(0, cycCos) * 6) * env;
    rFootR = (cyc * 11 + Math.max(0, -cycCos) * 6) * env;

    const armLag = isMoving ? Math.sin((t - wT0 - 0.09) * wFreq) : 0;
    lArmR = 18 - cyc * 20 * env;
    lForeR = 8 + armLag * 11 * env;
    lHandR = armLag * 6 * env;
    rArmR = -18 + cyc * 20 * env;
    rForeR = -8 - armLag * 11 * env;
    rHandR = -armLag * 6 * env;
    lCel = 0; rCel = 0;   // relaxed natural hands while walking (no per-step finger switching)

    if (hop) {
      lThighR = -30; rThighR = -30; lShinR = 42; rShinR = 42; lFootR = 8; rFootR = 8;
      lArmR = 52; rArmR = -52; lForeR = 18; rForeR = -18;
      lCel = 1; rCel = 1;
      ry = ryBase;
    }
    if (!isMoving && ch.anim.stopPose === 'pointUp') {
      const wv = Math.sin((t + ph) * 3.0);
      const celBeat = Math.floor((tCel + ph) * 2.2) % 3;
      torsoR = 2 + breath * 1.2;
      headR = -3 + wv * 1.5;
      rArmR = -128 + wv * 4;
      rForeR = -14 + Math.cos((t + ph) * 3.0) * 4;
      rHandR = wv * 5;
      rCel = 2;   // steady index point (contextual)
      lCel = 0;
    }
  } else if (mode === 'pointR') {
    const wave = Math.sin((t + ph) * 3.0);
    const celBeat = Math.floor((tCel + ph) * 2.0) % 3;
    torsoR = 3 + breath * 1.2;
    headR = 4 + wave * 1.8;
    rArmR = -72 + wave * 4.5;
    rForeR = -18 + Math.cos((t + ph) * 3.0) * 5.5;
    rHandR = Math.sin((t + ph - 0.1) * 3.0) * 6.0;
    lArmR = 22 + breath * 2.0;
    lForeR = 10;
    rCel = 2;   // steady index point (contextual)
    lCel = 0;
  } else if (mode === 'pointL') {
    const wave = Math.sin((t + ph) * 3.0);
    const celBeat = Math.floor((tCel + ph) * 2.0) % 3;
    torsoR = -3 + breath * 1.2;
    headR = -4 + wave * 1.8;
    lArmR = 72 - wave * 4.5;
    lForeR = 18 - Math.cos((t + ph) * 3.0) * 5.5;
    lHandR = -Math.sin((t + ph - 0.1) * 3.0) * 6.0;
    rArmR = -22;
    rForeR = -10;
    lCel = 2;   // steady index point (contextual)
    rCel = 0;
  } else if (mode === 'holdMag') {
    const wave = Math.sin((t + ph) * 2.6);
    const waveCos = Math.cos((t + ph) * 2.6);
    torsoR = -3 + breath * 1.2 + wave * 1.5;
    headR = -4 + wave * 2.2;
    lArmR = 78 + wave * 10.5;
    lForeR = 26 + waveCos * 9.0;
    lHandR = -8 + wave * 6.5;
    rArmR = -22 + breath * 1.8;
    rForeR = -10;
    lCel = 0; rCel = 0;
  } else if (mode === 'pullLever') {
    const pullP = Math.min(1, Math.max(0, (t - ch.anim.actionStartT) / 0.65));
    const easeP = pullP < 0.5 ? 2 * pullP * pullP : 1 - Math.pow(-2 * pullP + 2, 2) / 2;
    torsoR = -4 + easeP * 8;
    headR = -3 + easeP * 5;
    lArmR = 68 - easeP * 38;
    lForeR = 22 - easeP * 14;
    rArmR = -22; rForeR = -10;
    lCel = 0;   // gripping the lever
  } else if (mode === 'worried') {
    const tremor = Math.sin(t * 12) * 1.2;
    torsoR = -2 + breath * 1.4;
    headR = -5 + tremor;
    lArmR = 48; lForeR = 35; lCel = 1;
    rArmR = -48; rForeR = -35; rCel = 1;
  } else if (mode === 'wave') {
    const wv = Math.sin((t + ph) * 7.2);
    const wvLag = Math.sin((t + ph - 0.08) * 7.2);
    torsoR = 2 + breath * 1.4;
    headR = 3 + wv * 2.0;
    rArmR = -108 + wv * 10;
    rForeR = -24 + wvLag * 16;
    rHandR = wvLag * 10;
    lArmR = 22 + breath * 2.0;
    lForeR = 10;
    rCel = 3;   // steady wide-spread waving hand (no 8 Hz pose flicker)
  } else if (mode === 'waveHoldMag') {
    const wv = Math.sin((t + ph) * 7.2);
    const wvLag = Math.sin((t + ph - 0.08) * 7.2);
    const magSway = Math.sin((t + ph) * 2.6);
    torsoR = 2 + breath * 1.4;
    headR = 3 + wv * 2.0;
    rArmR = -108 + wv * 10;
    rForeR = -24 + wvLag * 16;
    rHandR = wvLag * 10;
    lArmR = 64 + magSway * 5.0;
    lForeR = 22 + Math.cos((t + ph) * 2.6) * 4.5;
    lHandR = -6 + magSway * 3.5;
    rCel = 3;   // steady wide-spread waving hand (no 8 Hz pose flicker)
  }

  ch.root.x = rx;
  ch.root.y = ry;
  ch.root.apply();

  const curX = (ch.baseX + rx * ch.scale).toFixed(1);
  ch.curX = parseFloat(curX);
  ch.floorShadow.setAttribute('cx', curX);
  ch.floorShadow.setAttribute('cy', (ch.baseY + 6 + (ch.groundOff || 0)).toFixed(1));
  ch.floorShadow.setAttribute('rx', (74 * ch.scale * (1 - Math.min(0.55, (ch.jumpRel || 0) * 0.004))).toFixed(1));
  ch.backHalo.setAttribute('cx', curX);
  ch.backHalo.setAttribute('cy', (ch.baseY - 210 * ch.scale + (ch.groundOff || 0)).toFixed(1));

  ch.torso.r = torsoR; ch.torso.apply();
  ch.head.r = headR; ch.head.apply();

  ch.Larm.r = lArmR; ch.Larm.apply();
  ch.Lfore.r = lForeR; ch.Lfore.apply();
  ch.Lhand.r = lHandR; ch.Lhand.apply();
  setHandCel(ch.Lhand, lCel, t);

  ch.Rarm.r = rArmR; ch.Rarm.apply();
  ch.Rfore.r = rForeR; ch.Rfore.apply();
  ch.Rhand.r = rHandR; ch.Rhand.apply();
  setHandCel(ch.Rhand, rCel, t);

  ch.Lthigh.r = lThighR; ch.Lthigh.apply();
  ch.Lshin.ty = lShinY; ch.Lshin.r = lShinR; ch.Lshin.apply();
  ch.Lfoot.ty = lFootY; ch.Lfoot.r = lFootR; ch.Lfoot.apply();

  ch.Rthigh.r = rThighR; ch.Rthigh.apply();
  ch.Rshin.ty = rShinY; ch.Rshin.r = rShinR; ch.Rshin.apply();
  ch.Rfoot.ty = rFootY; ch.Rfoot.r = rFootR; ch.Rfoot.apply();

  for (const k in ch.faces) {
    ch.faces[k].setAttribute('opacity', k === ch.anim.expr ? '1' : '0');
  }

  const blinkCyc = (t + 0.45 + ph * 1.7) % 3.7;
  const isFullBlink = blinkCyc >= 3.51 && blinkCyc <= 3.59;
  const isHalfBlink = !isFullBlink && ((blinkCyc >= 3.47 && blinkCyc < 3.51) || (blinkCyc > 3.59 && blinkCyc <= 3.63));
  ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');
  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');
}

/* ---------- Layout helpers (Poppins, Title Case, 5-Second Clean Kinetic Typography) ---------- */
const NAVY = '#1F2855', TEAL = '#2796A3', SLATE = '#969799', WHITE = '#FDFEFE';
const KEEP_UPPER = new Set(['CRM', 'CSAT', 'NPS', 'WA', 'B2B', 'SLA', 'Q4', 'VP', 'CX', 'UI', '24/7']);
function toTitleCase(str) {
  if (!str) return '';
  return String(str).split(' ').map((word) => {
    if (!word) return word;
    const clean = word.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '');
    if (clean === 'VoC') return word;
    if (KEEP_UPPER.has(clean.toUpperCase()) && clean.length >= 2) {
      return word.replace(clean, clean.toUpperCase());
    }
    return word.replace(/[A-Za-zÀ-ÿ]+/, (w) => w.charAt(0).toUpperCase() + w.slice(1));
  }).join(' ');
}
const REVEALS = [];
function REV(parent, t0, dx, dy, t1, noSpark) {
  const g = G({ opacity: 0 }, parent);
  REVEALS.push({ g, t0, dx: dx || 0, dy: dy === undefined ? 36 : dy, dur: 0.55, t1, noSpark: !!noSpark });
  return g;
}
const TSWAPS = [];
function SWAP(el, list) { TSWAPS.push({ el, list }); return el; }
function footnote(parent, t0, text) {
  const w = REV(parent, t0, 0, 0, t0 + 5.0, true);
  TX(960, 935, toTitleCase(text), 20, '#B8CBD2', w, { weight: 400 });
  return w;
}
/* Question chip with icon (opening questions) */
function qChip(parent, x, y, w, text, kind) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', filter: 'url(#propRimShadow)' }, parent);
  R(-w / 2, -34, w, 68, WHITE, 34, g);
  const ic = G({ transform: 'translate(' + (-w / 2 + 38) + ',0)' }, g);
  CI(0, 0, 26, kind === 'serve' ? NAVY : TEAL, ic);
  if (kind === 'serve') {
    PA('M -11 3 C -11 -14 11 -14 11 3', 'none', ic, { stroke: WHITE, 'stroke-width': 3.5 });
    R(-15, 0, 8, 13, WHITE, 3, ic);
    R(7, 0, 8, 13, WHITE, 3, ic);
  } else {
    CI(-3, -3, 9, 'none', ic, { stroke: WHITE, 'stroke-width': 3.5 });
    LN('M 4 4 L 12 12', WHITE, 4, ic);
  }
  TXS(-w / 2 + 80, 8, toTitleCase(text), fitSz(text, 24, w - 110, 0.6), NAVY, g, { weight: 600 });
  return g;
}
function fitSz(text, size, maxW, k) { return Math.min(size, Math.floor(maxW / (text.length * (k || 0.6)))); }
function clamp01(u) { return Math.max(0, Math.min(1, u)); }
const TXS = (x, y, text, size, fill, p, a) => TX(x, y, text, size, fill, p, Object.assign({ 'text-anchor': 'start' }, a || {}));
function waypoints(list, baseX, scale) { return list.map(w => ({ t: w[0], x: (w[1] - baseX) / scale, y: (w[2] || 0) / scale, ypx: (w[2] || 0), jump: (w[3] || 0) / scale })); }

/* Rounded pill label (single line, no overlap, generous breathing room) */
/* ============================================================================
   REACT MOTION GRAPHICS ENGINE — TypewriterTitlePill Component
   - Container menggunakan display: inline-block dan padding simetris (padY, padX)
   - Background box melakukan auto-resize secara mulus (smooth transition)
     saat karakter teks dianimasikan muncul satu per satu (typewriter effect),
     sehingga lebar background terus menyesuaikan diri dengan karakter terakhir
     yang di-render.
============================================================================ */
const React = {
  createElement(type, props, ...children) {
    return {
      type,
      props: Object.assign({}, props, {
        children: children.length <= 1 ? (children[0] ?? null) : children
      })
    };
  }
};

const ReactDOM = {
  createRoot(container) {
    let mountedEl = null;
    let mountedSpan = null;
    let mountedCursor = null;
    function applyStyle(dom, styleObj) {
      for (const k in styleObj) {
        if (styleObj[k] !== undefined && styleObj[k] !== null) {
          dom.style[k] = styleObj[k];
        }
      }
    }
    return {
      render(vnode) {
        const rendered = typeof vnode.type === 'function' ? vnode.type(vnode.props) : vnode;
        if (!rendered) return;
        if (!mountedEl) {
          mountedEl = document.createElementNS('http://www.w3.org/1999/xhtml', rendered.type || 'div');
          mountedSpan = document.createElementNS('http://www.w3.org/1999/xhtml', 'span');
          mountedCursor = document.createElementNS('http://www.w3.org/1999/xhtml', 'span');
          mountedEl.appendChild(mountedSpan);
          mountedEl.appendChild(mountedCursor);
          container.appendChild(mountedEl);
        }
        if (rendered.props) {
          if (rendered.props.className && mountedEl.className !== rendered.props.className) {
            mountedEl.className = rendered.props.className;
          }
          if (rendered.props.style) applyStyle(mountedEl, rendered.props.style);
          if (rendered.props['data-typing'] !== undefined) {
            mountedEl.setAttribute('data-typing', rendered.props['data-typing']);
          }
          const ch = rendered.props.children;
          const spanVNode = Array.isArray(ch) ? ch[0] : ch;
          const cursorVNode = Array.isArray(ch) ? ch[1] : null;
          if (spanVNode && spanVNode.props) {
            if (spanVNode.props.style) applyStyle(mountedSpan, spanVNode.props.style);
            const txt = spanVNode.props.children ?? '';
            if (mountedSpan.textContent !== txt) mountedSpan.textContent = txt;
          }
          if (cursorVNode && cursorVNode.props) {
            if (cursorVNode.props.style) applyStyle(mountedCursor, cursorVNode.props.style);
            const cTxt = cursorVNode.props.children ?? '';
            if (mountedCursor.textContent !== cTxt) mountedCursor.textContent = cTxt;
          } else if (mountedCursor) {
            mountedCursor.style.display = 'none';
          }
        }
      }
    };
  }
};

function formatSmartTypography(rawText) {
  const s = String(rawText || '').trim();
  const allCapsPatterns = [
    /^EVALUASI PROGRAM/,
    /^DETEKSI PENURUNAN/,
    /^PRINSIP PEMILIHAN/,
    /^SINYAL DINI CRM/,
    /^PROGRAM INTERAKSI PELANGGAN/,
    /^DATA CRM$/,
    /^AKTIVITAS PENGGUNAAN/,
    /^VIP/,
    /^WA$/,
    /^CALL$/,
    /^CSAT/,
    /^0[1-4]$/
  ];
  for (let i = 0; i < allCapsPatterns.length; i++) {
    if (allCapsPatterns[i].test(s.toUpperCase())) {
      return { text: s.toUpperCase(), isAllCaps: true };
    }
  }
  const capText = toTitleCase(s)
    .replace(/\\bCrm\\b/g, 'CRM')
    .replace(/\\bVip\\b/g, 'VIP')
    .replace(/\\bWa\\b/g, 'WA')
    .replace(/\\bCsat\\b/g, 'CSAT')
    .replace(/\\bSla\\b/g, 'SLA')
    .replace(/\\bH-3\\b/gi, 'H-3')
    .replace(/\\bWhatsapp\\b/g, 'WhatsApp');
  return { text: capText, isAllCaps: false };
}

function TypewriterTitlePill(props) {
  const {
    text = '',
    isAllCaps = false,
    currentTime = 0,
    startTime = 0,
    charInterval = 0.032,
    fontSize = 18,
    paddingX = 22,
    paddingY = 10,
    bgColor = '#2796A3',
    textColor = '#FDFEFE',
    borderRadius = 999,
    charWidths = null
  } = props;

  const totalChars = text.length;
  const elapsed = Math.max(0, currentTime - startTime);
  const rawChars = charInterval > 0 ? elapsed / charInterval : totalChars;

  const visibleCount = currentTime < startTime
    ? 1
    : Math.min(totalChars, Math.max(1, Math.floor(rawChars) + 1));

  const visibleText = text.slice(0, visibleCount);
  const isTyping = currentTime >= startTime && visibleCount < totalChars;

  let smoothTextW = 0;
  if (charWidths && charWidths.length > 0) {
    const idxCurr = Math.min(charWidths.length - 1, visibleCount);
    const idxPrev = Math.max(1, idxCurr - 1);
    const wPrev = charWidths[idxPrev] || 0;
    const wCurr = charWidths[idxCurr] || 0;
    const frac = Math.max(0, Math.min(1, rawChars - Math.floor(rawChars)));
    const smoothFrac = frac * frac * (3 - 2 * frac);
    smoothTextW = isTyping ? (wPrev + (wCurr - wPrev) * smoothFrac) : wCurr;
  } else {
    smoothTextW = visibleCount * fontSize * 0.58;
  }

  // Strictly round to EVEN whole pixels using Math.round() so flex centering never lands on 0.5px (zero wiggle/vibration!)
  const iPadX = Math.round(paddingX);
  const iPadY = Math.round(paddingY);
  const rawBoxW = Math.round(smoothTextW + iPadX * 2);
  const autoBoxWidth = rawBoxW + (rawBoxW % 2);

  return React.createElement(
    'div',
    {
      className: 'react-typewriter-title-pill',
      'data-typing': isTyping ? 'true' : 'false',
      style: {
        display: 'inline-block',
        boxSizing: 'border-box',
        padding: iPadY + 'px ' + iPadX + 'px',
        width: autoBoxWidth + 'px',
        backgroundColor: bgColor,
        color: textColor,
        borderRadius: Math.round(borderRadius) + 'px',
        boxShadow: '0 3px 10px rgba(20, 29, 66, 0.12)',
        border: '1.5px solid rgba(253, 254, 254, 0.28)',
        transform: 'translate3d(0, 0, 0)',
        WebkitFontSmoothing: 'subpixel-antialiased',
        textRendering: 'optimizeLegibility',
        backfaceVisibility: 'hidden',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textAlign: 'left',
        lineHeight: '1.2',
        verticalAlign: 'middle',
        pointerEvents: 'none'
      }
    },
    React.createElement(
      'span',
      {
        className: 'react-typewriter-title-text',
        style: {
          display: 'inline-block',
          fontFamily: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: Math.round(fontSize) + 'px',
          fontWeight: isAllCaps ? 700 : 600,
          letterSpacing: isAllCaps ? '0.068em' : '0.048em',
          color: textColor,
          transform: 'translate3d(0, 0, 0)',
          WebkitFontSmoothing: 'subpixel-antialiased',
          textRendering: 'optimizeLegibility',
          backfaceVisibility: 'hidden',
          whiteSpace: 'pre'
        }
      },
      visibleText
    ),
    React.createElement(
      'span',
      {
        style: {
          display: isTyping ? 'inline-block' : 'none',
          width: '2px',
          height: Math.round(fontSize * 0.88) + 'px',
          marginLeft: '2px',
          verticalAlign: '-2px',
          backgroundColor: textColor,
          opacity: '0.85',
          borderRadius: '1px',
          transform: 'translate3d(0, 0, 0)'
        }
      },
      ''
    )
  );
}

const REACT_TITLE_PILLS = [];
let _measureSpan = null;
function measureCumulativeCharWidths(text, fontSize, isAllCaps) {
  if (!_measureSpan) {
    _measureSpan = document.createElement('span');
    _measureSpan.style.cssText =
      "position:fixed;left:-9999px;top:-9999px;visibility:hidden;white-space:pre;font-family:'Poppins',-apple-system,BlinkMacSystemFont,sans-serif;-webkit-font-smoothing:subpixel-antialiased;text-rendering:optimizeLegibility;";
    document.body.appendChild(_measureSpan);
  }
  _measureSpan.style.fontSize = Math.round(fontSize) + 'px';
  _measureSpan.style.fontWeight = isAllCaps ? '700' : '600';
  _measureSpan.style.letterSpacing = isAllCaps ? '0.068em' : '0.048em';
  const widths = [0];
  for (let i = 1; i <= text.length; i++) {
    _measureSpan.textContent = text.slice(0, i);
    widths.push(Math.round(_measureSpan.getBoundingClientRect().width));
  }
  return widths;
}

const PILL_DELAY_BY_STAGE_AND_TEXT = {};

function pill(parent, x, y, w, h, text, size, fillCol, fg, customStartT) {
  const fmt = formatSmartTypography(text);
  const tStr = fmt.text;
  const isAllCaps = fmt.isAllCaps;
  const estW = Math.ceil(tStr.length * size * 0.62 + 52);
  const maxBoxW = Math.max(w, estW);
  const safeSz = Math.round(Math.min(size, fitSz(tStr, size, maxBoxW - 32, 0.58)));

  // Symmetric vertical & horizontal padding for the inline-block React container (snug to text, whole pixels)
  const padY = Math.max(5, Math.round(safeSz * 0.34));
  const padX = Math.max(12, Math.round(safeSz * 0.72));
  const actualH = Math.round(safeSz * 1.2 + padY * 2);

  // Strictly round X and Y coordinates to whole pixels using Math.round() to prevent sub-pixel vibration
  const rx = Math.round(x);
  const ry = Math.round(y);
  const g = G({ transform: 'translate(' + rx + ',' + ry + ')', 'data-asset': 'pill' }, parent);
  const rawFoW = Math.max(960, maxBoxW + 240);
  const foW = rawFoW + (rawFoW % 2);
  const rawFoH = Math.max(96, Math.round(h) + 48);
  const foH = rawFoH + (rawFoH % 2);
  const fo = N(
    'foreignObject',
    {
      x: -foW / 2,
      y: -foH / 2,
      width: foW,
      height: foH,
      style: 'overflow: visible; pointer-events: none;'
    },
    g
  );

  const outerWrap = document.createElementNS('http://www.w3.org/1999/xhtml', 'div');
  outerWrap.style.cssText =
    'width:' + foW + 'px;height:' + foH + 'px;display:flex;align-items:center;justify-content:center;pointer-events:none;overflow:visible;transform:translate3d(0,0,0);';
  const mountNode = document.createElementNS('http://www.w3.org/1999/xhtml', 'div');
  mountNode.style.cssText = 'display:inline-block;pointer-events:none;transform:translate3d(0,0,0);';
  outerWrap.appendChild(mountNode);
  fo.appendChild(outerWrap);

  const ownerStage = STAGES.length > 0 ? STAGES[STAGES.length - 1] : null;
  const stageId = ownerStage ? ownerStage.id : '';
  const lookupKey = stageId + '|' + tStr;
  const startTime =
    typeof customStartT === 'number'
      ? customStartT
      : PILL_DELAY_BY_STAGE_AND_TEXT[lookupKey] !== undefined
      ? PILL_DELAY_BY_STAGE_AND_TEXT[lookupKey]
      : ownerStage
      ? ownerStage.startT + 0.18
      : 0.18;

  const charInterval = Math.min(0.032, 0.78 / Math.max(1, tStr.length));
  const charWidths = measureCumulativeCharWidths(tStr, safeSz, isAllCaps);
  const root = ReactDOM.createRoot(mountNode);

  const item = {
    root,
    stage: ownerStage,
    props: {
      text: tStr,
      isAllCaps,
      startTime,
      charInterval,
      fontSize: safeSz,
      paddingX: padX,
      paddingY: padY,
      bgColor: fillCol,
      textColor: fg,
      borderRadius: Math.round(actualH / 2),
      charWidths
    },
    update(t) {
      root.render(
        React.createElement(
          TypewriterTitlePill,
          Object.assign({}, this.props, { currentTime: t })
        )
      );
    }
  };
  item.update(startTime + 5.0);
  g.__pillItem = item;
  REACT_TITLE_PILLS.push(item);
  return g;
}

function updateReactTitlePills(t) {
  for (let i = 0; i < REACT_TITLE_PILLS.length; i++) {
    const item = REACT_TITLE_PILLS[i];
    if (!item.stage || (t >= item.stage.startT - 0.5 && t <= item.stage.endT + 0.5)) {
      item.update(t);
    }
  }
}

const cineLightEl = document.getElementById('cinematicLightLayer');
function updateCinematicLighting(t) {
  if (!cineLightEl) return;
  const pulse = 0.5 + 0.5 * Math.sin(t * 1.6);
  const driftX = (50 + Math.sin(t * 0.7) * 4).toFixed(1);
  const driftY = (18 + Math.cos(t * 0.55) * 3).toFixed(1);

  if ((t >= 10.0 && t < 25.0) || (t >= 109.5 && t < 114.0)) {
    // Maritime Outdoor Scenes (S2, S3, S10): Warm Golden-Aqua Sunbeam & Ocean Caustic Glow
    const a1 = (0.20 + pulse * 0.06).toFixed(3);
    const a2 = (0.14 + (1 - pulse) * 0.05).toFixed(3);
    cineLightEl.style.background =
      'radial-gradient(65% 55% at 78% 16%, rgba(255, 243, 176, ' + a1 + ') 0%, rgba(92, 225, 230, 0.08) 52%, transparent 100%), ' +
      'radial-gradient(80% 35% at 50% 92%, rgba(92, 225, 230, ' + a2 + ') 0%, transparent 100%)';
  } else if (t >= 212.0) {
    // Scene 18 Night Bow Outro: Luminous Silver-Cyan Moonlight & Starlight Bloom
    const a1 = (0.24 + pulse * 0.07).toFixed(3);
    cineLightEl.style.background =
      'radial-gradient(55% 50% at 86% 16%, rgba(255, 253, 240, ' + a1 + ') 0%, rgba(140, 232, 242, 0.12) 48%, transparent 100%), ' +
      'radial-gradient(70% 40% at 50% 85%, rgba(39, 150, 163, 0.14) 0%, transparent 100%)';
  } else if ((t >= 114.0 && t < 153.0) || (t >= 167.0 && t < 178.7) || (t >= 188.5 && t < 196.0)) {
    // Full-Frame CRM Analytics Dashboards (S11, S12, S14, S16): Crisp Telemetry Cyan-Teal Halo
    const a1 = (0.16 + pulse * 0.05).toFixed(3);
    cineLightEl.style.background =
      'radial-gradient(68% 58% at ' + driftX + '% 48%, rgba(94, 230, 235, ' + a1 + ') 0%, rgba(39, 150, 163, 0.06) 58%, transparent 100%)';
  } else {
    // Indoor White Pearl & Split-Screen Cruise Rooms: Soft Overhead Pearl Key-Light & Warm/Aqua Rim Balance
    const a1 = (0.15 + pulse * 0.04).toFixed(3);
    cineLightEl.style.background =
      'radial-gradient(62% 48% at ' + driftX + '% ' + driftY + '%, rgba(232, 250, 253, ' + a1 + ') 0%, rgba(92, 225, 230, 0.06) 55%, transparent 100%), ' +
      'radial-gradient(50% 42% at 24% 20%, rgba(255, 213, 107, 0.07) 0%, transparent 100%)';
  }
}

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    for (let i = 0; i < REACT_TITLE_PILLS.length; i++) {
      const it = REACT_TITLE_PILLS[i];
      it.props.charWidths = measureCumulativeCharWidths(it.props.text, it.props.fontSize, it.props.isAllCaps);
    }
  });
}

/* ---------- Motion-Graphic Kinetic Typography Pill Engine (Clean Pop-Up + Fade-In, NO Wiggle, NO Extra Elements, 5.0s Max Duration!) ---------- */
function kineticPill(parent, x, y, baseW, h, swaps, size, fillCol, fg, tReveal) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', filter: 'url(#propRimShadow)' }, parent);
  const bgRect = R(-baseW / 2, -h / 2, baseW, h, fillCol, h / 2, g);

  const phrases = swaps.map((entry, pIdx) => {
    const t0 = entry[0] === 0 ? (tReveal || 0) : entry[0];
    const str = toTitleCase(entry[1]);
    const words = str.trim().split(' ').filter(Boolean);
    const spaceW = size * 0.36;

    const clipId = 'kpClip' + (window.__kpN = (window.__kpN || 0) + 1);
    const kc = N('clipPath', { id: clipId }, document.getElementById('masterDefs'));
    N('rect', { x: -1600, y: -h / 2 - 6, width: 3200, height: h + 12 }, kc);
    const pG = G({ opacity: 0, 'clip-path': 'url(#' + clipId + ')' }, g);
    const wordNodes = words.map((wStr, wIdx) => {
      const wg = G({}, pG);
      const tNode = TX(0, size * 0.35, wStr, size, fg, wg, { weight: 600 });
      return { wg, tNode, wStr, ww: wStr.length * size * 0.58, wCenter: 0, wIdx };
    });

    const layoutWords = () => {
      wordNodes.forEach((wn) => {
        let measuredW = wn.wStr.length * size * 0.58;
        try {
          const len = wn.tNode.getComputedTextLength();
          if (len && len > 4) measuredW = len;
        } catch (e) {}
        wn.ww = measuredW;
      });
      const totalTextW = wordNodes.reduce((a, b) => a + b.ww, 0) + Math.max(0, wordNodes.length - 1) * spaceW;
      let curX = -totalTextW / 2;
      wordNodes.forEach((wn) => {
        wn.wCenter = curX + wn.ww / 2;
        curX += wn.ww + spaceW;
      });
      return Math.max(baseW, Math.round(totalTextW + 96));
    };

    const targetPillW = layoutWords();
    return { t0, tEnd: t0 + 5.0, str, targetPillW, layoutWords, measured: false, pG, wordNodes, pIdx };
  });

  // Compute strict 5.0-second max visibility window for every phrase
  for (let i = 0; i < phrases.length; i++) {
    const nextT0 = (i + 1 < phrases.length) ? phrases[i + 1].t0 : Infinity;
    phrases[i].tEnd = Math.min(phrases[i].t0 + 5.0, nextT0);
    (window.__KINETIC_TEXTS = window.__KINETIC_TEXTS || []).push({
      id: 'kp_' + (window.__kpId = (window.__kpId || 0) + 1),
      text: phrases[i].str,
      t0: phrases[i].t0,
      t1: phrases[i].tEnd,
      x0: Math.max(40, x - baseW / 2),
      y0: Math.max(20, y - h / 2),
      x1: Math.min(1880, x + baseW / 2),
      y1: Math.min(1060, y + h / 2)
    });
  }

  ANIM((t) => {
    phrases.forEach((ph) => {
      if (!ph.measured) {
        ph.targetPillW = ph.layoutWords();
        ph.measured = true;
      }
    });

    let actIdx = -1;
    for (let i = 0; i < phrases.length; i++) {
      if (t >= phrases[i].t0 && t <= phrases[i].tEnd + 0.36) {
        actIdx = i;
      }
    }
    if (actIdx === -1) {
      g.setAttribute('opacity', '0');
      phrases.forEach((ph) => ph.pG.setAttribute('opacity', '0'));
      return;
    }

    const curP = phrases[actIdx];
    const prevP = actIdx > 0 ? phrases[actIdx - 1] : null;
    const prevConnected = prevP && Math.abs(curP.t0 - prevP.tEnd) < 0.15;
    const nextP = (actIdx + 1 < phrases.length) ? phrases[actIdx + 1] : null;
    const nextConnected = nextP && Math.abs(nextP.t0 - curP.tEnd) < 0.15;

    const dtIn = Math.max(0, t - curP.t0);
    const dtOut = Math.max(0, t - (curP.tEnd - 0.36));

    const pillInU = prevConnected ? 1 : clamp01(dtIn / 0.34);
    const pillOutU = nextConnected ? 0 : clamp01(dtOut / 0.36);
    const pillOp = easeOut(pillInU) * (1 - easeInOut(pillOutU));
    const pillSc = (0.86 + 0.14 * backOutC(pillInU, 1.25)) * (1 - 0.10 * easeInOut(pillOutU));

    const dtSwitch = prevConnected ? clamp01(dtIn / 0.38) : 1;
    const curW = prevConnected ? lerp(prevP.targetPillW, curP.targetPillW, easeInOut(dtSwitch)) : curP.targetPillW;

    bgRect.setAttribute('x', (-curW / 2).toFixed(1));
    bgRect.setAttribute('width', curW.toFixed(1));
    g.setAttribute('opacity', pillOp.toFixed(3));
    g.setAttribute('transform', 'translate(' + x + ',' + y + ') scale(' + pillSc.toFixed(3) + ')');

    phrases.forEach((ph, idx) => {
      if (idx === actIdx) {
        ph.pG.setAttribute('opacity', '1');
        const dt = Math.max(0, t - ph.t0);
        const rem = ph.tEnd - t;
        const fadeOutW = nextConnected ? 1 : clamp01(rem / 0.34);
        ph.wordNodes.forEach((wn) => {
          const u = clamp01((dt - wn.wIdx * 0.048) / 0.36);
          const e = backOutC(u, 1.32); // Smooth pop-up with subtle easeOutBack, ZERO wiggle!
          const op = easeOut(clamp01(u * 2.2)) * fadeOutW;
          const wy = (1 - e) * 18 - (1 - fadeOutW) * 10; // Pure vertical pop-up + fade-in, settled = 0!
          const sc = (0.74 + 0.26 * e) * (0.90 + 0.10 * fadeOutW);
          if (wn.wg.hasAttribute('filter')) wn.wg.removeAttribute('filter');
          wn.wg.setAttribute('transform', 'translate(' + wn.wCenter.toFixed(1) + ',' + wy.toFixed(1) + ') scale(' + sc.toFixed(3) + ')');
          wn.wg.setAttribute('opacity', op.toFixed(3));
        });
      } else {
        ph.pG.setAttribute('opacity', '0');
      }
    });
  });

  return g;
}

/* Numbered step pad on the stage floor (number + name, two lines) */
function stepPad(parent, x, y, w, h, num, name, col, fg) {
  const nStr = toTitleCase(name);
  const g = G({ transform: 'translate(' + x + ',' + y + ')', filter: 'url(#propRimShadow)' }, parent);
  R(-w / 2, -h / 2, w, h, col, 18, g);
  TX(0, -6, num, 22, fg, g, { weight: 700 });
  TX(0, 26, nStr, fitSz(nStr, 24, w - 28, 0.62), fg, g, { weight: 600 });
  return g;
}

/* ---------- Helper: White Catalog Collage Card with animated silhouettes ---------- */
function buildCollageCard(parent, x, y, w, h, rotDeg, caption, crowdCount, appIcon) {
  const cStr = toTitleCase(caption);
  const g = G({ transform: 'translate(' + x + ',' + y + ') rotate(' + rotDeg + ')', filter: 'url(#collageCutoutShadow)' }, parent);
  R(-w / 2, -h / 2, w, h, WHITE, 22, g);
  const pad = 22;
  const innerH = h - pad * 2 - 70;
  R(-w / 2 + pad, -h / 2 + pad, w - pad * 2, innerH, '#E4F0F5', 16, g);
  buildSilhouetteCrowd(g, 0, -h / 2 + pad + innerH - 28, crowdCount, 1.0, 'light', 70);
  const icons = Array.isArray(appIcon) ? appIcon : (appIcon ? [appIcon] : []);
  icons.forEach((ic, i) => {
    const cx = (icons.length === 1) ? (-w / 2 + pad + 52) : (-(icons.length - 1) * 38 + i * 76);
    const cy = -h / 2 + pad + 52;
    CI(cx, cy, 32, WHITE, g);
    IMG(ic, cx - 22, cy - 22, 44, 44, g, { ratio: 'xMidYMid meet' });
  });
  PA('M -62 ' + (-h / 2 - 12) + ' L 62 ' + (-h / 2 - 8) + ' L 58 ' + (-h / 2 + 20) + ' L -66 ' + (-h / 2 + 16) + ' Z', '#D6EDF5', g, { opacity: 0.95 });
  TX(0, h / 2 - 26, cStr, fitSz(cStr, 24, w - 40, 0.6), NAVY, g, { weight: 600 });
  return g;
}

/* ============================================================================
   STORY HELPERS: props, icons, backgrounds (storytelling and metaphor style)
============================================================================ */
const ANIMS = [];
function ANIM(fn) { ANIMS.push(fn); }
function easeOut(u) { u = clamp01(u); return 1 - Math.pow(1 - u, 3); }
function frac(v) { return v - Math.floor(v); }
function mkChar(parent, x, y, s, role, facing, mode, expr, back) {
  const c = createPerfectedChar(parent, x, y, s, { role: role, facing: facing, back: !!back });
  c.anim.mode = mode || (back ? 'backWalk' : 'idle');
  c.anim.expr = expr || 'happy';
  return c;
}
function uiPill(st, t0, swaps, y, w) {
  // Top-of-frame title pills removed from ALL scenes per direction (kept as a no-op so scene code stays intact)
  return null;
}
function silOne(parent, col, a) {
  return silBust(parent, col || '#FDFEFE', a);
}
/* Generic CRM mark (no third-party brand): hub with three connected nodes */
function crmIcon(parent, x, y, s) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, parent);
  R(-30, -30, 60, 60, 'url(#tealGrad)', 16, g);
  LN('M 0 0 L -14 -13', WHITE, 3, g);
  LN('M 0 0 L 14 -13', WHITE, 3, g);
  LN('M 0 0 L 0 16', WHITE, 3, g);
  CI(0, 0, 8, WHITE, g);
  CI(-14, -13, 5.5, WHITE, g);
  CI(14, -13, 5.5, WHITE, g);
  CI(0, 17, 5.5, WHITE, g);
  return g;
}
function heartShape(parent, x, y, s, col) {
  return PA('M 0 -8 C -12 -26 -38 -12 -24 10 C -17 21 -5 28 0 36 C 5 28 17 21 24 10 C 38 -12 12 -26 0 -8 Z', col, parent, { transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' });
}
function starShape(parent, x, y, r, col) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.45 : r;
    const ang = -Math.PI / 2 + i * Math.PI / 5;
    d += (i ? 'L ' : 'M ') + (Math.cos(ang) * rr).toFixed(1) + ' ' + (Math.sin(ang) * rr).toFixed(1) + ' ';
  }
  return PA(d + 'Z', col, parent, { transform: 'translate(' + x + ',' + y + ')' });
}
function envelopeIcon(parent, x, y, w, h, body, line) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  R(-w / 2, -h / 2, w, h, body, 8, g);
  PA('M ' + (-w / 2 + 3) + ' ' + (-h / 2 + 4) + ' L 0 ' + (h * 0.12) + ' L ' + (w / 2 - 3) + ' ' + (-h / 2 + 4), 'none', g, { stroke: line, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  return g;
}
function magnifierProp(parent, x, y, s, rot) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') rotate(' + rot + ') scale(' + s + ')' }, parent);
  LN('M 34 34 L 88 88', NAVY, 16, g);
  CI(0, 0, 44, 'rgba(214,237,245,0.55)', g, { stroke: TEAL, 'stroke-width': 9 });
  PA('M -26 -10 C -22 -26 -10 -34 4 -34', 'none', g, { stroke: WHITE, 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.85 });
  return g;
}
function headsetIcon(parent, x, y, s, col) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, parent);
  PA('M -30 6 C -30 -40 30 -40 30 6', 'none', g, { stroke: col, 'stroke-width': 8, 'stroke-linecap': 'round' });
  R(-38, 0, 16, 32, col, 7, g);
  R(22, 0, 16, 32, col, 7, g);
  PA('M 30 30 C 30 48 10 50 -4 50', 'none', g, { stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round' });
  CI(-6, 50, 6, col, g);
  return g;
}
function micIcon(parent, x, y, s, col) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, parent);
  R(-11, -34, 22, 42, col, 11, g);
  PA('M -22 -2 C -22 24 22 24 22 -2', 'none', g, { stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round' });
  LN('M 0 20 L 0 36', col, 5, g);
  LN('M -14 36 L 14 36', col, 5, g);
  return g;
}
function pinIcon(parent, x, y, s, col) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, parent);
  PA('M 0 0 C -26 -30 -24 -58 0 -58 C 24 -58 26 -30 0 0 Z', col, g);
  CI(0, -39, 8, WHITE, g);
  return g;
}
function waveIcon(parent, x, y, s, col) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, parent);
  [-24, -12, 0, 12, 24].forEach((bx, i) => {
    const h = [14, 30, 44, 26, 12][i];
    R(bx - 4, -h / 2, 8, h, col, 4, g);
  });
  return g;
}
function plaque(parent, x, y, w, h, t1, t2) {
  const s1 = toTitleCase(t1), s2 = t2 ? toTitleCase(t2) : '';
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  R(-w / 2, -h / 2, w, h, WHITE, 18, g);
  if (s2) {
    TX(0, -4, s1, fitSz(s1, 24, w - 36, 0.60), NAVY, g, { weight: 700 });
    TX(0, 23, s2, fitSz(s2, 18, w - 36, 0.55), TEAL, g, { weight: 500 });
  } else {
    TX(0, 8, s1, fitSz(s1, 23, w - 36, 0.60), NAVY, g, { weight: 700 });
  }
  return g;
}
function thoughtBubble(parent, x, y, w, h, tx, ty) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')', filter: 'url(#propRimShadow)' }, parent);
  const dx = tx - x, dy = ty - y, len = Math.sqrt(dx * dx + dy * dy);
  const ux = dx / len, uy = dy / len;
  [[0.0, 14], [0.0, 9], [0.0, 5.5]].forEach((c, i) => {
    const d = h / 2 + 22 + i * 26;
    CI(ux * d * 0.9, uy * d, c[1], WHITE, g);
  });
  R(-w / 2, -h / 2, w, h, WHITE, 36, g);
  return g;
}
function catmull(pts, per) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      const row = [];
      for (let c = 0; c < 3; c++) {
        row.push(0.5 * ((2 * p1[c]) + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3));
      }
      out.push(row);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
function hillY(x, base, amp, wl, ph) { return base - amp * Math.sin(x / wl + ph) - amp * 0.4 * Math.sin(x / (wl * 0.43) + ph * 2); }
function hillPath(x0, x1, base, amp, wl, ph) {
  let d = 'M ' + x0 + ' 1300 L ' + x0 + ' ' + hillY(x0, base, amp, wl, ph).toFixed(1);
  for (let x = x0 + 40; x <= x1; x += 40) d += ' L ' + x + ' ' + hillY(x, base, amp, wl, ph).toFixed(1);
  return d + ' L ' + x1 + ' 1300 Z';
}
function cloudShape(parent, x, y, s) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + s + ')', opacity: 0.55 }, parent);
  EL(0, 0, 90, 32, WHITE, g);
  EL(-40, -22, 46, 30, WHITE, g);
  EL(24, -30, 56, 36, WHITE, g);
  return g;
}

function storyBg(stage, theme) {
  const { bgFar, bgMid } = stage;
  if (theme === 'gallery') {
    for (let x = -600; x < 4800; x += 460) {
      PA('M ' + (x - 120) + ' 660 L ' + (x - 120) + ' 270 C ' + (x - 120) + ' 160 ' + (x + 120) + ' 160 ' + (x + 120) + ' 270 L ' + (x + 120) + ' 660 Z', '#D6EDF5', bgFar, { opacity: 0.5 });
      R(x - 230 - 14, 170, 28, 620, NAVY, 6, bgMid, { opacity: 0.32 });
    }
    R(-900, 790, 6000, 600, 'url(#coolFloorGrad)', 0, bgMid);
    R(-900, 786, 6000, 8, TEAL, 0, bgMid, { opacity: 0.7 });
  } else if (theme === 'market') {
    PA('M -200 150 C 300 260 700 260 960 190 C 1220 120 1600 250 2200 150', 'none', bgMid, { stroke: NAVY, 'stroke-width': 4, opacity: 0.4 });
    for (let i = 0; i < 16; i++) {
      const x = -100 + i * 150;
      const y = 150 + Math.sin(i * 0.52 + 0.6) * 62 + 40;
      PA('M ' + x + ' ' + (y - 20) + ' L ' + (x + 44) + ' ' + (y - 20) + ' L ' + (x + 22) + ' ' + (y + 34) + ' Z', [TEAL, WHITE, SLATE, NAVY][i % 4], bgMid, { opacity: 0.6 });
    }
  } else if (theme === 'railway') {
    for (let i = 0; i < 12; i++) {
      const bw = 90 + frac(Math.sin(i * 3.7) * 99) * 90, bh = 150 + frac(Math.sin(i * 5.3) * 77) * 230;
      R(-100 + i * 190, 700 - bh, bw, bh, NAVY, 6, bgFar, { opacity: 0.35 });
    }
    R(-600, 780, 3400, 600, 'url(#coolFloorGrad)', 0, bgMid);
    R(-600, 776, 3400, 8, TEAL, 0, bgMid, { opacity: 0.7 });
  } else if (theme === 'hills') {
    CI(1500, 280, 130, WHITE, bgFar, { opacity: 0.35 });
    cloudShape(bgFar, 500, 200, 1.1); cloudShape(bgFar, 1250, 140, 0.9); cloudShape(bgFar, 2100, 220, 1.2); cloudShape(bgFar, 3000, 160, 1.0); cloudShape(bgFar, 3900, 210, 1.1);
    PA(hillPath(-900, 5200, 640, 80, 260, 0.4), SLATE, bgFar, { opacity: 0.4 });
    PA(hillPath(-900, 5200, 720, 70, 200, 1.9), TEAL, bgFar, { opacity: 0.5 });
    PA(hillPath(-900, 5200, 800, 55, 160, 3.1), NAVY, bgMid, { opacity: 0.5 });
  } else if (theme === 'river') {
    CI(1500, 280, 130, WHITE, bgFar, { opacity: 0.35 });
    PA(hillPath(-900, 3000, 610, 80, 260, 0.9), SLATE, bgFar, { opacity: 0.4 });
    PA(hillPath(-900, 3000, 690, 60, 210, 2.2), TEAL, bgFar, { opacity: 0.5 });
    R(-900, 720, 4000, 700, '#2796A3', 0, bgMid, { opacity: 0.88 });
    const glintG = G({ filter: 'url(#waterSoft)' }, bgMid);
    const glints = [];
    for (let i = 0; i < 16; i++) {
      const gl = LN('M 0 0 q 26 -7 52 0 t 52 0', '#CDEFF3', 3, glintG, { opacity: 0 });
      glints.push({ el: gl, x0: -140 + i * 150 + (i % 3) * 40, y: 762 + (i % 5) * 58, ph: frac(Math.sin(i * 7.1) * 43) });
    }
    ANIM((t) => glints.forEach((g) => {
      const u = frac(t * 0.18 + g.ph);
      g.el.setAttribute('transform', 'translate(' + (g.x0 + u * 70).toFixed(1) + ',' + (g.y + Math.sin(t * 1.3 + g.ph * 6) * 2).toFixed(1) + ')');
      g.el.setAttribute('opacity', (0.32 * Math.sin(Math.PI * u)).toFixed(3));
    }));
  } else if (theme === 'sunset') {
    CI(960, 700, 300, WHITE, bgFar, { opacity: 0.35 });
    CI(960, 700, 190, WHITE, bgFar, { opacity: 0.5 });
    for (let i = 0; i < 26; i++) {
      const bw = 70 + frac(Math.sin(i * 3.1) * 99) * 80, bh = 120 + frac(Math.sin(i * 7.7) * 55) * 280;
      R(-120 + i * 100, 790 - bh, bw, bh, NAVY, 4, bgFar, { opacity: 0.55 });
      if (i % 2) R(-120 + i * 100 + 14, 790 - bh + 24, 12, 12, TEAL, 3, bgFar, { opacity: 0.9 });
    }
    R(-600, 790, 3400, 600, 'url(#coolFloorGrad)', 0, bgMid);
    R(-600, 786, 3400, 8, TEAL, 0, bgMid, { opacity: 0.7 });
  }
}

/* ---------- v4.3 helpers: Reference Image 2 Bust Silhouettes with White/Grey Shadow Play & DoF ---------- */
function tone(i, h0, mode) {
  return silTone(i, h0, mode || 'white_dof');
}
function silPerson(parent, col, v, a) {
  return silBust(parent, col || silTone(v || 0), a);
}
function crowd(parent, cx, baseY, n, s, width, opts) {
  opts = opts || {};
  const rows = opts.rows || (n > 5 ? 2 : 1);
  const wrap = G({ filter: opts.dof || 'url(#dofMid)' }, parent);
  const items = [];
  const cnt = Math.ceil(n / rows);
  const step = cnt > 1 ? width / (cnt - 1) : 0;
  for (let r = rows - 1; r >= 0; r--) {
    for (let c = 0; c < cnt; c++) {
      const i = c * rows + r;
      if (i >= n) continue;
      const jit = frac(Math.sin(i * 7.31) * 100);
      const col = opts.cols ? opts.cols[i % opts.cols.length] : silTone(i, opts.hue, opts.mode || 'white_dof');
      const g = G({ opacity: r ? 0.76 : 0.94 }, wrap);
      silBust(g, col);
      items.push({ g: g, x: cx - width / 2 + c * step + (r ? step / 2 : 0), y: baseY - r * 30 * s, sc: s * (1 - r * 0.14) * (0.94 + jit * 0.12), ph: i * 0.9 });
    }
  }
  ANIM((t) => {
    items.forEach((it) => {
      const by = it.y + Math.sin(t * 2.4 + it.ph) * 3.2 * it.sc;
      it.g.setAttribute('transform', 'translate(' + it.x.toFixed(1) + ',' + by.toFixed(1) + ') scale(' + it.sc.toFixed(3) + ') rotate(' + (Math.cos(t * 1.7 + it.ph) * 1.2).toFixed(2) + ')');
    });
  });
  return items;
}
function appleSil(parent, x, y, s, col, bg) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' }, parent);
  PA('M 0 -8 C -10 -22 -34 -16 -34 8 C -34 30 -18 46 -8 44 C -4 43 -2 42 0 42 C 2 42 4 43 8 44 C 18 46 34 30 34 8 C 34 -16 10 -22 0 -8 Z', col, g);
  PA('M 2 -14 C 2 -28 12 -38 24 -38 C 24 -24 14 -14 2 -14 Z', col, g);
  CI(36, -2, 13, bg, g);
  return g;
}
/* Scene 12 Bust Silhouette Crowd: Head-and-Shoulders only (no legs!), white with shadow play, hue/saturation variation & multi-layer Depth of Field, scaled to match character head/torso proportions */
function crowdBustDoF(parent, cx, baseY, n, charScale, width) {
  const backRow = G({ filter: 'url(#dofFar)', opacity: 0.72 }, parent);
  const frontRow = G({ filter: 'url(#dofMid)', opacity: 0.92 }, parent);
  const items = [];
  const rows = 2, cnt = Math.ceil(n / rows), step = cnt > 1 ? width / (cnt - 1) : 0;
  // Scale bust (r=26) by ~1.95x * charScale so head radius (~50px) and shoulder width (~218px) match Raka & Nadia's head & torso scale!
  const bustBaseScale = charScale * 1.92;
  for (let r = rows - 1; r >= 0; r--) {
    const rowParent = r === 1 ? backRow : frontRow;
    for (let c = 0; c < cnt; c++) {
      const i = c * rows + r;
      if (i >= n) continue;
      const jit = frac(Math.sin(i * 5.7) * 100);
      const col = silTone(i, undefined, 'white_dof');
      const g = G({}, rowParent);
      silBust(g, col);
      const xPos = cx - width / 2 + c * step + (r ? step * 0.45 : 0) + (jit - 0.5) * 24;
      const yPos = baseY - r * 58 * charScale;
      const sc = bustBaseScale * (r ? 0.86 : 1.0) * (0.95 + jit * 0.08);
      items.push({ g, x: xPos, y: yPos, sc, ph: i * 1.05 });
    }
  }
  ANIM((t) => {
    items.forEach((it) => {
      const by = it.y + Math.sin(t * 2.2 + it.ph) * 4.2;
      it.g.setAttribute('transform', 'translate(' + it.x.toFixed(1) + ',' + by.toFixed(1) + ') scale(' + it.sc.toFixed(3) + ')');
    });
  });
  return items;
}
function easeOutBack(u) { u = clamp01(u); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); }


/* ---------- Custom Multi-Angle Nautical Cruise Ship, Harbor, Rich White-Pearl Ship Interior & Dynamic Split-Screen Helpers ---------- */
{
  const defsEl0 = document.getElementById('masterDefs');
  if (defsEl0 && !document.getElementById('cardShadow')) {
    const cs = N('filter', { id: 'cardShadow', x: '-60%', y: '-160%', width: '220%', height: '420%', 'color-interpolation-filters': 'sRGB' }, defsEl0);
    N('feDropShadow', { dx: '0', dy: '14', stdDeviation: '16', 'flood-color': '#1F2855', 'flood-opacity': '0.22' }, cs);
    N('feDropShadow', { dx: '0', dy: '4', stdDeviation: '6', 'flood-color': '#1F2855', 'flood-opacity': '0.12' }, cs);

    // Dedicated Arm-over-Torso Occlusion Shadow Filter ("berikan shadow diantara baju dan lengan, agar terlihat lengan/tangannya")
    const ats = N('filter', { id: 'armTorsoShadow', x: '-60%', y: '-60%', width: '220%', height: '220%', 'color-interpolation-filters': 'sRGB' }, defsEl0);
    N('feDropShadow', { dx: '4', dy: '6', stdDeviation: '4.5', 'flood-color': '#060A1D', 'flood-opacity': '0.75' }, ats);
    N('feDropShadow', { dx: '-3', dy: '3', stdDeviation: '3.0', 'flood-color': '#060A1D', 'flood-opacity': '0.55' }, ats);

    const mkLin = (id, x1, y1, x2, y2, stops) => {
      const lg = N('linearGradient', { id, x1, y1, x2, y2 }, defsEl0);
      stops.forEach(([offset, col, op]) => {
        const attrs = { offset, 'stop-color': col };
        if (op !== undefined) attrs['stop-opacity'] = op;
        N('stop', attrs, lg);
      });
    };

    // 1. Indoor White Pearl & Grainy-Gradient Rich Multi-Stop Gradients + Soft Shadows
    mkLin('pearlWallGrad', '0', '0', '0.35', '1', [
      ['0%', '#FFFFFF'],
      ['48%', '#ECF5FB'],
      ['100%', '#CEE2F0']
    ]);
    mkLin('pearlWarmWallGrad', '0', '0', '0.35', '1', [
      ['0%', '#FFFFFF'],
      ['50%', '#F5F1EA'],
      ['100%', '#DFD9CE']
    ]);
    mkLin('pearlAquaWallGrad', '0', '0', '0.35', '1', [
      ['0%', '#F7FEFF'],
      ['50%', '#E0F4F8'],
      ['100%', '#C2E3EE']
    ]);
    mkLin('pearlPanelGrad', '0', '0', '0', '1', [
      ['0%', '#FFFFFF'],
      ['100%', '#E2EEF7']
    ]);
    mkLin('pearlFloorGrad', '0', '0', '0', '1', [
      ['0%', '#D4E4F2'],
      ['48%', '#B8D0E4'],
      ['100%', '#8FB0CC']
    ]);
    mkLin('pearlWarmFloorGrad', '0', '0', '0', '1', [
      ['0%', '#E5E2DC'],
      ['50%', '#D4CFC7'],
      ['100%', '#B8B2A8']
    ]);
    mkLin('pearlSubFloorGrad', '0', '0', '0', '1', [
      ['0%', '#B5C8DC'],
      ['100%', '#98B0C8']
    ]);
    mkLin('pearlCardGrad', '0', '0', '0', '1', [
      ['0%', '#FFFFFF'],
      ['70%', '#F5F9FC'],
      ['100%', '#E6EFF7']
    ]);

    // 2. Primary Hue/Saturation Ocean Gradients (Derived from #2796A3 H=186° & #1F2855 H=230°)
    mkLin('oceanSkyHSGrad', '0', '0', '0', '1', [
      ['0%', 'hsl(222, 58%, 22%)'],
      ['54%', 'hsl(196, 66%, 36%)'],
      ['100%', 'hsl(186, 72%, 58%)']
    ]);
    mkLin('oceanWaveCrestHS', '0', '0', '0', '1', [
      ['0%', 'hsl(183, 85%, 56%)'],
      ['100%', 'hsl(188, 76%, 42%)']
    ]);
    mkLin('oceanWaveMidHS', '0', '0', '0', '1', [
      ['0%', 'hsl(188, 78%, 40%)'],
      ['100%', 'hsl(196, 72%, 30%)']
    ]);
    mkLin('oceanWaveDeepHS', '0', '0', '0', '1', [
      ['0%', 'hsl(204, 72%, 28%)'],
      ['100%', 'hsl(216, 64%, 20%)']
    ]);

    // 3. Smooth Feathered Ocean Reflection & Water Flow Gradients for Scene 18
    mkLin('moonWaterGlowGrad', '0', '0', '0', '1', [
      ['0%', 'rgba(255, 243, 176, 0.56)'],
      ['38%', 'rgba(140, 232, 242, 0.28)'],
      ['75%', 'rgba(39, 150, 163, 0.12)'],
      ['100%', 'rgba(31, 40, 85, 0)']
    ]);
    mkLin('starWaterGlowGrad', '0', '0', '0', '1', [
      ['0%', 'rgba(140, 232, 242, 0.36)'],
      ['50%', 'rgba(39, 150, 163, 0.16)'],
      ['100%', 'rgba(31, 40, 85, 0)']
    ]);
    mkLin('bowWaterFlowGrad', '0', '0', '0', '1', [
      ['0%', 'rgba(140, 240, 245, 0.42)'],
      ['45%', 'rgba(92, 225, 230, 0.20)'],
      ['80%', 'rgba(39, 150, 163, 0.08)'],
      ['100%', 'rgba(19, 38, 78, 0)']
    ]);
    mkLin('hullWaterShadowGrad', '0', '0', '0', '1', [
      ['0%', 'rgba(10, 18, 46, 0.58)'],
      ['55%', 'rgba(15, 28, 64, 0.28)'],
      ['100%', 'rgba(15, 28, 64, 0)']
    ]);
    const wBlur = N('filter', { id: 'waterSoftBlur', x: '-35%', y: '-35%', width: '170%', height: '170%' }, defsEl0);
    N('feGaussianBlur', { stdDeviation: '18' }, wBlur);
  }
}

const CORAL = '#FF5A5F';
const AMBER = '#FFB84D';

function smoothWalkStep(t, t0, dur) {
  const u = clamp01((t - t0) / Math.max(0.01, dur));
  const posU = u * u * (3 - 2 * u); // Smooth Easy-Ease (smoothstep) position curve
  const walkEnv = clamp01(Math.sin(u * Math.PI) * 1.45); // Smooth ramp-in & ramp-out of walking stride
  return { u, posU, walkEnv, isWalking: u > 0.02 && u < 0.96 };
}

function resolveModeName(ch, mode) {
  const map = {
    presentRight: 'pointR',
    presentLeft: 'pointL',
    pointing: ch && ch.facing === -1 ? 'pointL' : 'pointR',
    think: 'idle',
    thinking: 'idle',
    greeting: 'wave',
    wave: 'wave',
    idle: 'idle',
    walk: 'walk',
    typing: 'typing',
    holdMag: 'holdMag',
    swat: 'swat',
    worried: 'worried'
  };
  return map[mode] || mode || 'idle';
}

function poseChar(ch, t, mode, expr, walkEnv) {
  if (!ch || !ch.anim) return;
  const exprMap = {
    curious: 'normal',
    happy: 'happy',
    normal: 'normal',
    poker: 'poker',
    sad: 'sad',
    angry: 'angry'
  };
  const resolvedMode = resolveModeName(ch, mode);
  ch.anim.mode = resolvedMode;
  ch.anim.blend = null;
  if (expr) ch.anim.expr = exprMap[expr] || 'happy';

  // Ensure 'walk' mode ALWAYS runs the full multi-joint biomechanical walk cycle at any timestamp t (0..220s)
  if (resolvedMode === 'walk') {
    ch.anim.walkStartT = -500 - (ch.anim.phaseOffset || 0);
    ch.anim.walkDur = 1000;
    ch.anim.walkDist = 0;
    ch.anim.walkEnv = walkEnv !== undefined ? clamp01(walkEnv) : 1.0;
  } else {
    ch.anim.walkEnv = walkEnv !== undefined ? clamp01(walkEnv) : 0.0;
    if (resolvedMode !== 'idle') {
      ch.anim.actionStartT = t - 0.8;
    }
  }
}

// Smoothly transitions a character between two poses (e.g., 'idle' -> 'presentLeft') over transDur seconds using Easy-Ease (ZERO 1-frame snap!)
function blendCharPose(ch, t, fromMode, toMode, tSwitch, transDur = 0.65, expr = 'happy', walkEnv = 0) {
  if (!ch || !ch.anim) return;
  const u = easeInOut(clamp01((t - tSwitch) / Math.max(0.05, transDur)));
  const m0 = resolveModeName(ch, fromMode);
  const m1 = resolveModeName(ch, toMode);
  poseChar(ch, t, u < 0.5 ? m0 : m1, expr, walkEnv);
  if (u > 0.001 && u < 0.999) {
    ch.anim.blend = { from: m0, to: m1, u };
  }
}

function evalPoseJoints(ch, t, modeName) {
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  const breath = Math.sin((t + ph) * 2.4);
  const breathLag = Math.sin((t + ph - 0.14) * 2.4);
  const microSway = Math.cos((t + ph) * 1.5);
  const wave = Math.sin((t + ph) * 3.0);
  const waveCos = Math.cos((t + ph) * 3.0);

  let torsoR = microSway * 1.3;
  let headR = breathLag * -2.0 + microSway * 1.6;
  let lArmR = 20 + breath * 2.0, lForeR = 10 + breathLag * 2.5, lHandR = 0, lCel = 0;
  let rArmR = -20 - breath * 2.0, rForeR = -10 - breathLag * 2.5, rHandR = 0, rCel = 0;

  if (modeName === 'pointR') {
    torsoR = 3 + breath * 1.2;
    headR = 4 + wave * 1.8;
    rArmR = -72 + wave * 4.5;
    rForeR = -18 + waveCos * 5.5;
    rHandR = Math.sin((t + ph - 0.1) * 3.0) * 6.0;
    lArmR = 22 + breath * 2.0;
    lForeR = 10;
    rCel = 2; lCel = 0;
  } else if (modeName === 'pointL') {
    torsoR = -3 + breath * 1.2;
    headR = -4 + wave * 1.8;
    lArmR = 72 - wave * 4.5;
    lForeR = 18 - waveCos * 5.5;
    lHandR = -Math.sin((t + ph - 0.1) * 3.0) * 6.0;
    rArmR = -22;
    rForeR = -10;
    lCel = 2; rCel = 0;
  } else if (modeName === 'wave') {
    const wv = Math.sin((t + ph) * 7.2);
    const wvLag = Math.sin((t + ph - 0.08) * 7.2);
    torsoR = 2 + breath * 1.4;
    headR = 3 + wv * 2.0;
    rArmR = -108 + wv * 10;
    rForeR = -24 + wvLag * 16;
    rHandR = wvLag * 10;
    lArmR = 22 + breath * 2.0;
    lForeR = 10;
    rCel = 3; lCel = 0;
  }
  return { torsoR, headR, lArmR, lForeR, lHandR, lCel, rArmR, rForeR, rHandR, rCel };
}

// Wrap mkChar so characters AND their place/backHalo/floorShadow are grouped inside a single
// atomic <g data-is-char="1"> unit and always appear/move in 100% lockstep with the character!
const _origMkChar = mkChar;
mkChar = function(parent, x, y, sc, role, facing, mode, expr) {
  const unitG = G({ 'data-is-char': '1' }, parent);
  const ch = _origMkChar(unitG, x, y, sc, role, facing, mode, expr);
  if (ch) {
    ch.unitG = unitG;
    ch.initScale = sc;
    if (ch.place) ch.place.setAttribute('data-is-char', '1');
    if (ch.root && ch.root.el) ch.root.el.setAttribute('data-is-char', '1');
    if (ch.backHalo) ch.backHalo.setAttribute('data-is-char', '1');
    if (ch.floorShadow) ch.floorShadow.setAttribute('data-is-char', '1');
  }
  return ch;
};

function setCharPosAndOpacity(ch, x, y, op = 1, customScale) {
  if (!ch) return;
  if (typeof x === 'number') ch.baseX = Math.round(x);
  if (typeof y === 'number') ch.baseY = Math.round(y);
  if (typeof customScale === 'number') ch.scale = +customScale.toFixed(3);
  const opStr = clamp01(op).toFixed(3);
  if (ch.unitG) {
    ch.unitG.setAttribute('opacity', opStr);
  }
  if (ch.place) {
    ch.place.setAttribute('transform', 'translate(' + ch.baseX + ',' + ch.baseY + ') scale(' + ch.scale + ')');
    ch.place.setAttribute('opacity', opStr);
  }
  if (ch.root && ch.root.el) ch.root.el.setAttribute('opacity', opStr);
  if (ch.backHalo) {
    ch.backHalo.setAttribute('opacity', opStr);
    ch.backHalo.setAttribute('cx', String(ch.baseX));
    ch.backHalo.setAttribute('cy', String(Math.round(ch.baseY - 210 * ch.scale)));
  }
  if (ch.floorShadow) {
    ch.floorShadow.setAttribute('opacity', (0.88 * clamp01(op)).toFixed(3));
    ch.floorShadow.setAttribute('cx', String(ch.baseX));
    ch.floorShadow.setAttribute('cy', String(Math.round(ch.baseY + 7)));
  }
}

// Global Character Liveliness & Smooth Pose/Walk-Blend Enhancer (Temporal Consistency + Easy-Ease Secondary Motion)
ANIMS.push((t) => {
  for (let i = 0; i < ALL_CHARS.length; i++) {
    const ch = ALL_CHARS[i];
    if (!ch || ch.back || ch.customRig) continue;
    const ph = (ch.anim && ch.anim.phaseOffset) || (i * 0.65);
    const mode = (ch.anim && ch.anim.mode) || 'idle';
    const wEnv = (ch.anim && ch.anim.walkEnv) || 0;
    const blend = ch.anim && ch.anim.blend;

    // 1. If blending between two standing poses (e.g. 'idle' -> 'pointL'), smoothly interpolate all upper-body joints
    if (blend && blend.u > 0 && blend.u < 1) {
      const P0 = evalPoseJoints(ch, t, blend.from);
      const P1 = evalPoseJoints(ch, t, blend.to);
      const u = blend.u;
      ch.torso.r = lerp(P0.torsoR, P1.torsoR, u);
      ch.head.r = lerp(P0.headR, P1.headR, u);
      ch.Larm.r = lerp(P0.lArmR, P1.lArmR, u);
      ch.Lfore.r = lerp(P0.lForeR, P1.lForeR, u);
      ch.Lhand.r = lerp(P0.lHandR, P1.lHandR, u);
      ch.Rarm.r = lerp(P0.rArmR, P1.rArmR, u);
      ch.Rfore.r = lerp(P0.rForeR, P1.rForeR, u);
      ch.Rhand.r = lerp(P0.rHandR, P1.rHandR, u);
      setHandCel(ch.Lhand, u < 0.5 ? P0.lCel : P1.lCel, t);
      setHandCel(ch.Rhand, u < 0.5 ? P0.rCel : P1.rCel, t);
    }

    if (mode !== 'walk') {
      // 2. Natural weight shift, conversational head nod, and expressive secondary arm motion when standing/presenting
      const sway = Math.sin((t + ph) * 2.1);
      const nod = Math.sin((t + ph) * 3.1) * 2.2 + Math.cos((t + ph) * 1.6) * 1.5;
      ch.torso.r += sway * 1.5;
      ch.head.r += nod;
      ch.Lthigh.r += sway * 2.0;
      ch.Rthigh.r -= sway * 2.0;
      ch.Lshin.r += Math.max(0, -sway) * 3.2;
      ch.Rshin.r += Math.max(0, sway) * 3.2;

      // Secondary conversational motion on the non-primary arm so neither arm ever hangs frozen
      if (mode === 'pointR') {
        ch.Larm.r += Math.sin((t + ph) * 2.6) * 5.0;
        ch.Lfore.r += 8 + Math.cos((t + ph) * 2.6) * 7.5;
      } else if (mode === 'pointL') {
        ch.Rarm.r -= Math.sin((t + ph) * 2.6) * 5.0;
        ch.Rfore.r -= 8 + Math.cos((t + ph) * 2.6) * 7.5;
      } else if (mode === 'idle') {
        ch.Larm.r += Math.sin((t + ph) * 2.2) * 4.2;
        ch.Lfore.r += 7 + Math.cos((t + ph) * 2.2) * 6.0;
        ch.Rarm.r -= Math.cos((t + ph) * 2.2) * 4.2;
        ch.Rfore.r -= 7 + Math.sin((t + ph) * 2.2) * 6.0;
      }

      // 3. If transitioning out of or into a walk (0 < wEnv < 1), smoothly blend walking leg/arm stride into the standing pose
      if (wEnv > 0.01) {
        const wFreq = 8.4;
        const cyc = Math.sin((t + ph) * wFreq);
        const cycCos = Math.cos((t + ph) * wFreq);
        ch.root.y -= Math.abs(cyc) * 7.5 * wEnv;
        ch.root.apply();
        ch.Lthigh.r = lerp(ch.Lthigh.r, cyc * 24, wEnv);
        ch.Rthigh.r = lerp(ch.Rthigh.r, -cyc * 24, wEnv);
        ch.Lshin.r = lerp(ch.Lshin.r, Math.max(0, -cycCos) * 28, wEnv);
        ch.Rshin.r = lerp(ch.Rshin.r, Math.max(0, cycCos) * 28, wEnv);
        ch.Lfoot.r = lerp(ch.Lfoot.r, -cyc * 11, wEnv);
        ch.Rfoot.r = lerp(ch.Rfoot.r, cyc * 11, wEnv);
        ch.Larm.r = lerp(ch.Larm.r, 18 - cyc * 20, wEnv);
        ch.Rarm.r = lerp(ch.Rarm.r, -18 + cyc * 20, wEnv);
      }

      ch.torso.apply();
      ch.head.apply();
      ch.Larm.apply();
      ch.Lfore.apply();
      ch.Lhand.apply();
      ch.Rarm.apply();
      ch.Rfore.apply();
      ch.Rhand.apply();
      ch.Lthigh.apply();
      ch.Rthigh.apply();
      ch.Lshin.apply();
      ch.Rshin.apply();
      ch.Lfoot.apply();
      ch.Rfoot.apply();
    }
  }
});

/* ---------- BACK-VIEW CHARACTERS FOR BRIDGE SCENE (SCENE 03) — EXACT TURNAROUND SHEET GEOMETRY ----------
   Matches the uploaded Raka (Boy) & Nadia (Girl) Back-View Character Turnaround Sheets:
   - Wide flared white trousers (#FDFEFE) + half-oval navy shoes (#1F2855)
   - Clean flat-vector sweater with tapered waist & flared bottom hem + rolled cuffs + two-pronged white hands
   - Raka: Rounded mushroom-bob navy hair (#1F2855) with subtle top-crown dip, nape notch, & white lower jawline sliver
   - Nadia: Wide flat-bottomed A-line bob navy hair (#1F2855) with subtle center crown dip & clean white neck cylinder
--------------------------------------------------------------------------------------------------------- */
function mkCaptainBackView(parent, x, y, sc = 0.92) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc + ')', filter: 'url(#charContourRim)', 'data-is-char': '1' }, parent);
  CI(0, -210, 165, 'url(#charAuraGrad)', g, { 'data-is-char': '1' });
  EL(0, 8, 72, 15, 'rgba(20, 28, 60, 0.32)', g, { 'data-is-char': '1' });

  // 1. Half-Oval Navy Officer Shoes peeking below wide trousers
  PA('M -56 -14 L -10 -14 C -10 8 -56 8 -56 -14 Z', '#0D132B', g);
  PA('M 10 -14 L 56 -14 C 56 8 10 8 10 -14 Z', '#0D132B', g);

  // 2. Wide Flared White Officer Trousers (Exact Turnaround Sheet leg silhouette)
  PA('M -45 -188 L -7 -188 L -8 -12 L -58 -12 C -55 -72 -49 -134 -45 -188 Z', '#FDFEFE', g);
  PA('M 7 -188 L 45 -188 C 49 -134 55 -72 58 -12 L 8 -12 Z', '#FDFEFE', g);

  // 3. Arms with Rounded Shoulder Cap, Rolled Cuffs & Straight-Line Two-Pronged Hands
  const armL = G({ transform: 'translate(-36, -298) rotate(38)' }, g);
  CI(0, 0, 18, '#1F2855', armL);
  PA('M -18 0 L 18 0 L 17 68 L -17 68 Z', '#1F2855', armL);
  R(-24, 62, 48, 19, '#151C3E', 9, armL);
  R(-17, 46, 34, 4, '#FFD56B', 2, armL);
  R(-17, 54, 34, 4, '#FFD56B', 2, armL);
  PA('M -14 79 L -19 115 C -20 122 -12 124 -8 117 L 2 97 L 9 106 C 13 111 19 107 16 100 L 12 79 Z', '#FDFEFE', armL);

  const armR = G({ transform: 'translate(36, -298) rotate(-38)' }, g);
  CI(0, 0, 18, '#1F2855', armR);
  PA('M -18 0 L 18 0 L 17 68 L -17 68 Z', '#1F2855', armR);
  R(-24, 62, 48, 19, '#151C3E', 9, armR);
  R(-17, 46, 34, 4, '#FFD56B', 2, armR);
  R(-17, 54, 34, 4, '#FFD56B', 2, armR);
  PA('M 14 79 L 19 115 C 20 122 12 124 8 117 L -2 97 L -9 106 C -13 111 -19 107 -16 100 L -12 79 Z', '#FDFEFE', armR);

  // 4. Torso (Clean turnaround silhouette in Captain's Navy Uniform + Gold Belt & Epaulets)
  PA('M -19 -318 C -12 -325 12 -325 19 -318 L 19 -310 L -19 -310 Z', '#1F2855', g);
  PA('M -42 -314 C -50 -306 -44 -248 -56 -184 C -57 -179 -52 -176 -44 -176 C -18 -174 18 -174 44 -176 C 52 -176 57 -179 56 -184 C 44 -248 50 -306 42 -314 C 26 -320 -26 -320 -42 -314 Z', '#1F2855', g);
  R(-51, -212, 102, 10, '#FFD56B', 4, g);
  const epL = G({ transform: 'translate(-40, -312) rotate(-12)' }, g);
  R(-20, -7, 38, 14, '#FFD56B', 4, epL, { stroke: NAVY, 'stroke-width': 2 });
  const epR = G({ transform: 'translate(40, -312) rotate(12)' }, g);
  R(-18, -7, 38, 14, '#FFD56B', 4, epR, { stroke: NAVY, 'stroke-width': 2 });

  // 5. Head & Back of Hair (matching Boy Turnaround Sheet) + Captain's Peaked Hat
  const headG = G({ transform: 'translate(0, -262)' }, g);
  PA('M -68 -106 C -56 -76 -34 -64 -16 -62 L -17 -50 L 17 -50 L 16 -62 C 34 -64 56 -76 68 -106 Z', '#FDFEFE', headG, { stroke: '#1F2855', 'stroke-width': 1.8, 'stroke-linejoin': 'round' });
  PA('M -10 -220 C -52 -228 -92 -194 -92 -140 C -92 -102 -68 -76 -18 -66 L -14 -75 L -6 -62 C 44 -66 92 -96 92 -142 C 92 -200 46 -236 -10 -220 Z', '#1F2855', headG);
  // Captain's Peaked Cap (Topi Nahkoda Putih + Pita Navy & Emas)
  PA('M -66 -174 L 66 -174 L 58 -194 L -58 -194 Z', '#1F2855', headG, { stroke: WHITE, 'stroke-width': 2 });
  R(-64, -180, 128, 7, '#FFD56B', 3, headG);
  PA('M -82 -192 C -86 -226 -48 -244 0 -244 C 48 -244 86 -226 82 -192 Z', WHITE, headG, { stroke: NAVY, 'stroke-width': 3 });
  CI(0, -186, 8, '#FFD56B', headG, { stroke: NAVY, 'stroke-width': 2 });

  return { root: g, armL, armR, headG };
}

function mkCharBackView(parent, x, y, sc = 0.88, role = 'raka') {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc + ')', filter: 'url(#charContourRim)', 'data-is-char': '1' }, parent);
  CI(0, -205, 155, 'url(#charAuraGrad)', g, { 'data-is-char': '1' });
  EL(0, 8, 66, 14, 'rgba(20, 28, 60, 0.28)', g, { 'data-is-char': '1' });

  const sweaterCol = role === 'raka' ? '#2796A3' : '#1F2855';
  const cuffCol    = role === 'raka' ? '#1F2855' : '#2796A3';

  // 1. Half-Oval Navy Shoes peeking out underneath the wide white flared trousers (Exact Turnaround Sheet!)
  PA('M -56 -14 L -10 -14 C -10 8 -56 8 -56 -14 Z', '#1F2855', g);
  PA('M 10 -14 L 56 -14 C 56 8 10 8 10 -14 Z', '#1F2855', g);

  // 2. Wide Flared Pure-White Pants (#FDFEFE) with clean inner-leg gap (Exact Turnaround Sheet!)
  PA('M -45 -188 L -7 -188 L -8 -12 L -58 -12 C -55 -72 -49 -134 -45 -188 Z', '#FDFEFE', g);
  PA('M 7 -188 L 45 -188 C 49 -134 55 -72 58 -12 L 8 -12 Z', '#FDFEFE', g);

  // 3. Arms with Seamless Shoulder Cap, Rolled Wrist Cuffs & Straight-Line Two-Pronged White Hands (Exact Turnaround Sheet!)
  const armL = G({ transform: 'translate(-36, -298) rotate(42)' }, g);
  CI(0, 0, 18, sweaterCol, armL);
  PA('M -18 0 L 18 0 L 17 68 L -17 68 Z', sweaterCol, armL);
  R(-24, 62, 48, 19, cuffCol, 9, armL);
  PA('M -14 79 L -19 115 C -20 122 -12 124 -8 117 L 2 97 L 9 106 C 13 111 19 107 16 100 L 12 79 Z', '#FDFEFE', armL);

  const armR = G({ transform: 'translate(36, -298) rotate(-42)' }, g);
  CI(0, 0, 18, sweaterCol, armR);
  PA('M -18 0 L 18 0 L 17 68 L -17 68 Z', sweaterCol, armR);
  R(-24, 62, 48, 19, cuffCol, 9, armR);
  PA('M 14 79 L 19 115 C 20 122 12 124 8 117 L -2 97 L -9 106 C -13 111 -19 107 -16 100 L -12 79 Z', '#FDFEFE', armR);

  // 4. Back of Sweater Torso: small rounded collar rim + tapered waist flaring softly to bottom hem (ZERO stroke!)
  PA('M -19 -318 C -12 -325 12 -325 19 -318 L 19 -310 L -19 -310 Z', sweaterCol, g);
  PA('M -42 -314 C -50 -306 -44 -248 -56 -184 C -57 -179 -52 -176 -44 -176 C -18 -174 18 -174 44 -176 C 52 -176 57 -179 56 -184 C 44 -248 50 -306 42 -314 C 26 -320 -26 -320 -42 -314 Z', sweaterCol, g);

  // 5. Head & Hair Viewed from Behind (1:1 Pixel-Proportion Match to Image 1 for Raka & Image 2 for Nadia!)
  const headG = G({ transform: 'translate(0, -262)' }, g);
  if (role === 'raka') {
    // Unified white neck + lower-cheek/jawline crescents visible under left & right lower curves of Raka's hair
    PA('M -70 -108 C -58 -78 -36 -66 -16 -64 L -17 -50 L 17 -50 L 16 -64 C 36 -66 58 -78 70 -108 Z', '#FDFEFE', headG, { stroke: '#1F2855', 'stroke-width': 1.8, 'stroke-linejoin': 'round' });
    // Raka's lush rounded mushroom-bob hair (#1F2855) with subtle off-center crown dip & nape hair notch
    PA('M -10 -224 C -54 -232 -96 -198 -96 -142 C -96 -104 -72 -78 -18 -68 L -14 -77 L -6 -64 C 46 -68 96 -98 96 -144 C 96 -204 48 -242 -10 -224 Z', '#1F2855', headG);
  } else {
    // Nadia's short wide white neck cylinder peeking out right between her flat-bottomed bob and sweater collar
    PA('M -18 -68 L 18 -68 L 19 -50 L -19 -50 Z', '#FDFEFE', headG, { stroke: '#1F2855', 'stroke-width': 1.5 });
    // Nadia's iconic wide, flat-bottomed A-line bob hair (#1F2855) with subtle center crown dip
    PA('M 0 -230 C -14 -236 -56 -232 -78 -196 C -98 -164 -104 -114 -100 -70 C -99 -63 -93 -61 -82 -62 C -42 -66 42 -66 82 -62 C 93 -61 99 -63 100 -70 C 104 -114 98 -164 78 -196 C 56 -232 14 -236 0 -230 Z', '#1F2855', headG);
  }

  return { root: g, armL, armR, headG };
}

/* ---------- DEMOGRAPHIC SEGMENT CHARACTER ILLUSTRATIONS (SCENE 07 & 08) ----------
   Built directly on the exact Raka & Nadia main character studio rig (mkChar / createPerfectedChar)
   so every segment character has the exact same head, face, hair structure, torso, sleeves, cuffs,
   and 5-finger hands as Raka & Nadia, customized per demographic segment:
   - 'young': Trendy digital youth (Raka & Nadia rig with hoodie drawstrings, neck headphones, ponytail, smartphones)
   - 'corp': Formal B2B corporate executives (Raka & Nadia boss_m / boss_f suit & blazer rig + glasses)
   - 'general': Everyday adult customers (Raka & Nadia rig with smart-casual collar, call center headset & smartphone)
   - 'senior': Elderly couple (Raka & Nadia rig with silver-grey hair, round gold glasses, moustache & warm shawl)
-------------------------------------------------------------------------------- */
let _segClipSeq = 0;
function drawSegmentPerson(parent, x, y, sc, cfg) {
  const clipId = 'segCharClip_' + (++_segClipSeq);
  const defsEl0 = document.getElementById('masterDefs');
  if (defsEl0) {
    const cp = N('clipPath', { id: clipId }, defsEl0);
    // Clip cleanly at the table/sofa base line (y = 2) while leaving plenty of room above & to the sides
    N('rect', { x: -240, y: -420, width: 480, height: 424 }, cp);
  }

  const wrap = G({
    transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')',
    'clip-path': 'url(#' + clipId + ')'
  }, parent);

  const isFemale = cfg.hairStyle === 'ponytail' || cfg.hairStyle === 'bob' || cfg.hairStyle === 'wavy' || cfg.hairStyle === 'bun';
  const isExec = cfg.hairStyle === 'exec_part' || cfg.hairStyle === 'bob';
  const role = isExec ? (isFemale ? 'boss_f' : 'boss_m') : (isFemale ? 'nadia' : 'raka');
  const facing = cfg.facing || (x < 0 ? 1 : -1);
  const charScale = +(sc * 0.62).toFixed(3);
  const groundY = Math.round(192 * charScale);

  const ch = mkChar(wrap, 0, groundY, charScale, role, facing, 'idle', 'happy');
  if (ch.backHalo) ch.backHalo.setAttribute('opacity', '0');
  if (ch.floorShadow) ch.floorShadow.setAttribute('opacity', '0');

  const rootEl = ch.root.el;
  const torsoEl = ch.torso ? ch.torso.el : null;
  const headTurnG = ch.head && ch.head.el ? ch.head.el.firstChild : null;

  // Recolor sweater/jacket & hair on the exact Raka & Nadia geometry
  // Keep both sleeves (Larm & Rarm) matching topMain so a jacket/cardigan never gets one white sleeve and one colored sleeve!
  const topMain = cfg.jacketCol || cfg.topCol || (isFemale ? NAVY : TEAL);
  const topShade = topMain;
  const cuffCol = cfg.tieCol || '#FFD56B';
  const isSenior = cfg.hairCol === '#DCE4EE';
  const hairMain = isSenior ? '#CFD8E3' : (cfg.hairCol || '#1F2855');

  if (torsoEl) {
    torsoEl.querySelectorAll('path, rect, circle').forEach((el) => {
      const f = (el.getAttribute('fill') || '').toUpperCase();
      if (f === '#2796A3' || f === '#1F2855') {
        el.setAttribute('fill', topMain);
      } else if (f === '#1E7A85' || f === '#151C3E' || f === '#165E68') {
        el.setAttribute('fill', topShade);
      }
      if (el.tagName.toLowerCase() === 'rect' && Math.abs(parseFloat(el.getAttribute('y') || '0') - 48) < 5) {
        el.setAttribute('fill', cuffCol);
      }
    });

    // Insert outfit collar/neck details right before Larm so any raised front arm stays cleanly in front of the torso!
    const collarG = G({}, torsoEl);
    if (ch.Larm && ch.Larm.el && ch.Larm.el.parentNode === torsoEl) {
      torsoEl.insertBefore(collarG, ch.Larm.el);
    }

    // Inner blouse/shirt V-neck when wearing a cardigan/jacket over a contrasting inner top
    if (cfg.jacketCol && cfg.topCol && cfg.topCol !== cfg.jacketCol && !isExec) {
      PA('M -22 -144 L 0 -98 L 22 -144 Z', cfg.topCol, collarG);
      LN('M -22 -144 L 0 -98 L 22 -144', '#D8E4F0', 2.2, collarG);
    }

    // Add demographic outfit details directly onto the Raka/Nadia torso (y = -144..+8)
    if (cfg.hoodieStrings) {
      PA('M -30 -142 Q 0 -122 30 -142', 'none', collarG, { stroke: '#5CE1E6', 'stroke-width': 6, 'stroke-linecap': 'round' });
      LN('M -11 -130 L -11 -86', WHITE, 4, collarG);
      LN('M 11 -130 L 11 -86', WHITE, 4, collarG);
      CI(-11, -84, 3.5, '#FFD56B', collarG);
      CI(11, -84, 3.5, '#FFD56B', collarG);
    }
    if (cfg.shawlCol) {
      PA('M -56 -88 Q 0 -48 56 -88 L 48 -142 Q 0 -118 -48 -142 Z', cfg.shawlCol, collarG, { opacity: 0.95 });
      CI(0, -104, 9, '#FFD56B', collarG, { stroke: WHITE, 'stroke-width': 2.5 });
    }
    if (cfg.tieCol && !isExec) {
      if (cfg.headset) {
        // Smart-Casual Polo Shirt Collar & Button Placket for 03 · Segmen Umum
        PA('M -26 -144 L -9 -120 L 0 -132 L 9 -120 L 26 -144 Z', WHITE, collarG);
        R(-3.5, -132, 7, 30, WHITE, 3.5, collarG);
        CI(0, -120, 2.2, TEAL, collarG);
        CI(0, -110, 2.2, TEAL, collarG);
      } else {
        PA('M -18 -144 L 0 -116 L 18 -144 Z', WHITE, collarG);
        PA('M -5 -124 L 5 -124 L 8 -54 L 0 -42 L -8 -54 Z', cfg.tieCol, collarG);
      }
    }
  }

  if (headTurnG) {
    // Remove default boss_m / boss_f glasses from headTurnG so we never get duplicate overlapping glasses frames
    if (isExec) {
      Array.from(headTurnG.children).forEach((el) => {
        const tag = el.tagName ? el.tagName.toLowerCase() : '';
        if (tag === 'rect' || tag === 'line') headTurnG.removeChild(el);
      });
    }
    if (isSenior && ch.faces) {
      // Replace the <use> reference with an inline clone of the authentic Raka/Nadia head template
      // and recolor ONLY the top-level hair paths to warm senior silver-grey (#687688 / #7E8C9E)
      // so CSS .st1/.st3 !important does not force the hair back to dark navy, while keeping eyes & brows dark!
      const tplId = 'tpl-' + (role === 'nadia' ? 'girl' : 'boy') + '-happy';
      const tplNode = document.getElementById(tplId);
      const happyFaceG = ch.faces.happy;
      if (tplNode && happyFaceG) {
        while (happyFaceG.firstChild) happyFaceG.removeChild(happyFaceG.firstChild);
        const clonedTpl = tplNode.cloneNode(true);
        clonedTpl.removeAttribute('id');
        const innerG = clonedTpl.querySelector('g');
        if (innerG) {
          Array.from(innerG.children).forEach((child, idx) => {
            if (child.tagName && child.tagName.toLowerCase() === 'path') {
              child.removeAttribute('class');
              child.setAttribute('fill', idx === 0 ? '#687688' : '#7E8C9E');
              child.setAttribute('stroke', 'none');
            }
          });
        }
        happyFaceG.appendChild(clonedTpl);
      }
    }
    // Glasses fitted symmetrically to Raka/Nadia's exact eye coordinates (x = -25.5 & +25.5, y = -54)
    if (cfg.glasses === 'rect') {
      R(-41.5, -63, 32, 18, 'rgba(255,255,255,0.16)', 4, headTurnG, { stroke: '#D9A74A', 'stroke-width': 3.2 });
      R(9.5, -63, 32, 18, 'rgba(255,255,255,0.16)', 4, headTurnG, { stroke: '#D9A74A', 'stroke-width': 3.2 });
      LN('M -9.5 -55 L 9.5 -55', '#D9A74A', 3.0, headTurnG);
      LN('M -41.5 -56 L -53 -59', '#D9A74A', 2.6, headTurnG);
      LN('M 41.5 -56 L 53 -59', '#D9A74A', 2.6, headTurnG);
    } else if (cfg.glasses === 'round') {
      CI(-25.5, -54, 15, 'rgba(255,255,255,0.18)', headTurnG, { stroke: '#D9A74A', 'stroke-width': 3.2 });
      CI(25.5, -54, 15, 'rgba(255,255,255,0.18)', headTurnG, { stroke: '#D9A74A', 'stroke-width': 3.2 });
      PA('M -10.5 -55 Q 0 -60 10.5 -55', 'none', headTurnG, { stroke: '#D9A74A', 'stroke-width': 3.0 });
      LN('M -40.5 -55 L -52 -58', '#D9A74A', 2.6, headTurnG);
      LN('M 40.5 -55 L 52 -58', '#D9A74A', 2.6, headTurnG);
    }
    if (cfg.headset) {
      // Over-Ear Call Center Headset fitted to exact #tpl-boy-happy bounds (hair: x=-94..+95, y=-182..0; face: x=-70..+70)
      // 1. Headband arching cleanly over the top crown of the hair (y = -185), never crossing the forehead!
      PA('M -86 -56 C -95 -146 -54 -185 0 -185 C 54 -185 95 -146 86 -56', 'none', headTurnG, { stroke: NAVY, 'stroke-width': 8.5, 'stroke-linecap': 'round' });
      PA('M -86 -56 C -95 -146 -54 -185 0 -185 C 54 -185 95 -146 86 -56', 'none', headTurnG, { stroke: TEAL, 'stroke-width': 4.5, 'stroke-linecap': 'round' });
      R(-28, -191, 56, 10, TEAL, 5, headTurnG, { stroke: WHITE, 'stroke-width': 1.8 });
      // 2. Left & Right Over-Ear Cushions sitting on the outer sides of the head at ear level (x = ±82, y = -52)
      R(-92, -70, 16, 36, NAVY, 8, headTurnG, { stroke: WHITE, 'stroke-width': 2 });
      R(-97, -64, 10, 24, TEAL, 5, headTurnG);
      R(76, -70, 16, 36, NAVY, 8, headTurnG, { stroke: WHITE, 'stroke-width': 2 });
      R(87, -64, 10, 24, TEAL, 5, headTurnG);
      // 3. Curved Microphone Boom along the lower jawline (below the cheek) to the mouth capsule
      PA('M 84 -36 C 78 -12 48 -12 18 -18', 'none', headTurnG, { stroke: NAVY, 'stroke-width': 5.5, 'stroke-linecap': 'round' });
      PA('M 84 -36 C 78 -12 48 -12 18 -18', 'none', headTurnG, { stroke: '#5CE1E6', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
      R(4, -24, 18, 11, TEAL, 5.5, headTurnG, { stroke: WHITE, 'stroke-width': 2 });
    }
    if (cfg.moustache) {
      PA('M -18 -32 Q 0 -41 18 -32 Q 10 -24 0 -30 Q -10 -24 -18 -32 Z', '#7E8C9E', headTurnG);
    }
  }

  // Pose the Raka/Nadia character naturally and attach optional smartphone directly inside the character's hand!
  poseChar(ch, 0, 'idle', 'happy');
  if (typeof evaluateCharAt === 'function') evaluateCharAt(ch, 1.2);

  if (cfg.holdPhone) {
    const isLeftArm = cfg.holdPhone === 'left';
    if (!isLeftArm && torsoEl && ch.Rarm && ch.Rarm.el) {
      // Bring right arm in front of torso when holding a smartphone with the right hand
      torsoEl.appendChild(ch.Rarm.el);
    }
    const handJoint = isLeftArm ? ch.Lhand : ch.Rhand;
    if (handJoint && handJoint.el) {
      // Attach smartphone inside the hand element so the palm & fingers physically grip the phone!
      const phSide = isLeftArm ? -1 : 1;
      const phG = G({ transform: 'translate(' + (phSide * 8) + ', 10) rotate(' + (phSide * 78) + ')' }, handJoint.el);
      R(-25, -44, 50, 88, NAVY, 12, phG, { stroke: WHITE, 'stroke-width': 4 });
      R(-20, -34, 40, 68, '#5CE1E6', 7, phG);
      CI(0, -2, 13, '#25D366', phG, { stroke: WHITE, 'stroke-width': 2.5 });
      PA('M -5 -4 L -1 1 L 6 -5', 'none', phG, { stroke: WHITE, 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      // Front thumb & fingers wrapping over the edge of the smartphone
      R(phSide * -27, -6, 12, 7, '#FDFEFE', 3.5, phG, { stroke: NAVY, 'stroke-width': 1.4 });
      R(phSide * 16, -12, 11, 6.5, '#FDFEFE', 3.2, phG, { stroke: NAVY, 'stroke-width': 1.4 });
      R(phSide * 16, -2, 11, 6.5, '#FDFEFE', 3.2, phG, { stroke: NAVY, 'stroke-width': 1.4 });
      R(phSide * 16, 8, 11, 6.5, '#FDFEFE', 3.2, phG, { stroke: NAVY, 'stroke-width': 1.4 });
    }
    ANIMS.push((t) => {
      const bob = Math.sin(t * 2.6) * 2.2;
      if (isLeftArm && ch.Larm && ch.Lfore && ch.Lhand) {
        ch.Larm.r = 36 + bob;
        ch.Larm.apply();
        ch.Lfore.r = 64 - bob;
        ch.Lfore.apply();
        ch.Lhand.r = -14;
        ch.Lhand.apply();
      } else if (!isLeftArm && ch.Rarm && ch.Rfore && ch.Rhand) {
        ch.Rarm.r = -36 - bob;
        ch.Rarm.apply();
        ch.Rfore.r = -64 + bob;
        ch.Rfore.apply();
        ch.Rhand.r = 14;
        ch.Rhand.apply();
      }
    });
  }
  return wrap;
}

function mkBoss(parent, x, y, sc, gender, dir) {
  return mkChar(parent, x, y, sc, gender === 'female' ? 'boss_f' : 'boss_m', dir, 'idle', 'happy');
}

/* ---------- ONE-BY-ONE STAGGERED ASSET REVEAL HELPER ----------
   Animates every non-character child element inside a container one by one
   with smooth easeOutBack scale + whole-pixel Y lift, and syncs TypewriterTitlePill
   start times automatically. Characters (data-is-char="1") remain naturally
   present in the scene from the start.
-------------------------------------------------------------------------------- */
function revealChildrenOneByOne(groupEl, t, tStart, spanSec = 1.15) {
  if (!groupEl) return;
  if (!groupEl.__staggerInit) {
    groupEl.__staggerInit = true;
    const allKids = Array.from(groupEl.children || []);
    const animKids = allKids.filter((ch) => ch.getAttribute('data-is-char') !== '1');
    const count = animKids.length;
    animKids.forEach((ch, idx) => {
      ch.__baseTf = ch.getAttribute('transform') || '';
      ch.__baseOp = parseFloat(ch.getAttribute('opacity') || '1');
      const stepDelay = count > 1 ? (idx / Math.max(1, count - 1)) * spanSec : 0;
      ch.__delay = stepDelay;
      if (ch.getAttribute('data-asset') === 'pill' && ch.__pillItem) {
        ch.__pillItem.tStart = tStart + stepDelay + 0.04;
      }
    });
    groupEl.__animKids = animKids;
  }
  const animKids = groupEl.__animKids || [];
  for (let i = 0; i < animKids.length; i++) {
    const ch = animKids[i];
    const dt = t - (tStart + ch.__delay);
    const op = clamp01(dt / 0.34) * ch.__baseOp;
    const u = easeOutBack(clamp01(dt / 0.52));
    if (ch.getAttribute('data-asset') === 'pill') {
      ch.setAttribute('opacity', op.toFixed(3));
    } else {
      const liftY = Math.round((1 - u) * 20);
      ch.setAttribute('opacity', op.toFixed(3));
      if (ch.__baseTf) {
        ch.setAttribute('transform', ch.__baseTf + ' translate(0,' + liftY + ')');
      } else if (liftY !== 0) {
        ch.setAttribute('transform', 'translate(0,' + liftY + ')');
      } else {
        ch.removeAttribute('transform');
      }
    }
  }
}

/* ---------- CHARACTER SILHOUETTES ----------
   1) silBust: Solid Pure-White (#FDFEFE) Head-and-Shoulders Bust Silhouette with subtle shadow ONLY at the anatomical neck/collar joint between head and body.
   2) mkCharSilhouette: Full-body walking character silhouette using Raka & Nadia rig in Solid Pure White (#FDFEFE) with subtle shadow ONLY at anatomical joints (neck-to-body, shoulder-to-arm, torso-to-leg, ankle-to-shoe).
-------------------------------------------------------------------------------- */
silBust = function(parent, col, a) {
  const g = G(Object.assign({ filter: 'url(#charContourRim)' }, a || {}), parent);
  EL(0, 29, 54, 11, 'url(#floorContactGrad)', g, { filter: 'url(#softFeatherShadow)', opacity: 0.55 });
  // Solid pure white body/shoulders dome
  PA('M -56 18 C -56 -20 -31 -38 0 -38 C 31 -38 56 -20 56 18 C 56 23 52 26 46 26 L -46 26 C -52 26 -56 23 -56 18 Z', '#FDFEFE', g);
  // Subtle anatomical neck & under-chin shadow separating head from body
  R(-12, -52, 24, 18, '#D5E1EE', 6, g);
  PA('M -22 -37 Q 0 -29 22 -37', 'none', g, { stroke: '#C8D7E6', 'stroke-width': 4.5, 'stroke-linecap': 'round' });
  // Solid pure white head
  CI(0, -74, 26, '#FDFEFE', g);
  return g;
};

function mkCharSilhouette(parent, x, groundY, sc, role = 'raka', facing = 1, depthLayer = 'mid') {
  const ch = mkChar(parent, x, groundY, sc, role, facing, 'walk', 'happy');
  const solidWhite = '#FDFEFE';
  const anatShadow = '#D0DDEA'; // Subtle shadow ONLY at anatomical joint boundaries (head-to-body, torso-to-limbs)

  const rootEl = ch.root.el;
  // Make ALL body, hair, sleeve, pant, and shoe fills 100% solid pure white (#FDFEFE)
  rootEl.querySelectorAll('path, rect, circle').forEach((el) => {
    const f = (el.getAttribute('fill') || '').toUpperCase();
    if (f === '#969799' || f === '#5CE1E6') {
      el.setAttribute('opacity', '0');
    } else if (f && f !== 'NONE' && !f.startsWith('URL(')) {
      el.setAttribute('fill', solidWhite);
    }
  });

  // Add subtle anatomical separation lines ONLY at limb/body joints:
  // 1. Hip/Waist joint where the solid-white sweater hem overlaps the solid-white legs
  const tEl = ch.torso.el;
  PA('M -68 7 C -32 16 32 16 68 7', 'none', tEl, { stroke: anatShadow, 'stroke-width': 4.5, 'stroke-linecap': 'round' });

  // 2. Shoulder-to-Arm, Elbow, and Wrist-to-Hand anatomical joint seams
  [ch.Larm, ch.Rarm].forEach((armJ, idx) => {
    if (armJ && armJ.el) {
      const s = idx === 0 ? -1 : 1;
      PA('M ' + (s * -14) + ' -10 Q ' + (s * -18) + ' 24 ' + (s * -15) + ' 58', 'none', armJ.el, { stroke: anatShadow, 'stroke-width': 3.0, 'stroke-linecap': 'round' });
    }
  });
  [ch.Lfore, ch.Rfore].forEach((foreJ) => {
    if (foreJ && foreJ.el) {
      PA('M -15 -2 Q 0 5 15 -2', 'none', foreJ.el, { stroke: anatShadow, 'stroke-width': 2.8, 'stroke-linecap': 'round' });
      LN('M -19 48 L 19 48', anatShadow, 3.0, foreJ.el);
      LN('M -19 64 L 19 64', anatShadow, 3.0, foreJ.el);
    }
  });

  // 3. Knee & Ankle-to-Shoe anatomical joint seams on legs
  [ch.Lshin, ch.Rshin].forEach((shinJ) => {
    if (shinJ && shinJ.el) {
      PA('M -18 -2 Q 0 5 18 -2', 'none', shinJ.el, { stroke: anatShadow, 'stroke-width': 3.0, 'stroke-linecap': 'round' });
      LN('M -28 68 L 28 68', anatShadow, 3.4, shinJ.el);
    }
  });

  // 4. Head & Hair in Solid Pure White (#FDFEFE) with anatomical neck shadow separating Head from Body ("kepala dengan badan")
  const hEl = ch.head.el;
  while (hEl.firstChild) hEl.removeChild(hEl.firstChild);
  const headSilG = G({ transform: 'translate(' + (facing * 4) + ', 0)' }, hEl);
  // Anatomical neck shadow between head and torso
  R(-16, -30, 32, 28, anatShadow, 9, headSilG);
  PA('M -24 -6 Q 0 2 24 -6', 'none', headSilG, { stroke: '#C2D2E2', 'stroke-width': 3.5, 'stroke-linecap': 'round' });
  if (role === 'nadia') {
    PA('M -64 -66 C -72 -128 -38 -152 0 -152 C 38 -152 72 -128 64 -66 L 68 -14 C 40 -4 -40 -4 -68 -14 Z', solidWhite, headSilG);
    CI(0, -68, 49, solidWhite, headSilG);
    // Subtle chin-to-neck anatomical shadow arc
    PA('M -34 -28 Q 0 -14 34 -28', 'none', headSilG, { stroke: anatShadow, 'stroke-width': 3.5, 'stroke-linecap': 'round' });
  } else {
    PA('M -60 -70 C -66 -126 -36 -146 0 -146 C 36 -146 66 -126 60 -70 Z', solidWhite, headSilG);
    EL(-52, -64, 10, 14, solidWhite, headSilG);
    EL(52, -64, 10, 14, solidWhite, headSilG);
    CI(0, -68, 49, solidWhite, headSilG);
    // Subtle chin-to-neck anatomical shadow arc
    PA('M -34 -28 Q 0 -14 34 -28', 'none', headSilG, { stroke: anatShadow, 'stroke-width': 3.5, 'stroke-linecap': 'round' });
  }

  ch.faces = {};
  ch.lidG = G({ display: 'none' }, headSilG);
  ch.lidHalfG = null;
  return ch;
}

function whatsappIcon(parent, x, y, s) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + s + ')' }, parent);
  CI(0, 0, 28, TEAL, g, { stroke: WHITE, 'stroke-width': 3.5 });
  PA('M -14 14 L -18 24 L -6 19', TEAL, g, { stroke: WHITE, 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
  PA('M -9 -8 C -12 -4 -8 6 2 10 C 7 12 12 9 12 6 L 7 3 L 4 5 C 0 3 -3 0 -5 -4 L -3 -7 L -6 -12 C -8 -12 -9 -10 -9 -8 Z', WHITE, g);
  return g;
}

function emailIcon(parent, x, y, s) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + s + ')' }, parent);
  R(-28, -20, 56, 40, WHITE, 8, g, { stroke: NAVY, 'stroke-width': 3.5 });
  PA('M -26 -18 L 0 4 L 26 -18', 'none', g, { stroke: TEAL, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  return g;
}

function docVerifyIcon(parent, x, y, s) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + s + ')' }, parent);
  R(-22, -28, 44, 56, WHITE, 7, g, { stroke: NAVY, 'stroke-width': 3.5 });
  LN('M -12 -14 L 12 -14', TEAL, 3.5, g);
  LN('M -12 -3 L 12 -3', NAVY, 3.5, g);
  LN('M -12 8 L 4 8', SLATE, 3.5, g);
  CI(12, 16, 12, TEAL, g, { stroke: WHITE, 'stroke-width': 2.5 });
  PA('M 7 16 L 11 20 L 18 12', 'none', g, { stroke: WHITE, 'stroke-width': 3, 'stroke-linecap': 'round' });
  return g;
}

function headsetIcon(parent, x, y, s) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + s + ')' }, parent);
  PA('M -20 4 A 20 20 0 0 1 20 4', 'none', g, { stroke: NAVY, 'stroke-width': 4.5, 'stroke-linecap': 'round' });
  R(-25, 0, 10, 18, TEAL, 5, g);
  R(15, 0, 10, 18, TEAL, 5, g);
  PA('M 20 16 Q 16 26 2 26', 'none', g, { stroke: NAVY, 'stroke-width': 3.5, 'stroke-linecap': 'round' });
  CI(0, 26, 4, TEAL, g);
  return g;
}

function calendarBellIcon(parent, x, y, s, col1, col2) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + s + ')' }, parent);
  R(-32, -28, 64, 58, WHITE, 12, g, { stroke: col1, 'stroke-width': 4 });
  R(-32, -28, 64, 18, col1, 10, g);
  R(-18, -36, 7, 14, col2, 3.5, g);
  R(11, -36, 7, 14, col2, 3.5, g);
  CI(0, 6, 13, col2, g);
  PA('M -5 6 L -1 10 L 6 2', 'none', g, { stroke: WHITE, 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  return g;
}

function crownUpgradeIcon(parent, x, y, s, col1, col2) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + s + ')' }, parent);
  CI(0, 0, 34, WHITE, g, { stroke: col1, 'stroke-width': 4 });
  PA('M -20 12 L -16 -10 L -6 0 L 0 -14 L 6 0 L 16 -10 L 20 12 Z', col2, g);
  R(-18, 14, 36, 5, col1, 2.5, g);
  return g;
}

function radarAlertIcon(parent, x, y, s, col1, col2) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + s + ')' }, parent);
  CI(0, 0, 34, WHITE, g, { stroke: col1, 'stroke-width': 4 });
  CI(0, 0, 21, 'none', g, { stroke: col2, 'stroke-width': 3, 'stroke-dasharray': '8 6' });
  PA('M 0 -18 L 16 12 L -16 12 Z', col1, g);
  LN('M 0 -6 L 0 3', WHITE, 3.5, g);
  CI(0, 8, 2.2, WHITE, g);
  return g;
}

function eduBookBulbIcon(parent, x, y, s, col1, col2) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + s + ')' }, parent);
  CI(0, 0, 34, WHITE, g, { stroke: col1, 'stroke-width': 4 });
  PA('M -18 4 L -2 10 L -2 22 L -18 16 Z', col1, g);
  PA('M 18 4 L 2 10 L 2 22 L 18 16 Z', col2, g);
  CI(0, -10, 10, col2, g);
  R(-5, -1, 10, 5, col1, 2, g);
  return g;
}

function megaphoneIcon(parent, x, y, s, colBody, colCone) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + s + ')' }, parent);
  PA('M -24 -8 L 16 -24 L 16 24 L -24 8 Z', colCone, g, { stroke: WHITE, 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
  R(-34, -8, 12, 16, colBody, 4, g, { stroke: WHITE, 'stroke-width': 2 });
  PA('M -26 8 L -20 24 L -12 24 L -16 8 Z', colBody, g);
  PA('M 24 -14 Q 34 0 24 14', 'none', g, { stroke: AMBER, 'stroke-width': 4, 'stroke-linecap': 'round' });
  PA('M 33 -22 Q 46 0 33 22', 'none', g, { stroke: CORAL, 'stroke-width': 3.5, 'stroke-linecap': 'round' });
  return g;
}

function easeOutBack(u) {
  u = clamp01(u);
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
}

/* ---------- Nautical Props & Hue/Saturation Primary Ocean ---------- */
function drawOceanWaves(parent, yBase, amp, phaseShift) {
  const g = G({}, parent);
  const layers = [
    { dy: -36, col: 'url(#oceanWaveCrestHS)', op: 0.85, wl: 340, a: amp * 0.75 },
    { dy: -14, col: 'url(#oceanWaveMidHS)',   op: 0.92, wl: 290, a: amp * 0.95 },
    { dy: 12,  col: 'url(#oceanWaveDeepHS)',  op: 0.98, wl: 250, a: amp * 1.10 }
  ];
  layers.forEach((L, idx) => {
    let d = 'M -300 ' + (yBase + 380) + ' L -300 ' + (yBase + L.dy);
    for (let x = -300; x <= 2280; x += 30) {
      const wy = yBase + L.dy + Math.sin((x + phaseShift * (idx + 1) * 90) / L.wl * Math.PI * 2) * L.a;
      d += ' L ' + x + ' ' + wy.toFixed(1);
    }
    d += ' L 2280 ' + (yBase + 380) + ' Z';
    PA(d, L.col, g, { opacity: L.op });
  });
  return g;
}

function drawPorthole(parent, x, y, r, seaMode) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', filter: 'url(#propRimShadow)' }, parent);
  CI(0, 0, r + 14, '#FFD56B', g, { stroke: WHITE, 'stroke-width': 3 });
  CI(0, 0, r + 9, '#2796A3', g);
  CI(0, 0, r + 4, '#1F2855', g);
  CI(0, 0, r, seaMode === 'sunset' ? '#243B6B' : '#BCE8F2', g);
  PA('M ' + (-r) + ' ' + (r * 0.15).toFixed(1) + ' Q ' + (-r * 0.4).toFixed(1) + ' ' + (r * 0.02).toFixed(1) + ' 0 ' + (r * 0.15).toFixed(1) + ' T ' + r + ' ' + (r * 0.15).toFixed(1) + ' L ' + r + ' ' + r + ' L ' + (-r) + ' ' + r + ' Z', '#2796A3', g, { opacity: 0.85 });
  PA('M ' + (-r * 0.92).toFixed(1) + ' ' + (r * 0.42).toFixed(1) + ' L ' + (r * 0.92).toFixed(1) + ' ' + (r * 0.42).toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 1 ' + (-r * 0.92).toFixed(1) + ' ' + (r * 0.42).toFixed(1) + ' Z', '#1A2654', g, { opacity: 0.85 });
  PA('M ' + (-r * 0.55).toFixed(1) + ' ' + (-r * 0.45).toFixed(1) + ' A ' + (r * 0.65).toFixed(1) + ' ' + (r * 0.65).toFixed(1) + ' 0 0 1 ' + (r * 0.25).toFixed(1) + ' ' + (-r * 0.65).toFixed(1), 'none', g, { stroke: WHITE, 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.75 });
  for (let a = 0; a < 360; a += 45) {
    const rad = a * Math.PI / 180;
    CI(Math.cos(rad) * (r + 11), Math.sin(rad) * (r + 11), 2.5, '#1F2855', g);
  }
  return g;
}

function drawShipsWheel(parent, x, y, r, rotDeg) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') rotate(' + rotDeg + ')', filter: 'url(#propRimShadow)' }, parent);
  for (let a = 0; a < 360; a += 45) {
    const rad = (a * Math.PI) / 180;
    const x2 = Math.cos(rad) * (r + 28);
    const y2 = Math.sin(rad) * (r + 28);
    LN('M 0 0 L ' + x2.toFixed(1) + ' ' + y2.toFixed(1), '#FFD56B', 8, g);
    CI(x2, y2, 9, WHITE, g, { stroke: TEAL, 'stroke-width': 3 });
  }
  CI(0, 0, r, 'none', g, { stroke: TEAL, 'stroke-width': 16 });
  CI(0, 0, r, 'none', g, { stroke: WHITE, 'stroke-width': 4 });
  CI(0, 0, 22, NAVY, g, { stroke: '#FFD56B', 'stroke-width': 5 });
  return g;
}

/* ---------- FULL-FRAME SPLIT-SCREEN DIVIDER LINE (Used ONLY on Scene 01, Scene 04, Scene 07) ---------- */
function drawFullFrameSplitDivider(parent, xList) {
  const g = G({}, parent);
  g.__bars = [];
  xList.forEach((sx) => {
    const bar = G({ transform: 'translate(' + Math.round(sx) + ',0)' }, g);
    R(-9, -180, 18, 1440, 'rgba(31,40,85,0.28)', 0, bar);
    R(-5, -180, 10, 1440, NAVY, 0, bar);
    R(-2.5, -180, 5, 1440, WHITE, 0, bar);
    LN('M 0 -180 L 0 1260', TEAL, 2, bar);
    g.__bars.push(bar);
  });
  return g;
}

/* ---------- DYNAMIC SPLIT-SCREEN ROOM ENVIRONMENT (Used ONLY on Scene 01, Scene 04, Scene 07) ----------
   Creates a stage-unique <clipPath> and draws full-span room architecture (-480..2400) so the room
   can start FULL FRAME (x = 0..1920) and smoothly split into 2 or 3 columns on cue!
--------------------------------------------------------------------------------------------------- */
function drawSplitRoomEnv(parent, clipKey, x0, x1, envType) {
  let stageObj = null;
  if (typeof STAGES !== 'undefined' && STAGES.length > 0) {
    stageObj = STAGES[STAGES.length - 1];
  }
  const uniqueClipId = stageObj ? (stageObj.id + '_' + clipKey) : (clipKey + '_' + Math.floor(Math.random() * 100000));
  const defsEl0 = document.getElementById('masterDefs');
  const cp = N('clipPath', { id: uniqueClipId }, defsEl0);
  const clipRect = N('rect', { x: x0 - 360, y: -260, width: (x1 - x0) + 720, height: 1560 }, cp);

  const wrap = G({ 'clip-path': 'url(#' + uniqueClipId + ')' }, parent);
  wrap.__clipRect = clipRect;
  if (stageObj) {
    stageObj.__splitClips = stageObj.__splitClips || {};
    stageObj.__splitClips[clipKey] = clipRect;
  }

  // Span full width (-480..2400) so when clipRect is expanded to Full-Frame (0..1920), there are zero gaps!
  const cx = (x0 + x1) / 2;
  const startX = -480;
  const w = 2880;

  if (envType === 'outdoor_megafon_contrast') {
    R(startX, -180, w, 900, '#2B1530', 0, wrap);
    R(startX, 420, w, 300, '#3D1C3C', 0, wrap);
    CI(cx + 80, 280, 260, CORAL, wrap, { opacity: 0.18 });
    for (let tx = -200; tx <= 2120; tx += 260) {
      LN('M ' + tx + ' 650 L ' + (tx + 25) + ' 220 L ' + (tx + 50) + ' 650', '#542648', 4, wrap);
      LN('M ' + (tx + 8) + ' 450 L ' + (tx + 42) + ' 450', CORAL, 3, wrap, { opacity: 0.5 });
      LN('M ' + (tx + 15) + ' 330 L ' + (tx + 35) + ' 330', AMBER, 3, wrap, { opacity: 0.5 });
    }
    R(startX, 650, w, 210, '#231129', 0, wrap);
    R(startX, 646, w, 8, CORAL, 0, wrap);
    R(startX, 850, w, 300, '#180B1D', 0, wrap);
    return wrap;
  }

  const wallFill = (envType === 'vip_hallway' || envType === 'corp_boardroom')
    ? 'url(#pearlWarmWallGrad)'
    : (envType === 'info_radar_room' || envType === 'youth_cafe')
      ? 'url(#pearlAquaWallGrad)'
      : 'url(#pearlWallGrad)';

  const floorFill = (envType === 'vip_hallway' || envType === 'corp_boardroom')
    ? 'url(#pearlWarmFloorGrad)'
    : 'url(#pearlFloorGrad)';

  R(startX, -180, w, 840, wallFill, 0, wrap);

  if (envType === 'reception_lobby') {
    for (let px = -240; px <= 2160; px += 195) {
      R(px, -80, 145, 720, 'url(#pearlPanelGrad)', 6, wrap, { stroke: '#D2E0EE', 'stroke-width': 2 });
    }
    R(startX, 510, w, 140, '#E3EDF6', 0, wrap);
    R(startX, 506, w, 6, '#FFD56B', 0, wrap);
    [480, 960].forEach((chX) => {
      const ch = G({ transform: 'translate(' + chX + ', 48)', filter: 'url(#propRimShadow)' }, wrap);
      R(-75, -6, 150, 12, '#FFD56B', 6, ch);
      PA('M -62 6 L 62 6 L 44 32 L -44 32 Z', '#FFF3B0', ch);
      PA('M -38 32 L 38 32 L 22 52 L -22 52 Z', '#5CE1E6', ch);
    });
  } else if (envType === 'vip_hallway') {
    for (let px = -200; px <= 2120; px += 210) {
      R(px, 110, 165, 360, '#FAF8F5', 10, wrap, { stroke: '#E0C068', 'stroke-width': 3 });
      R(px + 14, 124, 137, 332, 'none', 6, wrap, { stroke: '#2796A3', 'stroke-width': 1.5, opacity: 0.45 });
    }
    R(startX, 505, w, 145, '#EAE4DA', 0, wrap);
    R(startX, 500, w, 7, '#E0C068', 0, wrap);
    [780, 1140, 1520].forEach((sx) => {
      const sc = G({ transform: 'translate(' + sx + ', 195)' }, wrap);
      CI(0, 0, 38, '#FFD56B', sc, { opacity: 0.35 });
      PA('M -14 -14 L 14 -14 L 20 12 L -20 12 Z', '#FFF3B0', sc, { stroke: '#E0C068', 'stroke-width': 2.5 });
      R(-8, 12, 16, 8, '#E0C068', 3, sc);
    });
  } else if (envType === 'info_radar_room') {
    for (let py = 110; py <= 460; py += 90) {
      LN('M ' + startX + ' ' + py + ' L ' + (startX + w) + ' ' + py, '#C8E2EA', 2, wrap);
    }
    drawPorthole(wrap, 1425, 225, 44, 'day');
    const clk = G({ transform: 'translate(1775, 215)', filter: 'url(#propRimShadow)' }, wrap);
    CI(0, 0, 38, WHITE, clk, { stroke: TEAL, 'stroke-width': 5 });
    LN('M 0 0 L 0 -22', NAVY, 4, clk);
    LN('M 0 0 L 16 8', TEAL, 3.5, clk);
    R(startX, 510, w, 140, '#D4E8EE', 0, wrap);
    R(startX, 506, w, 6, TEAL, 0, wrap);
  } else if (envType === 'youth_cafe') {
    [320, 640, 960, 1280].forEach((lx) => {
      LN('M ' + lx + ' 30 L ' + lx + ' 135', TEAL, 3.5, wrap);
      PA('M ' + (lx - 28) + ' 135 A 28 24 0 0 1 ' + (lx + 28) + ' 135 Z', TEAL, wrap);
      CI(lx, 142, 10, '#FFF3B0', wrap);
    });
    drawPorthole(wrap, 165, 255, 44, 'day');
    drawPorthole(wrap, 1465, 255, 44, 'day');
    R(startX, 510, w, 140, '#D4ECF2', 0, wrap);
    R(startX, 506, w, 6, TEAL, 0, wrap);
  } else if (envType === 'corp_boardroom') {
    for (let px = -180; px <= 2140; px += 220) {
      R(px, 115, 185, 355, '#F7F5F0', 8, wrap, { stroke: '#C8A962', 'stroke-width': 2.5 });
    }
    const mapF = G({ transform: 'translate(1765, 235)', filter: 'url(#propRimShadow)' }, wrap);
    R(-65, -52, 130, 104, WHITE, 8, mapF, { stroke: '#C8A962', 'stroke-width': 4 });
    CI(0, 0, 26, 'none', mapF, { stroke: TEAL, 'stroke-width': 2.5 });
    LN('M -45 15 Q 0 -20 45 15', NAVY, 2.5, mapF);
    R(startX, 510, w, 140, '#E6E1D6', 0, wrap);
    R(startX, 506, w, 6, '#C8A962', 0, wrap);
  }

  R(startX, -60, w, 92, '#E3ECF5', 0, wrap);
  R(startX, 30, w, 6, '#E0C068', 0, wrap);
  PA('M ' + startX + ' 650 L ' + (startX + w) + ' 650 L ' + (startX + w + 90) + ' 855 L ' + (startX - 90) + ' 855 Z', floorFill, wrap);
  R(startX, 646, w, 6, TEAL, 0, wrap, { opacity: 0.65 });
  for (let fx = -240; fx <= 2160; fx += 240) {
    LN('M 960 650 L ' + fx + ' 855', '#B0C4D8', 2, wrap, { opacity: 0.55 });
  }
  for (let fy = 695; fy <= 835; fy += 42) {
    LN('M ' + startX + ' ' + fy + ' L ' + (startX + w) + ' ' + fy, '#B0C4D8', 2, wrap, { opacity: 0.50 });
  }
  // Luxury Cruise Ship Corridor Carpet Runner (matching Scene 05 Corridor Carpet with Gold Borders!)
  PA('M ' + startX + ' 732 L ' + (startX + w) + ' 732 L ' + (startX + w + 40) + ' 826 L ' + (startX - 40) + ' 826 Z', '#1B2D5E', wrap, { opacity: 0.92 });
  R(startX, 729, w, 5, '#FFD56B', 0, wrap);
  R(startX, 823, w, 5, '#FFD56B', 0, wrap);
  R(startX, 850, w, 250, 'url(#pearlSubFloorGrad)', 0, wrap);
  return wrap;
}

/* ---------- FULL-FRAME TO SPLIT-SCREEN ANIMATION CONTROLLERS ----------
   1) applySplit2: Starts FULL FRAME on the Left scene (x=0..1920, centered at x=960),
      then smoothly splits into Left (x=0..960, center 480) + Right (x=960..1920, center 1440) at tSplit!
   2) applySplit3: Starts FULL FRAME on Col 1 (centered at 960), splits into 2 at tSplit2,
      then splits into 3 (centers 320, 960, 1600) at tSplit3!
--------------------------------------------------------------------------------------------------- */
function applySplit2(stage, leftG, rightG, dividerG, t, tSplit, baseY = 520, tUnsplit = null) {
  const sIn = easeInOut(clamp01((t - tSplit) / 0.78));
  const sOut = typeof tUnsplit === 'number' ? easeInOut(clamp01((t - tUnsplit) / 0.92)) : 0;
  const s = sIn * (1 - sOut);
  const splitX = Math.round(lerp(1960, 960, s));
  const clips = stage.__splitClips || {};
  if (clips.splitClipLeft) {
    clips.splitClipLeft.setAttribute('x', '-360');
    clips.splitClipLeft.setAttribute('width', String(splitX + 360));
  }
  if (clips.splitClipRight) {
    clips.splitClipRight.setAttribute('x', String(splitX));
    clips.splitClipRight.setAttribute('width', String(Math.max(0, 2320 - splitX)));
  }
  if (dividerG && dividerG.__bars && dividerG.__bars[0]) {
    dividerG.__bars[0].setAttribute('transform', 'translate(' + splitX + ',0)');
    dividerG.__bars[0].setAttribute('opacity', clamp01(s * 2.5).toFixed(3));
  }
  const leftCx = Math.round(lerp(960, 480, s));
  const rightCx = Math.round(lerp(1680, 1440, s));
  const f1 = Math.round(Math.sin(t * 2.0) * 3);
  const f2 = Math.round(Math.cos(t * 2.1) * 3);
  if (leftG) {
    leftG.setAttribute('transform', 'translate(' + leftCx + ',' + (baseY + f1) + ')');
  }
  if (rightG) {
    const rOp = clamp01((t - tSplit) / 0.45) * (1 - sOut);
    rightG.setAttribute('opacity', rOp.toFixed(3));
    rightG.setAttribute('transform', 'translate(' + rightCx + ',' + (baseY + f2) + ')');
  }
}

function applySplit3(stage, g1, g2, g3, dividerG, t, tSplit2, tSplit3, baseY = 515) {
  const s1 = easeInOut(clamp01((t - tSplit2) / 0.72));
  const s2 = easeInOut(clamp01((t - tSplit3) / 0.72));
  const div1X = Math.round(lerp(1960, lerp(960, 640, s2), s1));
  const div2X = Math.round(lerp(1960, 1280, s2));

  const clips = stage.__splitClips || {};
  if (clips.splitClipCol1) {
    clips.splitClipCol1.setAttribute('x', '-360');
    clips.splitClipCol1.setAttribute('width', String(div1X + 360));
  }
  if (clips.splitClipCol2) {
    clips.splitClipCol2.setAttribute('x', String(div1X));
    clips.splitClipCol2.setAttribute('width', String(Math.max(0, div2X - div1X)));
  }
  if (clips.splitClipCol3) {
    clips.splitClipCol3.setAttribute('x', String(div2X));
    clips.splitClipCol3.setAttribute('width', String(Math.max(0, 2320 - div2X)));
  }
  if (dividerG && dividerG.__bars) {
    if (dividerG.__bars[0]) {
      dividerG.__bars[0].setAttribute('transform', 'translate(' + div1X + ',0)');
      dividerG.__bars[0].setAttribute('opacity', clamp01(s1 * 2.5).toFixed(3));
    }
    if (dividerG.__bars[1]) {
      dividerG.__bars[1].setAttribute('transform', 'translate(' + div2X + ',0)');
      dividerG.__bars[1].setAttribute('opacity', clamp01(s2 * 2.5).toFixed(3));
    }
  }
  const cx1 = Math.round(lerp(960, lerp(480, 320, s2), s1));
  const cx2 = Math.round(lerp(1440, 960, s2));
  const cx3 = Math.round(lerp(1760, 1600, s2));
  const f1 = Math.round(Math.sin(t * 2.0) * 3);
  const f2 = Math.round(Math.sin(t * 2.0 + 1.2) * 3);
  const f3 = Math.round(Math.sin(t * 2.0 + 2.4) * 3);

  g1.setAttribute('transform', 'translate(' + cx1 + ',' + (baseY + f1) + ')');
  g2.setAttribute('opacity', clamp01((t - tSplit2) / 0.40).toFixed(3));
  g2.setAttribute('transform', 'translate(' + cx2 + ',' + (baseY + f2) + ')');
  g3.setAttribute('opacity', clamp01((t - tSplit3) / 0.40).toFixed(3));
  g3.setAttribute('transform', 'translate(' + cx3 + ',' + (baseY + f3) + ')');
}

/* ---------- UNIFIED SINGLE-ENVIRONMENT CRUISE SHIP ROOM (NO SPLIT SCREEN!) ----------
   Used on Scene 05, Scene 06, Scene 08, Scene 13, and Scene 15 so the camera smoothly
   pans/zooms across a single continuous White-Pearl cruise ship hall!
--------------------------------------------------------------------------------------------------- */
function drawUnifiedCruiseRoomEnv(stage, theme = 'grand_atrium') {
  const { bgFar, bgMid } = stage;
  const startX = -480;
  const w = 2880;
  const wallFill = (theme === 'hospitality_lounge' || theme === 'dining_hall')
    ? 'url(#pearlWarmWallGrad)'
    : (theme === 'info_promenade')
      ? 'url(#pearlAquaWallGrad)'
      : 'url(#pearlWallGrad)';
  const floorFill = (theme === 'hospitality_lounge' || theme === 'dining_hall')
    ? 'url(#pearlWarmFloorGrad)'
    : 'url(#pearlFloorGrad)';

  // 1. Continuous Panoramic White-Pearl Wall
  R(startX, -180, w, 840, wallFill, 0, bgFar);

  // 2. Architectural columns & panoramic cruise details connecting Left -> Center -> Right
  for (let px = -120; px <= 2040; px += 270) {
    R(px, 95, 210, 390, 'url(#pearlPanelGrad)', 10, bgFar, { stroke: '#D2E0EE', 'stroke-width': 2 });
  }
  // Center decorative nautical emblem / panoramic arch connecting both stations in one room
  const centerArch = G({ transform: 'translate(960, 255)', filter: 'url(#propRimShadow)' }, bgMid);
  R(-110, -110, 220, 220, WHITE, 24, centerArch, { stroke: '#E0C068', 'stroke-width': 4 });
  drawPorthole(centerArch, 0, -10, 56, 'day');
  R(-70, 68, 140, 22, TEAL, 8, centerArch);

  if (theme === 'grand_atrium') {
    [480, 1440].forEach((chX) => {
      const ch = G({ transform: 'translate(' + chX + ', 44)', filter: 'url(#propRimShadow)' }, bgMid);
      R(-75, -6, 150, 12, '#FFD56B', 6, ch);
      PA('M -62 6 L 62 6 L 44 32 L -44 32 Z', '#FFF3B0', ch);
      PA('M -38 32 L 38 32 L 22 50 L -22 50 Z', '#5CE1E6', ch);
    });
  } else if (theme === 'info_promenade') {
    drawPorthole(bgMid, 165, 235, 42, 'day');
    drawPorthole(bgMid, 1755, 235, 42, 'day');
  } else if (theme === 'hospitality_lounge') {
    [320, 960, 1600].forEach((chX) => {
      const ch = G({ transform: 'translate(' + chX + ', 44)', filter: 'url(#propRimShadow)' }, bgMid);
      R(-65, -6, 130, 12, '#E0C068', 6, ch);
      PA('M -52 6 L 52 6 L 36 32 L -36 32 Z', '#FFF3B0', ch);
    });
  } else if (theme === 'service_hall') {
    CI(185, 185, 20, '#FFE5E5', bgMid, { stroke: CORAL, 'stroke-width': 3 });
    CI(185, 185, 9, CORAL, bgMid);
    drawPorthole(bgMid, 1745, 225, 42, 'day');
  } else if (theme === 'dining_hall') {
    [220, 1700].forEach((wx) => {
      const wg = G({ transform: 'translate(' + wx + ', 245)' }, bgMid);
      R(-85, -105, 170, 210, '#EBF4FA', 16, wg, { stroke: '#E0C068', 'stroke-width': 3.5 });
      PA('M -80 -100 L -45 -100 L -60 95 L -80 95 Z', TEAL, wg, { opacity: 0.85 });
      PA('M 80 -100 L 45 -100 L 60 95 L 80 95 Z', TEAL, wg, { opacity: 0.85 });
    });
  }

  // Wainscoting & Ceiling Cornice across the entire room
  R(startX, 510, w, 140, '#E3EDF6', 0, bgFar);
  R(startX, 506, w, 6, '#E0C068', 0, bgFar);
  R(startX, -60, w, 92, '#E3ECF5', 0, bgMid);
  R(startX, 30, w, 6, '#E0C068', 0, bgMid);

  // Continuous Grounded Perspective Floor (NO Split Line!)
  PA('M ' + startX + ' 650 L ' + (startX + w) + ' 650 L ' + (startX + w + 90) + ' 855 L ' + (startX - 90) + ' 855 Z', floorFill, bgMid);
  R(startX, 646, w, 6, TEAL, 0, bgMid, { opacity: 0.65 });
  for (let fx = -240; fx <= 2160; fx += 240) {
    LN('M 960 650 L ' + fx + ' 855', '#B0C4D8', 2, bgMid, { opacity: 0.55 });
  }
  for (let fy = 695; fy <= 835; fy += 42) {
    LN('M ' + startX + ' ' + fy + ' L ' + (startX + w) + ' ' + fy, '#B0C4D8', 2, bgMid, { opacity: 0.50 });
  }
  R(startX, 850, w, 250, 'url(#pearlSubFloorGrad)', 0, bgMid);
}

/* ENVIRONMENT 1A: PELABUHAN KEBERANGKATAN (Hue/Saturation Primary Ocean) */
function drawHarborPortEnv(stage, showGangway = true) {
  const { bgFar, bgMid, hero } = stage;
  // Keep docked cruise ship, wooden harbor pier, and ship doorway inside the SAME 1.0x coordinate space (harborLockedG in hero)
  // so when the camera pans/dollies cinematically, the ship door is 100% parented to the ship with ZERO parallax drift!
  bgMid.removeAttribute('filter');
  const harborLockedG = G({ 'data-is-char': '1' }, hero);
  stage.harborLockedG = harborLockedG;

  R(-400, -160, 2720, 740, 'url(#oceanSkyHSGrad)', 0, bgFar);
  CI(420, 240, 320, TEAL, bgFar, { opacity: 0.22 });
  // Harbor terminal building on the far left pier background
  R(-160, 265, 580, 255, '#1F3366', 12, bgFar);
  PA('M -180 270 Q 130 190 440 270 Z', TEAL, bgFar, { opacity: 0.72 });
  for (let wx = -110; wx <= 340; wx += 88) {
    R(wx, 305, 54, 110, '#9ADCE6', 6, bgFar, { opacity: 0.45 });
  }

  // Ocean water in the harbor basin behind the pier (y = 480..650)
  R(-400, 480, 2720, 200, 'hsl(194, 72%, 32%)', 0, bgFar);
  drawOceanWaves(bgFar, 520, 12, 0.8);

  // DOCKED MULTI-TIER LUXURY CRUISE SHIP (Exact same 5-tier cruise ship architecture as Scene 18 / Scene Akhir,
  // scaled monumentally 1.22x and docked directly alongside the wooden harbor pier at y = 642 so the ship & boarding portal
  // have realistic monumental proportions relative to the passengers!)
  const shipG = G({ transform: 'translate(1235, 644) scale(1.22) translate(-1235, -644)', filter: 'url(#cardShadow)' }, harborLockedG);
  stage.shipG = shipG;

  // 1. Top Radar Mast, Crossbar & Golden Beacon + Signature Teal/White/Navy Cruise Funnel (matching Scene 18)
  LN('M 1340 24 L 1340 94', WHITE, 7, shipG);
  R(1296, 46, 88, 10, '#5CE1E6', 5, shipG);
  CI(1340, 20, 11, '#FFD56B', shipG);
  CI(1340, 20, 24, '#FFD56B', shipG, { opacity: 0.30 });
  PA('M 1460 82 L 1710 82 L 1755 162 L 1425 162 Z', TEAL, shipG, { stroke: WHITE, 'stroke-width': 4 });
  R(1445, 102, 282, 16, WHITE, 4, shipG);
  R(1452, 125, 268, 12, NAVY, 3, shipG);

  // 2. Tier 4 — Sloped Navigation Bridge ("Anjungan Kemudi" with Teal Visor & Panoramic Bridge Windows, matching Scene 18)
  PA('M 830 162 L 1980 162 L 2020 242 L 755 242 Z', WHITE, shipG, { stroke: NAVY, 'stroke-width': 4 });
  R(805, 156, 1185, 10, TEAL, 5, shipG);
  for (let bx = 845; bx <= 1900; bx += 72) {
    R(bx, 180, 52, 34, '#1B3E68', 6, shipG, { stroke: '#5CE1E6', 'stroke-width': 2 });
    R(bx + 6, 186, 40, 10, '#8CE8F2', 3, shipG, { opacity: 0.65 });
  }

  // 3. Tier 3 — Upper Balcony Stateroom Deck (with Gold Cornice #FFD56B & Illuminated Stateroom Windows, matching Scene 18)
  PA('M 715 242 L 2040 242 L 2065 336 L 665 336 Z', '#F2F7FA', shipG, { stroke: TEAL, 'stroke-width': 4 });
  R(700, 238, 1345, 10, '#FFD56B', 4, shipG);
  for (let px = 745; px <= 1940; px += 78) {
    R(px, 260, 50, 36, '#1F2855', 6, shipG, { stroke: WHITE, 'stroke-width': 2 });
    R(px + 8, 267, 34, 22, Math.floor(px / 78) % 2 === 0 ? '#5CE1E6' : '#FFF3B0', 4, shipG, { opacity: 0.85 });
  }
  LN('M 685 318 L 2040 318', TEAL, 4, shipG);

  // 4. Tier 2 — Promenade Porthole Deck (with Teal/White Circular Portholes & Teal-Gold Belt Band, matching Scene 18)
  PA('M 625 336 L 2080 336 L 2100 434 L 575 434 Z', WHITE, shipG, { stroke: NAVY, 'stroke-width': 4.5 });
  for (let cx = 665; cx <= 1960; cx += 76) {
    CI(cx, 378, 16, TEAL, shipG, { stroke: WHITE, 'stroke-width': 3 });
    CI(cx, 378, 8, '#FFF3B0', shipG, { opacity: 0.85 });
  }
  R(590, 412, 1495, 22, TEAL, 6, shipG);
  LN('M 595 412 L 2080 412', '#FFD56B', 4, shipG);

  // 5. Tier 1 — Main Cabin & Boarding Deck (Pearl-White Hull Superstructure where the ship doorway is mounted, matching Scene 18)
  PA('M 545 434 L 2120 434 L 2140 526 L 490 526 Z', 'url(#pearlWallGrad)', shipG, { stroke: NAVY, 'stroke-width': 4.5 });
  [615, 715, 815, 915, 1015, 1115, 1420, 1525, 1630, 1735, 1840].forEach((hx) => {
    CI(hx, 480, 19, '#1F2855', shipG, { stroke: TEAL, 'stroke-width': 3.5 });
    CI(hx, 480, 10, '#5CE1E6', shipG, { opacity: 0.78 });
  });
  // Signature diagonal structural struts from Scene 18
  LN('M 830 166 L 545 522', '#8CA6D6', 4, shipG, { opacity: 0.75 });
  LN('M 1860 166 L 2060 522', '#8CA6D6', 4, shipG, { opacity: 0.75 });

  // 6. Lower Hull — Flared Deep Indigo Navy Cruise Hull Docked Directly Against the Wooden Pier Edge (y = 526..644)
  PA('M 450 526 L 2140 526 L 2160 644 L 555 644 Z', WHITE, shipG, { stroke: NAVY, 'stroke-width': 4.5 });
  PA('M 472 552 L 2145 552 L 2160 644 L 555 644 Z', NAVY, shipG);
  // Teal & Gold Shear / Waterline Stripe along the Navy Hull (matching Scene 18)
  PA('M 464 544 L 2142 544', 'none', shipG, { stroke: TEAL, 'stroke-width': 11 });
  PA('M 460 538 L 2142 538', 'none', shipG, { stroke: '#FFD56B', 'stroke-width': 3.5 });
  // Flared Bow Stem Line & Anchor Hawsepipe on the Left Bow
  LN('M 450 526 L 555 644', '#5CE1E6', 5, shipG);
  // Gold-rimmed Lower Hull Portholes (matching Scene 18)
  for (let hx = 620; hx <= 1940; hx += 120) {
    CI(hx, 596, 14, '#131D44', shipG, { stroke: '#FFD56B', 'stroke-width': 3.5 });
    CI(hx, 596, 7, '#5CE1E6', shipG, { opacity: 0.75 });
  }

  // WARM WOODEN HARBOR PIER / DERMAGA LANTAI KAYU (Flush against the docked cruise ship at y = 640!)
  const pierG = G({}, harborLockedG);
  // 1. Main Wooden Plank Deck Surface (y = 650..860) in warm teak/mahogany wood tones
  PA('M -320 650 L 2240 650 L 2360 860 L -440 860 Z', '#B6804C', pierG);
  // Alternating warm wood plank bands for depth & natural timber texture
  [
    { y1: 650, y2: 678, col: '#C48E58' },
    { y1: 678, y2: 710, col: '#AE7844' },
    { y1: 710, y2: 746, col: '#BC8650' },
    { y1: 746, y2: 786, col: '#A56F3C' },
    { y1: 786, y2: 830, col: '#B57F4A' },
    { y1: 830, y2: 860, col: '#9B6534' }
  ].forEach((pl) => {
    PA('M -360 ' + pl.y1 + ' L 2280 ' + pl.y1 + ' L 2310 ' + pl.y2 + ' L -390 ' + pl.y2 + ' Z', pl.col, pierG);
    LN('M -380 ' + pl.y2 + ' L 2300 ' + pl.y2, '#6A421D', 2.8, pierG, { opacity: 0.85 });
    LN('M -380 ' + (pl.y1 + 3) + ' L 2300 ' + (pl.y1 + 3), '#D8A974', 1.8, pierG, { opacity: 0.65 });
  });

  // Perspective cross-plank joints & brass deck bolts across the wooden pier
  for (let px = -240; px <= 2160; px += 180) {
    const xBot = px + (px - 960) * 0.14;
    LN('M ' + px + ' 650 L ' + xBot.toFixed(1) + ' 860', '#6A421D', 2.2, pierG, { opacity: 0.55 });
    for (const py of [664, 694, 728, 766, 808, 845]) {
      const bx = px + (px - 960) * ((py - 650) / 210) * 0.14;
      CI(bx - 8, py, 2.2, '#543314', pierG, { opacity: 0.75 });
      CI(bx + 8, py, 2.2, '#543314', pierG, { opacity: 0.75 });
    }
  }

  // 2. Raised Timber Curb Beam at the Dock Edge (y = 638..652) + Heavy Duty Dock Fenders where the Ship Hull meets the Pier
  R(-320, 638, 2560, 14, '#D9A76C', 4, pierG, { stroke: '#5C3816', 'stroke-width': 2.5 });
  LN('M -320 642 L 2240 642', '#FFE3B3', 2.5, pierG, { opacity: 0.8 });
  [680, 960, 1480, 1760].forEach((fx) => {
    R(fx - 26, 632, 52, 20, '#141E3C', 6, pierG, { stroke: '#FFD56B', 'stroke-width': 2 });
  });

  // 3. Lower Wooden Pier Fascia & Vertical Timber Pilings (y = 856..1100)
  R(-360, 856, 2640, 244, '#6E4520', 0, pierG);
  R(-360, 856, 2640, 16, '#8C5A2B', 0, pierG, { stroke: '#4A2C11', 'stroke-width': 2 });
  for (let tx = -180; tx <= 2100; tx += 220) {
    R(tx - 18, 860, 36, 220, '#543314', 4, pierG, { stroke: '#3D240C', 'stroke-width': 2 });
    LN('M ' + (tx - 10) + ' 864 L ' + (tx - 10) + ' 1070', '#7D5127', 3, pierG, { opacity: 0.65 });
  }

  // Mooring Bollards & Tight Mooring Lines securing the Docked Cruise Ship to the Wooden Pier
  [180, 1740].forEach((bx) => {
    const bol = G({ transform: 'translate(' + bx + ', 655)' }, harborLockedG);
    R(-28, 0, 56, 16, SLATE, 4, bol);
    R(-18, -28, 36, 30, NAVY, 6, bol, { stroke: WHITE, 'stroke-width': 2.5 });
    R(-24, -34, 48, 10, TEAL, 4, bol);
  });
  LN('M 180 632 Q 350 605 515 555', '#D6EDF5', 5, harborLockedG, { opacity: 0.8, 'stroke-dasharray': '12 6' });
  LN('M 1740 632 Q 1830 605 1920 560', '#D6EDF5', 5, harborLockedG, { opacity: 0.8, 'stroke-dasharray': '12 6' });

  if (showGangway) {
    const gw = G({ transform: 'translate(760, 585)' }, harborLockedG);
    PA('M -140 105 L 120 -45 L 160 -20 L -100 130 Z', '#E4ECF2', gw, { stroke: NAVY, 'stroke-width': 3.5 });
    LN('M -135 65 L 125 -85', TEAL, 6, gw);
    LN('M -95 90 L 165 -60', NAVY, 6, gw);
    for (let s = 0; s <= 5; s++) {
      const u = s / 5;
      const sx = -130 + u * 245, sy = 100 - u * 145;
      LN('M ' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' L ' + sx.toFixed(1) + ' ' + (sy - 38).toFixed(1), WHITE, 3.5, gw);
    }
  }
}

/* ENVIRONMENT 1B: FRONT BOW-ON SYMMETRIC ANGLE (Hue/Saturation Primary Ocean) */
function drawFrontBowAngleEnv(stage) {
  const { bgFar, bgMid } = stage;
  R(-400, -160, 2720, 740, 'url(#oceanSkyHSGrad)', 0, bgFar);
  CI(960, 240, 420, '#5CE1E6', bgFar, { opacity: 0.22 });
  R(-400, 470, 2720, 260, 'hsl(194, 72%, 32%)', 0, bgFar);
  drawOceanWaves(bgFar, 515, 14, 0.4);

  const bowG = G({ transform: 'translate(960, 475)', filter: 'url(#cardShadow)' }, bgMid);
  R(-28, -415, 56, 70, TEAL, 10, bowG, { stroke: WHITE, 'stroke-width': 3 });
  LN('M 0 -415 L 0 -465', WHITE, 6, bowG);
  CI(0, -468, 10, '#FFD56B', bowG);
  PA('M -340 -265 L 340 -265 L 395 -195 L -395 -195 Z', WHITE, bowG, { stroke: NAVY, 'stroke-width': 3.5 });
  PA('M -440 -195 L 440 -195 L 410 -125 L -410 -125 Z', '#E8F4F8', bowG, { stroke: TEAL, 'stroke-width': 4 });
  for (let wx = -340; wx <= 300; wx += 64) {
    R(wx, -180, 46, 36, '#1B3E68', 6, bowG, { stroke: '#5CE1E6', 'stroke-width': 2 });
  }
  PA('M -460 -125 L 460 -125 L 265 145 L 0 185 L -265 145 Z', NAVY, bowG, { stroke: WHITE, 'stroke-width': 5 });
  PA('M -435 -68 L 435 -68 L 410 -36 L -410 -36 Z', TEAL, bowG);
  LN('M 0 -125 L 0 185', '#5CE1E6', 5, bowG);
  CI(-115, 18, 22, '#131D44', bowG, { stroke: '#FFD56B', 'stroke-width': 4 });
  CI(115, 18, 22, '#131D44', bowG, { stroke: '#FFD56B', 'stroke-width': 4 });

  PA('M -360 645 L 2280 645 L 2420 855 L -500 855 Z', '#1D2958', bgMid);
  for (let px = -160; px <= 2080; px += 280) {
    LN('M 960 475 L ' + px + ' 855', '#2A3C7A', 2.5, bgMid, { opacity: 0.45 });
  }
  R(-360, 640, 2640, 10, '#FFD56B', 0, bgMid, { opacity: 0.85 });
  R(-360, 850, 2640, 250, '#141A38', 0, bgMid);
}

/* ENVIRONMENT 3: ANJUNGAN KEMUDI KAPAL — INDOOR WHITE PEARL GRADIENT + SOFT SHADOW */
function drawBoardroomEnv(stage) {
  const { bgFar, bgMid } = stage;
  R(-400, -120, 2720, 920, 'url(#pearlWallGrad)', 0, bgFar);
  R(140, 58, 1640, 560, 'url(#oceanSkyHSGrad)', 22, bgFar, { stroke: NAVY, 'stroke-width': 5 });
  CI(960, 270, 220, '#5CE1E6', bgFar, { opacity: 0.22 });
  LN('M 150 385 L 1770 385', '#8CECF0', 3, bgFar, { opacity: 0.65 });
  for (let gx = 280; gx <= 1640; gx += 170) {
    LN('M 960 385 L ' + gx + ' 612', '#5CE1E6', 2, bgFar, { opacity: 0.35 });
  }
  PA('M 680 610 L 960 445 L 1240 610 Z', WHITE, bgFar, { stroke: TEAL, 'stroke-width': 4 });
  PA('M 740 610 L 960 480 L 1180 610 Z', '#1F2855', bgFar);
  LN('M 960 445 L 960 385', WHITE, 5, bgFar);
  CI(960, 382, 8, '#5CE1E6', bgFar);
  LN('M 540 58 L 490 618', '#D8E4F0', 16, bgFar);
  LN('M 960 58 L 960 618', '#D8E4F0', 14, bgFar);
  LN('M 1380 58 L 1430 618', '#D8E4F0', 16, bgFar);

  PA('M -300 -60 L 2220 -60 L 2140 52 L -220 52 Z', '#E2EBF4', bgMid);
  R(-240, 48, 2400, 6, TEAL, 0, bgMid, { opacity: 0.85 });
  PA('M -300 645 L 2220 645 L 2360 855 L -440 855 Z', 'url(#pearlFloorGrad)', bgMid);
  R(-300, 640, 2520, 8, TEAL, 0, bgMid);
  R(-360, 850, 2640, 250, 'url(#pearlSubFloorGrad)', 0, bgMid);
}

/* ============================================================================
   SCENE 01 (00:00 - 00:09.2): VISUAL HOOK — FULL FRAME KE 3-WAY SPLIT-SCREEN
   - Mulai dari FULL FRAME (01 · Pengingat Tagihan di tengah layar x=960)
   - t = 2.95s ("menawarkan upgrade layanan"): tersplit menjadi 2 layar
   - t = 5.35s ("atau memberi notifikasi saat terjadi gangguan"): tersplit menjadi 3 layar
   - Karakter selain karakter utama (Raka & Nadia) memiliki perbedaan visual signifikan:
     * Screen 1 (01 · Pengingat Tagihan): Pria Muda Tech Enthusiast (hoodie tech biru kobalt + tudung & tali hoodie, kaos dalam cyan, headphone wireless di leher, kacamata bulat modern, rambut cokelat espresso spiky, celana chino khaki, sneakers sporty, memegang smartphone).
     * Screen 2 (02 · Upgrade Layanan): Perempuan Ibu Rumah Tangga (cardigan terracotta hangat di atas blus krem berkerah renda, kalung & bros mutiara, rok panjang A-line krem-terracotta, rambut cokelat chestnut bersanggul/cepol dengan bando & anting mutiara, membawa tas jinjing/belanja).
     * Screen 3 (03 · Notifikasi Proaktif): Pria Kantoran Bos (jas eksekutif double-breasted charcoal gelap berkerah lapel lebar, kemeja putih, dasi merah maroon + klip emas, pocket square emas, celana formal charcoal, sepatu pantofel kulit, rambut klimis belah samping dengan uban pelipis, kumis rapi, kacamata kotak emas, membawa tas koper kulit bos).
============================================================================ */
function mkScene01PersonaCustomer(parent, x, y, sc, persona, facing) {
  const isFemale = persona === 'housewife';
  const baseRole = isFemale ? 'nadia' : 'raka';
  const ch = mkChar(parent, x, y, sc, baseRole, facing, 'idle', 'happy');
  if (!ch || !ch.root) return ch;

  const rootEl = ch.root.el;
  const torsoEl = ch.torso ? ch.torso.el : null;
  const headTurnG = ch.head && ch.head.el ? ch.head.el.firstChild : null;

  // Palette per persona
  let topMain = '#3B5BDB', topShade = '#2840A6';
  let pantsFront = '#E2D0BA', pantsRear = '#CDB9A0', shoeCol = '#2840A6';
  let hairDark = '#382218', hairMain = '#4E3224';

  if (persona === 'housewife') {
    topMain = '#D96B56';
    topShade = '#BF5440';
    pantsFront = '#F3E3D0';
    pantsRear = '#E5D2BC';
    shoeCol = '#6E3B2E';
    hairDark = '#422217';
    hairMain = '#5A3122';
  } else if (persona === 'office_boss') {
    topMain = '#2B3245';
    topShade = '#1E2332';
    pantsFront = '#454E63';
    pantsRear = '#343B4D';
    shoeCol = '#2B1A12';
    hairDark = '#181B24';
    hairMain = '#242938';
  }

  // 1. Recolor Torso, BOTH Arms (all <path> & <circle> elements in Larm & Rarm), Pants, and Shoes seamlessly (ZERO stroke!)
  rootEl.querySelectorAll('path, rect, circle').forEach((el) => {
    if (ch.head && ch.head.el && ch.head.el.contains(el)) return;
    const f = (el.getAttribute('fill') || '').toUpperCase();
    const d = el.getAttribute('d') || '';
    if (f === '#2796A3' || f === '#1F2855') {
      if (d.includes('-18') && d.includes('30')) {
        // Shoe path
        el.setAttribute('fill', shoeCol);
      } else {
        el.setAttribute('fill', topMain);
      }
    } else if (f === '#1E7A85' || f === '#151C3E' || f === '#165E68') {
      el.setAttribute('fill', topShade);
    } else if (f === '#FDFEFE' && (d.includes('88') || d.includes('86') || (el.tagName.toLowerCase() === 'circle' && parseFloat(el.getAttribute('r') || '0') > 20))) {
      el.setAttribute('fill', pantsFront);
    } else if (f === '#E2E7EC') {
      el.setAttribute('fill', pantsRear);
    }
  });

  // Ensure both Larm and Rarm have 100% consistent sleeve colors & zero strokes
  [ch.Rarm, ch.Larm].forEach((armPart, idx) => {
    if (armPart && armPart.el) {
      const armCol = idx === 0 ? topShade : topMain;
      armPart.el.querySelectorAll('path, circle').forEach((p) => {
        if (armPart === ch.Rarm && ch.Rhand && ch.Rhand.el && ch.Rhand.el.contains(p)) return;
        if (armPart === ch.Larm && ch.Lhand && ch.Lhand.el && ch.Lhand.el.contains(p)) return;
        p.setAttribute('fill', armCol);
        p.removeAttribute('stroke');
        p.removeAttribute('stroke-width');
      });
    }
  });

  // 2. Customize Hair Color & Head Silhouette by Inline-Cloning the Head Templates
  if (ch.faces) {
    ['normal', 'happy'].forEach((exprKey) => {
      const tplId = 'tpl-' + (isFemale ? 'girl' : 'boy') + '-' + exprKey;
      const tplNode = document.getElementById(tplId);
      const faceG = ch.faces[exprKey];
      if (tplNode && faceG) {
        while (faceG.firstChild) faceG.removeChild(faceG.firstChild);
        const clonedTpl = tplNode.cloneNode(true);
        clonedTpl.removeAttribute('id');
        const innerG = clonedTpl.querySelector('g');
        if (innerG) {
          Array.from(innerG.children).forEach((child, idx) => {
            if (child.tagName && child.tagName.toLowerCase() === 'path') {
              child.removeAttribute('class');
              if (isFemale && idx === 0) {
                // Hide Nadia's wide flat-bottomed A-line bob on the Housewife character so her hair silhouette is completely distinct!
                child.setAttribute('display', 'none');
              } else {
                child.setAttribute('fill', idx === 0 ? hairDark : hairMain);
                child.setAttribute('stroke', 'none');
              }
            }
          });
        }
        faceG.appendChild(clonedTpl);
      }
    });
  }

  // Insert custom back-of-head hair bun / updo BEFORE ch.head.el's firstChild or inside headTurnG behind the face for the Housewife
  if (headTurnG) {
    if (persona === 'tech_youth') {
      // Youthful Spiky / Tousled Hair Tuft at top-front crown + side locks in Espresso Brown
      PA('M -28 -172 C -22 -208 2 -214 14 -184 C 26 -208 50 -200 36 -168 Z', hairMain, headTurnG);
      PA('M -48 -160 C -54 -188 -32 -196 -16 -174 Z', hairDark, headTurnG);
      // Modern Round Cyan-Silver Tech Glasses
      CI(-25.5, -54, 15.5, 'rgba(92, 225, 230, 0.22)', headTurnG, { stroke: '#2796A3', 'stroke-width': 3.2 });
      CI(25.5, -54, 15.5, 'rgba(92, 225, 230, 0.22)', headTurnG, { stroke: '#2796A3', 'stroke-width': 3.2 });
      PA('M -10 -55 Q 0 -60 10 -55', 'none', headTurnG, { stroke: '#2796A3', 'stroke-width': 3.0 });
      LN('M -41 -55 L -53 -58', '#2796A3', 2.6, headTurnG);
      LN('M 41 -55 L 53 -58', '#2796A3', 2.6, headTurnG);
    } else if (persona === 'housewife') {
      // Insert Rounded Updo & Prominent Sanggul/Cepol Rambut BEHIND the face inside headTurnG
      const backHairG = G({}, headTurnG);
      if (headTurnG.firstChild && headTurnG.firstChild !== backHairG) {
        headTurnG.insertBefore(backHairG, headTurnG.firstChild);
      }
      // Prominent Top-Back Homemaker Hair Bun (Sanggul/Cepol) + Soft Tucked Side Hair (NO Nadia Bob!)
      CI(20, -172, 38, hairDark, backHairG);
      CI(20, -172, 29, hairMain, backHairG);
      PA('M -4 -152 Q 20 -138 44 -152', 'none', backHairG, { stroke: '#FFD56B', 'stroke-width': 6, 'stroke-linecap': 'round' });
      CI(20, -146, 6, '#FFFDF9', backHairG, { stroke: '#E0C068', 'stroke-width': 2 });
      CI(0, -104, 78, hairDark, backHairG);
      EL(-66, -72, 18, 30, hairMain, backHairG);
      EL(66, -72, 18, 30, hairMain, backHairG);

      // Front Hair Accessories: Warm Coral-Gold Headband (Bando Ibu Rumah Tangga) + Pearl Drop Earrings + Rosy Cheeks
      PA('M -74 -118 C -50 -168 50 -168 74 -118', 'none', headTurnG, { stroke: '#F4A261', 'stroke-width': 8, 'stroke-linecap': 'round' });
      PA('M -70 -120 C -48 -164 48 -164 70 -120', 'none', headTurnG, { stroke: '#FFD56B', 'stroke-width': 3, 'stroke-linecap': 'round' });
      CI(-67, -46, 7.5, '#FFFDF9', headTurnG, { stroke: '#E0C068', 'stroke-width': 2.4 });
      CI(67, -46, 7.5, '#FFFDF9', headTurnG, { stroke: '#E0C068', 'stroke-width': 2.4 });
      EL(-38, -36, 10, 6, '#FF8A80', headTurnG, { opacity: 0.40 });
      EL(38, -36, 10, 6, '#FF8A80', headTurnG, { opacity: 0.40 });
    } else if (persona === 'office_boss') {
      // Sleek Executive Side-Part Hair Comb-Over + Silver-Grey Temple Streaks + Neat Boss Moustache + Gold Rectangular Glasses
      PA('M -52 -156 C -20 -182 36 -180 68 -144 C 42 -156 -12 -154 -52 -156 Z', '#141720', headTurnG);
      // Silver-grey executive temple streaks
      PA('M -68 -88 C -64 -72 -62 -58 -58 -48', 'none', headTurnG, { stroke: '#A8B6C8', 'stroke-width': 5.5, 'stroke-linecap': 'round' });
      PA('M 68 -88 C 64 -72 62 -58 58 -48', 'none', headTurnG, { stroke: '#A8B6C8', 'stroke-width': 5.5, 'stroke-linecap': 'round' });
      // Neat Executive Moustache
      PA('M -20 -33 Q 0 -43 20 -33 Q 11 -25 0 -31 Q -11 -25 -20 -33 Z', '#181B24', headTurnG);
      // Gold-Rimmed Rectangular Executive Glasses
      R(-42, -64, 31, 18, 'rgba(255,255,255,0.18)', 4, headTurnG, { stroke: '#D9A74A', 'stroke-width': 3.5 });
      R(11, -64, 31, 18, 'rgba(255,255,255,0.18)', 4, headTurnG, { stroke: '#D9A74A', 'stroke-width': 3.5 });
      LN('M -11 -56 L 11 -56', '#D9A74A', 3.0, headTurnG);
      LN('M -42 -56 L -54 -59', '#D9A74A', 2.8, headTurnG);
      LN('M 42 -56 L 54 -59', '#D9A74A', 2.8, headTurnG);
    }
  }

  // 3. Add Persona-Specific Wardrobe Layers onto torsoEl (inserted BEFORE ch.Larm.el so the front arm stays in front!)
  if (torsoEl) {
    const outfitG = G({}, torsoEl);
    if (ch.Larm && ch.Larm.el && ch.Larm.el.parentNode === torsoEl) {
      torsoEl.insertBefore(outfitG, ch.Larm.el);
    }

    if (persona === 'tech_youth') {
      // Sneaker soles & sporty stripes on Lfoot & Rfoot
      [ch.Lfoot, ch.Rfoot].forEach((ft) => {
        if (ft && ft.el) {
          PA('M -34 10 L 34 10 C 34 24 -34 24 -34 10 Z', WHITE, ft.el);
          LN('M -18 -2 L 16 6', '#5CE1E6', 4.5, ft.el, { 'stroke-linecap': 'round' });
        }
      });
      // Ribbed hoodie hem & kangaroo pocket
      R(-72, 0, 144, 12, '#223585', 6, outfitG);
      PA('M -44 -36 L 44 -36 L 54 2 L -54 2 Z', '#2840A6', outfitG, { stroke: '#5CE1E6', 'stroke-width': 1.8 });
      // Tech Chest Badge (< / >)
      R(-28, -86, 56, 30, '#1B2A66', 9, outfitG, { stroke: '#5CE1E6', 'stroke-width': 2.2 });
      PA('M -13 -76 L -20 -71 L -13 -66 M 13 -76 L 20 -71 L 13 -66', 'none', outfitG, { stroke: '#5CE1E6', 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      LN('M 4 -78 L -4 -64', '#FFD56B', 2.6, outfitG, { 'stroke-linecap': 'round' });
      // Inner Cyan Tech Tee + Hoodie Collar + White Hoodie Drawstrings
      PA('M -22 -144 L 0 -106 L 22 -144 Z', '#5CE1E6', outfitG);
      PA('M -44 -144 Q 0 -116 44 -144 Q 50 -128 32 -120 Q 0 -106 -32 -120 Q -50 -128 -44 -144 Z', '#253B94', outfitG);
      LN('M -12 -126 L -12 -82', WHITE, 4.0, outfitG, { 'stroke-linecap': 'round' });
      LN('M 12 -126 L 12 -82', WHITE, 4.0, outfitG, { 'stroke-linecap': 'round' });
      CI(-12, -80, 3.8, '#FFD56B', outfitG);
      CI(12, -80, 3.8, '#FFD56B', outfitG);
      // Wireless Over-Ear Headphones around Neck
      PA('M -34 -136 Q 0 -110 34 -136', 'none', outfitG, { stroke: '#141D42', 'stroke-width': 7, 'stroke-linecap': 'round' });
      EL(-25, -120, 12, 15, '#141D42', outfitG, { stroke: '#5CE1E6', 'stroke-width': 3 });
      EL(25, -120, 12, 15, '#141D42', outfitG, { stroke: '#5CE1E6', 'stroke-width': 3 });

      // Smartphone held in his front left hand (inserted behind handFlip so fingers wrap naturally in front with ZERO stroke!)
      if (ch.Lhand && ch.Lhand.el) {
        const hEl = ch.Lhand.el;
        if (ch.Lhand.rig) {
          if (ch.Lhand.rig.thumbG) ch.Lhand.rig.thumbG.setAttribute('display', 'none');
          (ch.Lhand.rig.fingers || []).forEach((f) => { if (f.g) f.g.setAttribute('display', 'none'); });
        }
        const phoneG = G({ transform: 'translate(-5, 14) rotate(-64)' }, hEl);
        R(-22, -40, 44, 78, '#141D42', 10, phoneG, { stroke: '#5CE1E6', 'stroke-width': 3 });
        R(-17, -31, 34, 60, '#5CE1E6', 6, phoneG);
        CI(0, -2, 11, '#25D366', phoneG, { stroke: WHITE, 'stroke-width': 2.2 });
        PA('M -4 -3 L -1 1 L 5 -5', 'none', phoneG, { stroke: WHITE, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
        // Curled thumb & 4 fingertips gripping the outer bezels so the phone sits cleanly ABOVE the right-hand palm layer
        R(15, -6, 12, 8.5, WHITE, 4.2, phoneG, { transform: 'rotate(-18 21 -2)' });
        [-19, -8, 3, 14].forEach((fy) => R(-26, fy, 9, 6.8, WHITE, 3.4, phoneG));
      }
    } else if (persona === 'housewife') {
      // 1. Long Modest A-Line Skirt (Rok Panjang Ibu Rumah Tangga) covering from waist (y=-2) down to ankles (y=136)
      PA('M -68 -2 L 68 -2 L 84 134 C 40 146 -40 146 -84 134 Z', '#F3E3D0', outfitG);
      // Decorative Terracotta & Gold Bottom Skirt Border + Soft Pleat Lines
      PA('M -82 118 C -38 130 38 130 82 118 L 84 134 C 40 146 -40 146 -84 134 Z', '#D96B56', outfitG);
      PA('M -81 117 C -38 129 38 129 81 117', 'none', outfitG, { stroke: '#FFD56B', 'stroke-width': 3.2 });
      LN('M -28 8 L -38 128', '#DECAB2', 2.6, outfitG);
      LN('M 0 10 L 0 132', '#DECAB2', 2.6, outfitG);
      LN('M 28 8 L 38 128', '#DECAB2', 2.6, outfitG);

      // 2. Open Front Terracotta Cardigan over Warm Cream Inner Blouse (#FFF7EB)
      PA('M -25 -144 L 25 -144 L 31 10 L -31 10 Z', '#FFF7EB', outfitG);
      PA('M -74 6 C -34 15 34 15 74 6', 'none', outfitG, { stroke: '#BF5440', 'stroke-width': 5, 'stroke-linecap': 'round' });
      LN('M -25 -142 L -31 10', '#BF5440', 3.5, outfitG);
      LN('M 25 -142 L 31 10', '#BF5440', 3.5, outfitG);
      // Cardigan Gold Buttons
      CI(-36, -92, 4.5, '#FFD56B', outfitG);
      CI(-38, -58, 4.5, '#FFD56B', outfitG);
      CI(-40, -24, 4.5, '#FFD56B', outfitG);
      // Scalloped Peter-Pan Collar + Pearl Necklace + Gold-Pearl Brooch
      PA('M -28 -142 Q -14 -122 0 -132 Q 14 -122 28 -142', '#FFFDF9', outfitG, { stroke: '#E0C068', 'stroke-width': 2.2 });
      [-18, -11, -4, 4, 11, 18].forEach((px, idx) => {
        const py = -120 + Math.cos((idx - 2.5) * 0.45) * 5;
        CI(px, py, 3.6, '#FFFDF9', outfitG, { stroke: '#D9A74A', 'stroke-width': 1.2 });
      });
      CI(0, -104, 8, '#FFD56B', outfitG, { stroke: '#FFFDF9', 'stroke-width': 2.5 });
      CI(0, -104, 3.5, '#D96B56', outfitG);

      // 3. Woven Household / Shopping Handbag (Tas Jinjing Ibu Rumah Tangga) on her forearm
      if (ch.Rfore && ch.Rfore.el) {
        const bagG = G({ transform: 'translate(8, 38)' }, ch.Rfore.el);
        // Curved leather bag handles looping over wrist
        PA('M -14 0 C -14 -24 14 -24 14 0', 'none', bagG, { stroke: '#7A4428', 'stroke-width': 5, 'stroke-linecap': 'round' });
        // Woven Rattan / Warm Camel Tote Bag Body
        PA('M -26 -2 L 26 -2 L 32 42 C 32 48 26 52 20 52 L -20 52 C -26 52 -32 48 -32 42 Z', '#E6B87D', bagG, { stroke: '#7A4428', 'stroke-width': 2.8 });
        PA('M -26 -2 L 26 -2 L 28 10 L -28 10 Z', '#D96B56', bagG);
        LN('M -18 22 L 18 22 M -20 34 L 20 34', '#C69456', 2.2, bagG);
        CI(0, 10, 5.5, '#FFD56B', bagG, { stroke: '#7A4428', 'stroke-width': 1.8 });
      }
    } else if (persona === 'office_boss') {
      // Crisp White Dress Shirt V-Zone + Crimson-Red Power Tie + Gold Tie Clip
      PA('M -24 -144 L 0 -78 L 24 -144 Z', WHITE, outfitG);
      PA('M -6 -134 L 6 -134 L 9 -84 L 0 -70 L -9 -84 Z', '#D63A46', outfitG);
      R(-7, -104, 14, 4.5, '#FFD56B', 2, outfitG);
      // Wide Notched Executive Suit Lapels
      PA('M -24 -144 L -42 -114 L -28 -106 L -35 -92 L 0 -74 Z', '#1E2332', outfitG, { stroke: '#4A5570', 'stroke-width': 2.2, 'stroke-linejoin': 'round' });
      PA('M 24 -144 L 42 -114 L 28 -106 L 35 -92 L 0 -74 Z', '#1E2332', outfitG, { stroke: '#4A5570', 'stroke-width': 2.2, 'stroke-linejoin': 'round' });
      // Gold Pocket Square in Breast Pocket + Gold Lapel Pin + 4 Double-Breasted Gold Suit Buttons
      PA('M 18 -96 L 28 -110 L 38 -96 Z', '#FFD56B', outfitG);
      R(14, -96, 28, 7, '#161A26', 2, outfitG);
      CI(-30, -112, 4.5, '#FFD56B', outfitG);
      CI(-16, -52, 4.5, '#FFD56B', outfitG);
      CI(16, -52, 4.5, '#FFD56B', outfitG);
      CI(-16, -22, 4.5, '#FFD56B', outfitG);
      CI(16, -22, 4.5, '#FFD56B', outfitG);
      LN('M 0 -74 L 0 12', '#161A26', 2.8, outfitG);

      // Luxury Leather Executive Briefcase held in his outer left hand (inserted behind handFlip so fingers grip cleanly!)
      if (ch.Lhand && ch.Lhand.el) {
        const hEl = ch.Lhand.el;
        const caseG = G({ transform: 'translate(0, 22) rotate(-18)' }, hEl);
        if (hEl.firstChild && hEl.firstChild !== caseG) {
          hEl.insertBefore(caseG, hEl.firstChild);
        }
        PA('M -14 -12 C -14 -26 14 -26 14 -12', 'none', caseG, { stroke: '#3D1E10', 'stroke-width': 5.5, 'stroke-linecap': 'round' });
        R(-38, -12, 76, 52, '#6E3D26', 8, caseG, { stroke: '#3D1E10', 'stroke-width': 3 });
        PA('M -38 -12 L 38 -12 L 34 8 L -34 8 Z', '#854B30', caseG, { stroke: '#3D1E10', 'stroke-width': 2.2 });
        R(-22, 4, 8, 10, '#FFD56B', 2, caseG, { stroke: '#3D1E10', 'stroke-width': 1.5 });
        R(14, 4, 8, 10, '#FFD56B', 2, caseG, { stroke: '#3D1E10', 'stroke-width': 1.5 });
      }
    }
  }

  return ch;
}

/* ============================================================================
   TC-271 L3 KB1 LU1 — TAHAP 2 & 3 B-ROLL SCENES (17 SCENES: B01 .. B16 + B03B)
   1:1 REAL-TIME WORD-LEVEL VO SYNC EDITION (1.00s Engine = 1.00s Real Video/VO!)
   - Setiap slot menggunakan lebar 15.0 detik (slotBase = slotIdx * 15.0, DUR = 260.0)
     sehingga TIDAK ADA time-stretching: 1 detik di kode = 1 detik nyata pada VO!
   - Seluruh aset muncul SATU PER SATU (revealOneByOne) tepat pada detik kata
     diucapkan narator di dalam transkrip Whisper (VO_1.json, VO_2.json, VO_3.json).
   - 100% Bebas Skew (scale(U) seragam), Kamera Stabil (KEYS + camNull + Linear Spatial),
     Tipografi Proporsional (bebas tight kerning / touching, shadow halus).
============================================================================ */

const TEAL_LIGHT  = '#5CE1E6';
const TEAL_PALE   = '#E6F5F8';
const NAVY_DEEP   = '#141B3D';
const NAVY_SOFT   = '#2B376E';
const SLATE_LIGHT = '#DCE3EA';
const SLATE_BG    = '#F2F5F8';
const GOLD_ACCENT = '#FFD56B';
const CORAL_ALERT = '#FF6B7A';

function easeOutCubic(x) {
  const c = clamp01(x);
  return 1 - Math.pow(1 - c, 3);
}

function easeOutBack(x) {
  const c = clamp01(x);
  const c1 = 1.55;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

/* ============================================================================
   ONE-BY-ONE SEQUENTIAL ASSET REVEAL ENGINE (100% UNIFORM SCALE, ZERO SKEW)
============================================================================ */
function revealOneByOne(groupEl, t, tStart, spanSec = 1.10, itemDur = 0.44) {
  if (!groupEl) return;
  if (!groupEl.__oboInit) {
    groupEl.__oboInit = true;
    const kids = Array.from(groupEl.children || []).filter(
      (ch) => ch.getAttribute('data-is-char') !== '1' && ch.tagName.toLowerCase() !== 'defs'
    );
    const n = kids.length;
    kids.forEach((ch, idx) => {
      ch.__baseTf = ch.getAttribute('transform') || '';
      ch.__baseOp = parseFloat(ch.getAttribute('opacity') || '1');
      ch.__delay = n > 1 ? (idx / Math.max(1, n - 1)) * spanSec : 0;
      ch.__bb = null;
      const pillNode = ch.getAttribute('data-asset') === 'pill'
        ? ch
        : (ch.querySelector ? ch.querySelector('[data-asset="pill"]') : null);
      if (pillNode && pillNode.__pillItem) {
        pillNode.__pillItem.props.startTime = tStart + ch.__delay + 0.04;
      }
    });
    groupEl.__oboKids = kids;
  }
  const kids = groupEl.__oboKids || [];
  for (let i = 0; i < kids.length; i++) {
    const ch = kids[i];
    const dt = t - (tStart + ch.__delay);
    if (dt <= 0) {
      ch.setAttribute('opacity', '0');
      continue;
    }
    const op = clamp01(dt / 0.24) * ch.__baseOp;
    ch.setAttribute('opacity', op.toFixed(3));
    if (ch.getAttribute('data-asset') === 'pill' || ch.getAttribute('data-self-tf') === '1') continue;

    if (dt >= itemDur * 1.25) {
      if (ch.__baseTf) ch.setAttribute('transform', ch.__baseTf);
      else if (ch.hasAttribute('transform')) ch.removeAttribute('transform');
      continue;
    }
    if (!ch.__bb) {
      try {
        const b = ch.getBBox();
        if (b && (b.width > 0.5 || b.height > 0.5)) {
          ch.__bb = { cx: b.x + b.width / 2, cy: b.y + b.height / 2 };
        }
      } catch (e) {}
    }
    const u = easeOutBack(clamp01(dt / itemDur));
    const liftY = ((1 - u) * 20).toFixed(1);
    const sc = (0.84 + 0.16 * u).toFixed(4);
    const cx = ch.__bb ? ch.__bb.cx.toFixed(1) : '0';
    const cy = ch.__bb ? ch.__bb.cy.toFixed(1) : '0';
    const animTf =
      'translate(0,' + liftY + ') translate(' + cx + ',' + cy + ') scale(' + sc + ') translate(' + (-parseFloat(cx)).toFixed(1) + ',' + (-parseFloat(cy)).toFixed(1) + ')';
    ch.setAttribute('transform', ch.__baseTf ? ch.__baseTf + ' ' + animTf : animTf);
  }
}

/* ============================================================================
   MICRO-ANIMATED VECTOR ASSETS: CHECK (✓), UNCHECK->CHECK (☐->☑), CROSS (✕), CLOCK
============================================================================ */
function drawAnimCheck(parent, x, y, tStart, size = 18, strokeCol = WHITE, bgCol = null) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  if (bgCol) {
    CI(0, 0, size * 0.85, bgCol, g, { stroke: WHITE, 'stroke-width': 2 });
  }
  const s = size * 0.45;
  const checkPath = PA(
    'M ' + (-s) + ' ' + (s * 0.05) + ' L ' + (-s * 0.2) + ' ' + (s * 0.82) + ' L ' + (s * 1.1) + ' ' + (-s * 0.68),
    'none',
    g,
    {
      stroke: strokeCol,
      'stroke-width': Math.max(3, size * 0.22),
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      pathLength: '1',
      'stroke-dasharray': '1',
      'stroke-dashoffset': '1'
    }
  );
  ANIM((t) => {
    const p = clamp01((t - tStart) / 0.42);
    const e = easeOutCubic(p);
    const sc = p <= 0 ? 0.01 : easeOutBack(p);
    checkPath.setAttribute('stroke-dashoffset', (1 - e).toFixed(3));
    g.setAttribute('transform', 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc.toFixed(3) + ')');
  });
  return g;
}

function drawAnimCheckbox(parent, x, y, tCheck, size = 24, boxCol = TEAL, checkCol = WHITE) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  const half = size / 2;
  R(-half, -half, size, size, 'rgba(253,254,254,0.18)', 6, g, {
    stroke: SLATE_LIGHT,
    'stroke-width': 2.5
  });
  const fillBox = R(-half, -half, size, size, boxCol, 6, g, {
    stroke: WHITE,
    'stroke-width': 2,
    opacity: 0
  });
  const s = size * 0.34;
  const checkPath = PA(
    'M ' + (-s) + ' 0 L ' + (-s * 0.18) + ' ' + (s * 0.82) + ' L ' + (s * 1.05) + ' ' + (-s * 0.72),
    'none',
    g,
    {
      stroke: checkCol,
      'stroke-width': Math.max(2.8, size * 0.16),
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      pathLength: '1',
      'stroke-dasharray': '1',
      'stroke-dashoffset': '1'
    }
  );
  ANIM((t) => {
    const p = clamp01((t - tCheck) / 0.40);
    const e = easeOutCubic(p);
    fillBox.setAttribute('opacity', e.toFixed(3));
    checkPath.setAttribute('stroke-dashoffset', (1 - e).toFixed(3));
    const pop = p > 0 && p < 1 ? 1 + Math.sin(p * Math.PI) * 0.16 : 1.0;
    g.setAttribute('transform', 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + pop.toFixed(3) + ')');
  });
  return g;
}

function drawAnimCross(parent, x, y, tStart, size = 22, strokeCol = CORAL_ALERT, bgCol = null) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  if (bgCol) {
    CI(0, 0, size * 0.82, bgCol, g, { stroke: strokeCol, 'stroke-width': 2 });
  }
  const s = size * 0.38;
  const line1 = PA('M ' + (-s) + ' ' + (-s) + ' L ' + s + ' ' + s, 'none', g, {
    stroke: strokeCol,
    'stroke-width': Math.max(3, size * 0.20),
    'stroke-linecap': 'round',
    pathLength: '1',
    'stroke-dasharray': '1',
    'stroke-dashoffset': '1'
  });
  const line2 = PA('M ' + s + ' ' + (-s) + ' L ' + (-s) + ' ' + s, 'none', g, {
    stroke: strokeCol,
    'stroke-width': Math.max(3, size * 0.20),
    'stroke-linecap': 'round',
    pathLength: '1',
    'stroke-dasharray': '1',
    'stroke-dashoffset': '1'
  });
  ANIM((t) => {
    const p1 = clamp01((t - tStart) / 0.22);
    const p2 = clamp01((t - (tStart + 0.14)) / 0.22);
    line1.setAttribute('stroke-dashoffset', (1 - easeOutCubic(p1)).toFixed(3));
    line2.setAttribute('stroke-dashoffset', (1 - easeOutCubic(p2)).toFixed(3));
    const shake = p2 > 0 && p2 < 1 ? Math.sin(p2 * Math.PI * 3) * 2.5 : 0;
    const sc = p1 <= 0 ? 0.01 : easeOutBack(Math.min(1, p1 * 1.25));
    g.setAttribute('transform', 'translate(' + (x + shake).toFixed(1) + ',' + Math.round(y) + ') scale(' + sc.toFixed(3) + ')');
  });
  return g;
}

function drawAnimClockIcon(parent, x, y, tStart, r = 20, col = TEAL) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  CI(0, 0, r, WHITE, g, { stroke: col, 'stroke-width': 3.5 });
  const handMin = LN('M 0 0 L 0 ' + (-r * 0.65).toFixed(1), NAVY, 3, g, { 'stroke-linecap': 'round' });
  LN('M 0 0 L ' + (r * 0.45).toFixed(1) + ' 0', col, 3, g, { 'stroke-linecap': 'round' });
  CI(0, 0, 3, NAVY, g);
  ANIM((t) => {
    const deg = Math.max(0, t - tStart) * 200;
    handMin.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ')');
  });
  return g;
}

/* ============================================================================
   CORPORATE STUDIO & STORY ENVIRONMENT ENGINE
============================================================================ */
function drawOfficePlant(parent, x, y, sc = 1.0) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc + ')' }, parent);
  PA('M -28 0 L 28 0 L 22 52 L -22 52 Z', NAVY, g);
  R(-32, -8, 64, 10, TEAL, 4, g);
  PA('M 0 -8 C -38 -42 -48 -88 -18 -112 C 2 -90 8 -45 0 -8 Z', TEAL, g);
  PA('M 0 -8 C 38 -46 52 -92 22 -118 C -2 -92 -6 -45 0 -8 Z', '#1E7A85', g);
  PA('M 0 -12 C -18 -64 -8 -124 4 -142 C 18 -118 16 -62 0 -12 Z', NAVY_SOFT, g);
  return g;
}

function drawActiveOfficeWorkstation(parent, x, y, sc = 1.0, facing = 1, hasHeadset = false) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc + ')' }, parent);
  R(-36 * facing, -124, 72, 90, SLATE, 16, g);
  R(-8 * facing, -34, 16, 42, NAVY, 4, g);
  const cw = G({}, g);
  CI(0, -148, 26, WHITE, cw, { stroke: NAVY, 'stroke-width': 3 });
  PA('M -26 -154 C -28 -182 28 -182 26 -154 Z', NAVY, cw);
  if (hasHeadset) {
    PA('M -26 -150 C -26 -182 26 -182 26 -150', 'none', cw, { stroke: TEAL, 'stroke-width': 4 });
    CI(18 * facing, -142, 5, TEAL, cw);
  }
  PA('M -42 -66 C -42 -110 42 -110 42 -66 L 46 0 L -46 0 Z', facing > 0 ? TEAL : NAVY_SOFT, cw);
  R(-115, -50, 230, 12, WHITE, 6, g, { stroke: SLATE_LIGHT, 'stroke-width': 2.5 });
  R(-98, -38, 12, 74, SLATE, 3, g);
  R(86, -38, 12, 74, SLATE, 3, g);
  R(20 * facing - 40, -110, 80, 52, NAVY, 7, g, { stroke: TEAL, 'stroke-width': 2.5 });
  R(20 * facing - 8, -58, 16, 10, SLATE, 2, g);
  return g;
}

function drawCorporateOfficeEnv(stage, theme = 'open_workspace') {
  const { bgFar, bgMid } = stage;
  bgFar.setAttribute('filter', 'url(#dofMid)');
  bgMid.removeAttribute('filter');

  const startX = -480, w = 2880;
  R(startX, -180, w, 820, '#EEF3F8', 0, bgFar);
  for (let gx = -120; gx <= 2040; gx += 56) {
    for (let gy = 40; gy <= 580; gy += 56) {
      CI(gx, gy, 1.8, SLATE, bgFar, { opacity: 0.18 });
    }
  }
  R(startX, -60, w, 92, '#DCE5F0', 0, bgFar);
  R(startX, 30, w, 5, TEAL, 0, bgFar, { opacity: 0.50 });

  if (theme === 'open_workspace' || theme === 'cx_command_floor') {
    R(80, 62, 1760, 445, '#DCEBF2', 18, bgFar, { stroke: NAVY, 'stroke-width': 3.5, opacity: 0.75 });
    const buildings = [
      [150, 210, 115, 297, SLATE], [295, 145, 140, 362, NAVY], [465, 190, 110, 317, TEAL],
      [605, 125, 160, 382, NAVY],  [800, 175, 130, 332, SLATE], [965, 135, 150, 372, TEAL],
      [1155, 200, 125, 307, NAVY], [1315, 150, 145, 357, SLATE], [1500, 175, 140, 332, TEAL]
    ];
    buildings.forEach((b) => R(b[0], b[1], b[2], b[3], b[4], 4, bgFar, { opacity: 0.20 }));
    drawActiveOfficeWorkstation(bgFar, 250, 600, 0.74, 1, theme === 'cx_command_floor');
    drawActiveOfficeWorkstation(bgFar, 1670, 600, 0.74, -1, theme === 'cx_command_floor');
  } else if (theme === 'strategy_warroom') {
    R(120, 74, 500, 410, WHITE, 16, bgFar, { stroke: SLATE_LIGHT, 'stroke-width': 3, opacity: 0.72 });
    R(670, 74, 580, 410, '#DCEBF2', 16, bgFar, { stroke: NAVY, 'stroke-width': 3, opacity: 0.58 });
    R(1300, 74, 500, 410, WHITE, 16, bgFar, { stroke: SLATE_LIGHT, 'stroke-width': 3, opacity: 0.72 });
    drawActiveOfficeWorkstation(bgFar, 250, 602, 0.72, 1, false);
    drawActiveOfficeWorkstation(bgFar, 1670, 602, 0.72, -1, false);
  } else if (theme === 'it_architecture_lab') {
    for (let bx = 160; bx <= 1560; bx += 350) {
      R(bx, 78, 290, 410, WHITE, 14, bgFar, { stroke: TEAL, 'stroke-width': 2, opacity: 0.65 });
    }
    drawActiveOfficeWorkstation(bgFar, 230, 602, 0.72, 1, false);
    drawActiveOfficeWorkstation(bgFar, 1690, 602, 0.72, -1, false);
  }

  drawOfficePlant(bgMid, 64, 622, 0.86);
  drawOfficePlant(bgMid, 1856, 622, 0.86);

  R(startX, 618, w, 7, TEAL, 0, bgMid, { opacity: 0.60 });
  PA('M ' + startX + ' 624 L ' + (startX + w) + ' 624 L ' + (startX + w + 90) + ' 845 L ' + (startX - 90) + ' 845 Z', '#DCE4EE', bgMid);
  PA('M -260 682 L 2180 682 L 2280 848 L -360 848 Z', NAVY, bgMid, { opacity: 0.94 });
  R(-300, 679, 2520, 5, TEAL, 0, bgMid);
  R(startX, 848, w, 250, NAVY_DEEP, 0, bgMid);
}

function setupStockStage(id, t0, t1, imgA, imgB) {
  const st = createStage(id, t0, t1, 'dark');
  st.bgFar.removeAttribute('filter');
  st.bgMid.removeAttribute('filter');
  const isTransparent = typeof location !== 'undefined' && location.search.includes('transparent=1');
  if (isTransparent) {
    document.documentElement.style.background = 'transparent';
    document.body.style.background = 'transparent';
    ['stage', 'stageWrap', 'viewport'].forEach((idStr) => {
      const el = document.getElementById(idStr);
      if (el) el.style.background = 'transparent';
    });
    ['grainLayer', 'grainFineLayer', 'grainyGradientMesh', 'cinematicLightLayer', 'vignetteLayer'].forEach((idStr) => {
      const el = document.getElementById(idStr);
      if (el) el.style.display = 'none';
    });
    Array.from(st.root.children).forEach((ch) => {
      if (ch !== st.hero && ch !== st.ui) ch.style.display = 'none';
    });
    return st;
  }
  const plateG = G({}, st.bgFar);
  IMG(imgA, 0, 0, 1920, 1080, plateG, { ratio: 'xMidYMid slice' });
  const imB = IMG(imgB, 0, 0, 1920, 1080, plateG, { ratio: 'xMidYMid slice', opacity: 0 });
  R(-100, -100, 2120, 1280, 'rgba(31, 40, 85, 0.26)', 0, st.bgMid);
  R(0, 850, 1920, 230, 'rgba(20, 27, 61, 0.62)', 0, st.bgMid);

  ANIM((t) => {
    if (t < t0 - 0.1 || t > t1 + 0.1) return;
    const lt = clamp01((t - t0) / (t1 - t0));
    const sc = 1.01 + lt * 0.04;
    const tx = -lt * 24;
    const ty = -lt * 10;
    plateG.setAttribute('transform', 'translate(960,540) scale(' + sc.toFixed(4) + ') translate(' + (-960 + tx).toFixed(1) + ',' + (-540 + ty).toFixed(1) + ')');
    imB.setAttribute('opacity', clamp01((lt - 0.40) / 0.20).toFixed(3));
  });
  return st;
}

/* ============================================================================
   SCENE B01 (Slot 0: 0..14.5s | Timeline 10.50s – 15.28s · dur = 4.78s)
   EXACT VO: "solusi(0.00s) CRM(0.58s) yang(0.82s) benar-benar(1.09s) dirancang(1.82s)
              untuk(2.50s) kebutuhan(2.75s) spesifik(3.26s) organisasi,(3.71s)"
   METAFORA: 3 Keping Custom Puzzle dirancang & mengunci presisi untuk Organisasi!
============================================================================ */
{
  const B = 0.0;
  const s = createStage('b01_office_fit_vs_hype', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'open_workspace');

  const board = G({ transform: 'translate(960, 425)', filter: 'url(#propRimShadow)' }, s.hero);
  const deskG = G({}, board);
  R(-390, 145, 780, 18, WHITE, 9, deskG, { stroke: TEAL, 'stroke-width': 3 });
  R(-330, 163, 18, 95, SLATE, 4, deskG);
  R(312, 163, 18, 95, SLATE, 4, deskG);

  const frameG = G({}, board);
  R(-370, -185, 740, 290, NAVY, 28, frameG, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
  pill(frameG, 0, -218, 250, 40, 'Rancangan Solusi CRM', 16, TEAL, WHITE, B + 0.18);

  // 3 Keping Puzzle Custom (mengunci tepat saat "benar-benar dirancang untuk kebutuhan spesifik organisasi")
  const puzSpecs = [
    { x: -215, off: -70, t0: B + 0.85, lbl: 'Proses',     col: TEAL,      isOrg: false },
    { x: 0,    off: 0,   t0: B + 1.55, lbl: 'Organisasi', col: '#1E7A85', isOrg: true },
    { x: 215,  off: 70,  t0: B + 2.15, lbl: 'Pelanggan',  col: TEAL,      isOrg: false }
  ];
  const puzItems = puzSpecs.map((pz, idx) => {
    const wrap = G({}, board);
    const inner = G({ transform: 'translate(' + pz.x + ', -40)' }, wrap);
    R(-98, -74, 196, 148, pz.col, 20, inner, { stroke: pz.isOrg ? GOLD_ACCENT : WHITE, 'stroke-width': 3.5 });
    if (idx < 2) CI(98, 0, 20, pz.col, inner, { stroke: WHITE, 'stroke-width': 3 });
    if (pz.isOrg) {
      // Ikon Gedung Organisasi Spesifik
      R(-28, -46, 56, 52, WHITE, 6, inner);
      R(-18, -36, 12, 12, NAVY, 2, inner);
      R(6, -36, 12, 12, NAVY, 2, inner);
      R(-18, -16, 12, 12, TEAL, 2, inner);
      R(6, -16, 12, 12, TEAL, 2, inner);
    } else {
      CI(0, -22, 20, 'rgba(253,254,254,0.22)', inner, { stroke: WHITE, 'stroke-width': 2.5 });
    }
    TX(0, 42, pz.lbl, 21, WHITE, inner, { weight: 600 });
    return { wrap, inner, targetX: pz.x, off: pz.off, t0: pz.t0 };
  });

  // Badge Bawah: muncul tepat pada "kebutuhan(2.75s) spesifik(3.26s) organisasi(3.71s)"
  const specBadge = G({}, board);
  R(-225, 68, 450, 58, WHITE, 29, specBadge, { stroke: TEAL, 'stroke-width': 3 });
  drawAnimCheckbox(specBadge, -172, 97, B + 3.05, 25, TEAL, WHITE);
  TX(20, 105, 'Kebutuhan Spesifik Organisasi', 21, NAVY, specBadge, { weight: 600 });

  mkChar(s.hero, 235, 808, 0.84, 'raka', 1, 'pointR', 'happy');
  mkChar(s.hero, 1685, 808, 0.80, 'nadia', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(deskG, t, B + 0.08, 0.25);
    revealOneByOne(frameG, t, B + 0.15, 0.35);
    puzItems.forEach((pi) => {
      revealOneByOne(pi.wrap, t, pi.t0, 0.20);
      const p = easeOutBack(clamp01((t - pi.t0) / 0.65));
      const cx = pi.targetX + pi.off * (1 - p);
      pi.inner.setAttribute('transform', 'translate(' + cx.toFixed(1) + ', -40)');
    });
    revealOneByOne(specBadge, t, B + 2.75, 0.40);
  });
}

/* ============================================================================
   SCENE B02 (Slot 1: 15..29.5s | Timeline 27.00s – 30.52s · dur = 3.52s)
   EXACT VO: "pelanggan(0.09s) yang(0.72s) telah(1.05s) tervalidasi(1.36s)
              secara(2.13s) data,(2.59s)"
   METAFORA: Jejak Pelanggan Diverifikasi Kompas Data (100% Fokus Validasi Data!)
============================================================================ */
{
  const B = 15.0;
  const s = setupStockStage(
    'b02_stock_data_validation',
    B, B + 14.5,
    'assets/stock/stock_01_a.jpg',
    'assets/stock/stock_01_b.jpg'
  );

  const card = G({ transform: 'translate(960, 445)', filter: 'url(#propRimShadow)' }, s.ui);
  const bgG = G({}, card);
  R(-360, -175, 720, 340, 'rgba(253,254,254,0.96)', 30, bgG, { stroke: TEAL, 'stroke-width': 3.5 });

  // Kiri Kartu: 3 Jejak Langkah Pelanggan ("pelanggan..." 0.10s..0.90s)
  const tracksG = G({}, card);
  [-235, -185, -135].forEach((fx, i) => {
    const fy = 38 - i * 38;
    const fg = G({}, tracksG);
    EL(fx, fy, 13, 21, TEAL, fg, { transform: 'rotate(24 ' + fx + ' ' + fy + ')' });
    CI(fx + 10, fy - 24, 6, NAVY, fg);
  });

  // Tengah-Kanan Kartu: Kompas Validasi Mengunci ke Utara ("tervalidasi(1.36s) secara data(2.59s)")
  const compDial = G({ transform: 'translate(45, -24)' }, card);
  CI(0, 0, 92, NAVY, compDial, { stroke: TEAL, 'stroke-width': 6 });
  CI(0, 0, 74, 'none', compDial, { stroke: 'rgba(92,225,230,0.38)', 'stroke-width': 2, 'stroke-dasharray': '6 6' });
  TX(0, -54, 'DATA', 15, GOLD_ACCENT, compDial, { weight: 700 });
  const compNeedle = G({}, compDial);
  PA('M 0 -54 L 15 0 L 0 14 L -15 0 Z', TEAL_LIGHT, compNeedle);
  PA('M 0 54 L 13 0 L -13 0 Z', SLATE, compNeedle);
  CI(0, 0, 10, GOLD_ACCENT, compNeedle, { stroke: NAVY, 'stroke-width': 2.5 });

  // Badge Validasi muncul tepat saat "tervalidasi(1.36s) secara(2.13s) data(2.59s)"
  const valBadge = G({}, card);
  R(-210, 92, 420, 56, NAVY, 28, valBadge, { stroke: TEAL_LIGHT, 'stroke-width': 2.5 });
  drawAnimCheckbox(valBadge, -155, 120, B + 1.55, 25, TEAL, WHITE);
  TX(18, 128, 'Tervalidasi Secara Data', 22, WHITE, valBadge, { weight: 600 });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(bgG, t, B + 0.08, 0.15);
    revealOneByOne(tracksG, t, B + 0.18, 0.65);
    revealOneByOne(compDial, t, B + 1.05, 0.35);
    revealOneByOne(valBadge, t, B + 1.38, 0.35);
    const lt = Math.max(0, t - (B + 1.15));
    const lockAng = Math.sin(lt * 5.0) * Math.exp(-lt * 1.8) * 44;
    compNeedle.setAttribute('transform', 'rotate(' + lockAng.toFixed(1) + ')');
  });
}

/* ============================================================================
   SCENE B03 (Slot 2: 30..44.5s | Timeline 30.52s – 39.95s · dur = 9.43s)
   EXACT VO:
   - 0.01..1.50s: "(bukan) dari asumsi(0.29s) tim(0.71s) perancang.(0.92s)"
   - 2.60..5.50s: "Hasil segmentasi(2.61s) dan persona(3.10s) pelanggan(3.62s) menjadi bukti(4.80s) empiris(5.16s)"
   - 5.67..9.00s: "tentang siapa(6.20s) yang akan dilayani(7.19s) oleh solusi(8.04s) ini.(8.70s)"
============================================================================ */
{
  const B = 30.0;
  const s = createStage('b03_office_translation_bridge', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'strategy_warroom');

  // Babak 1 (0.10s): Bukan Asumsi Tim
  const st1 = G({ transform: 'translate(390, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-215, -155, 430, 290, WHITE, 26, st1, { stroke: SLATE_LIGHT, 'stroke-width': 3 });
  const cloudWrap = G({}, st1);
  const cloudL = G({}, cloudWrap);
  EL(-45, -35, 76, 44, '#CFD8E3', cloudL);
  EL(25, -48, 68, 42, '#DCE4EE', cloudL);
  TX(-10, -32, '?', 38, NAVY_SOFT, cloudL, { weight: 700 });
  const cross1 = G({}, st1);
  drawAnimCross(cross1, -116, 76, B + 0.55, 22, CORAL_ALERT);
  TX(18, 84, 'Bukan Asumsi', 22, NAVY, cross1, { weight: 600 });
  pill(st1, 0, -182, 260, 38, 'Bukan Tebakan Tim', 15, NAVY, TEAL_LIGHT, B + 0.25);

  // Babak 2 (2.55s): Segmentasi & Persona -> Bukti Empiris
  const st2 = G({ transform: 'translate(960, 405)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-235, -165, 470, 310, NAVY, 28, st2, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
  const lensRing = G({}, st2);
  CI(0, -28, 92, 'rgba(92,225,230,0.16)', lensRing, { stroke: TEAL_LIGHT, 'stroke-width': 7 });
  LN('M 66 36 L 118 88', GOLD_ACCENT, 12, lensRing, { 'stroke-linecap': 'round' });
  const pLeft = G({}, st2);
  CI(-46, -24, 18, TEAL, pLeft);
  PA('M -70 16 C -70 -6 -22 -6 -22 16 Z', TEAL, pLeft);
  const pMid = G({}, st2);
  CI(0, -34, 22, GOLD_ACCENT, pMid);
  PA('M -28 16 C -28 -10 28 -10 28 16 Z', GOLD_ACCENT, pMid);
  const pRight = G({}, st2);
  CI(46, -24, 18, TEAL_LIGHT, pRight);
  PA('M 22 16 C 22 -6 70 -6 70 16 Z', TEAL_LIGHT, pRight);
  const lbl2 = G({}, st2);
  TX(0, 98, 'Segmentasi & Persona', 21, WHITE, lbl2, { weight: 600 });
  pill(st2, 0, -194, 265, 38, 'Bukti Empiris Nyata', 15, TEAL, WHITE, B + 4.65);

  // Babak 3 (6.00s): Siapa yang Akan Dilayani Solusi Ini
  const st3 = G({ transform: 'translate(1530, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-215, -155, 430, 290, WHITE, 26, st3, { stroke: TEAL, 'stroke-width': 3.5 });
  const doorArch = G({}, st3);
  PA('M -78 48 L -78 -56 A 78 78 0 0 1 78 -56 L 78 48 Z', TEAL_PALE, doorArch, { stroke: TEAL, 'stroke-width': 4 });
  const fitPerson = G({}, st3);
  CI(0, -46, 22, NAVY, fitPerson);
  PA('M -34 36 C -34 -12 34 -12 34 36 Z', TEAL, fitPerson);
  CI(52, -4, 7, GOLD_ACCENT, fitPerson);
  const lbl3 = G({}, st3);
  drawAnimCheckbox(lbl3, -118, 84, B + 7.10, 24, TEAL, WHITE);
  TX(16, 92, 'Siapa Dilayani', 22, NAVY, lbl3, { weight: 600 });
  pill(st3, 0, -182, 270, 38, 'Sasaran Solusi Tepat', 15, NAVY, WHITE, B + 6.30);

  const rakaB03 = mkChar(s.hero, 130, 812, 0.80, 'raka', 1, 'pointR', 'happy');
  const nadiaB03 = mkChar(s.hero, 1790, 812, 0.78, 'nadia', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    const wR = smoothWalkStep(t, B, 1.05);
    setCharPosAndOpacity(rakaB03, lerp(60, 130, wR.posU), 812, 1);
    poseChar(rakaB03, t, 'presentRight', 'happy', wR.walkEnv);

    const wN = smoothWalkStep(t, B + 5.8, 1.05);
    setCharPosAndOpacity(nadiaB03, lerp(1860, 1790, wN.posU), 812, 1);
    blendCharPose(nadiaB03, t, 'idle', 'presentLeft', B + 6.0, 0.60, 'happy', wN.walkEnv);

    revealOneByOne(st1, t, B + 0.10, 0.85);
    revealOneByOne(st2, t, B + 2.55, 2.00);
    revealOneByOne(st3, t, B + 6.00, 1.25);

    const part = easeOutCubic(clamp01((t - (B + 0.45)) / 1.1)) * 18;
    cloudL.setAttribute('transform', 'translate(' + (-part).toFixed(1) + ',0)');
  });
}

/* ============================================================================
   SCENE B04 (Slot 3: 45..59.5s | Timeline 60.85s – 69.50s · dur = 8.65s)
   EXACT VO:
   - 0.00..2.20s: "dibutuhkan teknik(0.51s) penggalian(0.88s) yang sistematis,(1.74s)"
   - 2.57..5.30s: "tidak(2.57s) sekedar mengandalkan(3.31s) data(4.01s) historis(4.31s) semata.(4.73s)"
   - 6.05..8.65s: "Ada tiga(6.05s) teknik(6.20s) yang umum(6.69s) digunakan.(7.01s)"
============================================================================ */
{
  const B = 45.0;
  const s = createStage('b04_office_three_techniques', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'open_workspace');

  // FASE 1 (0.10s .. 5.80s): Penggalian Sistematis (Kiri) vs Data Historis Semata (Kanan)
  const phase1G = G({}, s.hero);

  const sysCard = G({ transform: 'translate(545, 405)', filter: 'url(#propRimShadow)' }, phase1G);
  R(-255, -155, 510, 300, WHITE, 28, sysCard, { stroke: TEAL, 'stroke-width': 3.5 });
  const compassMini = G({ transform: 'translate(0, -28)' }, sysCard);
  CI(0, 0, 62, NAVY, compassMini, { stroke: TEAL, 'stroke-width': 5 });
  PA('M 0 -40 L 12 0 L -12 0 Z', TEAL_LIGHT, compassMini);
  PA('M 0 40 L 10 0 L -10 0 Z', SLATE, compassMini);
  CI(0, 0, 8, GOLD_ACCENT, compassMini);
  const sysLbl = G({}, sysCard);
  drawAnimCheckbox(sysLbl, -155, 86, B + 1.15, 25, TEAL, WHITE);
  TX(18, 94, 'Penggalian Sistematis', 22, NAVY, sysLbl, { weight: 600 });

  const histCard = G({ transform: 'translate(1375, 405)', filter: 'url(#propRimShadow)' }, phase1G);
  R(-255, -155, 510, 300, NAVY, 28, histCard, { stroke: SLATE, 'stroke-width': 3 });
  const oldBooks = G({ transform: 'translate(0, -24)' }, histCard);
  R(-78, 12, 156, 26, SLATE, 6, oldBooks);
  R(-70, -18, 140, 26, '#7C8594', 6, oldBooks);
  R(-62, -48, 124, 26, SLATE_LIGHT, 6, oldBooks);
  const histLbl = G({}, histCard);
  drawAnimCross(histLbl, -152, 86, B + 3.85, 24, CORAL_ALERT);
  TX(18, 94, 'Data Historis Semata', 22, WHITE, histLbl, { weight: 600 });

  // FASE 2 (5.95s .. 8.65s): Tepat saat "Ada tiga(6.05s) teknik yang umum digunakan"
  // 3 Nama Teknik 100% Sesuai VO: 01 Wawancara, 02 Pemetaan Proses, 03 Analisis Gap!
  const phase2G = G({ opacity: 0 }, s.hero);
  const tools = [
    { x: 430,  t0: B + 5.95, num: '01', title: 'Wawancara',       col: TEAL, kind: 'mic' },
    { x: 960,  t0: B + 6.45, num: '02', title: 'Pemetaan Proses', col: NAVY, kind: 'lens' },
    { x: 1490, t0: B + 6.95, num: '03', title: 'Analisis Gap',    col: TEAL, kind: 'bridge' }
  ];
  const toolGroups = [];
  tools.forEach((st) => {
    const card = G({ transform: 'translate(' + st.x + ', 395)', filter: 'url(#propRimShadow)' }, phase2G);
    R(-215, -175, 430, 325, WHITE, 28, card, { stroke: st.col, 'stroke-width': 3.5 });
    const badge = G({}, card);
    CI(-148, -116, 26, st.col, badge);
    TX(-148, -108, st.num, 20, WHITE, badge, { weight: 600 });
    drawAnimCheckbox(badge, 152, -116, st.t0 + 0.55, 25, st.col, WHITE);

    const stageBox = G({}, card);
    R(-178, -70, 356, 148, TEAL_PALE, 20, stageBox);

    const iconG = G({}, card);
    if (st.kind === 'mic') {
      CI(-78, -4, 20, NAVY, iconG);
      PA('M -108 52 C -108 18 -48 18 -48 52 Z', NAVY, iconG);
      CI(78, -4, 20, TEAL, iconG);
      PA('M 48 52 C 48 18 108 18 108 52 Z', TEAL, iconG);
      micIcon(iconG, 0, 16, 0.78, NAVY);
    } else if (st.kind === 'lens') {
      R(-110, -24, 140, 72, WHITE, 12, iconG, { stroke: NAVY, 'stroke-width': 2.5 });
      PA('M -85 12 L -35 12 L 5 12', 'none', iconG, { stroke: TEAL, 'stroke-width': 5 });
      CI(-85, 12, 9, TEAL, iconG);
      CI(-40, 12, 9, NAVY, iconG);
      CI(5, 12, 9, TEAL, iconG);
      magnifierProp(iconG, 72, 4, 0.72, -20);
    } else {
      PA('M -135 45 L -135 -10 L -45 -10 L -25 45 Z', NAVY, iconG);
      PA('M 25 45 L 45 -10 L 135 -10 L 135 45 Z', TEAL, iconG);
      R(-62, -24, 124, 16, GOLD_ACCENT, 6, iconG, { stroke: NAVY, 'stroke-width': 2.5 });
    }

    const titleG = G({}, card);
    TX(0, 118, st.title, 23, NAVY, titleG, { weight: 600 });
    toolGroups.push({ card, t0: st.t0 });
  });

  mkChar(s.hero, 125, 812, 0.82, 'raka', 1, 'pointR', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    // Phase 1 active 0..5.85s, smoothly fades out 5.55..5.90s right before "Ada tiga teknik (6.05s)"
    const p1Fade = 1 - clamp01((t - (B + 5.55)) / 0.35);
    phase1G.setAttribute('opacity', p1Fade.toFixed(3));
    phase1G.style.display = p1Fade <= 0.01 ? 'none' : 'block';
    if (p1Fade > 0.01) {
      revealOneByOne(sysCard, t, B + 0.15, 0.70);
      revealOneByOne(histCard, t, B + 2.55, 0.85);
    }

    const p2In = clamp01((t - (B + 5.85)) / 0.25);
    phase2G.setAttribute('opacity', p2In.toFixed(3));
    if (p2In > 0.01) {
      toolGroups.forEach((tg) => revealOneByOne(tg.card, t, tg.t0, 0.45));
    }
  });
}

/* ============================================================================
   SCENE B05 (Slot 4: 60..74.5s | Timeline 69.50s – 81.15s · dur = 11.65s)
   EXACT VO:
   - 0.12..2.50s: "Pertama(0.12s), wawancara stakeholder(0.78s), berbicara langsung(1.82s..2.45s)"
   - 3.50..3.97s: "dengan tim layanan(3.50s..3.97s),"
   - 4.46..4.69s: "tim pemasaran(4.46s..4.69s),"
   - 5.47..7.44s: "dan perwakilan pelanggan(5.70s..6.44s) atau organisasi(7.44s)"
   - 8.68..10.85s: "memahami kebutuhan(9.17s) dari berbagai sudut pandang.(10.85s)"
   METAFORA GUNUNG ES (ICEBERG) + 3 Sorot Lampu Sesuai Nama Tim pada VO!
============================================================================ */
{
  const B = 60.0;
  const s = setupStockStage(
    'b05_stock_stakeholder_interview',
    B, B + 14.5,
    'assets/stock/stock_02_a.jpg',
    'assets/stock/stock_02_b.jpg'
  );

  const iceWrap = G({ transform: 'translate(960, 445)', filter: 'url(#propRimShadow)' }, s.ui);

  const seaFrame = G({}, iceWrap);
  R(-610, -245, 1220, 470, 'rgba(20, 27, 61, 0.88)', 30, seaFrame, { stroke: TEAL_LIGHT, 'stroke-width': 3 });
  R(-606, -55, 1212, 276, 'rgba(39, 150, 163, 0.24)', 24, seaFrame);

  // 1. Puncak Gunung Es & Judul Teknik 01 (0.15s: "Pertama, wawancara stakeholder")
  const tipG = G({}, iceWrap);
  PA('M -95 -55 L -32 -168 L 18 -135 L 54 -158 L 105 -55 Z', WHITE, tipG, { stroke: TEAL_LIGHT, 'stroke-width': 3 });
  PA('M -32 -168 L 18 -135 L 0 -55 L -95 -55 Z', '#DCEFF5', tipG);
  pill(tipG, 0, -200, 295, 38, '01 Wawancara Stakeholder', 15, WHITE, NAVY, B + 0.22);

  // 2. Garis Air & Bongkahan Bawah Air (1.65s: "berbicara langsung...")
  const deepIceG = G({}, iceWrap);
  PA('M -575 -55 Q -285 -68 0 -55 T 575 -55', 'none', deepIceG, { stroke: TEAL_LIGHT, 'stroke-width': 5 });
  PA('M -235 -52 L 235 -52 L 295 75 L 175 188 L -15 202 L -205 178 L -285 68 Z', '#1E7A85', deepIceG, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.5
  });

  // 3. Sorot 1 (3.40s): "tim layanan"
  const beam1 = G({}, iceWrap);
  PA('M -345 -12 L -175 20 L -205 86 Z', 'rgba(255,213,107,0.28)', beam1);
  R(-565, -42, 225, 56, WHITE, 28, beam1, { stroke: TEAL, 'stroke-width': 3 });
  TX(-452, -7, 'Tim Layanan', 19, NAVY, beam1, { weight: 600 });

  // 4. Sorot 2 (4.40s): "tim pemasaran"
  const beam2 = G({}, iceWrap);
  PA('M -345 92 L -185 78 L -195 142 Z', 'rgba(92,225,230,0.30)', beam2);
  R(-565, 62, 225, 56, WHITE, 28, beam2, { stroke: NAVY, 'stroke-width': 3 });
  TX(-452, 97, 'Tim Pemasaran', 19, NAVY, beam2, { weight: 600 });

  // 5. Sorot 3 (5.60s): "perwakilan pelanggan"
  const beam3 = G({}, iceWrap);
  PA('M 335 35 L 185 25 L 205 108 Z', 'rgba(255,213,107,0.28)', beam3);
  R(330, 8, 248, 56, WHITE, 28, beam3, { stroke: TEAL, 'stroke-width': 3 });
  TX(454, 43, 'Wakil Pelanggan', 19, NAVY, beam3, { weight: 600 });

  // 6. Inti Pemahaman Multi-Sudut Pandang (8.55s: "memahami kebutuhan dari berbagai sudut pandang")
  const coreG = G({}, iceWrap);
  R(-175, 22, 350, 118, NAVY, 22, coreG, { stroke: GOLD_ACCENT, 'stroke-width': 3 });
  TX(0, 68, 'Kebutuhan Utuh', 24, WHITE, coreG, { weight: 600 });
  TX(0, 104, 'Berbagai Sudut Pandang', 17, GOLD_ACCENT, coreG, { weight: 600 });
  drawAnimCheck(coreG, 0, 162, B + 9.20, 20, GOLD_ACCENT, NAVY);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(seaFrame, t, B + 0.10, 0.20);
    revealOneByOne(tipG, t, B + 0.18, 0.35);
    revealOneByOne(deepIceG, t, B + 1.65, 0.45);
    revealOneByOne(beam1, t, B + 3.40, 0.30);
    revealOneByOne(beam2, t, B + 4.40, 0.30);
    revealOneByOne(beam3, t, B + 5.60, 0.35);
    revealOneByOne(coreG, t, B + 8.55, 0.55);
  });
}

/* ============================================================================
   SCENE B06 (Slot 5: 75..89.5s | Timeline 81.15s – 88.10s · dur = 6.95s)
   EXACT VO:
   - 0.29..1.99s: "Kedua(0.29s), pemetaan(0.89s) proses(1.44s) bisnis,(1.99s)"
   - 2.54..4.24s: "yaitu memahami(2.92s) alur(3.54s) kerja(4.09s) aktual(4.24s)"
   - 4.71..5.72s: "sebelum(4.71s) solusi(5.26s) dirancang.(5.72s)"
============================================================================ */
{
  const B = 75.0;
  const s = createStage('b06_office_journey_friction', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'cx_command_floor');

  // Kiri-Tengah: Jendela Panorama Pemetaan Alur Kerja Aktual (0.20s..4.30s)
  const mapCard = G({ transform: 'translate(615, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  const mapBg = G({}, mapCard);
  R(-335, -175, 670, 340, WHITE, 28, mapBg, { stroke: TEAL, 'stroke-width': 3.5 });
  pill(mapBg, 0, -204, 285, 38, '02 Pemetaan Proses Bisnis', 15, TEAL, WHITE, B + 0.28);

  const panoBox = G({}, mapCard);
  R(-285, -118, 570, 178, '#DDF0F6', 20, panoBox, { stroke: NAVY, 'stroke-width': 3 });

  // 3 Simpul Alur Kerja Aktual muncul tepat saat "memahami(2.92s) alur(3.54s) kerja aktual(4.24s)"
  const flowNodes = G({}, mapCard);
  const flowLine = PA('M -185 -28 L 0 -28 L 185 -28', 'none', flowNodes, {
    stroke: TEAL,
    'stroke-width': 7,
    pathLength: '1',
    'stroke-dasharray': '1',
    'stroke-dashoffset': '1'
  });
  [-185, 0, 185].forEach((nx, idx) => {
    const ng = G({}, flowNodes);
    CI(nx, -28, 30, idx === 1 ? NAVY : TEAL, ng, { stroke: WHITE, 'stroke-width': 3 });
    TX(nx, -20, '0' + (idx + 1), 19, WHITE, ng, { weight: 600 });
  });

  const actBadge = G({}, mapCard);
  drawAnimCheckbox(actBadge, -138, 108, B + 3.85, 25, TEAL, WHITE);
  TX(18, 116, 'Alur Kerja Aktual', 23, NAVY, actBadge, { weight: 600 });

  // Kanan (4.70s: "sebelum solusi dirancang"): Kartu Cetak Biru Rancangan Solusi
  const designCard = G({ transform: 'translate(1435, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-235, -155, 470, 300, NAVY, 28, designCard, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  const bpIcon = G({ transform: 'translate(0, -24)' }, designCard);
  R(-85, -52, 170, 104, '#1E7A85', 14, bpIcon, { stroke: WHITE, 'stroke-width': 3 });
  LN('M -55 -20 L 55 -20 M -55 8 L 25 8 M -55 32 L 45 32', TEAL_LIGHT, 4, bpIcon);
  const desLbl = G({}, designCard);
  TX(0, 102, 'Baru Solusi Dirancang', 22, GOLD_ACCENT, desLbl, { weight: 600 });

  // Raka dengan Kaca Pembesar Ter-parent di Tangannya
  const rakaB06 = mkChar(s.hero, 155, 808, 0.84, 'raka', 1, 'pointR', 'happy');
  const handMag = G({ transform: 'translate(4, 10) rotate(-48) scale(0.95)' }, rakaB06.Rhand.el);
  LN('M 0 -10 L 0 58', NAVY, 15, handMag, { 'stroke-linecap': 'round' });
  CI(0, 96, 42, 'rgba(214,237,245,0.62)', handMag, { stroke: TEAL, 'stroke-width': 9 });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(mapBg, t, B + 0.18, 0.30);
    revealOneByOne(panoBox, t, B + 0.75, 0.30);
    revealOneByOne(flowNodes, t, B + 2.55, 0.95);
    revealOneByOne(actBadge, t, B + 3.45, 0.35);
    revealOneByOne(designCard, t, B + 4.70, 0.65);

    const fp = easeOutCubic(clamp01((t - (B + 2.70)) / 1.25));
    flowLine.setAttribute('stroke-dashoffset', (1 - fp).toFixed(3));
  });
}

/* ============================================================================
   SCENE B07 (Slot 6: 90..104.5s | Timeline 88.10s – 94.72s · dur = 6.62s)
   EXACT VO:
   - 0.46..3.30s: "Misalnya(0.46s), bagaimana sebenarnya alur(2.01s) penanganan(2.21s) tiket(2.97s) berjalan(3.26s)"
   - 3.81..4.55s: "dari kontak(4.38s) awal(4.52s)"
   - 4.80..5.50s: "hingga(4.80s) penutupan.(5.22s)"
   METAFORA: Pipa Saluran Perjalanan Tiket dari Kontak Awal -> Proses -> Penutupan!
============================================================================ */
{
  const B = 90.0;
  const s = setupStockStage(
    'b07_stock_process_mapping',
    B, B + 14.5,
    'assets/stock/stock_03_a.jpg',
    'assets/stock/stock_03_b.jpg'
  );

  const pipeWrap = G({ transform: 'translate(960, 445)', filter: 'url(#propRimShadow)' }, s.ui);

  const glassCard = G({}, pipeWrap);
  R(-620, -205, 1240, 390, 'rgba(20, 27, 61, 0.90)', 30, glassCard, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
  pill(glassCard, 0, -234, 285, 38, 'Alur Penanganan Tiket', 15, TEAL, WHITE, B + 0.45);

  // Saluran Pipa Transparan
  const pipeBody = G({}, pipeWrap);
  R(-510, -36, 1020, 72, 'rgba(253,254,254,0.16)', 36, pipeBody, { stroke: WHITE, 'stroke-width': 3.5 });
  const flowFill = R(-504, -30, 80, 60, TEAL, 30, pipeBody);

  // Kartu Tiket Emas yang bergerak di sepanjang pipa dari Kontak Awal (-380) hingga Penutupan (+380)!
  const ticketMover = G({ transform: 'translate(-380, 0)' }, pipeWrap);
  R(-46, -24, 92, 48, GOLD_ACCENT, 10, ticketMover, { stroke: NAVY, 'stroke-width': 3 });
  TX(0, 7, 'TIKET', 16, NAVY, ticketMover, { weight: 700 });

  // Pos 1: Kontak Awal (muncul saat "kontak awal" 4.10s, atau siluet pos di 1.8s lalu aktif di 4.10s)
  const stStart = G({ transform: 'translate(-380, -112)' }, pipeWrap);
  R(-125, -32, 250, 64, WHITE, 32, stStart, { stroke: TEAL, 'stroke-width': 3 });
  TX(0, 8, '01 Kontak Awal', 20, NAVY, stStart, { weight: 600 });

  // Pos 2: Proses Penanganan (di tengah)
  const stMid = G({ transform: 'translate(0, 112)' }, pipeWrap);
  R(-125, -32, 250, 64, NAVY_SOFT, 32, stMid, { stroke: TEAL_LIGHT, 'stroke-width': 2.5 });
  TX(0, 8, '02 Penanganan', 20, WHITE, stMid, { weight: 600 });

  // Pos 3: Penutupan (menyala tepat saat "hingga(4.80s) penutupan(5.22s)"!)
  const stClose = G({ transform: 'translate(380, -112)' }, pipeWrap);
  R(-135, -32, 270, 64, TEAL, 32, stClose, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  drawAnimCheckbox(stClose, -96, 0, B + 5.15, 24, NAVY, GOLD_ACCENT);
  TX(20, 8, '03 Penutupan', 20, WHITE, stClose, { weight: 600 });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(glassCard, t, B + 0.20, 0.35);
    revealOneByOne(pipeBody, t, B + 0.90, 0.30);
    revealOneByOne(ticketMover, t, B + 2.00, 0.30);
    revealOneByOne(stStart, t, B + 3.85, 0.30);
    revealOneByOne(stMid, t, B + 4.45, 0.25);
    revealOneByOne(stClose, t, B + 4.95, 0.30);

    // Pergerakan tiket & aliran pipa sinkron dari "berjalan(3.26s) dari kontak awal(4.38s) hingga penutupan(5.22s)"
    const moveP = easeOutCubic(clamp01((t - (B + 3.20)) / 2.15));
    const tx = -380 + moveP * 760;
    ticketMover.setAttribute('transform', 'translate(' + tx.toFixed(1) + ', 0)');
    flowFill.setAttribute('width', String(Math.round(125 + moveP * 883)));
  });
}

/* ============================================================================
   SCENE B08 (Slot 7: 105..119.5s | Timeline 102.90s – 108.05s · dur = 5.15s)
   EXACT VO:
   - 0.28..1.65s: "Misalnya(0.28s), menemukan bahwa sistem(1.17s) lama(1.54s)"
   - 1.83..2.75s: "ternyata tidak(2.26s) mendukung(2.57s)"
   - 3.11..3.90s: "integrasi(3.11s) WhatsApp.(3.65s)"
   + Karakter tech_youth menggenggam Smartphone DI ATAS Layer Tangan Kanan!
============================================================================ */
{
  const B = 105.0;
  const s = createStage('b08_office_whatsapp_preference', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'open_workspace');

  // Kiri (0.25s..2.60s): Mesin/Server Sistem Lama Tidak Mendukung Soket
  const oldSysCard = G({ transform: 'translate(505, 405)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-285, -185, 570, 360, WHITE, 28, oldSysCard, { stroke: SLATE, 'stroke-width': 3.5 });

  const srvBox = G({}, oldSysCard);
  R(-155, -108, 310, 145, SLATE, 20, srvBox, { stroke: NAVY, 'stroke-width': 3.5 });
  R(-120, -78, 160, 22, NAVY_DEEP, 6, srvBox);
  R(-120, -40, 160, 22, NAVY_DEEP, 6, srvBox);
  CI(85, -67, 9, CORAL_ALERT, srvBox);
  CI(85, -29, 9, GOLD_ACCENT, srvBox);
  TX(0, 14, 'Sistem Lama', 22, WHITE, srvBox, { weight: 600 });

  // Tanda Silang "Tidak Mendukung" tepat saat "tidak(2.26s) mendukung(2.57s)"
  const noSupBadge = G({}, oldSysCard);
  R(-205, 68, 410, 62, '#FFF1F3', 31, noSupBadge, { stroke: CORAL_ALERT, 'stroke-width': 3 });
  drawAnimCross(noSupBadge, -145, 99, B + 2.20, 24, CORAL_ALERT);
  TX(18, 107, 'Tidak Mendukung', 22, NAVY, noSupBadge, { weight: 600 });

  // Kanan (3.00s): Pesawat Jet Pesan Instan & Integrasi WhatsApp ("integrasi(3.11s) WhatsApp(3.65s)")
  const waCard = G({ transform: 'translate(1415, 405)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-285, -185, 570, 360, NAVY, 28, waCard, { stroke: '#2ECC8F', 'stroke-width': 4 });

  const jetWrap = G({}, waCard);
  const jetInner = G({ transform: 'translate(10, -35)' }, jetWrap);
  LN('M -215 12 L -115 12', '#2ECC8F', 6, jetInner, { 'stroke-dasharray': '16 10' });
  PA('M -95 8 L 155 -52 L 42 54 L -12 20 Z', '#2ECC8F', jetInner, { stroke: WHITE, 'stroke-width': 3, 'stroke-linejoin': 'round' });
  PA('M -12 20 L 155 -52 L 10 34 Z', '#1FA874', jetInner);
  whatsappIcon(jetInner, 28, -4, 0.84);

  const waLbl = G({}, waCard);
  pill(waLbl, 0, 98, 285, 42, 'Integrasi WhatsApp', 16, '#2ECC8F', WHITE, B + 3.08);

  // Karakter Pelanggan di tengah menggenggam smartphone (layer smartphone di atas tangan kanan!)
  mkScene01PersonaCustomer(s.hero, 960, 815, 0.92, 'tech_youth', 1);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(srvBox, t, B + 0.35, 0.45);
    revealOneByOne(noSupBadge, t, B + 2.10, 0.35);
    revealOneByOne(waCard, t, B + 2.95, 0.65);

    const glideX = 10 + Math.sin((t - B) * 2.4) * 12;
    const glideY = -35 + Math.cos((t - B) * 2.4) * 5;
    jetInner.setAttribute('transform', 'translate(' + glideX.toFixed(1) + ',' + glideY.toFixed(1) + ')');
  });
}

/* ============================================================================
   SCENE B09 (Slot 8: 120..134.5s | Timeline 108.05s – 113.15s · dur = 5.10s)
   EXACT VO:
   - 0.30..2.67s: "Lemahnya(0.30s) penggalian(0.69s) kebutuhan(1.31s) di tahap(2.05s) awal ini(2.67s)"
   - 2.89..4.60s: "adalah salah satu(3.30s) penyebab(4.02s) utama(4.46s)"
   METAFORA: Pondasi Tebing Awal yang Retak/Dangkal -> Jembatan Solusi Terputus (! Penyebab Utama)
============================================================================ */
{
  const B = 120.0;
  const s = createStage('b09_office_gap_bridge', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'strategy_warroom');

  // Kiri (0.20s): Pondasi Tahap Awal yang Retak ("Lemahnya penggalian kebutuhan di tahap awal ini")
  const cliffL = G({ transform: 'translate(510, 420)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-285, -165, 570, 320, WHITE, 28, cliffL, { stroke: CORAL_ALERT, 'stroke-width': 3.5 });
  const baseBlock = G({}, cliffL);
  R(-185, -68, 370, 108, SLATE_LIGHT, 16, baseBlock, { stroke: NAVY, 'stroke-width': 3 });
  // Garis retakan merah di pondasi tahap awal
  PA('M -25 -68 L 5 -22 L -18 8 L 14 40', 'none', baseBlock, { stroke: CORAL_ALERT, 'stroke-width': 5, 'stroke-linejoin': 'round' });
  const weakLbl = G({}, cliffL);
  drawAnimCross(weakLbl, -152, 92, B + 1.15, 24, CORAL_ALERT);
  TX(18, 100, 'Penggalian Awal Lemah', 21, NAVY, weakLbl, { weight: 600 });
  pill(cliffL, 0, -194, 245, 38, 'Pondasi Tahap Awal', 15, NAVY, WHITE, B + 0.28);

  // Kanan (2.90s): Peringatan Penyebab Utama Kegagalan ("adalah salah satu penyebab utama")
  const causeR = G({ transform: 'translate(1410, 420)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-285, -165, 570, 320, NAVY, 28, causeR, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  const warnTri = G({}, causeR);
  CI(0, -32, 62, 'rgba(255,213,107,0.18)', warnTri, { stroke: GOLD_ACCENT, 'stroke-width': 3 });
  PA('M 0 -76 L 44 -2 L -44 -2 Z', GOLD_ACCENT, warnTri, { stroke: NAVY, 'stroke-width': 3, 'stroke-linejoin': 'round' });
  TX(0, -14, '!', 36, NAVY, warnTri, { weight: 700 });
  const causeLbl = G({}, causeR);
  TX(0, 92, 'Penyebab Utama Gagal', 23, GOLD_ACCENT, causeLbl, { weight: 600 });

  mkChar(s.hero, 960, 812, 0.80, 'raka', 1, 'worried', 'sad');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(cliffL, t, B + 0.18, 0.95);
    revealOneByOne(causeR, t, B + 2.88, 0.85);
  });
}

/* ============================================================================
   SCENE B10 (Slot 9: 135..149.5s | Timeline 113.15s – 119.52s · dur = 6.37s)
   EXACT VO (URUTAN KATA 100% PRESISI!):
   - 0.05..2.80s: "sebuah solusi CRM(0.51s) tidak memberikan(1.13s) nilai(1.71s) bisnis(1.93s) yang diharapkan,(2.43s)"
   - 3.59..5.60s: "meskipun(3.59s) secara teknis(4.07s) implementasinya(4.39s) berhasil.(5.37s)"
   METAFORA SEDERHANA & SIMETRIS:
   1. Kiri (0.20s): Permata Nilai Kosong & Panah Turun (✕ Minim Nilai Bisnis)
   2. Tengah (3.20s): Badge ≠
   3. Kanan (3.60s): Roda Gigi Mesin Berputar Mulus (☑ Teknis Berhasil)
============================================================================ */
{
  const B = 135.0;
  const s = setupStockStage(
    'b10_stock_omnichannel_platform',
    B, B + 14.5,
    'assets/stock/stock_04_a.jpg',
    'assets/stock/stock_04_b.jpg'
  );

  const b10Stage = G({ filter: 'url(#propRimShadow)' }, s.ui);

  // 1. Kartu Kiri (x=615 — Muncul PERTAMA saat "tidak memberikan nilai bisnis yang diharapkan"!)
  const valCard = G({ transform: 'translate(615, 450)' }, b10Stage);
  R(-215, -135, 430, 270, 'rgba(20, 27, 61, 0.94)', 26, valCard, { stroke: CORAL_ALERT, 'stroke-width': 3.5 });
  const gemG = G({ transform: 'translate(-18, -24)' }, valCard);
  PA('M -44 -14 L -22 -42 L 22 -42 L 44 -14 L 0 38 Z', 'rgba(150, 151, 153, 0.25)', gemG, {
    stroke: SLATE_LIGHT,
    'stroke-width': 3,
    'stroke-dasharray': '7 5'
  });
  LN('M 56 -34 L 56 26', CORAL_ALERT, 6, gemG);
  PA('M 42 12 L 56 30 L 70 12', 'none', gemG, { stroke: CORAL_ALERT, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const valLbl = G({}, valCard);
  drawAnimCross(valLbl, -124, 82, B + 1.55, 24, CORAL_ALERT);
  TX(16, 90, 'Minim Nilai Bisnis', 22, WHITE, valLbl, { weight: 600 });

  // 2. Konektor Tengah (x=960 — Muncul saat transisi "meskipun...")
  const neqBadge = G({ transform: 'translate(960, 450)' }, b10Stage);
  CI(0, 0, 42, NAVY, neqBadge, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  LN('M -16 -8 L 16 -8 M -16 8 L 16 8', WHITE, 5, neqBadge);
  LN('M -14 18 L 14 -18', CORAL_ALERT, 5, neqBadge);

  // 3. Kartu Kanan (x=1305 — Muncul KEDUA tepat saat "meskipun secara teknis implementasinya berhasil"!)
  const techCard = G({ transform: 'translate(1305, 450)' }, b10Stage);
  R(-215, -135, 430, 270, 'rgba(253, 254, 254, 0.96)', 26, techCard, { stroke: TEAL, 'stroke-width': 3.5 });
  const gearWrap = G({ transform: 'translate(0, -24)' }, techCard);
  const gearSpin = G({}, gearWrap);
  for (let k = 0; k < 8; k++) {
    R(-11, -56, 22, 18, TEAL, 4, gearSpin, { transform: 'rotate(' + (k * 45) + ')' });
  }
  CI(0, 0, 42, TEAL, gearSpin);
  CI(0, 0, 18, WHITE, gearSpin, { stroke: NAVY, 'stroke-width': 4 });
  const techLbl = G({}, techCard);
  drawAnimCheckbox(techLbl, -116, 82, B + 4.85, 25, TEAL, WHITE);
  TX(18, 90, 'Teknis Berhasil', 23, NAVY, techLbl, { weight: 600 });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(valCard, t, B + 0.25, 0.90);
    revealOneByOne(neqBadge, t, B + 3.20, 0.25);
    revealOneByOne(techCard, t, B + 3.60, 0.85);
    const deg = Math.max(0, t - (B + 3.50)) * 55;
    gearSpin.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ')');
  });
}

/* ============================================================================
   SCENE B11 (Slot 10: 150..164.5s | Timeline 125.70s – 130.85s · dur = 5.15s)
   EXACT VO:
   "Kebutuhan(0.34s) fungsional(0.34s) menjelaskan(0.95s) fitur(1.72s) atau(2.07s)
    kemampuan(2.35s) yang harus(3.26s) dimiliki(3.61s) solusi,(4.17s)"
   METAFORA: Toples Kaca Besar "Kebutuhan Fungsional" diisi Batu Besar Fitur & Kemampuan!
============================================================================ */
{
  const B = 150.0;
  const s = createStage('b11_office_auto_log_access', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'open_workspace');

  const jarStage = G({ transform: 'translate(960, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  const jarCard = G({}, jarStage);
  R(-350, -190, 700, 365, WHITE, 30, jarCard, { stroke: TEAL, 'stroke-width': 3.5 });
  pill(jarCard, 0, -218, 285, 40, 'Kebutuhan Fungsional', 16, TEAL, WHITE, B + 0.22);

  // Badan Toples Kaca Prioritas
  const jarGlass = G({}, jarStage);
  R(-195, -118, 390, 200, 'rgba(220, 242, 248, 0.68)', 38, jarGlass, { stroke: TEAL, 'stroke-width': 5 });
  PA('M -165 -92 L -165 52', 'none', jarGlass, { stroke: WHITE, 'stroke-width': 6, 'stroke-linecap': 'round' });

  // Batu Besar 1 (1.70s: "fitur")
  const stone1 = G({}, jarStage);
  R(-152, -26, 128, 86, TEAL, 43, stone1, { stroke: WHITE, 'stroke-width': 3 });
  TX(-88, 24, 'Fitur', 20, WHITE, stone1, { weight: 600 });

  // Batu Besar 2 (2.30s: "atau kemampuan") — kapsul batu lebar agar teks 'Kemampuan' punya ruang lega di kiri-kanan
  const stone2 = G({}, jarStage);
  R(-6, -26, 162, 86, NAVY, 43, stone2, { stroke: WHITE, 'stroke-width': 3 });
  TX(75, 23, 'Kemampuan', 18, GOLD_ACCENT, stone2, { weight: 600 });

  // Tutup Toples & Badge Mengunci (3.45s: "yang harus dimiliki solusi")
  const lidG = G({}, jarStage);
  R(-118, -144, 236, 26, NAVY, 10, lidG, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
  drawAnimCheckbox(lidG, -155, 128, B + 3.65, 25, TEAL, WHITE);
  TX(18, 136, 'Wajib Dimiliki Solusi', 22, NAVY, lidG, { weight: 600 });

  mkChar(s.hero, 235, 810, 0.84, 'raka', 1, 'pointR', 'happy');
  mkChar(s.hero, 1685, 810, 0.80, 'nadia', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(jarCard, t, B + 0.12, 0.30);
    revealOneByOne(jarGlass, t, B + 0.55, 0.30);
    revealOneByOne(stone1, t, B + 1.68, 0.30);
    revealOneByOne(stone2, t, B + 2.28, 0.30);
    revealOneByOne(lidG, t, B + 3.40, 0.45);
  });
}

/* ============================================================================
   SCENE B12 (Slot 11: 165..179.5s | Timeline 130.85s – 137.35s · dur = 6.50s)
   SCENE SCREENSHOT USER — TIMING DIPASKAN 100% KATA DEMI KATA DENGAN VO!
   EXACT VO:
   - 0.17..2.95s: "misalnya(0.17s) kemampuan(0.33s) mencatat(0.79s) riwayat(1.32s)
                   interaksi(1.78s) lintas(2.37s) channel(2.76s)"
   - 3.31..5.20s: "atau(3.31s) membuat(3.60s) tiket(4.11s) secara(4.51s) otomatis.(4.92s)"
============================================================================ */
{
  const B = 165.0;
  const s = createStage('b12_office_functional_req', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'cx_command_floor');

  // KARTU KIRI (0.18s .. 3.00s): Buku Jurnal Berpena ("mencatat riwayat interaksi lintas channel")
  const bookCard = G({ transform: 'translate(495, 395)', filter: 'url(#propRimShadow)' }, s.hero);
  const bookBg = G({}, bookCard);
  R(-275, -175, 550, 340, WHITE, 28, bookBg, { stroke: TEAL, 'stroke-width': 3.5 });

  const openBook = G({}, bookCard);
  PA('M -190 -85 Q -95 -105 0 -82 L 0 75 Q -95 55 -190 75 Z', TEAL_PALE, openBook, { stroke: NAVY, 'stroke-width': 3 });
  PA('M 0 -82 Q 95 -105 190 -85 L 190 75 Q 95 55 0 75 Z', WHITE, openBook, { stroke: NAVY, 'stroke-width': 3 });

  // 3 Catatan Lintas Channel terisi berurutan saat "mencatat(0.79s) riwayat(1.32s) interaksi lintas channel(2.37s)"
  const chRow1 = G({}, bookCard);
  CI(-145, -42, 11, '#2ECC8F', chRow1);
  LN('M -120 -42 L -35 -42', TEAL, 6, chRow1);

  const chRow2 = G({}, bookCard);
  CI(-145, -4, 11, NAVY, chRow2);
  LN('M -120 -4 L -35 -4', NAVY, 6, chRow2);

  const chRow3 = G({}, bookCard);
  CI(45, -42, 11, TEAL, chRow3);
  LN('M 70 -42 L 150 -42', TEAL, 6, chRow3);
  drawAnimClockIcon(chRow3, 95, 20, B + 1.50, 22, TEAL);

  const penWrap = G({}, bookCard);
  const penInner = G({ transform: 'translate(85, -45) rotate(-32)' }, penWrap);
  R(-8, -58, 16, 56, NAVY, 4, penInner, { stroke: GOLD_ACCENT, 'stroke-width': 2 });
  PA('M -8 -2 L 8 -2 L 0 18 Z', GOLD_ACCENT, penInner);

  const bookLbl = G({}, bookCard);
  drawAnimCheckbox(bookLbl, -152, 122, B + 2.10, 25, TEAL, WHITE);
  TX(18, 130, 'Catat Lintas Kanal', 22, NAVY, bookLbl, { weight: 600 });

  // KARTU KANAN (BARU MUNCUL TEPAT DI 3.32s SAAT KATA "atau membuat tiket secara otomatis"!)
  const ticketCard = G({ transform: 'translate(1425, 395)', filter: 'url(#propRimShadow)' }, s.hero);
  const ticketBg = G({}, ticketCard);
  R(-275, -175, 550, 340, NAVY, 28, ticketBg, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });

  // Mesin Pembuat Tiket Otomatis
  const machineG = G({}, ticketCard);
  R(-135, -108, 270, 74, '#1E7A85', 16, machineG, { stroke: WHITE, 'stroke-width': 3 });
  R(-95, -52, 190, 12, NAVY_DEEP, 6, machineG);
  CI(-95, -75, 8, '#2ECC8F', machineG);
  CI(-70, -75, 8, GOLD_ACCENT, machineG);

  // Kertas Tiket Emas keluar otomatis saat "tiket(4.11s) secara otomatis(4.92s)"
  const ticketOutWrap = G({}, ticketCard);
  const ticketOut = G({ transform: 'translate(0, -10)' }, ticketOutWrap);
  R(-82, -24, 164, 92, GOLD_ACCENT, 14, ticketOut, { stroke: WHITE, 'stroke-width': 3 });
  LN('M -52 2 L 52 2 M -52 24 L 25 24', NAVY, 5, ticketOut);
  TX(0, -4, 'TIKET #01', 16, NAVY, ticketOut, { weight: 700 });

  const ticketLbl = G({}, ticketCard);
  drawAnimCheckbox(ticketLbl, -135, 122, B + 4.80, 25, TEAL, WHITE);
  TX(18, 130, 'Tiket Otomatis', 23, WHITE, ticketLbl, { weight: 600 });

  const rakaB12 = mkChar(s.hero, 960, 812, 0.80, 'raka', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    // Kartu Kiri muncul & menulis pada 0.15s .. 2.40s
    revealOneByOne(bookBg, t, B + 0.15, 0.20);
    revealOneByOne(openBook, t, B + 0.35, 0.25);
    revealOneByOne(penWrap, t, B + 0.65, 0.20);
    revealOneByOne(chRow1, t, B + 0.80, 0.20);
    revealOneByOne(chRow2, t, B + 1.35, 0.20);
    revealOneByOne(chRow3, t, B + 1.80, 0.22);
    revealOneByOne(bookLbl, t, B + 2.05, 0.18);

    const wx = 85 + Math.sin((t - B) * 5.2) * 26;
    const wy = -45 + Math.cos((t - B) * 2.6) * 7;
    penInner.setAttribute('transform', 'translate(' + wx.toFixed(1) + ',' + wy.toFixed(1) + ') rotate(-32)');

    // Kartu Kanan 100% TERSEMBUNYI sebelum 3.32s ("atau membuat tiket secara otomatis")!
    revealOneByOne(ticketBg, t, B + 3.32, 0.22);
    revealOneByOne(machineG, t, B + 3.55, 0.25);
    revealOneByOne(ticketOutWrap, t, B + 3.95, 0.25);
    revealOneByOne(ticketLbl, t, B + 4.65, 0.25);

    const slideY = -28 + easeOutBack(clamp01((t - (B + 3.95)) / 0.65)) * 34;
    ticketOut.setAttribute('transform', 'translate(0,' + slideY.toFixed(1) + ')');

    // Raka menunjuk kiri saat Kartu Kiri dibahas, lalu berbalik menunjuk kanan tepat di 3.30s!
    if (t < B + 3.25) {
      poseChar(rakaB12, t, 'presentLeft', 'happy', 0);
    } else {
      blendCharPose(rakaB12, t, 'presentLeft', 'presentRight', B + 3.25, 0.50, 'happy', 0);
    }
  });
}

/* ============================================================================
   SCENE B13 (Slot 12: 180..194.5s | Timeline 137.35s – 142.05s · dur = 4.70s)
   EXACT VO:
   "Kebutuhan(0.11s) non-fungsional(0.11s) menjelaskan(0.95s) kualitas(1.76s)
    dan batasan(2.64s) operasional(3.09s) solusi,(3.91s)"
   METAFORA POHON CRM: Akar Non-Fungsional (0.15s) -> Batang Kualitas (1.75s) -> Tajuk Operasional (2.95s)
============================================================================ */
{
  const B = 180.0;
  const s = setupStockStage(
    'b13_stock_nonfunctional_ops',
    B, B + 14.5,
    'assets/stock/stock_05_a.jpg',
    'assets/stock/stock_05_b.jpg'
  );

  const treeCard = G({ transform: 'translate(960, 445)', filter: 'url(#propRimShadow)' }, s.ui);
  const bgG = G({}, treeCard);
  R(-480, -245, 960, 480, 'rgba(20, 27, 61, 0.90)', 30, bgG, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
  R(-476, 75, 952, 156, 'rgba(39, 150, 163, 0.20)', 24, bgG);
  LN('M -445 75 L 445 75', GOLD_ACCENT, 4, bgG);

  // 1. Akar Pohon (0.15s: "Kebutuhan non-fungsional")
  const rootsG = G({}, treeCard);
  PA('M 0 75 C -35 125 -115 155 -210 185', 'none', rootsG, { stroke: GOLD_ACCENT, 'stroke-width': 10, 'stroke-linecap': 'round' });
  PA('M 0 75 C -15 135 -45 178 -85 205', 'none', rootsG, { stroke: TEAL_LIGHT, 'stroke-width': 8, 'stroke-linecap': 'round' });
  PA('M 0 75 C 18 135 55 178 95 205', 'none', rootsG, { stroke: TEAL_LIGHT, 'stroke-width': 8, 'stroke-linecap': 'round' });
  PA('M 0 75 C 40 125 120 155 215 185', 'none', rootsG, { stroke: GOLD_ACCENT, 'stroke-width': 10, 'stroke-linecap': 'round' });
  pill(rootsG, 0, 158, 325, 40, 'Akar: Non-Fungsional', 16, TEAL, WHITE, B + 0.25);

  // 2. Batang Kokoh (1.70s: "kualitas...")
  const trunkG = G({}, treeCard);
  PA('M -38 75 C -32 10 -26 -35 -24 -75 L 24 -75 C 26 -35 32 10 38 75 Z', '#D9A76C', trunkG, { stroke: WHITE, 'stroke-width': 2.5 });
  pill(trunkG, 235, 8, 255, 38, 'Kualitas Sistem', 15, WHITE, NAVY, B + 1.75);

  // 3. Tajuk Daun & Buah (2.85s: "...dan batasan operasional solusi")
  const crownG = G({}, treeCard);
  CI(-78, -118, 62, '#1E7A85', crownG);
  CI(78, -118, 62, '#1E7A85', crownG);
  CI(0, -148, 78, TEAL, crownG, { stroke: TEAL_LIGHT, 'stroke-width': 3 });
  CI(-45, -142, 12, GOLD_ACCENT, crownG);
  CI(42, -132, 12, GOLD_ACCENT, crownG);
  CI(5, -172, 12, GOLD_ACCENT, crownG);
  pill(crownG, -245, -145, 265, 38, 'Batasan Operasional', 15, NAVY, TEAL_LIGHT, B + 2.95);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(bgG, t, B + 0.08, 0.20);
    revealOneByOne(rootsG, t, B + 0.18, 0.35);
    revealOneByOne(trunkG, t, B + 1.65, 0.25);
    revealOneByOne(crownG, t, B + 2.55, 0.25);
  });
}

/* ============================================================================
   SCENE B14 (Slot 13: 195..209.5s | Timeline 142.05s – 150.82s · dur = 8.77s)
   EXACT VO (4 CONTOH NON-FUNGSIONAL MUNCUL TEPAT SESUAI URUTAN & DETIK VO!):
   1. 0.46..2.67s: "misalnya skalabilitas(0.46s) untuk melayani ribuan(2.25s) pengguna,(2.67s)"
   2. 3.40..4.02s: "kemudahan(3.40s) pemeliharaan,(4.02s)"
   3. 5.00..5.57s: "keamanan(5.00s) data,(5.57s)"
   4. 6.42..7.35s: "atau kecepatan(6.42s) respon(6.92s) sistem.(7.35s)"
============================================================================ */
{
  const B = 195.0;
  const s = createStage('b14_office_four_nonfunctional', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'it_architecture_lab');

  const guards = [
    { x: 465,  y: 285, t0: B + 0.30, title: 'Skalabilitas Pengguna', col: TEAL, kind: 'scale' },
    { x: 1455, y: 285, t0: B + 3.35, title: 'Mudah Dipelihara',      col: NAVY, kind: 'wrench' },
    { x: 465,  y: 515, t0: B + 4.95, title: 'Keamanan Data',         col: NAVY, kind: 'castle' },
    { x: 1455, y: 515, t0: B + 6.35, title: 'Respon Cepat',          col: TEAL, kind: 'bolt' }
  ];

  let speedPtr = null;
  const guardCards = [];

  guards.forEach((gItem) => {
    const card = G({ transform: 'translate(' + gItem.x + ',' + gItem.y + ')', filter: 'url(#propRimShadow)' }, s.hero);
    R(-265, -88, 530, 176, WHITE, 26, card, { stroke: gItem.col, 'stroke-width': 3.5 });

    const iconBox = G({}, card);
    R(-240, -64, 128, 128, gItem.col, 22, iconBox);

    if (gItem.kind === 'scale') {
      // 3 Siluet Pengguna & Panah Ekspansi Skalabilitas
      CI(-198, -8, 12, WHITE, iconBox);
      PA('M -216 26 C -216 8 -180 8 -180 26 Z', WHITE, iconBox);
      CI(-154, -8, 12, TEAL_LIGHT, iconBox);
      PA('M -172 26 C -172 8 -136 8 -136 26 Z', TEAL_LIGHT, iconBox);
      CI(-176, -22, 14, GOLD_ACCENT, iconBox);
      PA('M -198 18 C -198 -4 -154 -4 -154 18 Z', GOLD_ACCENT, iconBox);
    } else if (gItem.kind === 'wrench') {
      // Roda Gigi & Kunci Pemeliharaan Mudah
      CI(-176, 0, 32, 'none', iconBox, { stroke: TEAL_LIGHT, 'stroke-width': 7, 'stroke-dasharray': '14 8' });
      CI(-176, 0, 14, GOLD_ACCENT, iconBox);
    } else if (gItem.kind === 'castle') {
      // Benteng Kastil & Perisai Keamanan Data
      PA('M -208 -38 L -196 -38 L -196 -26 L -182 -26 L -182 -38 L -170 -38 L -170 -26 L -156 -26 L -156 -38 L -144 -38 L -144 38 L -208 38 Z', TEAL_LIGHT, iconBox);
      PA('M -176 -12 L -156 -4 L -156 16 C -156 30 -176 40 -176 40 C -176 40 -196 30 -196 16 L -196 -4 Z', GOLD_ACCENT, iconBox);
    } else {
      // Speedometer Kecepatan Respon Sistem
      PA('M -216 24 A 40 40 0 1 1 -136 24', 'none', iconBox, { stroke: WHITE, 'stroke-width': 6 });
      speedPtr = LN('M -176 20 L -148 -14', GOLD_ACCENT, 6, iconBox);
      CI(-176, 20, 8, WHITE, iconBox);
    }

    const txtG = G({}, card);
    TXS(-90, 9, gItem.title, 23, NAVY, txtG, { weight: 600 });
    drawAnimCheckbox(txtG, 215, 0, gItem.t0 + 0.55, 25, gItem.col, WHITE);
    guardCards.push({ card, t0: gItem.t0 });
  });

  mkChar(s.hero, 960, 810, 0.84, 'raka', 1, 'pointR', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    guardCards.forEach((gc) => revealOneByOne(gc.card, t, gc.t0, 0.50));
    if (speedPtr) {
      const sp = easeOutBack(clamp01((t - (B + 6.55)) / 0.80));
      const ang = -72 + sp * 96;
      speedPtr.setAttribute('transform', 'translate(-176,20) rotate(' + ang.toFixed(1) + ') translate(176,-20)');
    }
  });
}

/* ============================================================================
   SCENE B15 (Slot 14: 210..224.5s | Timeline 153.75s – 164.80s · dur = 11.05s)
   EXACT VO:
   - 0.00..1.40s: "Kualitas sistem(0.26s) dan kualitas informasi(1.14s)"
   - 1.93..3.45s: "memberikan pengaruh(2.43s) yang setara(3.23s)"
   - 3.63..5.00s: "terhadap kepuasan(4.16s) pengguna(4.73s)"
   - 5.37..7.40s: "dibandingkan kelengkapan(6.13s) fitur(6.82s) semata,(7.31s)"
   - 7.63..10.30s: "sehingga tidak boleh diabaikan(8.75s) dalam perumusan kebutuhan.(10.20s)"
============================================================================ */
{
  const B = 210.0;
  const s = createStage('b15_office_balance_scale', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'strategy_warroom');

  const scaleWorld = G({}, s.hero);
  const pedestalG = G({}, scaleWorld);
  R(825, 635, 270, 28, NAVY, 10, pedestalG);
  R(870, 608, 180, 27, TEAL, 8, pedestalG);
  PA('M 942 215 L 978 215 L 996 608 L 924 608 Z', NAVY, pedestalG);

  const beamWrap = G({}, scaleWorld);
  const beamGroup = G({ transform: 'translate(960, 215)' }, beamWrap);
  const beamBarG = G({}, beamGroup);
  R(-580, -10, 1160, 20, TEAL, 10, beamBarG, { stroke: NAVY, 'stroke-width': 3 });
  CI(0, 0, 32, GOLD_ACCENT, beamBarG, { stroke: NAVY, 'stroke-width': 4 });

  // Piringan Kiri (0.25s: "Kualitas sistem dan kualitas informasi")
  const panLGroup = G({}, beamGroup);
  LN('M -485 10 L -565 118 M -485 10 L -405 118', NAVY, 4, panLGroup);
  const panL = G({ transform: 'translate(-485, 195)', filter: 'url(#propRimShadow)' }, panLGroup);
  R(-225, -82, 450, 164, WHITE, 24, panL, { stroke: NAVY, 'stroke-width': 3.5 });
  PA('M 0 -54 L 36 -38 L 36 -4 C 36 18 0 32 0 32 C 0 32 -36 18 -36 -4 L -36 -38 Z', NAVY, panL);
  PA('M -4 -36 L -14 -10 L 2 -10 L -6 14 L 16 -14 L 0 -14 Z', GOLD_ACCENT, panL);
  TX(0, 62, 'Kualitas Sistem & Info', 22, NAVY, panL, { weight: 600 });

  // Badge Poros Tengah (4.05s: "terhadap kepuasan pengguna")
  const eqBadge = G({ transform: 'translate(960, 435)', filter: 'url(#propRimShadow)' }, scaleWorld);
  R(-185, -76, 370, 152, NAVY, 26, eqBadge, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  drawAnimCheckbox(eqBadge, -132, 0, B + 8.55, 26, TEAL, WHITE);
  TX(18, 9, 'Kepuasan Pengguna', 21, WHITE, eqBadge, { weight: 600 });

  // Piringan Kanan (5.95s: "dibandingkan kelengkapan fitur semata")
  const panRGroup = G({}, beamGroup);
  LN('M 485 10 L 405 118 M 485 10 L 565 118', NAVY, 4, panRGroup);
  const panR = G({ transform: 'translate(485, 195)', filter: 'url(#propRimShadow)' }, panRGroup);
  R(-225, -82, 450, 164, WHITE, 24, panR, { stroke: TEAL, 'stroke-width': 3.5 });
  PA('M -45 -25 L -22 -52 L 22 -52 L 45 -25 L 0 22 Z', TEAL, panR, { stroke: NAVY, 'stroke-width': 2.5 });
  TX(0, 62, 'Kelengkapan Fitur', 23, TEAL, panR, { weight: 600 });

  mkChar(s.hero, 145, 810, 0.84, 'raka', 1, 'pointR', 'happy');
  mkChar(s.hero, 1775, 810, 0.80, 'nadia', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(pedestalG, t, B + 0.10, 0.25);
    revealOneByOne(beamBarG, t, B + 0.20, 0.25);
    revealOneByOne(panLGroup, t, B + 0.35, 0.45);
    revealOneByOne(eqBadge, t, B + 4.05, 0.45);
    revealOneByOne(panRGroup, t, B + 5.95, 0.45);

    const lt = Math.max(0, t - (B + 2.2));
    const tilt = Math.sin(lt * 3.0) * Math.exp(-lt * 0.65) * 6.0;
    beamGroup.setAttribute('transform', 'translate(960, 215) rotate(' + tilt.toFixed(2) + ')');
  });
}

/* ============================================================================
   SCENE B16 (Slot 15: 225..239.5s | Timeline 164.80s – 171.47s · dur = 6.67s)
   EXACT VO:
   - 0.80..2.20s: "Requirement(0.80s) solusi(1.07s) CRM(1.49s) yang solid(2.05s)"
   - 2.46..3.80s: "lahir(2.46s) dari penerjemahan(3.20s)"
   - 4.18..5.80s: "data(4.18s) pelanggan(4.51s) yang tervalidasi(5.57s)"
   METAFORA PENDAKIAN GUNUNG: Puncak Bendera "Requirement CRM Solid" + Pos Lereng & Kaki Gunung!
============================================================================ */
{
  const B = 225.0;
  const s = setupStockStage(
    'b16_stock_executive_blueprint',
    B, B + 14.5,
    'assets/stock/stock_06_a.jpg',
    'assets/stock/stock_06_b.jpg'
  );

  const climbStage = G({ transform: 'translate(960, 465)', filter: 'url(#propRimShadow)' }, s.ui);

  const mtnBase = G({}, climbStage);
  PA('M -680 230 L -360 45 L -125 88 L 125 -78 L 255 -32 L 435 -215 L 690 230 Z', 'rgba(20, 27, 61, 0.90)', mtnBase, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.5,
    'stroke-linejoin': 'round'
  });
  PA('M 435 -215 L 355 -112 L 405 -95 L 435 -125 L 470 -92 L 515 -112 Z', WHITE, mtnBase);
  PA('M -490 185 Q -320 65 -90 42 Q 115 -78 245 -35 Q 345 -135 430 -210', 'none', mtnBase, {
    stroke: GOLD_ACCENT,
    'stroke-width': 5,
    'stroke-dasharray': '14 10'
  });

  // 1. Puncak Gunung (0.80s: "Requirement solusi CRM yang solid")
  const summitG = G({ transform: 'translate(435, -215)' }, climbStage);
  LN('M 0 0 L 0 -108', WHITE, 6, summitG);
  const flagCloth = PA('M 0 -104 Q 55 -118 110 -98 Q 165 -80 218 -96 L 218 -42 Q 162 -26 110 -44 Q 55 -62 0 -48 Z', TEAL, summitG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3
  });
  TX(110, -67, 'Requirement Solid', 18, WHITE, summitG, { weight: 600 });
  drawAnimCheckbox(summitG, -34, -22, B + 1.85, 26, TEAL, WHITE);

  // 2. Pos Lereng Tengah (3.00s: "lahir dari penerjemahan")
  const campMid = G({ transform: 'translate(45, -35)' }, climbStage);
  CI(0, 0, 26, TEAL, campMid, { stroke: WHITE, 'stroke-width': 3 });
  TX(0, 7, '02', 18, WHITE, campMid, { weight: 600 });
  pill(campMid, 0, 52, 235, 36, 'Penerjemahan Data', 15, WHITE, NAVY, B + 3.10);

  // 3. Pos Kaki Gunung (4.20s: "data pelanggan yang tervalidasi")
  const campBase = G({ transform: 'translate(-415, 125)' }, climbStage);
  CI(0, 0, 26, NAVY, campBase, { stroke: GOLD_ACCENT, 'stroke-width': 3 });
  TX(0, 7, '01', 18, WHITE, campBase, { weight: 600 });
  pill(campBase, 0, 52, 225, 36, 'Data Tervalidasi', 15, TEAL, WHITE, B + 4.35);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    revealOneByOne(mtnBase, t, B + 0.18, 0.35);
    revealOneByOne(summitG, t, B + 0.80, 0.45);
    revealOneByOne(campMid, t, B + 3.00, 0.40);
    revealOneByOne(campBase, t, B + 4.25, 0.45);

    const wave = Math.sin((t - B) * 5.0) * 7;
    flagCloth.setAttribute(
      'd',
      'M 0 -104 Q 55 ' + (-116 + wave).toFixed(1) + ' 110 -98 Q 165 ' + (-82 - wave).toFixed(1) + ' 218 -96 L 218 -42 Q 162 ' + (-28 - wave).toFixed(1) + ' 110 -44 Q 55 ' + (-60 + wave).toFixed(1) + ' 0 -48 Z'
    );
  });
}

/* ============================================================================
   SCENE B03B (Slot 16: 240..254.5s | Timeline 39.95s – 48.65s [00:40 – 00:50] · dur = 8.70s)
   EXACT VO:
   - 0.31..2.50s: "Sementara hasil customer journey(0.63..1.20s) dan voice of customer(1.91..2.42s)"
   - 3.08..4.60s: "menunjukkan titik-titik(3.79s) di mana"
   - 4.92..7.80s: "solusi(4.92s) perlu memberikan dukungan(6.45s) paling(7.08s) besar.(7.52s)"
============================================================================ */
{
  const B = 240.0;
  const s = createStage('b03b_story_journey_voc_support', B, B + 14.5, 'light');
  drawCorporateOfficeEnv(s, 'cx_command_floor');

  // Babak 1 (Kiri): Customer Journey (0.55s) + Voice of Customer Megafon (1.85s)
  const act1 = G({ transform: 'translate(395, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  const act1Bg = G({}, act1);
  R(-225, -165, 450, 310, WHITE, 26, act1Bg, { stroke: TEAL, 'stroke-width': 3.5 });
  pill(act1Bg, 0, -192, 285, 38, 'Perjalanan & Suara', 15, NAVY, TEAL_LIGHT, B + 0.50);

  const pathStepG = G({}, act1);
  PA('M -155 -45 Q -75 -85 0 -45 T 155 -45', 'none', pathStepG, { stroke: TEAL, 'stroke-width': 6, 'stroke-dasharray': '10 8' });
  CI(-155, -45, 20, TEAL, pathStepG);
  CI(0, -45, 20, TEAL, pathStepG);
  pinIcon(pathStepG, 155, -45, 0.56, NAVY);

  const vocSpeech = G({}, act1);
  R(-185, 16, 370, 86, NAVY, 20, vocSpeech, { stroke: TEAL_LIGHT, 'stroke-width': 2.5 });
  megaphoneIcon(vocSpeech, -125, 58, 0.72, TEAL_LIGHT, GOLD_ACCENT);
  TX(26, 66, '"Butuh Bantuan!"', 20, WHITE, vocSpeech, { weight: 600 });

  // Babak 2 (Tengah — 3.25s: "menunjukkan titik-titik...")
  const act2 = G({ transform: 'translate(960, 405)', filter: 'url(#propRimShadow)' }, s.hero);
  R(-215, -165, 430, 310, NAVY, 26, act2, { stroke: GOLD_ACCENT, 'stroke-width': 3.5 });
  const chasmG = G({}, act2);
  PA('M -185 85 L -185 -15 L -62 -15 L -32 85 Z', SLATE, chasmG);
  PA('M 32 85 L 62 -15 L 185 -15 L 185 85 Z', SLATE, chasmG);
  const beaconPulse = CI(0, -58, 44, 'rgba(255,213,107,0.22)', chasmG, { stroke: GOLD_ACCENT, 'stroke-width': 3 });
  PA('M 0 -92 L 32 -34 L -32 -34 Z', GOLD_ACCENT, chasmG, { stroke: NAVY, 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
  TX(0, -44, '!', 28, NAVY, chasmG, { weight: 700 });
  const chasmLbl = G({}, act2);
  TX(0, 118, 'Titik Kritis', 23, GOLD_ACCENT, chasmLbl, { weight: 600 });
  pill(act2, 0, -192, 255, 38, 'Celah Hambatan', 15, TEAL, WHITE, B + 3.45);

  // Babak 3 (Kanan — 5.00s: "solusi perlu memberikan dukungan paling besar")
  const act3 = G({ transform: 'translate(1525, 415)', filter: 'url(#propRimShadow)' }, s.hero);
  const act3Bg = G({}, act3);
  R(-225, -165, 450, 310, WHITE, 26, act3Bg, { stroke: NAVY, 'stroke-width': 3.5 });
  pill(act3Bg, 0, -192, 275, 38, 'Penopang Solusi CRM', 15, TEAL, WHITE, B + 5.10);

  const supportBridge = G({}, act3);
  R(-175, 28, 350, 26, NAVY, 10, supportBridge, { stroke: TEAL, 'stroke-width': 3 });
  PA('M -145 54 L -115 92 M 145 54 L 115 92', 'none', supportBridge, { stroke: TEAL, 'stroke-width': 7, 'stroke-linecap': 'round' });

  const umbrellaG = G({}, act3);
  PA('M -115 -38 A 115 95 0 0 1 115 -38 Z', TEAL, umbrellaG, { stroke: NAVY, 'stroke-width': 3 });
  LN('M 0 -38 L 0 36', NAVY, 6, umbrellaG);

  const supLbl = G({}, act3);
  drawAnimCheckbox(supLbl, -138, 106, B + 6.50, 25, TEAL, WHITE);
  TX(18, 114, 'Dukungan Besar', 22, NAVY, supLbl, { weight: 600 });

  const rakaB03B = mkChar(s.hero, 130, 812, 0.80, 'raka', 1, 'pointR', 'happy');
  const custB03B = mkScene01PersonaCustomer(s.hero, 675, 815, 0.76, 'housewife', -1);
  const nadiaB03B = mkChar(s.hero, 1790, 812, 0.78, 'nadia', -1, 'pointL', 'happy');

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.6) return;
    const wR = smoothWalkStep(t, B, 1.05);
    setCharPosAndOpacity(rakaB03B, lerp(60, 130, wR.posU), 812, 1);
    poseChar(rakaB03B, t, 'presentRight', 'happy', wR.walkEnv);

    const wC = smoothWalkStep(t, B + 0.2, 1.10);
    setCharPosAndOpacity(custB03B, lerp(735, 675, wC.posU), 815, 1);
    poseChar(custB03B, t, 'idle', 'happy', wC.walkEnv);

    const wN = smoothWalkStep(t, B + 5.0, 1.05);
    setCharPosAndOpacity(nadiaB03B, lerp(1860, 1790, wN.posU), 812, 1);
    blendCharPose(nadiaB03B, t, 'idle', 'presentLeft', B + 5.2, 0.60, 'happy', wN.walkEnv);

    revealOneByOne(act1Bg, t, B + 0.25, 0.30);
    revealOneByOne(pathStepG, t, B + 0.60, 0.45);
    revealOneByOne(vocSpeech, t, B + 1.85, 0.35);

    revealOneByOne(act2, t, B + 3.25, 0.85);

    revealOneByOne(act3Bg, t, B + 4.95, 0.30);
    revealOneByOne(supportBridge, t, B + 5.45, 0.35);
    revealOneByOne(umbrellaG, t, B + 5.95, 0.35);
    revealOneByOne(supLbl, t, B + 6.45, 0.30);

    const pSc = 1 + Math.sin((t - B) * 4.2) * 0.12;
    beaconPulse.setAttribute('r', (44 * pSc).toFixed(1));
  });
}

/* ============================================================================
   CAMERA KEYFRAMES (KEYS) — 1:1 REAL SECONDS (lt = t - st.startT)
   4 Prinsip Kamera Stabil: Less is More, Null Lock POI, Linear Spatial + Easy-Ease,
   Pure Horizontal Truck (Locked Y & Z) & Pure Dolly!
============================================================================ */
const KEYS = {
  b01_office_fit_vs_hype: [
    [0.0, 960, 485, 1.02],
    [2.4, 960, 485, 1.02],
    [3.5, 960, 465, 1.16],
    [4.8, 960, 465, 1.16]
  ],
  b02_stock_data_validation: [
    [0.0, 960, 540, 1.00],
    [5.0, 960, 540, 1.00]
  ],
  b03_office_translation_bridge: [
    [0.0, 450, 480, 1.25],
    [1.9, 450, 480, 1.25],
    [2.7, 960, 480, 1.25],
    [5.4, 960, 480, 1.25],
    [6.2, 1470, 480, 1.25],
    [8.3, 1470, 480, 1.25],
    [9.3, 960, 505, 1.00]
  ],
  b03b_story_journey_voc_support: [
    [0.0, 465, 480, 1.25],
    [2.6, 465, 480, 1.25],
    [3.5, 960, 480, 1.25],
    [4.6, 960, 480, 1.25],
    [5.5, 1455, 480, 1.25],
    [7.6, 1455, 480, 1.25],
    [8.6, 960, 505, 1.00]
  ],
  b04_office_three_techniques: [
    [0.0, 960, 490, 1.02],
    [5.8, 960, 490, 1.02],
    [7.4, 960, 485, 1.06],
    [8.7, 960, 485, 1.06]
  ],
  b05_stock_stakeholder_interview: [
    [0.0, 960, 540, 1.00],
    [12.0, 960, 540, 1.00]
  ],
  b06_office_journey_friction: [
    [0.0, 620, 480, 1.18],
    [4.2, 620, 480, 1.18],
    [5.2, 960, 490, 1.00],
    [7.0, 960, 490, 1.00]
  ],
  b07_stock_process_mapping: [
    [0.0, 960, 540, 1.00],
    [8.0, 960, 540, 1.00]
  ],
  b08_office_whatsapp_preference: [
    [0.0, 560, 470, 1.20],
    [2.5, 560, 470, 1.20],
    [3.3, 1360, 470, 1.20],
    [4.4, 1360, 470, 1.20],
    [5.1, 960, 495, 1.00]
  ],
  b09_office_gap_bridge: [
    [0.0, 560, 475, 1.18],
    [2.5, 560, 475, 1.18],
    [3.4, 960, 475, 1.00],
    [5.1, 960, 475, 1.00]
  ],
  b10_stock_omnichannel_platform: [
    [0.0, 960, 540, 1.00],
    [8.0, 960, 540, 1.00]
  ],
  b11_office_auto_log_access: [
    [0.0, 960, 485, 1.02],
    [1.6, 960, 485, 1.02],
    [3.5, 960, 465, 1.16],
    [5.2, 960, 465, 1.16]
  ],
  b12_office_functional_req: [
    [0.0, 520, 465, 1.24],
    [3.1, 520, 465, 1.24],
    [3.9, 1400, 465, 1.24],
    [5.5, 1400, 465, 1.24],
    [6.4, 960, 495, 1.00]
  ],
  b13_stock_nonfunctional_ops: [
    [0.0, 960, 540, 1.00],
    [6.0, 960, 540, 1.00]
  ],
  b14_office_four_nonfunctional: [
    [0.0, 960, 485, 1.00],
    [8.8, 960, 485, 1.06]
  ],
  b15_office_balance_scale: [
    [0.0, 960, 490, 1.00],
    [5.8, 960, 490, 1.00],
    [7.8, 960, 455, 1.20],
    [9.9, 960, 455, 1.20],
    [11.0, 960, 490, 1.00]
  ],
  b16_stock_executive_blueprint: [
    [0.0, 960, 540, 1.00],
    [8.0, 960, 540, 1.00]
  ]
};


function camAt(keys, t) {
  const n = keys.length;
  if (t <= keys[0][0]) return [keys[0][1], keys[0][2], keys[0][3]];
  if (t >= keys[n - 1][0]) return [keys[n - 1][1], keys[n - 1][2], keys[n - 1][3]];
  let i = 0;
  while (i < n - 2 && t >= keys[i + 1][0]) i++;
  const k0 = keys[i], k1 = keys[i + 1];
  const h = k1[0] - k0[0], u = (t - k0[0]) / h;
  const out = [];
  for (let c = 1; c <= 3; c++) {
    const p0 = k0[c], p1 = k1[c];
    const pm = i > 0 ? keys[i - 1] : null, pn = i + 2 < n ? keys[i + 2] : null;
    const sCur = (p1 - p0) / h;
    let m0 = 0, m1 = 0;
    if (pm) {
      const sPrev = (p0 - pm[c]) / (k0[0] - pm[0]);
      if (sPrev * sCur > 0) m0 = 0.35 * (sPrev + sCur);
    }
    if (pn) {
      const sNext = (pn[c] - p1) / (pn[0] - k1[0]);
      if (sCur * sNext > 0) m1 = 0.35 * (sCur + sNext);
    }
    const u2 = u * u, u3 = u2 * u;
    out.push((2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * h * m0 + (-2 * u3 + 3 * u2) * p1 + (u3 - u2) * h * m1);
  }
  return out;
}

const grainEl = $('#grainLayer');
function lerp(a, b, u) { return a + (b - a) * Math.max(0, Math.min(1, u)); }
function easeInOut(u) {
  u = Math.max(0, Math.min(1, u));
  return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

/* ============================================================================
   MOTION ENGINE (v7.0) - professional motion-design layer applied to EVERY reveal & camera move
   - Anticipation (wind-up) -> Fast-In/Slow-Out "pop" burst -> measured overshoot -> damped follow-through
   - Subtle squash & stretch aligned with the direction of travel
   - Organic arcs (independent X / Y curves + perpendicular arc offset = separated dimensions)
   - Staggered sequencing (2-frame steps, max 6 steps) for elements revealed on the same beat
   - Secondary action: radiating accent rays + particle sparks on primary reveals
   - Hold keyframe: hidden until its (staggered) start; EXACT identity transform once settled (no boomerang drift)
   - Camera: Hermite slow-in/slow-out + curved arc offsets, idle drift only while the camera is actually moving
============================================================================ */
const REV_FPS_STEP = 2 / 30;
function backOutC(v, c1) { v = clamp01(v); const c3 = c1 + 1; return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2); }
function sineIO(x) { return 0.5 - 0.5 * Math.cos(Math.PI * clamp01(x)); }
// progress curve: anticipation dip -> burst with overshoot -> damped follow-through. Returns p (0 -> ~1.05 -> 1)
function revCurve(w, c1) {
  const A = 0.15, DIP = 0.07;
  if (w <= 0) return 0;
  if (w < A) return -DIP * sineIO(w / A);
  if (w < 1) return -DIP + (1 + DIP) * backOutC((w - A) / (1 - A), c1);
  return 1;   // settled: perfectly still (no post-landing wobble)
}
let REV_READY = false;
function revInit() {
  const clusters = new Map();
  for (const rv of REVEALS) {
    const par = rv.g.parentNode;
    if (!clusters.has(par)) clusters.set(par, new Map());
    const m = clusters.get(par), key = Math.round(rv.t0 * 100);
    const n = m.get(key) || 0;
    rv.stag = Math.min(n, 6) * REV_FPS_STEP;   // progressive 2-frame stagger (1-3 frame rule)
    m.set(key, n + 1);
    rv.bb = null; rv.spark = null; rv.sparkTried = false;
  }
  REV_READY = true;
}
function revBBox(rv) {
  if (rv.bb) return rv.bb;
  try {
    const b = rv.g.getBBox();
    if (b.width > 0.5 || b.height > 0.5) { rv.bb = { cx: b.x + b.width / 2, cy: b.y + b.height / 2, w: b.width, h: b.height }; }
  } catch (e) {}
  return rv.bb;
}
function revMakeSpark(rv) {
  rv.sparkTried = true;
  if (rv.noSpark) return;
  const bb = rv.bb;
  if (!bb) return;
  if (!(rv.dx || rv.dy)) return;                     // only reveals that actually travel
  if (bb.w < 70 || bb.h < 30 || bb.w > 1100 || bb.h > 700) return;
  const par = rv.g.parentNode;
  if (par.__sparkCount && par.__sparkCount.has(Math.round(rv.t0 * 4))) return; // one burst per beat per layer
  par.__sparkCount = par.__sparkCount || new Set();
  par.__sparkCount.add(Math.round(rv.t0 * 4));
  const g = G({ opacity: 0 }, par);
  const r0 = Math.min(Math.hypot(bb.w, bb.h) / 2 * 0.62 + 10, 230);
  const rays = [], dots = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.31;
    const ln = N('line', { stroke: i % 2 ? '#5CE1E6' : '#FDFEFE', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
    rays.push({ ln, a, len: 14 + (i % 3) * 9 });
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.9;
    const c = N('circle', { r: 2.6 + (i % 3), fill: i % 2 ? '#5CE1E6' : '#FDFEFE' }, g);
    dots.push({ c, a, dr: 22 + (i * 7) % 26 });
  }
  rv.spark = { g, rays, dots, r0, cx: bb.cx, cy: bb.cy };
}
function revSparkUpdate(rv, t0e, t) {
  const sp = rv.spark;
  if (!sp) return;
  const u = (t - (t0e + 0.10)) / 0.55;
  if (u <= 0 || u >= 1) { sp.g.setAttribute('opacity', '0'); return; }
  const e = 1 - Math.pow(1 - u, 3);
  sp.g.setAttribute('opacity', (Math.sin(Math.PI * Math.pow(u, 0.6)) * 0.95).toFixed(3));
  sp.g.setAttribute('transform', 'translate(' + sp.cx.toFixed(1) + ',' + sp.cy.toFixed(1) + ')');
  for (const r of sp.rays) {
    const a0 = sp.r0 + e * 34, a1 = a0 + r.len * (1 - e * 0.7);
    r.ln.setAttribute('x1', (Math.cos(r.a) * a0).toFixed(1)); r.ln.setAttribute('y1', (Math.sin(r.a) * a0).toFixed(1));
    r.ln.setAttribute('x2', (Math.cos(r.a) * a1).toFixed(1)); r.ln.setAttribute('y2', (Math.sin(r.a) * a1).toFixed(1));
  }
  for (const d of sp.dots) {
    const rr = sp.r0 + 10 + e * d.dr * 1.9;
    d.c.setAttribute('cx', (Math.cos(d.a) * rr).toFixed(1)); d.c.setAttribute('cy', (Math.sin(d.a) * rr - e * 10).toFixed(1));
    d.c.setAttribute('opacity', (1 - u).toFixed(3));
  }
}
function revApply(rv, t) {
  if (!REV_READY) revInit();
  const t0e = rv.t0 + (rv.stag || 0);
  const dur = 0.62, SPAN = 1.35;
  const w = (t - t0e) / dur;
  const outU = rv.t1 !== undefined ? clamp01((t - rv.t1) / 0.4) : 0;
  if (w <= 0 || outU >= 1) {                                // HOLD keyframe: stays hidden until its start
    rv.g.setAttribute('opacity', '0');
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    if (rv.spark) rv.spark.g.setAttribute('opacity', '0');
    return;
  }
  if (!rv.bb) revBBox(rv);
  if (rv.bb && !rv.sparkTried && w > 0) revMakeSpark(rv);
  const op = Math.pow(clamp01(w / 0.2), 0.6) * (1 - outU);   // near-instant pop-in, smooth fade-out
  rv.g.setAttribute('opacity', op.toFixed(3));
  if (w >= SPAN && outU === 0) {                              // settled: exact identity (spatial interpolation = linear/still)
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    if (rv.spark) revSparkUpdate(rv, t0e, t);
    return;
  }
  const pX = revCurve(w, 1.05), pY = revCurve(w, 1.9);        // separated X / Y curves => curved arc path
  const dist = Math.hypot(rv.dx, rv.dy);
  let tx = rv.dx * (1 - pX), ty = rv.dy * (1 - pY);
  let ux = 0, uy = 1, sx = 1, sy = 1;
  if (dist > 0.5) {
    ux = rv.dx / dist; uy = rv.dy / dist;
    const arc = Math.min(dist * 0.10, 26) * Math.sin(Math.PI * clamp01(pX)) * (rv.dx >= 0 ? 1 : -1);
    tx += -uy * arc; ty += ux * arc;                          // organic arc perpendicular to travel direction
    const vel = Math.abs(revCurve(w + 0.02, 1.05) - revCurve(w - 0.02, 1.05)) / 0.04;
    const vn = clamp01(vel / 5.5);
    const over = Math.max(pX - 1, 0);
    sx = 1 + 0.09 * vn - 0.9 * over;                          // stretch while fast, squash on impact
    sy = 1 - 0.045 * vn + 0.55 * over;
  }
  const pm = Math.min(pX, pY);
  const U = (0.9 + 0.1 * clamp01(pm)) * (1 + 0.7 * Math.min(pm, 0)) * (1 + 0.9 * Math.max(pm - 1, 0)) * (1 - 0.04 * sineIO(outU));
  const cx = rv.bb ? rv.bb.cx : 960, cy = rv.bb ? rv.bb.cy : 540;
  const th = Math.atan2(uy, ux) * 180 / Math.PI;
  rv.g.setAttribute('transform', 'translate(' + tx.toFixed(2) + ',' + ty.toFixed(2) + ') translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') rotate(' + th.toFixed(2) + ') scale(' + (sx * U).toFixed(4) + ',' + (sy * U).toFixed(4) + ') rotate(' + (-th).toFixed(2) + ') translate(' + (-cx).toFixed(1) + ',' + (-cy).toFixed(1) + ')');
  if (rv.spark) revSparkUpdate(rv, t0e, t);
}
function camArc(keys, t) {
  const n = keys.length;
  if (t <= keys[0][0] || t >= keys[n - 1][0]) return [0, 0];
  let i = 0;
  while (i < n - 2 && t >= keys[i + 1][0]) i++;
  const k0 = keys[i], k1 = keys[i + 1];
  const u = (t - k0[0]) / (k1[0] - k0[0]);
  const dx = k1[1] - k0[1], dy = k1[2] - k0[2], dist = Math.hypot(dx, dy);
  if (dist < 8) return [0, 0];
  const amp = Math.min(dist * 0.07, 60) * Math.sin(Math.PI * u);   // slow-in/slow-out bell shaped arc
  return [-dy / dist * amp, dx / dist * amp];
}

/* VO-without-infographic windows & Character Focus Push-Ins:
   - Scene 05 Keyframe B (68.0s - 71.7s, lt = 5.8..9.5): when no asset element is animating, camera zooms in focused on female character Nadia!
   - Scene 08 (01:57 - 02:01 / 116.5s - 121.8s, lt = 11.5..16.8): replaces pop-up text above head with smooth Easy-Ease Camera Push-In / Zoom-In onto main character Nadia on the boat! */
const FOCUS = {};
function easeOutQuint(u) { u = clamp01(u); return 1 - Math.pow(1 - u, 5); }
// Override revApply so ALL motion/infographic reveals use 100% ORTHOGONAL UNIFORM SCALE + SMOOTH SLIDE (ZERO SKEW / ZERO SHEAR!)
function revApply(rv, t) {
  if (!REV_READY) revInit();
  const t0e = rv.t0 + (rv.stag || 0);
  const dur = 0.56, SPAN = 1.15;
  const w = (t - t0e) / dur;
  const outU = rv.t1 !== undefined ? clamp01((t - rv.t1) / 0.4) : 0;
  if (w <= 0 || outU >= 1) {
    rv.g.setAttribute('opacity', '0');
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    if (rv.spark) rv.spark.g.setAttribute('opacity', '0');
    return;
  }
  if (!rv.bb) revBBox(rv);
  if (rv.bb && !rv.sparkTried && w > 0) revMakeSpark(rv);
  const op = clamp01(w / 0.28) * (1 - outU);
  rv.g.setAttribute('opacity', op.toFixed(3));
  if (w >= SPAN && outU === 0) {
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    if (rv.spark) revSparkUpdate(rv, t0e, t);
    return;
  }
  const p = backOutC(clamp01(w), 1.32);
  const tx = (rv.dx || 0) * (1 - p);
  const ty = (rv.dy || 0) * (1 - p);
  const U = (0.88 + 0.12 * p) * (1 - 0.04 * sineIO(outU));
  const cx = rv.bb ? rv.bb.cx : 960, cy = rv.bb ? rv.bb.cy : 540;
  rv.g.setAttribute(
    'transform',
    'translate(' + tx.toFixed(2) + ',' + ty.toFixed(2) + ') translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + U.toFixed(4) + ') translate(' + (-cx).toFixed(1) + ',' + (-cy).toFixed(1) + ')'
  );
  if (rv.spark) revSparkUpdate(rv, t0e, t);
}

// Override camAt with 100% LINEAR SPATIAL INTERPOLATION + CONSISTENT EASY-EASE TEMPORAL INTERPOLATION (Zero auto-bezier overshoot!)
function easeInOutCubicCam(u) {
  u = clamp01(u);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
}
function camAt(keys, t) {
  const n = keys.length;
  if (t <= keys[0][0]) return [keys[0][1], keys[0][2], keys[0][3]];
  if (t >= keys[n - 1][0]) return [keys[n - 1][1], keys[n - 1][2], keys[n - 1][3]];
  let i = 0;
  while (i < n - 2 && t >= keys[i + 1][0]) i++;
  const k0 = keys[i], k1 = keys[i + 1];
  const h = Math.max(0.0001, k1[0] - k0[0]);
  const u = clamp01((t - k0[0]) / h);
  // If keyframe span is a full-scene slow linear dolly (h >= 8.0s), use linear temporal; otherwise use consistent Easy-Ease (easeInOutCubic)
  const e = h >= 8.0 ? u : easeInOutCubicCam(u);
  // Spatial Interpolation = 100% LINEAR straight line between k0 and k1!
  return [
    k0[1] + (k1[1] - k0[1]) * e,
    k0[2] + (k1[2] - k0[2]) * e,
    k0[3] + (k1[3] - k0[3]) * e
  ];
}

// Digital Camera Null Object Controller (Parenting + Lock to Target / Point of Interest)
const camNull = { x: 960, y: 540, z: 1.00 };

function renderAt(t) {
  t = Math.max(0, Math.min(DUR, t));
  window.__T = t;
  const gk = Math.floor(t * 12);
  if (grainEl) {
    grainEl.style.transform = 'translate(' + ((gk * 37) % 40 - 20) + 'px, ' + ((gk * 61) % 40 - 20) + 'px)';
  }
  STAGES.forEach((st) => {
    const active = t >= st.startT - 0.05 && t < st.endT + 0.05;
    st.root.style.display = active ? 'block' : 'none';
    if (!active) return;
    const lt = t - st.startT;
    const kList = (typeof KEYS !== 'undefined' && KEYS[st.id]) ? KEYS[st.id] : [[0, 960, 540, 1.00], [10, 960, 540, 1.00]];
    const c = camAt(kList, lt);
    // Lock Null Object directly to Point of Interest (ZERO camArc curve, ZERO sinusoidal drift/wiggle, ZERO speed-ramp spike!)
    camNull.x = c[0];
    camNull.y = c[1];
    camNull.z = c[2];
    st.cam.x = camNull.x;
    st.cam.y = camNull.y;
    st.cam.z = camNull.z;
    st.cam.ox = 0;
    st.cam.oy = 0;
    st.applyCam();
    if (st.tick) st.tick(t);
    updateReactTitlePills(t);
    updateCinematicLighting(t);
  });
  for (const rv of REVEALS) { revApply(rv, t); }
  for (const sw of TSWAPS) {
    let txt = sw.list[0][1];
    for (const e of sw.list) { if (t >= e[0]) txt = e[1]; }
    if (sw.el.textContent !== txt) sw.el.textContent = txt;
  }
  for (const ch of ALL_CHARS) { evaluateCharAt(ch, t); }
  for (const f of ANIMS) { f(t); }
  for (const grp of ALL_SILHOUETTES) {
    for (const it of grp.items) {
      const by = it.baseY + Math.sin(t * 2.6 + it.phase) * 4.5;
      const rot = Math.cos(t * 1.9 + it.phase) * 1.8;
      it.el.setAttribute('transform', 'translate(' + it.baseX.toFixed(1) + ',' + by.toFixed(1) + ') rotate(' + rot.toFixed(2) + ') scale(' + it.sc + ')');
    }
  }
}
const tl = gsap.timeline({ paused: true });
const proxy = { t: 0 };
tl.to(proxy, { t: DUR, duration: DUR, ease: 'none', onUpdate() { renderAt(proxy.t); } }, 0);
window.OPENER = {
  W, H, DURATION: DUR, tl, ready: false,
  seek(t) { tl.pause(t, false); proxy.t = t; renderAt(t); },
  seekFrame(t) { this.seek(t); return Promise.resolve(); }
};
document.fonts.ready.then(() => { renderAt(0); window.OPENER.ready = true; });
</script>
</body>
</html>`;
fs.writeFileSync(path.join(__dirname, 'broll_engine.html'), html, 'utf8');
