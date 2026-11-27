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
<title>TC-271 L3 KB3 LU3 — Merumuskan Rekomendasi Penutupan Kesenjangan Fitur CRM</title>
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
    --bg-deep: #E6F2FA;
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
    background: #E6F2FA;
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
    display: none !important; opacity: 0 !important;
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
      <filter id="dofFar" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="5.2" />
      </filter>
      <filter id="dofMid" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="2.2" />
      </filter>
      <clipPath id="stageViewportClip"><rect x="0" y="0" width="1920" height="1080" /></clipPath>
      <filter id="dofQuestionBlur" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="4.8" />
      </filter>
      <filter id="dofHero" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="0" />
      </filter>
      <filter id="dofBokeh" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="0" />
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
        <feFlood flood-color="#8CF1F4" flood-opacity="0" result="rimCol" />
        <feComposite in="rimCol" in2="rimEdge" operator="in" result="rimLit" />
        <feMerge><feMergeNode in="sh2" /><feMergeNode in="rimLit" /></feMerge>
      </filter>

      <!-- 4. Soft Feathered Prop Rim Light + Elevation Shadow -->
      <filter id="propRimShadow" x="-60%" y="-160%" width="220%" height="420%" color-interpolation-filters="sRGB">
        <feDropShadow dx="5" dy="7" stdDeviation="0" flood-color="#0E1838" flood-opacity="0.22" />
      </filter>

      <!-- 5. White Catalog / Collage Sticker Cutout Feathered Shadow -->
      <filter id="collageCutoutShadow" x="-60%" y="-160%" width="220%" height="420%" color-interpolation-filters="sRGB">
        <feDropShadow dx="5" dy="7" stdDeviation="0" flood-color="#0E1838" flood-opacity="0.20" />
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

    <g id="worldRoot"></g>
  </svg>

  <div id="cinematicLightLayer" style="display:none!important;opacity:0!important;"></div>
  <div id="grainyGradientMesh" style="display:none!important;opacity:0!important;"></div>
  <div id="grainLayer" style="display:none!important;opacity:0!important;"></div>
  <div id="grainFineLayer" style="display:none!important;opacity:0!important;"></div>
  <div id="vignetteLayer" style="display:none!important;opacity:0!important;"></div>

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
const W = 1920, H = 1080, DUR = 270.0;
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
  const safeWeight = Math.min(600, a.weight || 600);
  const safeTrack = a['letter-spacing'] || '0.036em';
  const rest = Object.assign({}, a); delete rest.weight; delete rest.anchor;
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
    /* 2D Flat Animation: legacy trapezoid floor removed; floorG is separated cleanly */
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

  const backHalo = EL(x, groundY - 210 * scale, 145 * scale, 165 * scale, 'none', parent, { display: 'none', opacity: 0 });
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
  const _canBlink = ch.anim.expr === 'normal';
  const isFullBlink = _canBlink && blinkCyc >= 3.51 && blinkCyc <= 3.59;
  const isHalfBlink = _canBlink && !isFullBlink && ((blinkCyc >= 3.47 && blinkCyc < 3.51) || (blinkCyc > 3.59 && blinkCyc <= 3.63));
  ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');
  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');
}

/* ---------- Layout helpers (Poppins, Title Case, 5-Second Clean Kinetic Typography) ---------- */
const NAVY = '#1F2855', TEAL = '#2796A3', SLATE = '#969799', WHITE = '#FDFEFE';
const KEEP_UPPER = new Set(['CRM', 'CSAT', 'NPS', 'WA', 'B2B', 'SLA', 'Q1', 'Q2', 'Q3', 'Q4', 'VP', 'CX', 'UI', '24/7', 'VOC', 'VoC', 'CS', 'VIP', 'FAQ', 'CTR', 'WIB', 'LU1', 'LU2', 'LU3', 'SOP', 'SDM', 'TP', 'IT']);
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
  let g;
  if (parent && parent.childNodes && parent.childNodes.length > 0) {
    g = G({ opacity: 0 });
    while (parent.firstChild) g.appendChild(parent.firstChild);
    parent.appendChild(g);
  } else {
    g = G({ opacity: 0 }, parent);
  }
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
  const pillAppearOp = currentTime < startTime - 0.005 ? 0 : Math.min(1, Math.max(0, (currentTime - (startTime - 0.005)) / 0.11));

  return React.createElement(
    'div',
    {
      className: 'react-typewriter-title-pill',
      'data-typing': isTyping ? 'true' : 'false',
      style: {
        display: 'inline-block',
        opacity: pillAppearOp.toFixed(3),
        boxSizing: 'border-box',
        padding: iPadY + 'px ' + iPadX + 'px',
        width: autoBoxWidth + 'px',
        backgroundColor: bgColor,
        color: textColor,
        borderRadius: Math.round(borderRadius) + 'px',
        boxShadow: '0 3px 10px rgba(20, 29, 66, 0.13)',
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
function ANIM(fn) { fn._stageIdx = STAGES.length > 0 ? STAGES.length - 1 : -1; ANIMS.push(fn); }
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
        const phoneG = G({ transform: 'translate(-10, 16) rotate(-72)' }, hEl);
        if (hEl.firstChild && hEl.firstChild !== phoneG) {
          hEl.insertBefore(phoneG, hEl.firstChild);
        }
        R(-22, -40, 44, 78, '#141D42', 10, phoneG, { stroke: '#5CE1E6', 'stroke-width': 3 });
        R(-17, -31, 34, 60, '#5CE1E6', 6, phoneG);
        CI(0, -2, 11, '#25D366', phoneG, { stroke: WHITE, 'stroke-width': 2.2 });
        PA('M -4 -3 L -1 1 L 5 -5', 'none', phoneG, { stroke: WHITE, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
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

const VO_ENV_60HZ = '00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000VfrdPQUYaOtpZiqsjZVsvolbVRUYbfkjfZdcQRYbSPFpjUildcXLVppV91HhVOVVahbS631STUXMFEAACA8642111210000111000NRGOLOQWQVRPKLQYNLG23HcSDNCHURTG5QfciecYWVTSMD6BNTRPPNORPLOMTNLMQXiaYdhUKPqrkI5afXWbdNHsplG324fhQFFB9789453211120000001109lhbbYaX63211JxolllkomcRNC61111101EhhXZaddgdbddebZaXPROXQUjYRUSWPIdfbXTLKLXtneY829SbVPKbZRO825LbRXkYH51D8VUM8210000000000000000000000000000000EeYUOMKJJKH610CledYXMFLXcYL542HJNTZahQ41BRYQSOKXWT632BHWWaNSTVPPmecB25IPXUMIIHD2110NTiZYUVaZSD51aWOXWROSbD22104112111110017ELRUcJuRYfgyjiglfQ32MnheillpqjihhaaUHAGVeiV2210YrdVWXPB21100AlicefilYfhkhzcoVQKMaqiYaghdjgEhcSF31SLfZSRVYgdjeacgkebaVUPJ56XPMLE211EdWPTP6110BqqighmjegiaQMKKJObZgbcXLZXIHWaeNbYXIORaNWZPJINNYVJID6633110000000000000000000000000210UjnibRQTjxuioqoigeelhmZTKKED49FPhliackjcakspjdMPMO4PZeWRNNNCSCTbQ72FWfWJTTWPVQZUXcfTPMLPQSRMYfikkhRKJRMFDEGKjUFWRQUTYbfTaYHHVGHRfKMOTQWSOJSEGLRXQOSSNcVVEMUPJGJcilZXSSTUOKLMJ4QaaYYQTZVL52110000000000000UihbbU3110000YokhdcggmjdXQKLJ7WQF2ARUQGJLA8WV93SSSL89EGbRRGHROPSXCJMIK3MZcT9AEVnaNISacfdfXQMMTaTRRKGC74443210000000000000000000000000000000aplVXdURoilrzzigyxiiddfiefhgflqutyqkfhYKVYWbOkzPOjhUXXLQmwnL31FjQglhekchWHOZbWA24GcLDDIKUQWH2NcZMIGHGNWVTJ4411111000DoYWKPcpslfdputqrYgesa8211LqcOcSNNRsbXcjeYNGLNNE41MZZRRRaellklffeaOWrhcXJLRSO64321215priE6322SUahTOHeKaaXjgU642MNSbPl82111PabUPVXMF2MKMieba8322C51100jromdjhhS42GiaB64CksgWTYZcTR622VlQD919MeaRCKDBCEB841100000000000000000000100000elP548JXTRTkWFKZmrmqgijcUONGMSPMD28bhmhbVTjXZQbjfYUSXVnVKjinfL2LiZZL64AbNMSQOPJQOTZTNVgUSMbOQTLPQOUQfidXHB221NVYVN6321XhWSH52DjTVehbZdbbGOUYPQ548UQPMPJ988ABlmN5211KpTRRRGZU531AZSJGHPVMCLTNQRhWUPabYKUNTNjTF5BOLhWTLRSRMUMM3TZSNPQYQQWNKKHIXZTFhQJPOPID4SHSOLBGEMQVXfdYUQA21111000000000001UxxkdVC1lxSPVXUUkSwwpXRRKSTWZOYgTSRNTZXcVKGicWANELMQOPfcRMVXSI51SWHIUWdaS83111KeVWSJLMJicVGMGIOWVcaXTYH741AcWTOLRVgPPVZQYYZOYUYOSTTaXfWXOWSXRUUZWgYFGLXbaffhhdmqZbaZF21judQGJMK9222XshhXTZXQ71AaYnbaebdRROF2HkYONQZZWWVYT87HMUOCEBGOQNQMOUecVPB1100000000000000020000KDcYYUQ531118svnbZB221iypplmoqnZPOJMEhqolebdgmjfbfgZI13aCdXMFINPUgeQSVU62BRVWUQQNOPMHNetmeXVadSRYcebjocWQVYXK3MdgZbRWSD52CVYLTYbeZcQJ3DbRZbcQJGQRPRCHLMMSRZXUVNE411100000008pdVWPUZXYL510AjaQMMJKRklPXlfPONJ9lpneXfaiejVVXflgIDE9EMOUaUofSaZPD2YiVRYGJKI93ThOLTWWNdgZRPPNKTT8D6110000000000000000000000000000001201TzwoedgijfX831EtgB4328FcpWadRnrjkigSlokWUHGHHHJLNQabVckdjecebcmgXJ425215GVwcLTWC4WibRVdhbIVYPXcQFMOSNaRKSUPJKMHVTOE21WXGJRSeWQLC2000000lmSKVJZiphllqkmjtzywlXXWCXlCY842bmjhgedeigUONTVM71HjcVORQIAYFdiaRIRWeZUKkUA1121RNpYA421CancOLPK9FQkYC3BELNHOdI27WSD8ELG618qcYgihcSSUVLKIORYTSMITRWL722QPUYVTNaXdcfXSQCNMJVQGMTA321ejTMIA32233342100000000000000000000000000003101PdUADNWSDEHVRLGJKNOD311IURAALRPOFQfiqgZMPRMIE31111000110001dygglqrsoZRRNQEggZjebbdkoifZZZQ62VSkiaDDHKSneORQU91BLcPIUNGJG7EQfaaeeZaRC34WXN71GgZTK742YgiZeXXR6321IKGAAEHIJSOMSXbeSC31117bljbiomeUKOQM522FieqobZtwznjlXRslcMKRaID653inXK8432LSVSQKZZZjpeXWbcaXUUehhteRSWedWfzZB9K711DZficG82KjjMFFHKULZlZUPLQIPLSVbgaL811100JlrymjjjoyoZZXXbYcnZRVdaOINhfXUgiljgfdXacdedcZWWWZdgdWbnTNFDB41DOeUKOL72YaORQcbdQJQUHWdOCAFJKEVL2SZcCBNPIHPOPGUKVPONF8aWC7CC6344104110000000010100NnFRNMMH1RdNCGKCCFKQZchZND86UchVSE2Sa721HXRWZQbgbaYHJfdTPKEHJKUPTaecZcaOMGAEMSRGXC677AUPD2114JaihcdZSSRQLIJPWglbN53110UWniYOWWK4KMZRVRPefeZXDhfdOEJINWNVH9956BdVSDIHOPDhVXGHQURONIPVgmjbXOWPgbQC41121000000000000000000000000000000000000000000015FPYmZWwT752ErhjkpjU42HIJanpW8339HOVTekeelrfXUVNHILLDtUMLfjZWIMbXLGPOPJNhUNKUWWXRMUVQPTOWXZTOJK73100000NtpQcYJUZaWahkjkjTRWWgmffSbfgihgjjYcgbdcYZYO623LUeaaYXWZWVYaSRC50OBXXVPQSXWXUXUWVOQLGMAAAJURXcXWRLIHSNKGKQgmbXfdTMngXXMUYPNLDA6EMNH72VTUaYOSYUHSbWHKNMIWSSJCDLbXYZdZNATQXK2CCXPFIKSLLGDeWHISTbOZYWXdWbRJIC8UmjlXcUOOCA94933100000000000000000000000000000000000000000000000001fZDGJKNKPLLSaSPRROQXTLHIECD9GFEDDEMLXYnomlfjtkgaSJ4QXXUKD521KRcLD5GI72SYQDKYcP31MbeOVPKTTLBSRRSMcQJHEGKLLMSRRPOLMKMKEDFKccdXUXYZcVFHJUQIKIILNPIHdggfdU9A11210UuidTVbkslcdTEFhXdGGNVSONIG5CSSD6JEGQSUOYckjbVVbWC11122233333333322120EfzlSRQVdRgngqtjjU311lokSTXXOLOUZfqhUTOqpFaJLRckeZYYbbaWOOPWaTQOYYVNHNUOQSGDXkhZaYXXWUVVbWMJB96LHPP41BBNQHQMWTXTQUAFcUSWPQMJHGJII3IEEDKHGIGFFFGNWTUWWTL611122333343444322117JVeNnMeKT217fhcWF2115OiUcYWXPdgjhkligcVIeZZRMJWRRXgbSQSI3200MooZ7211FNQdUVsYK31CbSJHNSWXPVQSXdmuigXR71000003FTZWjjOQcfihpzrkVZXKfJeeecbWQ9NRgdUQSUWWYYRTSHRTPNaSebeUYSWWQWRMXIMVaeaLOMSQERXNLBWRSPFFG211PXXRSWWaebWTOOaYSOKGCBNUTOQQSEgfeqgXVSXxtUPPKITkriM72IZY55TTHD7115CCVOHJGJVUKLOMWVSTePLVQONJHGG8F44220000000000000000000000000000000000000000000000000000016EIKGJGCEDEKTUllnjtqdheK31245554444343312EOlSliY84HazvXjqqwaeYczgeWNTRPUXfbhtfccjllfVTlhWTTXYfooU6100100000HkiYXajeZXYpvoaSH99JWYweGWQMFShjlaZaM3DdigeU823aURBFFVWQM42KaIFFKSL411VTOF54301RSA25ASSRcUSPXTTMGGHIILTRNHMTTfUZXaS4114YbNMM9R6D963100000000000000000000000000000000000000000000000QWEDKPQQUQQUWTTRSSPPVXTQNMQOLGHPZVSSPOHIIGE610BdZWfdJ521196LUXTLUiyyqcRSRNQszjeT432JqSTUTcgmpkgPUXbbaqrskeN7228KcK41UJgdZSTYcXQPSShYVWabdhcPDHajcTPZSMMEbwWQWjoV4312dYPRKNFKNPLIMF9GVVXRSeTXORUXVNIbcOIJJC76462111112234556543524GPRgUD4acYRRFE7CFHMRQMLKLJQUXbbaccRNQZdZNOBRipocPSONYjSPSbQ82221XXMMKRMJKfYVQTWN92SSmWbbhlkkYTUYgWNEFHJNUOPL8113aqhZJ42167KzupplZYZM8211nYOQHMNJXOSOB89AUSTNIIQMKIGNIE954320000000000000000000000000000000000000000000000000001139JPXXxTUTWewwomcWhdJ4ozhA36EMUYTrqjipwsfYeghceciimnnlhdbZankjdUROMTUZWhfaRLNQD411Oche321110bpeX8421NhkbC2BXf9PSNKOA21173CBYPILQNYZfX92244455454322210BgmD532Auske942101fjLQYhkolefYcfglpdbfjlmjcgmngjhagXKIJNZafijeffgpnlVGGOA32444444433211AJNSmYTRKBADTfYQUPQSRZVPQUMBGJNfeXYE431ZTIWYUbZYaQNMJQF7AFELOThecbbQ4228cFKHMMPPQMGHZQ84211bUSSQQSRPRTQMNROQHIISUILKC2CTSSXSXZOHCFFGFBMWgdWOVYKCGPWUGjS31104agmssrvtjTRUWMbZfka622DcUCaNMF421576ISRTSJ96631212333434332117EITRYuIKPRUtvoihcghganigUelmgYUiqMYdadYXWFVFIPTjRYTTOeW7OPDJYcWYSROOPJELVWQ711YYVNMGCA52222100000000000000000000000000000000000000000000017QaegbbRomdfgkggqnjikkVfttpngUF5211JnQbcZSMRTUMbkQJZXL33NdZcYWYRUQLMIA854211235665442311UkjjhccffhikjjhebdcfdYMNUiePQ9XaWO61111alniiWNQSenmgeWXaVB3TjdOB79HliVB32VmbTQNROLHVcWQJIALfgQRbdYHOXXB28QcUaUcNYTSVTRHJfmicbWRVXWeefidgdVWXaXVSI52466666654D110NbbaXTTUWYWXYYZlheQPQRPOeqbPaUQJ9FgaflkcggZE16eiaTOPRLA69dmhbXOONB33AefjlRWajfaRQQL4JakKOZehgbVcecUB61EXeTQMJHTYYSJfhgTPMMfjSUHQI8105adWZM31jmeZM2211ekfhbMD411PQcXUaQNMFA82123456655533215CFCvmdahpmgihcdptkhfY3218qVSZdfdbUaidibYZWUVdkhaTQUI52GEacVRYVRWVVfbSL6CEZQQRK7312VmcYR511IedZaZNfYLMKJFEB5113334444433751100000000000000000000AkdggiOUXlucUTKXagWGB9887ioljDLVmmnpnlfbNOUZbT8115inpjislkYPSUMA1DZYYTPTWVPWkbZSSVUPOTPIHNNQURadedB210GodYbikmmgcW615bolgZKjdabOSJEdLbS61CHegMTdZaUQXWMWeaYSTJQRQUORXWVSUcjnbKPQUVTWZIPGELHVbabTQVRI51CcpfTYcaL92DYhMMORLRdUSaZXIBRljdYVVafkihegllnnffeibXhgF11TtTQVZhhdVD21RUYbYUTLOTQTPI741223333322111100TnSPZOQSSicgihZbifY811AidTMHEKOSN6WgiYbYUUVPTJD721122333443432321000cfacO5210JUTXVWHloc913liaholkRA21VsjQ838iiaMSUaaeZYbbSQdVH7becdPFEMUldW61HbigSRSKDGJHEB412334434432117IVWZWjoKSWG3102afbVYF211MuZQZaecXXRbjmgZYYTSYhkicMSU871CQgggZZQRHLLgbaMC411IfUUNPORPMLLJSiecYcoqgSLrhZULLJA51JZTFEA6CRWVTWQK8SHDD63100000000000000000000000000000000000000000000000000000000000000001111OGbkacXV72AKhWS7bTXSPPEA8APQWOUVfnjmfQQUZbbOUUXKeePNVWOOvqefebXcbOJQXSQQNF410KZeYaafkdZSRkmcdptncQNopjijpmhN2112hSUdcedkdXIOG81RaOI318TMHDQUSRJAYXUOLI725CUYZfllpnneXYRYgaXMOfVTLLICIIGUhkU921NfqdPZfolehibJplgYRJLMMETagniUTWeZLUB97NQaSPFAKRZQK4IScXOPNJEEDA8410000000000000000000000000000000000000000001139INSPLNENOLXlkidW9211GIbfLNSTMUaSMJE4EeXN79RgRIKSTTXjgeeZQYWWPITXWUhrhegcH3afH93ZdNF9SQQB211DZZUcbfgaVWXbdecPKrpnYWR7214YZbW4210MshWBB21bpiETLMRpxjXaccPJLPSMbYRN9EQKNNKHECBB63223444543217HLRaWaZapXOGCIYXWE31JHdaYQRVRYYhjiffUOgcaXRJ5313ZbWWMG8787ZgmsljGLLSUieWUDJRC311IOVZQRPHUPUMMZPPXEmrolkYGIIMnmgYffR810GQLopkaJLRQKnrYHKLG334UgXONJSRPKFIHI7FRRRNUQMFDQYWXQMIE8310000000000000000000000000000000000000000000000000000000000000000001114QXciogJ79KrqfTYmpfdgYgtiZRKMKRYugJ29mZhmmlY56kpaC22bjUMNL61KZMQTNZcfeZSHNngYPLRTYTRUVZVTXPNOPKEEffHTNTUWijX91173355566765552YruyehimxsTXKPMPrldorshXMG61GkqeOSI41YiMQWZbdiffZZorkgaTXXYXXXZRZTN8HgcXJONPD42210ilhM4211MRMRVKkcG144NlmjXYYUI84ISNKSKDF20003312334444332724FNLQRKJPVWbUcXaaWYiffcbecZJ31BHSScfVcTVOTZYSG9211NcRPMPWTaZfihegWOLWgUQ8GOKALOWIHPFKPQLCOOFCBBCBADMWfiabfdeYLKgrqgdfXWUTNG61244444332210NJqUSKNPBXelwnjehJ421EcaZXUPRVVWPE223555553427TSsnibVcnkaRJEqogdYcliV40UjZA3122315bRIMQTLWYEHFcRC5212bjoefgRQKSUQMBLabXQB7937643121222333322221113KQaYXXFOFFEGRUrrnpiYZZaZWXTTBE8JUcYUUYUF13HwnRdjplWQtrgekohYSTYbqkcXO421CmljfYQbXdZPOPTZSMHNSLIFB8DRWURKEOfqswqkP221DZkhI22FgUZRRMYXIA2DLdZTMKMMDBHMNH511KOKB97154321000000000000000000000000000000000000000000000015DKOYaeXTROHDC772abOKGD865OOowffeWF1WvlhfhaMNMLRPLEB7779BvrfHFMqropssxvgfbdcfXXTGCIKLHKFDEJFNNLO8HIE6111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000';
const VO_MASTER_DUR = 148.665;

/* ============================================================================
   TC-271 LEVEL 3 KB 2 LU 2 — ANALISIS MANDIRI PERILAKU, KEBUTUHAN, DAN VoC
   AUTONOMOUS CRM INSIGHT COMMAND ROOM · TRIANGULASI 3 BUKTI + REAL CRM UI
   - 18 Blok Utuh (00:00.00 – 02:41.00 = 161.00s, 18 x 15.0s 1:1 Real-Time Slots)
   - Menjawab 4 Pain Point Praktisi Level 3 (Transisi Menuju Pengambilan Keputusan Mandiri):
     1. Mandiri menyimpulkan arti data tanpa menunggu tafsir analis/atasan
     2. Menerjemahkan angka presisi amalgamasi CRM menjadi keputusan layanan nyata
     3. Merajut titik kontak terpisah menjadi satu narasi pengalaman pelanggan koheren
     4. Mematahkan jebakan asumsi klik perilaku dengan Live VoC & menyusun prioritas program interaksi
============================================================================ */

const TEAL_LIGHT  = '#5CE1E6';
const TEAL_PALE   = '#E6F6F9';
const NAVY_DEEP   = '#0F1836';
const NAVY_SOFT   = '#23346B';
const SLATE_LIGHT = '#D9E3EC';
const SLATE_BG    = '#EFF5F9';
const GOLD_ACCENT = '#FFD56B';
const CORAL_ALERT = '#FF6473';
const MINT_OK     = '#2ED598';
const CARD_WHITE  = '#F8FCFF';
const OAK_WARM    = '#DFAF7B';

function easeOutCubic(x) {
  const c = clamp01(x);
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutCubic(x) {
  const c = clamp01(x);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutBack(x) {
  const c = clamp01(x);
  const c1 = 1.52;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

function gearShape(parent, cx, cy, rOuter = 40, rInner = 23, teeth = 8, fillCol = NAVY, centerCol = TEAL_LIGHT) {
  const g = G({ transform: 'translate(' + cx + ',' + cy + ')' }, parent);
  for (let i = 0; i < teeth; i++) {
    const a = (i * 360) / teeth;
    R(-6.5, -rOuter - 5.5, 13, 14, fillCol, 3, g, { transform: 'rotate(' + a.toFixed(1) + ')' });
  }
  CI(0, 0, rOuter - 2, fillCol, g, { stroke: centerCol, 'stroke-width': 2.8 });
  CI(0, 0, rInner, centerCol, g);
  CI(0, 0, rInner * 0.42, NAVY_DEEP, g);
  return g;
}

/* ============================================================================
   ONE-BY-ONE SEQUENTIAL ASSET REVEAL ENGINE (100% UNIFORM SCALE, ZERO SKEW)
============================================================================ */
function revealOneByOne(groupEl, t, tStart, spanSec = 1.05, itemDur = 0.44) {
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
    const liftY = ((1 - u) * 18).toFixed(1);
    const sc = (0.84 + 0.16 * u).toFixed(4);
    const cx = ch.__bb ? ch.__bb.cx.toFixed(1) : '0';
    const cy = ch.__bb ? ch.__bb.cy.toFixed(1) : '0';
    const animTf =
      'translate(0,' + liftY + ') translate(' + cx + ',' + cy + ') scale(' + sc + ') translate(' + (-parseFloat(cx)).toFixed(1) + ',' + (-parseFloat(cy)).toFixed(1) + ')';
    ch.setAttribute('transform', ch.__baseTf ? ch.__baseTf + ' ' + animTf : animTf);
  }
}

/* ============================================================================
   SELF-ANIMATED ICONS & REAL CRM UI HELPERS (data-self-tf="1")
============================================================================ */
function drawAnimCheck(parent, x, y, tStart, size = 20, strokeCol = WHITE, bgCol = MINT_OK) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  if (bgCol) {
    CI(0, 0, size * 0.88, bgCol, g, { stroke: WHITE, 'stroke-width': 2.2 });
  }
  const s = size * 0.44;
  const checkPath = PA(
    'M ' + (-s) + ' ' + (s * 0.05) + ' L ' + (-s * 0.18) + ' ' + (s * 0.80) + ' L ' + (s * 1.08) + ' ' + (-s * 0.68),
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
    const p = clamp01((t - tStart) / 0.40);
    const e = easeOutCubic(p);
    const sc = p <= 0 ? 0.01 : easeOutBack(p);
    checkPath.setAttribute('stroke-dashoffset', (1 - e).toFixed(3));
    g.setAttribute('transform', 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc.toFixed(3) + ')');
  });
  return g;
}

function drawAnimCross(parent, x, y, tStart, size = 22, strokeCol = WHITE, bgCol = CORAL_ALERT) {
  const g = G({ transform: 'translate(' + Math.round(x) + ',' + Math.round(y) + ')', 'data-self-tf': '1' }, parent);
  if (bgCol) {
    CI(0, 0, size * 0.86, bgCol, g, { stroke: WHITE, 'stroke-width': 2.2 });
  }
  const s = size * 0.36;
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
    const p2 = clamp01((t - (tStart + 0.12)) / 0.22);
    line1.setAttribute('stroke-dashoffset', (1 - easeOutCubic(p1)).toFixed(3));
    line2.setAttribute('stroke-dashoffset', (1 - easeOutCubic(p2)).toFixed(3));
    const sc = p1 <= 0 ? 0.01 : easeOutBack(Math.min(1, p1 * 1.2));
    g.setAttribute('transform', 'translate(' + Math.round(x) + ',' + Math.round(y) + ') scale(' + sc.toFixed(3) + ')');
  });
  return g;
}

function drawVolumetricSpotlight(parent, topX, topY, botX, botY, topW, botW, col = 'rgba(255,248,214,0.12)') {
  const g = G({ 'data-is-char': '1' }, parent);
  const p =
    'M ' + (topX - topW / 2) + ' ' + topY +
    ' L ' + (topX + topW / 2) + ' ' + topY +
    ' L ' + (botX + botW / 2) + ' ' + botY +
    ' L ' + (botX - botW / 2) + ' ' + botY + ' Z';
  PA(p, col, g);
  EL(botX, botY, botW * 0.48, 24, col, g);
  return g;
}

function drawKokBisaBubble(parent, x, y, textStr, tailDir = -1, accentCol = GOLD_ACCENT, tStart = 0, subStr = '') {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const w = Math.max(142, textStr.length * 13.8 + 56);
  const h = subStr ? 76 : 56;
  CI(tailDir * (w * 0.34), h * 0.56, 8, WHITE, g, { stroke: accentCol, 'stroke-width': 2.4 });
  CI(tailDir * (w * 0.46), h * 0.78, 5, WHITE, g, { stroke: accentCol, 'stroke-width': 2.0 });
  R(-w / 2, -h / 2, w, h, WHITE, 24, g, { stroke: accentCol, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  if (subStr) {
    TX(0, -5, textStr, 18.2, NAVY_DEEP, g, { weight: 700 });
    TX(0, 20, subStr, 14, '#2796A3', g, { weight: 600 });
  } else {
    TX(0, 7, textStr, 19.2, NAVY_DEEP, g, { weight: 700 });
  }
  if (tStart > 0) REV(g, tStart, -tailDir * 14, -14);
  return g;
}

function drawObjectTagPill(parent, x, y, textStr, bgCol = CORAL_ALERT, txtCol = WHITE, tStart = 0) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const w = Math.max(138, textStr.length * 11.8 + 46);
  R(-w / 2, -21, w, 42, bgCol, 13, g, { stroke: WHITE, 'stroke-width': 2.2, filter: 'url(#cardShadow)' });
  TX(0, 6, textStr, 16.2, txtCol, g, { weight: 600 });
  if (tStart > 0) REV(g, tStart, 0, 14);
  return g;
}

function drawConcentricSignalEmitter(parent, cx, cy, col, maxR, tStart) {
  const g = G({ transform: 'translate(' + cx + ',' + cy + ')', 'data-self-tf': '1' }, parent);
  const rings = [0, 1, 2].map(() => CI(0, 0, 10, 'none', g, { stroke: col, 'stroke-width': 2.8, opacity: 0 }));
  ANIM((t) => {
    if (t < tStart) {
      g.setAttribute('opacity', '0');
      return;
    }
    g.setAttribute('opacity', '1');
    const dt = t - tStart;
    rings.forEach((rg, idx) => {
      const cyc = ((dt * 0.72) + idx / 3) % 1;
      const r = 16 + cyc * (maxR - 16);
      const op = Math.sin(cyc * Math.PI) * 0.68;
      rg.setAttribute('r', r.toFixed(1));
      rg.setAttribute('opacity', op.toFixed(3));
    });
  });
  return g;
}

// Domain-Authentic Enterprise CRM Window Frame Shell
function drawCrmWindowShell(parent, x, y, w, h, moduleTitle, accentCol = TEAL_LIGHT, badgeTxt = 'LIVE CRM') {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const hw = w / 2, hh = h / 2;
  R(-hw, -hh, w, h, 'rgba(13, 25, 58, 0.94)', 24, g, {
    stroke: accentCol,
    'stroke-width': 3.2,
    filter: 'url(#cardShadow)'
  });
  R(-hw + 4, -hh + 4, w - 8, 42, '#162C64', 20, g);
  const compact = w < 340;
  const dotR = compact ? 4.4 : 5.2;
  CI(-hw + (compact ? 20 : 26), -hh + 25, dotR, CORAL_ALERT, g);
  CI(-hw + (compact ? 34 : 43), -hh + 25, dotR, GOLD_ACCENT, g);
  CI(-hw + (compact ? 48 : 60), -hh + 25, dotR, MINT_OK, g);
  const titleFontSz = compact ? 11.5 : 14.5;
  const titleX = compact ? -10 : -16;
  TX(titleX, -hh + 30, moduleTitle, titleFontSz, WHITE, g, { weight: 600, 'letter-spacing': compact ? '0.038em' : '0.068em' });
  const bw = Math.max(compact ? 56 : 92, badgeTxt.length * (compact ? 7.8 : 9.5) + (compact ? 16 : 24));
  R(hw - bw - (compact ? 11 : 14), -hh + 12, bw, 26, accentCol, 13, g);
  TX(hw - bw / 2 - (compact ? 11 : 14), -hh + 29, badgeTxt, compact ? 10.2 : 11.5, NAVY_DEEP, g, { weight: 700, 'letter-spacing': '0.055em' });
  return g;
}

// Centered Optical-Blur Takeaway Overlay ('s.ui', sharp over softly blurred world!)
function installBlurCenterTakeaway(stage, B, tBlurStart, titleStr, subStr = '', accentCol = MINT_OK) {
  stage.dofFn = (t) => {
    const lt = Math.max(0, t - B);
    const bU = easeInOutCubic(clamp01((lt - tBlurStart) / 0.72));
    return {
      far:   lerp(3.2, 14.5, bU),
      mid:   lerp(1.8, 12.2, bU),
      hero:  lerp(0.0, 9.4,  bU),
      bokeh: lerp(9.8, 13.0, bU)
    };
  };
  const priorUiNodes = Array.from(stage.ui.children);
  const scrimG = G({ opacity: 0 }, stage.ui);
  R(-40, -40, 2000, 1160, 'rgba(11, 20, 48, 0.36)', 0, scrimG);

  const cardWrap = G({ transform: 'translate(960, 540)' }, stage.ui);
  const cardG = G({}, cardWrap);
  const hasSub = !!(subStr && String(subStr).trim().length > 0);
  const titleFontSz = hasSub ? 24.5 : 22.5;
  const cw = Math.max(
    700,
    Math.round(titleStr.length * (hasSub ? 17.6 : 16.4) + 250),
    hasSub ? Math.round(subStr.length * 12.8 + 250) : 0
  );
  const ch = hasSub ? 142 : 122;
  R(-cw / 2, -ch / 2, cw, ch, 'rgba(15, 31, 74, 0.96)', 36, cardG, {
    stroke: accentCol,
    'stroke-width': 4.0,
    filter: 'url(#cardShadow)'
  });
  CI(-cw / 2 + 64, 0, 32, 'rgba(92,225,230,0.18)', cardG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  gearShape(cardG, -cw / 2 + 64, 0, 20, 10.5, 8, accentCol, GOLD_ACCENT);
  if (hasSub) {
    TX(6, -9, titleStr, titleFontSz, WHITE, cardG, { weight: 600, 'letter-spacing': '0.036em' });
    TX(6, 28, subStr, 16.5, GOLD_ACCENT, cardG, { weight: 600 });
  } else {
    TX(6, 8, titleStr, titleFontSz, WHITE, cardG, { weight: 600, 'letter-spacing': '0.036em' });
  }
  drawAnimCheck(cardG, cw / 2 - 58, 0, B + tBlurStart + 0.52, 22, WHITE, accentCol);
  REV(cardG, B + tBlurStart + 0.16, 0, 20);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = Math.max(0, t - B);
    const op = easeInOutCubic(clamp01((lt - tBlurStart) / 0.55));
    scrimG.setAttribute('opacity', op.toFixed(3));
    priorUiNodes.forEach((nd) => nd.setAttribute('opacity', (1 - op).toFixed(3)));
  });
}

/* ============================================================================
   1:1 REAL-TIME VO WAVEFORM LIP-SYNC LOOKUP (18 SLOTS x 15.0s = 270.0s)
============================================================================ */
const SLOT_VSTART = [
  0.00,    // 00: TH01 (vo 0.00..7.83s)
  7.83,    // 01: B01  (vo 7.83..13.52s)
  13.52,   // 02: TH02 (vo 13.52..19.14s)
  19.14,   // 03: B02  (vo 19.14..24.87s)
  24.87,   // 04: B03  (vo 24.87..34.01s)
  34.01,   // 05: B04  (vo 34.01..39.00s)
  39.00,   // 06: B05  (vo 39.00..44.76s)
  44.76,   // 07: B06  (vo 44.76..56.81s)
  56.81,   // 08: TH03 (vo 56.81..63.14s)
  63.14,   // 09: B07  (vo 63.14..75.41s)
  75.41,   // 10: TH04 (vo 75.41..87.54s)
  87.54,   // 11: B08  (vo 87.54..97.68s)
  97.68,   // 12: B09  (vo 97.68..107.52s)
  107.52,  // 13: B10  (vo 107.52..118.55s)
  118.55,  // 14: TH05 (vo 118.55..123.51s)
  123.51,  // 15: B11  (vo 123.51..130.27s)
  130.27,  // 16: TH06 (vo 130.27..143.50s)
  143.50   // 17: TH07 (vo 143.50..148.60s)
];
const _ENV_LUT = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

function getRealVoMouthOpen(engineT) {
  if (typeof VO_ENV_60HZ !== 'string' || !VO_ENV_60HZ.length) return -1;
  const slot = Math.max(0, Math.min(17, Math.floor((engineT + 0.001) / 15.0)));
  const lt = Math.max(0, engineT - slot * 15.0);
  const vSec = SLOT_VSTART[slot] + lt;
  const maxDur = typeof VO_MASTER_DUR === 'number' ? VO_MASTER_DUR : 148.60;
  if (vSec < 0.0 || vSec > maxDur) return 0;
  const fIdx = vSec * 60.0;
  const i0 = Math.max(0, Math.min(VO_ENV_60HZ.length - 1, Math.floor(fIdx)));
  const i1 = Math.min(VO_ENV_60HZ.length - 1, i0 + 1);
  const frac = fIdx - i0;
  const v0 = Math.max(0, _ENV_LUT.indexOf(VO_ENV_60HZ[i0])) / 61.0;
  const v1 = Math.max(0, _ENV_LUT.indexOf(VO_ENV_60HZ[i1])) / 61.0;
  return v0 + (v1 - v0) * frac;
}

function getSmoothedVoMouthOpen(t) {
  const e0 = getRealVoMouthOpen(t - 0.018);
  const e1 = getRealVoMouthOpen(t);
  const e2 = getRealVoMouthOpen(t + 0.018);
  if (e1 < 0) return -1;
  return Math.max(0, e0) * 0.24 + e1 * 0.52 + Math.max(0, e2) * 0.24;
}

function updateCharSpeech(ch, t, isSpeaking) {
  if (!ch || !ch.__mouth) return;
  const { smilePath, talkMouth, talkTongue } = ch.__mouth;
  if (!isSpeaking || !talkMouth || !talkTongue) {
    smilePath.setAttribute('opacity', '1');
    if (talkMouth) talkMouth.setAttribute('opacity', '0');
    if (talkTongue) talkTongue.setAttribute('opacity', '0');
    return;
  }
  const realEnv = getSmoothedVoMouthOpen(t);
  let openAmt;
  if (realEnv >= 0) {
    const gentleSyllable = 0.88 + 0.12 * Math.sin(t * 20.5);
    openAmt = clamp01(((realEnv - 0.075) / 0.76) * gentleSyllable);
  } else {
    const syl = 0.5 + 0.5 * Math.sin(t * 23.0) * Math.cos(t * 14.0);
    openAmt = clamp01((syl - 0.18) / 0.72);
  }
  if (openAmt > 0.09) {
    smilePath.setAttribute('opacity', (1 - openAmt * 0.88).toFixed(2));
    talkMouth.setAttribute('opacity', Math.min(1, openAmt * 1.18).toFixed(2));
    talkMouth.setAttribute('rx', (4.8 + openAmt * 3.3).toFixed(2));
    talkMouth.setAttribute('ry', (1.7 + openAmt * 4.2).toFixed(2));
    talkTongue.setAttribute('opacity', (openAmt * 0.80).toFixed(2));
  } else {
    smilePath.setAttribute('opacity', '1');
    talkMouth.setAttribute('opacity', '0');
    talkTongue.setAttribute('opacity', '0');
  }
}

/* ============================================================================
   DETERMINISTIC 5-FINGER HAND & SEAMLESS STROKE-FREE CRM SPECIALIST RIGS
============================================================================ */
const HAND_VECS = {
  relaxed:  [0.32, 0.34, 0.36, 0.40, 0.02, 0.18],
  openPalm: [0.08, 0.10, 0.14, 0.18, 0.28, 0.52],
  point:    [0.02, 0.78, 0.82, 0.85, 0.15, 0.32],
  grip:     [0.72, 0.75, 0.78, 0.82, 0.06, 0.65],
  wave:     [0.04, 0.04, 0.05, 0.08, 0.50, 0.72]
};

function lerpHandVec(v0, v1, u) {
  const out = new Array(6);
  for (let i = 0; i < 6; i++) out[i] = v0[i] + (v1[i] - v0[i]) * u;
  return out;
}

function applyHandVecDeterministic(hand, vec) {
  const r = hand && hand.rig;
  if (!r || !vec) return;
  for (let i = 0; i < r.fingers.length; i++) {
    const f = r.fingers[i];
    const ci = vec[i];
    const ang = 26 + (1.5 - i) * 9 * vec[4] + ci * 42;
    const L = f.len * (1 - 0.5 * ci);
    f.ln.setAttribute('d', 'M 0 0 L 0 ' + L.toFixed(2));
    f.g.setAttribute('transform', 'translate(' + f.kx + ',' + f.ky + ') rotate(' + ang.toFixed(2) + ')');
  }
  const th = vec[5];
  r.thumbG.setAttribute('transform', 'translate(-13,6) rotate(' + (48 + th * 36).toFixed(2) + ')');
  r.thumbLn.setAttribute('d', 'M 0 0 L 0 ' + (11 * (0.85 + 0.15 * th)).toFixed(2));
}

function mkInsightChar(parent, x, y, sc, role = 'raka', facing = 1, opts = {}) {
  const frontGaze     = !!opts.frontGaze;
  const withTablet    = !!opts.withTablet;
  const withClipboard = !!opts.withClipboard;
  const withPhone     = !!opts.withPhone;
  const withHeadset   = !!opts.withHeadset || role === 'cs_agent';

  const NON_GLASSES_ROLES = new Set(['customer_f', 'customer_m', 'cs_agent', 'staff_manual', 'assumption_exec']);
  const wearingGlasses = opts.glasses !== undefined ? !!opts.glasses : !NON_GLASSES_ROLES.has(role);

  const effFacing = facing === 0 ? 1 : (facing >= 0 ? 1 : -1);
  const MALE_ROLES = new Set(['raka', 'analyst_m', 'customer_m', 'staff_manual', 'assumption_exec']);
  const isMale = MALE_ROLES.has(role);
  const baseRole = isMale ? 'raka' : 'nadia';

  const ch = mkChar(parent, x, y, sc, baseRole, effFacing, 'idle', 'normal', false);
  if (!ch || !ch.root) return ch;
  ch.place.setAttribute('data-is-char', '1');
  ch.place.removeAttribute('filter'); // 0% raster edge shimmer
  if (ch.backHalo) ch.backHalo.setAttribute('data-is-char', '1');
  if (ch.floorShadow) ch.floorShadow.setAttribute('data-is-char', '1');
  ch.customRig = true;
  ch.__role = role;
  ch.__dir = effFacing;

  const torsoEl = ch.torso ? ch.torso.el : null;
  const headTurnG = ch.head && ch.head.el ? ch.head.el.firstChild : null;

  // 100% SEAMLESS STROKE-FREE WARDROBE (Bespoke CRM Specialist Smart-Casual Blazers, Cardigans & Polos — ZERO Lab Coats!)
  const WARDROBE = {
    raka:            { style: 'smart_blazer', front: '#22366E', frontShade: '#1B2B59', rear: '#1A2A57', rearShade: '#142044', sideShade: 'rgba(6,12,34,0.18)', cuff: '#F4F9FD', inner: '#EFF8FB', lapel: '#2D468A', badge: 'CRM', pantsA: '#17224A', pantsB: '#111A3B', shoe: '#0C122A' },
    nadia:           { style: 'cardigan',     front: '#228B99', frontShade: '#1B7783', rear: '#19717C', rearShade: '#135E68', sideShade: 'rgba(8,44,54,0.14)', cuff: '#228B99', inner: '#F9FCFE', pantsA: '#192550', pantsB: '#131C3E', shoe: '#0E1532' },
    analyst_m:       { style: 'polo_pro',     front: '#2B5B9C', frontShade: '#224C84', rear: '#1F467A', rearShade: '#183864', sideShade: 'rgba(8,24,62,0.14)', cuff: '#2B5B9C', inner: '#FFFFFF', collar: '#193566', pantsA: '#1C2854', pantsB: '#151E41', shoe: '#0E1634' },
    cs_agent:        { style: 'polo_pro',     front: '#2596A4', frontShade: '#1E8390', rear: '#1C7C88', rearShade: '#166974', sideShade: 'rgba(9,50,62,0.14)', cuff: '#2596A4', inner: '#FFFFFF', collar: '#173263', pantsA: '#1B2752', pantsB: '#141D40', shoe: '#0F1736' },
    customer_f:      { style: 'cardigan',     front: '#F26B7A', frontShade: '#E25A69', rear: '#DA5463', rearShade: '#C74655', sideShade: 'rgba(110,22,38,0.12)', cuff: '#F26B7A', inner: '#FFF7EB', pantsA: '#243B6B', pantsB: '#1B2E55', shoe: '#172347' },
    customer_m:      { style: 'casual_top',   front: '#F0B352', frontShade: '#E0A342', rear: '#D79A3A', rearShade: '#C48A2D', sideShade: 'rgba(110,66,8,0.12)', cuff: '#F0B352', inner: '#FFFFFF', pantsA: '#233863', pantsB: '#1A2A4D', shoe: '#152040' },
    staff_manual:    { style: 'casual_top',   front: '#5D708A', frontShade: '#4D5F77', rear: '#485970', rearShade: '#3B4A5E', sideShade: 'rgba(14,22,38,0.16)', cuff: '#5D708A', inner: '#E8EEF5', pantsA: '#1E2846', pantsB: '#171F38', shoe: '#0E1428' },
    assumption_exec: { style: 'exec_suit',    front: '#3A2463', frontShade: '#2F1D52', rear: '#281847', rearShade: '#1E1138', sideShade: 'rgba(8,6,24,0.20)',   cuff: '#F3F8FC', inner: '#FFFFFF', tie: CORAL_ALERT, lapel: '#4B317D', pantsA: '#231742', pantsB: '#180F30', shoe: '#0D0920' }
  };
  const wd = WARDROBE[role] || WARDROBE.raka;

  // 1. Seamless Trousers & Shoes (ZERO strokes)
  [ch.Lthigh, ch.Rthigh, ch.Lshin, ch.Rshin].forEach((legPart, idx) => {
    if (legPart && legPart.el) {
      const pCol = idx % 2 === 0 ? wd.pantsA : wd.pantsB;
      legPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
        p.setAttribute('fill', pCol);
        p.removeAttribute('stroke');
        p.removeAttribute('stroke-width');
      });
    }
  });
  [ch.Lfoot, ch.Rfoot].forEach((ft) => {
    if (ft && ft.el) {
      ft.el.querySelectorAll('path').forEach((p) => {
        p.setAttribute('fill', wd.shoe);
        p.removeAttribute('stroke');
      });
    }
  });

  // 2. 100% Seamless One-Piece Sleeves (ZERO stroke, ZERO shoulder/elbow joint seam!)
  [ch.Rarm, ch.Larm].forEach((armPart, idx) => {
    if (armPart && armPart.el) {
      armPart.el.removeAttribute('filter');
      const armCol = idx === 0 ? wd.rear : wd.front;
      const shadeCol = idx === 0 ? wd.rearShade : wd.frontShade;
      armPart.el.querySelectorAll('path, circle, rect').forEach((p) => {
        if (armPart === ch.Rarm && ch.Rhand && ch.Rhand.el && ch.Rhand.el.contains(p)) return;
        if (armPart === ch.Larm && ch.Lhand && ch.Lhand.el && ch.Lhand.el.contains(p)) return;
        p.setAttribute('fill', armCol);
        p.removeAttribute('stroke');
        p.removeAttribute('stroke-width');
      });
      const uShade = PA('M -17.3 18 C -12.6 24 -12.6 46 -17.1 51 Z', shadeCol, armPart.el);
      if (armPart.el.firstChild) armPart.el.insertBefore(uShade, armPart.el.childNodes[2] || null);
    }
  });
  [ch.Rfore, ch.Lfore].forEach((forePart, idx) => {
    if (forePart && forePart.el) {
      const shadeCol = idx === 0 ? wd.rearShade : wd.frontShade;
      const hNode = idx === 0 ? (ch.Rhand && ch.Rhand.el) : (ch.Lhand && ch.Lhand.el);
      const sleeveShadeG = G({}, forePart.el);
      if (hNode && hNode.parentNode === forePart.el) {
        forePart.el.insertBefore(sleeveShadeG, hNode);
      }
      PA('M -16.2 15 C -11.6 21 -11.0 41 -13.6 48 Z', shadeCol, sleeveShadeG);
      if (wd.style === 'smart_blazer' || wd.style === 'exec_suit') {
        PA('M -13.4 51 C -5 54 5 54 13.4 51 L 13.1 55.2 C 5 57.5 -5 57.5 -13.1 55.2 Z', wd.cuff, sleeveShadeG);
      }
      EL(0, 56.0, 10.8, 2.5, 'rgba(12,26,58,0.12)', sleeveShadeG);
    }
  });

  // 3. Seamless One-Piece Natural Garment Torso (ZERO box strokes!)
  if (torsoEl) {
    Array.from(torsoEl.children).forEach((child) => {
      const tag = child.tagName ? child.tagName.toLowerCase() : '';
      if (tag === 'path' || tag === 'circle' || tag === 'rect') {
        child.setAttribute('opacity', '0');
        child.removeAttribute('stroke');
      }
    });

    const outfitG = G({}, torsoEl);
    if (ch.Larm && ch.Larm.el && ch.Larm.el.parentNode === torsoEl) {
      torsoEl.insertBefore(outfitG, ch.Larm.el);
    }

    if (wd.style === 'smart_blazer') {
      // Bespoke Smart-Casual Open Blazer for Lead CRM Specialist Raka (Open-collar shirt + cyan accent pin, ZERO stroke!)
      EL(0, 24, 62, 9, 'rgba(6,12,34,0.20)', outfitG);
      // Crisp sky-ivory open-collar shirt underneath
      PA('M -26 -144 L 26 -144 L 24 16 L -24 16 Z', wd.inner, outfitG);
      PA('M -18 -144 L 0 -116 L 18 -144 Z', '#D6EEF6', outfitG);
      LN('M 0 -116 L 0 14', 'rgba(25,65,105,0.16)', 2.0, outfitG);
      CI(0, -96, 2.1, '#9AB8CE', outfitG);
      CI(0, -72, 2.1, '#9AB8CE', outfitG);
      CI(0, -48, 2.1, '#9AB8CE', outfitG);
      // Soft inner shadow cast by blazer edges
      PA('M -22 -138 L -14 -138 L -13 15 L -22 15 Z', 'rgba(7,15,40,0.18)', outfitG);
      PA('M 14 -138 L 22 -138 L 22 15 L 13 15 Z', 'rgba(7,15,40,0.18)', outfitG);
      // Left & Right Tailored Smart-Blazer Panels
      PA('M -19 -144 L -47 -144 C -59 -136 -64 -96 -70 -36 L -73 17 C -73 24 -66 27 -56 27 L -19 27 C -15 27 -14 22 -14 15 L -14 -72 Z', wd.front, outfitG);
      PA('M 19 -144 L 47 -144 C 59 -136 64 -96 70 -36 L 73 17 C 73 24 66 27 56 27 L 19 27 C 15 27 14 22 14 15 L 14 -72 Z', wd.front, outfitG);
      PA('M -62 -98 C -66 -68 -69 -32 -73 17 C -73 24 -66 27 -57 27 L -51 27 C -58 17 -58 -36 -54 -94 Z', wd.sideShade, outfitG);
      // Soft Notched Lapels + Cyan Pocket Handkerchief & Gold CRM Pin
      PA('M -19 -142 L -40 -108 L -28 -99 L -34 -84 L -14 -56 Z', 'rgba(5,10,28,0.20)', outfitG);
      PA('M 19 -142 L 40 -108 L 28 -99 L 34 -84 L 14 -56 Z', 'rgba(5,10,28,0.20)', outfitG);
      PA('M -19 -144 L -38 -110 L -27 -101 L -32 -86 L -14 -58 Z', wd.lapel, outfitG);
      PA('M 19 -144 L 38 -110 L 27 -101 L 32 -86 L 14 -58 Z', wd.lapel, outfitG);
      CI(-25, -104, 3.6, GOLD_ACCENT, outfitG);
      PA('M 25 -95 L 43 -95 L 39 -103 L 29 -100 Z', TEAL_LIGHT, outfitG);
      R(23, -95, 22, 4.5, 'rgba(8,16,42,0.22)', 2, outfitG);
      EL(-42, -88, 10.5, 25, 'rgba(5,10,28,0.18)', outfitG);

    } else if (wd.style === 'exec_suit') {
      EL(0, 23, 61, 9, 'rgba(6,12,34,0.20)', outfitG);
      PA('M -47 -144 C -59 -136 -64 -96 -70 -38 L -73 14 C -73 22 -66 25 -56 25 L -6 25 C -2 25 -1 20 -1 12 L 1 12 C 1 20 2 25 6 25 L 56 25 C 66 25 73 22 73 14 L 70 -38 C 64 -96 59 -136 47 -144 Z', wd.front, outfitG);
      PA('M -62 -98 C -66 -68 -69 -32 -73 14 C -73 22 -66 25 -57 25 L -51 25 C -58 16 -58 -36 -54 -94 Z', wd.sideShade, outfitG);
      PA('M -23 -144 L 0 -72 L 23 -144 Z', wd.inner, outfitG);
      PA('M -5 -135 L 5 -135 L 8 -82 L 0 -71 L -8 -82 Z', wd.tie, outfitG);
      PA('M -23 -144 L -40 -111 L -28 -102 L -33 -88 L 0 -72 Z', wd.lapel, outfitG);
      PA('M 23 -144 L 40 -111 L 28 -102 L 33 -88 L 0 -72 Z', wd.lapel, outfitG);
      EL(-42, -88, 10.5, 25, 'rgba(5,10,28,0.18)', outfitG);

    } else if (wd.style === 'cardigan') {
      EL(0, 18, 61, 8.5, 'rgba(8,16,44,0.16)', outfitG);
      PA('M -24 -144 L 24 -144 L 22 14 L -22 14 Z', wd.inner, outfitG);
      PA('M -19 -144 C -10 -126 10 -126 19 -144 Z', 'rgba(20,30,65,0.11)', outfitG);
      PA('M -20 -138 L -13 -138 L -12 14 L -20 14 Z', 'rgba(18,30,48,0.12)', outfitG);
      PA('M 13 -138 L 20 -138 L 20 14 L 12 14 Z', 'rgba(18,30,48,0.12)', outfitG);
      PA('M -18 -144 L -47 -144 C -59 -136 -63 -96 -69 -38 L -73 12 C -73 19 -66 22 -54 22 L -20 22 C -15 22 -14 18 -14 11 L -14 -82 Z', wd.front, outfitG);
      PA('M 18 -144 L 47 -144 C 59 -136 63 -96 69 -38 L 73 12 C 73 19 66 22 54 22 L 20 22 C 15 22 14 18 14 11 L 14 -82 Z', wd.front, outfitG);
      PA('M -61 -98 C -65 -68 -68 -32 -73 12 C -73 19 -66 22 -57 22 L -51 22 C -57 14 -58 -36 -54 -94 Z', wd.sideShade, outfitG);
      EL(-42, -88, 10.5, 24, wd.sideShade, outfitG);

    } else if (wd.style === 'polo_pro') {
      EL(0, 14, 61, 8.5, 'rgba(8,16,44,0.16)', outfitG);
      PA('M -47 -144 C -59 -136 -63 -96 -69 -42 L -74 8 C -36 18 36 18 74 8 L 69 -42 C 63 -96 59 -136 47 -144 Z', wd.front, outfitG);
      PA('M -61 -98 C -65 -68 -68 -36 -74 8 C -64 11 -56 12 -52 12 C -58 0 -58 -42 -54 -94 Z', wd.sideShade, outfitG);
      R(-4.2, -136, 8.4, 40, wd.collar, 4.2, outfitG);
      CI(0, -118, 2.0, WHITE, outfitG);
      CI(0, -104, 2.0, WHITE, outfitG);
      PA('M -20 -144 L -29 -128 L -12 -123 L -2 -137 Z', wd.collar, outfitG);
      PA('M 20 -144 L 29 -128 L 12 -123 L 2 -137 Z', wd.collar, outfitG);
      CI(25, -102, 3.8, GOLD_ACCENT, outfitG);
      EL(-42, -88, 10.5, 24, wd.sideShade, outfitG);

    } else {
      EL(0, 14, 61, 8.5, 'rgba(8,16,44,0.16)', outfitG);
      PA('M -47 -144 C -59 -136 -63 -96 -69 -42 L -74 8 C -36 18 36 18 74 8 L 69 -42 C 63 -96 59 -136 47 -144 Z', wd.front, outfitG);
      PA('M -61 -98 C -65 -68 -68 -36 -74 8 C -64 11 -56 12 -52 12 C -58 0 -58 -42 -54 -94 Z', wd.sideShade, outfitG);
      PA('M -18 -144 C -9 -128 9 -128 18 -144 Z', wd.inner, outfitG);
      EL(-42, -88, 10.5, 24, wd.sideShade, outfitG);
    }
  }

  // 4A & 4B. NATURAL & REALISTIC UPRIGHT SMARTPHONE GRIP RIG (3-Layer Wrist/Palm Cradle + Upright UI Screen + Anatomical Thumb & 4 Wrapping Fingers)
  function prepUpwardPhoneForearm(armPart, forePart, handPart) {
    // Remove downward-arm underside dark shade strip on upward-bent phone forearm & ensure crisp tailored sleeve cuff
    if (forePart && forePart.el) {
      forePart.el.querySelectorAll('path, ellipse').forEach((el) => {
        if (handPart && handPart.el && handPart.el.contains(el)) return;
        const fl = el.getAttribute('fill') || '';
        if (fl === wd.frontShade || fl === wd.rearShade || fl.indexOf('rgba(12,26,58') === 0) {
          el.setAttribute('opacity', '0');
        }
      });
      if (wd.style === 'cardigan' && handPart && handPart.el && handPart.el.parentNode === forePart.el) {
        const cuffEl = PA('M -13.4 51 C -5 54 5 54 13.4 51 L 13.1 55.2 C 5 57.5 -5 57.5 -13.1 55.2 Z', wd.cuff || '#F9FCFE', forePart.el);
        forePart.el.insertBefore(cuffEl, handPart.el);
      }
    }
    if (armPart && armPart.el) {
      armPart.el.querySelectorAll('path').forEach((el) => {
        if (forePart && forePart.el && forePart.el.contains(el)) return;
        const fl = el.getAttribute('fill') || '';
        if (fl === wd.frontShade || fl === wd.rearShade) el.setAttribute('opacity', '0');
      });
    }
  }

  function attachNaturalSmartphoneGrip(handEl, sideSign, modeType = 'crm_ui') {
    // Hide default downward-hanging palm & finger rig so fingers never protrude upside-down when forearm bends upward
    Array.from(handEl.children).forEach((child) => child.setAttribute('display', 'none'));

    // Anatomical check:
    // - Screen-Left ('sideSign = -1', 'ch.Lhand') is the character's RIGHT hand showing screen forward -> Thumb on outer Left ('-1'), 4 fingers wrap inner Right ('+1')!
    // - Screen-Right ('sideSign = +1', 'ch.Rhand') is the character's LEFT hand showing screen forward -> Thumb on outer Right ('+1'), 4 fingers wrap inner Left ('-1')!
    const thumbSide = sideSign;
    const fingerSide = -sideSign;
    const tiltDeg = modeType === 'clipboard' ? (sideSign * 3.5) : (modeType === 'customer_chat' ? -6.5 : (sideSign * 4.0));
    const showG = G({ transform: 'rotate(' + tiltDeg + ')' }, handEl);
    const cx = sideSign * 4.5;

    // Layer 1 (Behind & Below Device): Seamless '#FDFEFE' Studio Wrist & Cupped Lower Palm Heel emerging from sleeve cuff '(0,0)'
    CI(0, 2, 11.8, '#FDFEFE', showG);
    PA(
      'M ' + (-11.5 + sideSign * 1.5) + ' 8 C ' + (-15 + sideSign * 2) + ' -2 ' + (-15 + cx * 0.5) + ' -18 ' + (cx - 12) + ' -28 L ' +
      (cx + 12) + ' -28 C ' + (15 + cx * 0.5) + ' -18 ' + (15 + sideSign * 2) + ' -2 ' + (11.5 + sideSign * 1.5) + ' 8 Z',
      '#FDFEFE',
      showG
    );
    // Subtle palm-cup crease right below the phone's bottom bezel
    PA(
      'M ' + (cx - 8) + ' -1.5 Q ' + cx + ' 2.8 ' + (cx + 8) + ' -1.5',
      'none',
      showG,
      { stroke: '#C6D6E6', 'stroke-width': 1.7, 'stroke-linecap': 'round' }
    );

    // Layer 2 (Middle): Upright Portrait Smartphone / Clipboard resting naturally in the cupped palm ('y = -90 .. -5')
    const halfW = modeType === 'clipboard' ? 25 : 23.5;
    if (modeType === 'clipboard') {
      R(cx - 25, -18, 50, 16, 'rgba(10, 22, 54, 0.16)', 7, showG);
      R(cx - 25, -88, 50, 83, '#C8925A', 8.5, showG);
      R(cx - 20.5, -79, 41, 67, WHITE, 4.5, showG);
      R(cx - 11.5, -91, 23, 8.5, '#8FA2B2', 3.5, showG);
      R(cx - 14.5, -67, 25, 5.2, TEAL, 2.6, showG);
      R(cx - 14.5, -56, 29, 4.2, '#95A6B8', 2.1, showG);
      PA('M ' + (cx - 13.5) + ' -25 L ' + (cx - 3.5) + ' -36 L ' + (cx + 6) + ' -29 L ' + (cx + 15.5) + ' -42', 'none', showG, {
        stroke: MINT_OK,
        'stroke-width': 2.6,
        'stroke-linecap': 'round'
      });
    } else {
      // Soft palm contact shadow behind lower phone chassis
      R(cx - 23.5, -18, 47, 16, 'rgba(10, 22, 54, 0.18)', 8, showG);
      // Sleek Upright Smartphone Chassis ('47 x 85', crisp portrait proportion!)
      R(cx - 23.5, -90, 47, 85, '#0E193B', 10.5, showG, { stroke: TEAL_LIGHT, 'stroke-width': 2.1 });
      // Upright High-Contrast OLED Screen ('39 x 72')
      R(cx - 19.5, -83.5, 39, 72, '#162F6A', 7.2, showG);
      // Top Dynamic Island / Speaker Pill
      R(cx - 6.8, -80.2, 13.6, 2.8, '#09112B', 1.4, showG);

      if (modeType === 'customer_chat') {
        // Upright Customer WhatsApp / CRM Live Chat UI
        R(cx - 16, -74, 32, 7.2, MINT_OK, 3.6, showG);
        R(cx - 15.5, -62, 22, 8.2, '#234999', 4.1, showG);
        R(cx - 5.5, -50, 21, 8.2, GOLD_ACCENT, 4.1, showG);
        R(cx - 15.5, -38, 24, 8.2, TEAL_LIGHT, 4.1, showG);
        R(cx - 15.5, -25, 31, 6.0, '#0F214F', 3.0, showG);
      } else {
        // Upright Mobile CRM Analytics UI (Presented clearly to viewer!)
        R(cx - 16, -74, 32, 7.4, TEAL, 3.7, showG);
        CI(cx + 11.5, -70.3, 2.0, MINT_OK, showG);
        // Mini KPI Trend Sparkline Card
        R(cx - 16, -63, 32, 16, '#1F418B', 4.2, showG);
        PA(
          'M ' + (cx - 11.8) + ' -52 L ' + (cx - 4.0) + ' -57.8 L ' + (cx + 3.4) + ' -54.2 L ' + (cx + 11.8) + ' -60',
          'none',
          showG,
          { stroke: GOLD_ACCENT, 'stroke-width': 2.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
        );
        // 3 Upright Vertical Analytics Bars on clean baseline
        R(cx - 13.5, -34, 7.0, 15.0, TEAL_LIGHT, 2.2, showG);
        R(cx - 3.5,  -41.5, 7.0, 22.5, MINT_OK, 2.2, showG);
        R(cx + 6.5,  -37.5, 7.0, 18.5, GOLD_ACCENT, 2.2, showG);
      }
      // Upright Bottom Home Indicator Pill
      R(cx - 7.5, -15.2, 15, 2.1, 'rgba(255,255,255,0.58)', 1.05, showG);
    }

    // Layer 3 (Above Phone Bezel — Rule 6): Continuous Anatomical Studio Thumb ('thumbSide') + 4 Wrapping Side Fingers ('fingerSide')
    // 3A. Continuous Thenar Base + Curved '#FDFEFE' Thumb hooking naturally onto the lower-outer bezel ('y = +4 -> -34')
    PA(
      'M ' + (cx + thumbSide * 8) + ' 1.5 C ' + (cx + thumbSide * (halfW + 4.8)) + ' -5 ' +
      (cx + thumbSide * (halfW + 5.2)) + ' -24 ' + (cx + thumbSide * (halfW - 3.8)) + ' -33 C ' +
      (cx + thumbSide * (halfW - 8.2)) + ' -34.5 ' + (cx + thumbSide * (halfW - 9.4)) + ' -26.5 ' +
      (cx + thumbSide * (halfW - 5.6)) + ' -18.5 Z',
      'rgba(10, 22, 54, 0.22)',
      showG
    );
    PA(
      'M ' + (cx + thumbSide * 5.5) + ' 4.5 C ' + (cx + thumbSide * (halfW + 4.8)) + ' -2.5 ' +
      (cx + thumbSide * (halfW + 5.4)) + ' -23.5 ' + (cx + thumbSide * (halfW - 3.8)) + ' -32.5 C ' +
      (cx + thumbSide * (halfW - 8.4)) + ' -34.2 ' + (cx + thumbSide * (halfW - 9.6)) + ' -26.5 ' +
      (cx + thumbSide * (halfW - 5.8)) + ' -18.5 C ' + (cx + thumbSide * (halfW - 4.2)) + ' -11.5 ' +
      (cx + thumbSide * 10.5) + ' -5.0 ' + (cx + thumbSide * 3.0) + ' 4.5 Z',
      '#FDFEFE',
      showG,
      { stroke: '#C6D6E6', 'stroke-width': 1.15 }
    );

    // 3B. 4 Neatly Stacked Rounded '#FDFEFE' Studio Fingertips wrapping around the opposite side bezel ('y = -60 .. -26')
    [[-59, 9.2], [-48.5, 9.8], [-38, 9.4], [-27.5, 8.2]].forEach(([fy, fw]) => {
      const fx = fingerSide < 0 ? (cx - halfW - 3.0) : (cx + halfW - fw + 3.0);
      const fRot = (fingerSide < 0 ? 7 : -7);
      const fCx = fx + fw * 0.5;
      R(fx + (fingerSide < 0 ? 1.3 : -1.3), fy - 2.2, fw, 6.4, 'rgba(10, 22, 54, 0.22)', 3.2, showG, {
        transform: 'rotate(' + fRot + ' ' + fCx.toFixed(1) + ' ' + fy.toFixed(1) + ')'
      });
      R(fx, fy - 3.1, fw, 6.2, '#FDFEFE', 3.1, showG, {
        stroke: '#C6D6E6',
        'stroke-width': 1.05,
        transform: 'rotate(' + fRot + ' ' + fCx.toFixed(1) + ' ' + fy.toFixed(1) + ')'
      });
    });
  }

  if (withTablet || withClipboard) {
    const modeType = withClipboard ? 'clipboard' : 'crm_ui';
    if (effFacing >= 0 && ch.Lhand && ch.Lhand.el) {
      // Character on Left facing Right: outer Left-screen arm bends naturally at elbow showing upright Smartphone UI!
      prepUpwardPhoneForearm(ch.Larm, ch.Lfore, ch.Lhand);
      attachNaturalSmartphoneGrip(ch.Lhand.el, -1, modeType);
      ch.__holdsPhoneShowL = true;
    } else if (effFacing < 0 && ch.Rhand && ch.Rhand.el) {
      // Character on Right facing Left: outer Right-screen arm bends naturally at elbow showing upright Smartphone UI, freeing Larm to gesture Left!
      if (torsoEl && ch.Rarm && ch.Rarm.el && ch.head && ch.head.el) {
        torsoEl.insertBefore(ch.Rarm.el, ch.head.el);
      }
      prepUpwardPhoneForearm(ch.Rarm, ch.Rfore, ch.Rhand);
      attachNaturalSmartphoneGrip(ch.Rhand.el, 1, modeType);
      ch.__holdsPhoneShowR = true;
    }
  }

  if (withPhone && ch.Rhand && ch.Rhand.el) {
    if (torsoEl && ch.Rarm && ch.Rarm.el && ch.head && ch.head.el) {
      // Layer order front-to-back: Head -> Larm (anatomical RIGHT arm tapping ON TOP) -> Rarm (anatomical LEFT arm holding phone) -> Torso
      torsoEl.insertBefore(ch.Rarm.el, ch.head.el);
      if (ch.Larm && ch.Larm.el) {
        torsoEl.insertBefore(ch.Larm.el, ch.head.el);
      }
    }
    prepUpwardPhoneForearm(ch.Rarm, ch.Rfore, ch.Rhand);
    if (ch.Larm && ch.Lfore) {
      prepUpwardPhoneForearm(ch.Larm, ch.Lfore, null);
    }
    attachNaturalSmartphoneGrip(ch.Rhand.el, 1, 'customer_chat');
    ch.__holdsPhoneR = true;
  }

  // 4C. ANATOMICAL SEATED ERGONOMIC OFFICE CHAIR & SEATED LEGS RIG ('opts.seated: true')
  if (opts.seated && ch.root && ch.root.el) {
    ch.__isSeated = true;
    const rootEl = ch.root.el;
    const dir = effFacing >= 0 ? 1 : -1;
    if (ch.Lthigh && ch.Lthigh.el) ch.Lthigh.el.setAttribute('display', 'none');
    if (ch.Rthigh && ch.Rthigh.el) ch.Rthigh.el.setAttribute('display', 'none');

    // Layer both arms in front of torso ('outfitG') and before 'head.el' so BOTH hands are visible on the keyboard!
    if (torsoEl && ch.head && ch.head.el && ch.Larm && ch.Larm.el && ch.Rarm && ch.Rarm.el) {
      if (dir >= 0) {
        torsoEl.insertBefore(ch.Rarm.el, ch.head.el);
        torsoEl.insertBefore(ch.Larm.el, ch.head.el);
      } else {
        torsoEl.insertBefore(ch.Larm.el, ch.head.el);
        torsoEl.insertBefore(ch.Rarm.el, ch.head.el);
      }
    }

    // Insert Chair Backrest/Base + Seated Horizontal-Thigh & Vertical-Shin Legs behind Torso
    const seatRigG = G({}, rootEl);
    if (torsoEl && torsoEl.parentNode === rootEl) {
      rootEl.insertBefore(seatRigG, torsoEl);
    }

    const chairAccent = opts.chairAccent || TEAL_LIGHT;
    // Floor contact shadow & 5-star ergonomic swivel chair caster base ('y = 0' is exact floor!)
    EL(4 * dir, 4, 92, 13, 'rgba(8, 16, 42, 0.22)', seatRigG);
    R(-18 * dir - 7, -110, 14, 98, '#536A86', 5, seatRigG);
    PA(
      'M ' + (-18 * dir - 54) + ' -10 L ' + (-18 * dir) + ' -18 L ' + (-18 * dir + 54) + ' -10',
      'none',
      seatRigG,
      { stroke: '#6E87A4', 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
    );
    [-52, 0, 52].forEach((wx) => {
      CI(-18 * dir + wx, -5, 7.2, '#1A274D', seatRigG, { stroke: '#8AA3BE', 'stroke-width': 2.2 });
    });

    // Ergonomic Curved Lumbar Backrest & Support Frame behind character's back
    PA(
      'M ' + (-16 * dir) + ' -112 C ' + (-58 * dir) + ' -112 ' + (-66 * dir) + ' -148 ' + (-62 * dir) + ' -226',
      'none',
      seatRigG,
      { stroke: '#4A617D', 'stroke-width': 10, 'stroke-linecap': 'round' }
    );
    R(dir > 0 ? -80 : 30, -256, 50, 118, '#172959', 22, seatRigG, { stroke: chairAccent, 'stroke-width': 2.6 });
    R(dir > 0 ? -70 : 36, -238, 34, 82, '#213976', 14, seatRigG);

    // Far Seated Leg ('wd.pantsB' — horizontal thigh forward + 90-deg knee + vertical shin + flat shoe on floor)
    const farKneeX = 76 * dir;
    PA(
      'M ' + (-8 * dir) + ' -140 L ' + farKneeX + ' -132 C ' + (farKneeX + 20 * dir) + ' -131 ' +
      (farKneeX + 20 * dir) + ' -95 ' + farKneeX + ' -95 L ' + (-8 * dir) + ' -98 Z',
      wd.pantsB,
      seatRigG
    );
    CI(farKneeX, -113, 20, wd.pantsB, seatRigG);
    R(farKneeX - 20, -113, 40, 99, wd.pantsB, 16, seatRigG);
    PA(
      'M ' + (farKneeX - 22 * dir) + ' -18 L ' + (farKneeX + 34 * dir) + ' -14 C ' +
      (farKneeX + 44 * dir) + ' -12 ' + (farKneeX + 42 * dir) + ' 4 ' + (farKneeX + 24 * dir) + ' 4 L ' +
      (farKneeX - 22 * dir) + ' 4 Z',
      wd.shoe,
      seatRigG
    );

    // Cushioned Ergonomic Chair Seat Pad ('y = -114.. -94')
    R(-58, -114, 112, 20, '#162856', 10, seatRigG, { stroke: chairAccent, 'stroke-width': 2.2 });

    // Near Seated Leg ('wd.pantsA' — slightly closer for rich 2.5D seated depth!)
    const nearKneeX = 62 * dir;
    PA(
      'M ' + (-18 * dir) + ' -136 L ' + nearKneeX + ' -126 C ' + (nearKneeX + 22 * dir) + ' -125 ' +
      (nearKneeX + 22 * dir) + ' -88 ' + nearKneeX + ' -88 L ' + (-18 * dir) + ' -92 Z',
      wd.pantsA,
      seatRigG
    );
    CI(nearKneeX, -107, 21, wd.pantsA, seatRigG);
    R(nearKneeX - 21, -107, 42, 95, wd.pantsA, 17, seatRigG);
    PA(
      'M ' + (nearKneeX - 22 * dir) + ' -16 L ' + (nearKneeX + 36 * dir) + ' -12 C ' +
      (nearKneeX + 46 * dir) + ' -10 ' + (nearKneeX + 44 * dir) + ' 6 ' + (nearKneeX + 26 * dir) + ' 6 L ' +
      (nearKneeX - 22 * dir) + ' 6 Z',
      wd.shoe,
      seatRigG
    );
  }

  // 5. Directional 3/4 Gaze ('opts.gazeTarget': 'right_monitor' | 'left_audience'), Glasses, Headset, & 60Hz Lip-Sync
  if (headTurnG) {
    const gazeTarget = opts.gazeTarget || null;
    const gDir = gazeTarget === 'right_monitor' ? 1 : (gazeTarget === 'left_audience' ? -1 : 0);
    const gazeGy = gazeTarget === 'right_monitor' ? -2.6 : (gazeTarget === 'left_audience' ? 0.4 : 0);
    ch.__headTurnG = headTurnG;
    ch.__baseGazeX = frontGaze ? 0 : (gDir * 9.5);
    ch.__baseGazeY = frontGaze ? 0 : (gazeTarget === 'right_monitor' ? -2.2 : 0);

    if (frontGaze) {
      headTurnG.setAttribute('transform', 'translate(0, 0)');
    } else if (gDir !== 0) {
      headTurnG.setAttribute('transform', 'translate(' + (gDir * 9.5).toFixed(1) + ', ' + (gazeTarget === 'right_monitor' ? '-2.2' : '0') + ')');
      // Mask default centered eyes & brows inside pure #FDFEFE face zone (y = -76..-39, 100% below hair bangs y <= -83.6)
      const gazePatchG = G({}, headTurnG);
      if (ch.lidHalfG && ch.lidHalfG.parentNode === headTurnG) {
        headTurnG.insertBefore(gazePatchG, ch.lidHalfG);
      }
      R(-42, -76.5, 84, 38.5, '#FDFEFE', 10, gazePatchG);

      const eyeLX  = gDir > 0 ? -9.5  : -36.5;
      const eyeRX  = gDir > 0 ?  36.5 :   9.5;
      const rxL    = gDir > 0 ?   7.4 :   5.7;
      const rxR    = gDir > 0 ?   5.7 :   7.4;
      const eyeCY  = -53.1 + gazeGy;
      const browY0 = -68.6 + gazeGy;
      const browYP = -75.2 + gazeGy;

      EL(eyeLX, eyeCY, rxL, 10.9, NAVY, gazePatchG);
      EL(eyeRX, eyeCY, rxR, 10.7, NAVY, gazePatchG);
      PA('M ' + (eyeLX - 11.0) + ' ' + browY0.toFixed(1) + ' Q ' + eyeLX + ' ' + browYP.toFixed(1) + ' ' + (eyeLX + 10.0) + ' ' + (browY0 + 0.6).toFixed(1), 'none', gazePatchG, {
        stroke: NAVY,
        'stroke-width': 3.3,
        'stroke-linecap': 'round'
      });
      PA('M ' + (eyeRX - 9.5) + ' ' + (browY0 + 0.6).toFixed(1) + ' Q ' + eyeRX + ' ' + browYP.toFixed(1) + ' ' + (eyeRX + 10.5) + ' ' + browY0.toFixed(1), 'none', gazePatchG, {
        stroke: NAVY,
        'stroke-width': 3.3,
        'stroke-linecap': 'round'
      });

      // Align 2-stage blinking eyelids cleanly to the 3/4-turned eye positions
      if (ch.lidHalfG) {
        while (ch.lidHalfG.firstChild) ch.lidHalfG.removeChild(ch.lidHalfG.firstChild);
        PA('M ' + (eyeLX - 10) + ' ' + (eyeCY - 2) + ' Q ' + eyeLX + ' ' + (eyeCY - 13) + ' ' + (eyeLX + 10) + ' ' + (eyeCY - 2) + ' Z', '#FDFEFE', ch.lidHalfG);
        PA('M ' + (eyeRX - 10) + ' ' + (eyeCY - 2) + ' Q ' + eyeRX + ' ' + (eyeCY - 13) + ' ' + (eyeRX + 10) + ' ' + (eyeCY - 2) + ' Z', '#FDFEFE', ch.lidHalfG);
        PA('M ' + (eyeLX - 9.5) + ' ' + (eyeCY - 2) + ' Q ' + eyeLX + ' ' + (eyeCY + 1) + ' ' + (eyeLX + 9.5) + ' ' + (eyeCY - 2), 'none', ch.lidHalfG, { stroke: NAVY, 'stroke-width': 3.3, 'stroke-linecap': 'round' });
        PA('M ' + (eyeRX - 9.5) + ' ' + (eyeCY - 2) + ' Q ' + eyeRX + ' ' + (eyeCY + 1) + ' ' + (eyeRX + 9.5) + ' ' + (eyeCY - 2), 'none', ch.lidHalfG, { stroke: NAVY, 'stroke-width': 3.3, 'stroke-linecap': 'round' });
      }
      if (ch.lidG) {
        while (ch.lidG.firstChild) ch.lidG.removeChild(ch.lidG.firstChild);
        EL(eyeLX, eyeCY, rxL + 3.2, 12.8, '#FDFEFE', ch.lidG);
        EL(eyeRX, eyeCY, rxR + 3.2, 12.8, '#FDFEFE', ch.lidG);
        LN('M ' + (eyeLX - 9.5) + ' ' + eyeCY.toFixed(1) + ' L ' + (eyeLX + 9.5) + ' ' + eyeCY.toFixed(1), NAVY, 3.6, ch.lidG);
        LN('M ' + (eyeRX - 9.5) + ' ' + eyeCY.toFixed(1) + ' L ' + (eyeRX + 9.5) + ' ' + eyeCY.toFixed(1), NAVY, 3.6, ch.lidG);
      }
    }

    if (wearingGlasses) {
      const glG = G({}, headTurnG);
      const frameCol = role === 'raka' ? '#2796A3' : '#364B88';
      if (gDir > 0) {
        const gy = -64 + gazeGy;
        R(-23.5, gy, 27.5, 18.8, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        R(23.5, gy, 24.0, 18.8, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        LN('M 4 ' + (gy + 9) + ' L 23.5 ' + (gy + 9), frameCol, 2.2, glG);
        LN('M -23.5 ' + (gy + 8) + ' L -55 ' + (gy + 10.5), frameCol, 2.2, glG);
      } else if (gDir < 0) {
        const gy = -64 + gazeGy;
        R(-47.5, gy, 24.0, 18.8, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        R(-4.0, gy, 27.5, 18.8, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        LN('M -23.5 ' + (gy + 9) + ' L -4.0 ' + (gy + 9), frameCol, 2.2, glG);
        LN('M 23.5 ' + (gy + 8) + ' L 55 ' + (gy + 10.5), frameCol, 2.2, glG);
      } else {
        R(-42, -64, 28, 19, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        R(14,  -64, 28, 19, 'rgba(92,225,230,0.14)', 5, glG, { stroke: frameCol, 'stroke-width': 2.4 });
        LN('M -14 -55 L 14 -55', frameCol, 2.2, glG);
        LN('M -42 -56 L -47 -54', frameCol, 2.0, glG);
        LN('M 42 -56 L 47 -54', frameCol, 2.0, glG);
      }
    }
    if (withHeadset) {
      const hsG = G({}, headTurnG);
      if (isMale) {
        PA('M -84 -56 C -88 -124 -58 -173 0 -173 C 58 -173 88 -124 84 -56', 'none', hsG, { stroke: '#132552', 'stroke-width': 7.5, 'stroke-linecap': 'round' });
        PA('M -84 -56 C -88 -124 -58 -173 0 -173 C 58 -173 88 -124 84 -56', 'none', hsG, { stroke: '#E4F9FC', 'stroke-width': 3.4, 'stroke-linecap': 'round' });
        PA('M -26 -172 Q 0 -176 26 -172', 'none', hsG, { stroke: TEAL, 'stroke-width': 9.0, 'stroke-linecap': 'round' });
        R(-86, -73, 10, 34, TEAL_LIGHT, 5, hsG);
        R(-94, -76, 15, 40, '#132552', 7.5, hsG, { stroke: TEAL_LIGHT, 'stroke-width': 2.0 });
        R(76,  -73, 10, 34, TEAL_LIGHT, 5, hsG);
        R(79,  -76, 15, 40, '#132552', 7.5, hsG, { stroke: TEAL_LIGHT, 'stroke-width': 2.0 });
        PA('M -86 -38 C -78 -8 -44 -14 -14 -22', 'none', hsG, { stroke: '#132552', 'stroke-width': 4.4, 'stroke-linecap': 'round' });
        R(-20, -27, 13, 9, MINT_OK, 4.5, hsG, { stroke: WHITE, 'stroke-width': 1.6 });
      } else {
        PA('M -110 -56 C -115 -136 -78 -193 -5 -193 C 68 -193 105 -136 99 -56', 'none', hsG, { stroke: '#132552', 'stroke-width': 8.2, 'stroke-linecap': 'round' });
        PA('M -110 -56 C -115 -136 -78 -193 -5 -193 C 68 -193 105 -136 99 -56', 'none', hsG, { stroke: '#132552', 'stroke-width': 3.8, 'stroke-linecap': 'round' });
        PA('M -34 -191 Q -5 -196 24 -191', 'none', hsG, { stroke: TEAL, 'stroke-width': 9.8, 'stroke-linecap': 'round' });
        R(-111, -73, 11, 35, TEAL_LIGHT, 5.5, hsG);
        R(-120, -77, 16, 43, '#132552', 8, hsG, { stroke: TEAL_LIGHT, 'stroke-width': 2.2 });
        R(91, -73, 10, 35, TEAL_LIGHT, 5, hsG);
        R(95, -77, 15, 43, '#132552', 7.5, hsG, { stroke: TEAL_LIGHT, 'stroke-width': 2.2 });
        if (gDir > 0) {
          PA('M 91 -36 C 78 -5 42 -13 15 -22', 'none', hsG, { stroke: '#132552', 'stroke-width': 4.6, 'stroke-linecap': 'round' });
          R(9, -27, 13.5, 9.4, MINT_OK, 4.7, hsG, { stroke: WHITE, 'stroke-width': 1.7 });
        } else {
          PA('M -111 -36 C -98 -3 -54 -12 -15 -22', 'none', hsG, { stroke: '#132552', 'stroke-width': 4.6, 'stroke-linecap': 'round' });
          R(-21, -27, 13.5, 9.4, MINT_OK, 4.7, hsG, { stroke: WHITE, 'stroke-width': 1.7 });
        }
      }
    }

    const mouthDx = gDir * 13.5;
    const mouthDy = -27 + gazeGy * 0.45;
    const mouthG = G({ transform: 'translate(' + mouthDx.toFixed(1) + ', ' + mouthDy.toFixed(1) + ')' }, headTurnG);
    const smilePath = PA('M -8 -1 Q 0 5 8 -1', 'none', mouthG, {
      stroke: NAVY,
      'stroke-width': 2.8,
      'stroke-linecap': 'round'
    });
    const talkMouth = EL(0, 1, 7.2, 4.4, NAVY, mouthG, { opacity: 0 });
    const talkTongue = EL(0, 3.1, 4.3, 1.9, CORAL_ALERT, mouthG, { opacity: 0 });
    ch.__mouth = { smilePath, talkMouth, talkTongue };
  }

  return ch;
}

/* ============================================================================
   STANDALONE BIOMECHANICAL POSE ANIMATORS (100% DETERMINISTIC, ZERO SNAP/JITTER)
   - Phrase-Burst 5-Finger Typing Articulation ('evalTypingHandVec')
   - Contrapposto Standing Weight Shifts + 3/4 Facial Gaze Tracking ('lookX, lookY')
============================================================================ */
function getTypingBurstEnvelope(t, ph = 0) {
  // Natural human typing cadence: 1.85s active typing phrase -> 0.75s reading verification pause on screen
  const cyc = ((t + ph * 0.73) % 2.60 + 2.60) % 2.60;
  if (cyc < 0.24) return lerp(0.10, 1.00, easeInOutCubic(cyc / 0.24));
  if (cyc < 1.62) return 1.00;
  if (cyc < 1.92) return lerp(1.00, 0.10, easeInOutCubic((cyc - 1.62) / 0.30));
  return 0.10;
}

function evalTypingHandVec(t, ph = 0, sideSign = 1, burstEnv = 1.0) {
  // Staggered 5-finger biomechanical keystroke articulation (index, middle, ring, pinky, spread, thumb spacebar)
  const base = (t + ph) * 4.25 + (sideSign > 0 ? 0.0 : 1.55);
  const f0 = 0.36 - 0.10 * burstEnv + 0.24 * burstEnv * Math.sin(base + 0.00);
  const f1 = 0.38 - 0.10 * burstEnv + 0.25 * burstEnv * Math.sin(base + 1.45);
  const f2 = 0.42 - 0.08 * burstEnv + 0.22 * burstEnv * Math.sin(base + 2.90);
  const f3 = 0.46 - 0.06 * burstEnv + 0.18 * burstEnv * Math.sin(base + 4.25);
  const spread = 0.18 + 0.11 * burstEnv;
  const thumb  = 0.28 + 0.22 * burstEnv * (0.5 + 0.5 * Math.sin(base * 0.52 + 0.8));
  return [f0, f1, f2, f3, spread, thumb];
}

function evalSubtleIdleHandVec(baseVec, t, ph = 0, sideSign = 1) {
  // Subtle living finger breathing so resting/presenting hands never look frozen like plastic mannequins
  const s1 = Math.sin((t + ph) * 1.65 + sideSign * 0.8) * 0.035;
  const s2 = Math.cos((t + ph) * 1.45 - sideSign * 0.6) * 0.035;
  return [
    clamp01(baseVec[0] + s1),
    clamp01(baseVec[1] + s2),
    clamp01(baseVec[2] - s1),
    clamp01(baseVec[3] - s2),
    baseVec[4],
    clamp01(baseVec[5] + s1 * 0.8)
  ];
}

function evalStandingPresenterPose(ch, poseName, t) {
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  const d = ch.__dir || 1;
  const breath = Math.sin((t + ph) * 1.65);
  const breathLag = Math.sin((t + ph - 0.22) * 1.65);
  const sway = Math.cos((t + ph) * 1.02);

  const baseHipY = ch.__isSeated ? -122 : -192;
  let rootTx  = ch.__isSeated ? 0 : (sway * 1.15);
  let lThighR = -2.5 + sway * 0.55;
  let rThighR =  2.5 + sway * 0.55;
  let lShinR  =  1.5 - sway * 0.35;
  let rShinR  = -1.5 - sway * 0.35;

  let torsoTy = baseHipY - breath * 0.95;
  let torsoR  = sway * 0.48;
  let headTx  = 0;
  let headTy  = -142 - breathLag * 0.50;
  let headR   = sway * 0.78 - breathLag * 0.40;
  let lookX   = sway * 0.55;
  let lookY   = -breathLag * 0.30;

  let lArmR  = ch.__isSeated ? (d >= 0 ? -24 : -12) + breath * 0.45 : (18 + breath * 0.70);
  let lForeR = ch.__isSeated ? (d >= 0 ? -42 :  74) - breath * 0.60 : (-28 - breath * 0.85);
  let lHandR = ch.__isSeated ? (d >= 0 ? -12 :  14) : 6;
  let lVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, -1);

  let rArmR  = ch.__isSeated ? (d >= 0 ?  12 :  24) - breath * 0.45 : (-18 - breath * 0.70);
  let rForeR = ch.__isSeated ? (d >= 0 ? -74 :  42) + breath * 0.60 : (28 + breath * 0.85);
  let rHandR = ch.__isSeated ? (d >= 0 ? -14 :  12) : -6;
  let rVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, 1);

  if (ch.__holdsPhoneShowL) {
    lArmR  = 18 + breath * 0.60;
    lForeR = 94 + breath * 0.80;
    lHandR = -(torsoR + lArmR + lForeR);
  }
  if (ch.__holdsPhoneShowR) {
    rArmR  = -18 - breath * 0.60;
    rForeR = -94 - breath * 0.80;
    rHandR = -(torsoR + rArmR + rForeR);
  }
  if (ch.__holdsPhoneR) {
    rArmR  = -22 + breath * 0.50;
    rForeR = -88 - breath * 0.65;
    rHandR = -(torsoR + rArmR + rForeR);
  }

  if (poseName === 'presentRight') {
    const g = Math.sin((t + ph) * 1.75);
    const gl = Math.sin((t + ph - 0.18) * 1.75);
    rootTx  = ch.__isSeated ? 0 : (2.2 + sway * 0.90);
    lThighR = -3.4 + sway * 0.45;
    rThighR =  1.6 + sway * 0.45;
    lShinR  =  2.0 - sway * 0.30;
    rShinR  = -1.0 - sway * 0.30;
    torsoR  = 1.8 + breath * 0.42;
    headTx  = 1.4;
    headR   = 1.8 + gl * 0.95;
    lookX   = 2.1 + gl * 0.45;
    lookY   = -0.4;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -56 + g * 2.2;
      rForeR = -32 + gl * 2.8;
      rHandR = -8 + gl * 2.1;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
    }
    if (ch.__isSeated && !ch.__holdsPhoneShowL) {
      lArmR  = -46 + g * 1.8;
      lForeR = -36 + gl * 2.4;
      lHandR = -8 + gl * 1.8;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    }
  } else if (poseName === 'pointRight' || poseName === 'pointR') {
    const g = Math.sin((t + ph) * 1.80);
    const gl = Math.sin((t + ph - 0.18) * 1.80);
    rootTx  = ch.__isSeated ? 0 : (2.8 + sway * 0.80);
    lThighR = -3.8 + sway * 0.40;
    rThighR =  1.2 + sway * 0.40;
    lShinR  =  2.2 - sway * 0.28;
    rShinR  = -0.8 - sway * 0.28;
    torsoR  = 2.2 + breath * 0.38;
    headTx  = 1.7;
    headR   = 2.3 + gl * 0.85;
    lookX   = 2.6 + gl * 0.40;
    lookY   = -0.8;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -70 + g * 1.6;
      rForeR = -18 + gl * 2.2;
      rHandR = -4 + gl * 1.6;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
    }
  } else if (poseName === 'presentLeft') {
    const g = Math.sin((t + ph) * 1.75);
    const gl = Math.sin((t + ph - 0.18) * 1.75);
    rootTx  = ch.__isSeated ? 0 : (-2.2 + sway * 0.90);
    lThighR = -1.6 + sway * 0.45;
    rThighR =  3.4 + sway * 0.45;
    lShinR  =  1.0 - sway * 0.30;
    rShinR  = -2.0 - sway * 0.30;
    torsoR  = -1.8 - breath * 0.42;
    headTx  = -1.4;
    headR   = -1.8 - gl * 0.95;
    lookX   = -2.1 - gl * 0.45;
    lookY   = -0.4;
    if (!ch.__holdsPhoneShowL) {
      lArmR  = 56 - g * 2.2;
      lForeR = 32 - gl * 2.8;
      lHandR = 8 - gl * 2.1;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    }
    if (ch.__isSeated && !ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = 46 - g * 1.8;
      rForeR = 36 - gl * 2.4;
      rHandR = 8 - gl * 1.8;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
    }
  } else if (poseName === 'pointLeft' || poseName === 'pointL') {
    const g = Math.sin((t + ph) * 1.80);
    const gl = Math.sin((t + ph - 0.18) * 1.80);
    rootTx  = ch.__isSeated ? 0 : (-2.8 + sway * 0.80);
    lThighR = -1.2 + sway * 0.40;
    rThighR =  3.8 + sway * 0.40;
    lShinR  =  0.8 - sway * 0.28;
    rShinR  = -2.2 - sway * 0.28;
    torsoR  = -2.2 - breath * 0.38;
    headTx  = -1.7;
    headR   = -2.3 - gl * 0.85;
    lookX   = -2.6 - gl * 0.40;
    lookY   = -0.8;
    if (!ch.__holdsPhoneShowL) {
      lArmR  = 70 - g * 1.6;
      lForeR = 18 - gl * 2.2;
      lHandR = 4 - gl * 1.6;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, -1);
    }
    if (ch.__isSeated && !ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = 58 - g * 1.6;
      rForeR = 24 - gl * 2.2;
      rHandR = 6 - gl * 1.6;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
    }
  } else if (poseName === 'presentBoth') {
    const g = Math.sin((t + ph) * 1.70);
    const gl = Math.sin((t + ph - 0.18) * 1.70);
    rootTx  = ch.__isSeated ? 0 : (sway * 0.85);
    torsoR  = sway * 0.42;
    headR   = gl * 0.85;
    lookX   = gl * 0.90;
    lookY   = -0.5;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -52 + g * 2.0;
      rForeR = -34 + gl * 2.6;
      rHandR = -8 + gl * 1.8;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
    }
    if (!ch.__holdsPhoneShowL) {
      lArmR  = 52 - g * 2.0;
      lForeR = 34 - gl * 2.6;
      lHandR = 8 - gl * 1.8;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    }
  } else if (poseName === 'typing' || poseName === 'typingSeated') {
    // Detailed Biomechanical Phrase-Burst Dual-Hand Typing (BOTH hands visible side-by-side on keyboard + 5-finger articulation)
    const burstEnv = getTypingBurstEnvelope(t, ph);
    const readEnv  = 1.0 - burstEnv;
    const carriageR = Math.sin((t + ph) * 2.15) * burstEnv;
    const carriageL = Math.cos((t + ph + 0.65) * 2.15) * burstEnv;
    const strokeR   = Math.sin((t + ph) * 4.10) * burstEnv;
    const strokeL   = Math.sin((t + ph + 1.57) * 4.25) * burstEnv;
    const screenScan = Math.sin((t + ph) * 1.45);

    torsoR = (2.4 * burstEnv + 1.2 * readEnv) * d + breath * 0.40;
    headTx = (1.6 * burstEnv + 2.2 * readEnv) * d;
    headR  = (3.4 * burstEnv + 1.2 * readEnv) * d + screenScan * 1.05;
    lookX  = (1.8 + screenScan * 1.15) * d;
    lookY  = lerp(-1.2, 0.9, burstEnv);

    if (d >= 0) {
      if (!ch.__holdsPhoneShowL) {
        lArmR  = -25 + carriageL * 2.0 - breath * 0.35;
        lForeR = -40 + strokeL * 4.2 - readEnv * 2.2;
        lHandR = -14 + strokeL * 5.8;
        lVec   = evalTypingHandVec(t, ph, -1, burstEnv);
      }
      if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
        rArmR  = 10 + carriageR * 2.0 + breath * 0.35;
        rForeR = -72 + strokeR * 4.2 - readEnv * 2.2;
        rHandR = -16 + strokeR * 5.8;
        rVec   = evalTypingHandVec(t, ph, 1, burstEnv);
      }
    } else {
      if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
        rArmR  = 25 - carriageR * 2.0 + breath * 0.35;
        rForeR = 40 - strokeR * 4.2 + readEnv * 2.2;
        rHandR = 14 - strokeR * 5.8;
        rVec   = evalTypingHandVec(t, ph, 1, burstEnv);
      }
      if (!ch.__holdsPhoneShowL) {
        lArmR  = -10 - carriageL * 2.0 - breath * 0.35;
        lForeR = 72 - strokeL * 4.2 + readEnv * 2.2;
        lHandR = 16 - strokeL * 5.8;
        lVec   = evalTypingHandVec(t, ph, -1, burstEnv);
      }
    }
  } else if (poseName === 'inspectMonitorSeated') {
    // Seated analyst leans forward inspecting data on monitor screen, pointing/verifying with one hand while other rests on keyboard
    const scan = Math.sin((t + ph) * 1.55);
    const scanLag = Math.sin((t + ph - 0.20) * 1.55);
    torsoR = 3.0 * d + breath * 0.35;
    headTx = 2.4 * d;
    headR  = 1.2 * d + scan * 1.10;
    lookX  = (2.8 + scan * 0.85) * d;
    lookY  = -1.3 + scanLag * 0.45;
    if (d > 0) {
      rArmR  = -56 + scan * 1.6;
      rForeR = -36 + scanLag * 2.2;
      rHandR = -6 + scanLag * 1.5;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
      lArmR  = -24 - breath * 0.35;
      lForeR = -42 + scan * 1.0;
      lHandR = -12;
      lVec   = evalTypingHandVec(t, ph, -1, 0.25);
    } else {
      lArmR  = 56 - scan * 1.6;
      lForeR = 36 - scanLag * 2.2;
      lHandR = 6 - scanLag * 1.5;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, -1);
      rArmR  = 24 + breath * 0.35;
      rForeR = 42 - scan * 1.0;
      rHandR = 12;
      rVec   = evalTypingHandVec(t, ph, 1, 0.25);
    }
  } else if (poseName === 'nodApproveSeated') {
    // Seated colleague nods warmly in agreement & gestures open-palm toward presentation/monitor
    const nod = Math.sin((t + ph) * 2.45);
    const gl  = Math.sin((t + ph - 0.18) * 1.85);
    torsoR = 1.6 * d + breath * 0.38;
    headTx = 1.8 * d;
    headR  = (1.8 + nod * 1.65) * d;
    lookX  = 2.2 * d;
    lookY  = nod * 0.75;
    if (d > 0) {
      rArmR  = -50 + gl * 1.8;
      rForeR = -34 + gl * 2.4;
      rHandR = -6;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
      lArmR  = -24;
      lForeR = -42;
      lHandR = -12;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, -1);
    } else {
      rArmR  = 48 - gl * 1.8;
      rForeR = 34 - gl * 2.4;
      rHandR = 6;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
      lArmR  = -12;
      lForeR = 72;
      lHandR = 14;
      lVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, -1);
    }
  } else if (poseName === 'idleWaitSeated') {
    // Passive waiting posture (hands resting idly on lap/desk, calm slow glance)
    const drift = Math.sin((t + ph) * 1.15);
    torsoR = -1.2 * d + breath * 0.35;
    headR  = -2.4 * d + drift * 1.1;
    lookX  = drift * 1.2 * d;
    lookY  = 0.5;
    rArmR  = (-16 + breath * 0.35) * d;
    rForeR = (-54 + drift * 1.2) * d;
    rHandR = 2 * d;
    lArmR  = (-8 - breath * 0.35) * d;
    lForeR = (-62 - drift * 1.2) * d;
    lHandR = 4 * d;
    lVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, -1);
    rVec   = evalSubtleIdleHandVec(HAND_VECS.relaxed, t, ph, 1);
  } else if (poseName === 'usePhone') {
    // Left arm ('Rarm') steadily holds upright smartphone; Right arm ('Larm', layered ON TOP!) performs phrase-burst screen taps & swipes
    const burstEnv = getTypingBurstEnvelope(t, ph);
    const tap = Math.sin((t + ph) * 3.4) * burstEnv;
    const tapLag = Math.sin((t + ph - 0.14) * 3.4) * burstEnv;
    torsoR = 1.8 + breath * 0.45;
    headTx = 1.4;
    headR  = 3.8 + Math.sin((t + ph) * 1.55) * 0.90;
    lookX  = 2.2;
    lookY  = 1.1;
    rArmR  = -22 + breath * 0.45;
    rForeR = -88 - breath * 0.65;
    rHandR = -(torsoR + rArmR + rForeR);
    lArmR  = -38 + tap * 1.4;
    lForeR = -58 + tapLag * 3.4;
    lHandR = -6 + tapLag * 2.8;
    lVec   = evalTypingHandVec(t, ph, -1, 0.55 * burstEnv);
  } else if (poseName === 'confused') {
    // Smooth puzzled chin/head ponder (gentle 2.1 rad/s sway, never jerky!)
    const scr = Math.sin((t + ph) * 2.1);
    const scrLag = Math.sin((t + ph - 0.16) * 2.1);
    torsoR = -1.6 + breath * 0.55;
    headR  = -4.8 + scr * 1.35;
    lookX  = scr * 1.4;
    lookY  = -0.8;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -126 + scr * 1.8;
      rForeR = -102 + scrLag * 3.2;
      rHandR = 6 + scrLag * 2.0;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
    }
  } else if (poseName === 'ponderChin') {
    const g = Math.sin((t + ph) * 1.5);
    rootTx = ch.__isSeated ? 0 : (-1.4 + sway * 0.70);
    torsoR = -1.2 + breath * 0.4;
    headR  = -2.8 + g * 0.8;
    lookX  = 1.6 * d;
    lookY  = -1.0;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -26;
      rForeR = -118 + g * 1.6;
      rHandR = 8;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
    }
  } else if (poseName === 'confidentChest') {
    const g = Math.sin((t + ph) * 1.6);
    rootTx = ch.__isSeated ? 0 : (1.2 + sway * 0.75);
    torsoR = 0.8 + breath * 0.35;
    headR  = 1.1 + g * 0.65;
    lookX  = 1.2 * d;
    lookY  = -0.4;
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) {
      rArmR  = -28 + g * 1.0;
      rForeR = -104 + g * 1.4;
      rHandR = 4;
      rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
    }
  } else if (poseName === 'wave') {
    const wv = Math.sin((t + ph) * 3.4);
    const wvLag = Math.sin((t + ph - 0.15) * 3.4);
    rootTx = ch.__isSeated ? 0 : (sway * 1.10);
    torsoR = 1.4 * d + breath * 0.42;
    headTx = 1.0 * d;
    headR  = 1.6 * d + wvLag * 0.95;
    lookX  = wvLag * 0.85;
    lookY  = -0.5;
    if (ch.__holdsPhoneR || ch.__holdsPhoneShowR) {
      // Right-hand phone holder waves warmly with free Left arm ('Larm')!
      lArmR  = 96 - wv * 5.2;
      lForeR = 26 - wvLag * 7.8;
      lHandR = -wvLag * 4.5;
      lVec   = HAND_VECS.wave;
    } else {
      rArmR  = -96 + wv * 5.2;
      rForeR = -26 + wvLag * 7.8;
      rHandR = wvLag * 4.5;
      rVec   = HAND_VECS.wave;
    }
  } else if (poseName === 'boardroomOpen') {
    const g = Math.sin((t + ph) * 1.75);
    const gl = Math.sin((t + ph - 0.18) * 1.75);
    torsoR = -1.2 + breath * 0.40;
    headTx = -1.6;
    headR  = -1.5 + gl * 0.85;
    lookX  = -1.8;
    lookY  = -0.4;
    lArmR  = 34 - g * 1.8;
    lForeR = 26 - gl * 2.2;
    lHandR = 8;
    lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    rArmR  = -42 + g * 1.8;
    rForeR = -22 + gl * 2.2;
    rHandR = -6;
    rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
  } else if (poseName === 'boardroomPointMonitor') {
    const g = Math.sin((t + ph) * 1.85);
    const gl = Math.sin((t + ph - 0.18) * 1.85);
    torsoR = 0.8 + breath * 0.40;
    headTx = -1.2;
    headR  = -0.8 + gl * 0.85;
    lookX  = 2.0;
    lookY  = -0.8;
    lArmR  = 28 - g * 1.5;
    lForeR = 24 - gl * 2.0;
    lHandR = 6;
    lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    rArmR  = -64 + g * 1.8;
    rForeR = -18 + gl * 2.4;
    rHandR = -4;
    rVec   = evalSubtleIdleHandVec(HAND_VECS.point, t, ph, 1);
  } else if (poseName === 'boardroomPresentBoth') {
    const g = Math.sin((t + ph) * 1.75);
    const gl = Math.sin((t + ph - 0.18) * 1.75);
    torsoR = -0.6 + sway * 0.40;
    headTx = -1.4;
    headR  = -1.2 + gl * 0.85;
    lookX  = gl * 1.2;
    lookY  = -0.5;
    lArmR  = 36 - g * 1.8;
    lForeR = 28 - gl * 2.2;
    lHandR = 8;
    lVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, -1);
    rArmR  = -54 + g * 2.0;
    rForeR = -24 + gl * 2.4;
    rHandR = -8;
    rVec   = evalSubtleIdleHandVec(HAND_VECS.openPalm, t, ph, 1);
  }

  return {
    rootTx, lThighR, rThighR, lShinR, rShinR,
    torsoTy, torsoR, headTx, headTy, headR, lookX, lookY,
    lArmR, lForeR, lHandR, lVec, rArmR, rForeR, rHandR, rVec
  };
}

function blendStandingPoseStates(A, B, t0, dur, t) {
  const safeDur = Math.max(0.12, dur || 0.90);
  const uBody = easeInOutCubic(clamp01((t - t0) / (safeDur * 0.88)));
  const uFore = easeInOutCubic(clamp01((t - (t0 + safeDur * 0.06)) / (safeDur * 0.88)));
  const uHand = easeInOutCubic(clamp01((t - (t0 + safeDur * 0.12)) / (safeDur * 0.88)));
  return {
    rootTx:  lerp(A.rootTx  || 0,    B.rootTx  || 0,    uBody),
    lThighR: lerp(A.lThighR ?? -2.5, B.lThighR ?? -2.5, uBody),
    rThighR: lerp(A.rThighR ??  2.5, B.rThighR ??  2.5, uBody),
    lShinR:  lerp(A.lShinR  ??  1.5, B.lShinR  ??  1.5, uBody),
    rShinR:  lerp(A.rShinR  ?? -1.5, B.rShinR  ?? -1.5, uBody),
    torsoTy: lerp(A.torsoTy, B.torsoTy, uBody),
    torsoR:  lerp(A.torsoR,  B.torsoR,  uBody),
    headTx:  lerp(A.headTx,  B.headTx,  uBody),
    headTy:  lerp(A.headTy,  B.headTy,  uBody),
    headR:   lerp(A.headR,   B.headR,   uBody),
    lookX:   lerp(A.lookX   || 0,    B.lookX   || 0,    uFore),
    lookY:   lerp(A.lookY   || 0,    B.lookY   || 0,    uFore),
    lArmR:   lerp(A.lArmR,   B.lArmR,   uBody),
    lForeR:  lerp(A.lForeR,  B.lForeR,  uFore),
    lHandR:  lerp(A.lHandR,  B.lHandR,  uHand),
    lVec:    lerpHandVec(A.lVec, B.lVec, uHand),
    rArmR:   lerp(A.rArmR,   B.rArmR,   uBody),
    rForeR:  lerp(A.rForeR,  B.rForeR,  uFore),
    rHandR:  lerp(A.rHandR,  B.rHandR,  uHand),
    rVec:    lerpHandVec(A.rVec, B.rVec, uHand)
  };
}

function animateLeadPresenter(ch, t, stageStartT, poseTimeline, isSpeaking = false) {
  if (!ch || !ch.root || !ch.torso || !ch.head) return;

  const list = (poseTimeline && poseTimeline.length) ? poseTimeline : [{ t: stageStartT, dur: 0, pose: 'calmFront' }];
  let state = evalStandingPresenterPose(ch, list[0].pose, t);
  for (let i = 1; i < list.length; i++) {
    const seg = list[i];
    if (t <= seg.t) break;
    const target = evalStandingPresenterPose(ch, seg.pose, t);
    const dur = Math.max(0.12, seg.dur || 0.90);
    state = t >= seg.t + dur ? target : blendStandingPoseStates(state, target, seg.t, dur, t);
  }

  ch.root.x = ch.__isSeated ? 0 : (state.rootTx || 0);
  ch.root.y = 0;
  ch.root.apply();

  if (!ch.__isSeated && ch.Lthigh && ch.Rthigh && ch.Lshin && ch.Rshin && ch.Lfoot && ch.Rfoot) {
    ch.Lthigh.r = state.lThighR ?? -2.5; ch.Lthigh.apply();
    ch.Rthigh.r = state.rThighR ??  2.5; ch.Rthigh.apply();
    ch.Lshin.r  = state.lShinR  ??  1.5; ch.Lshin.apply();
    ch.Rshin.r  = state.rShinR  ?? -1.5; ch.Rshin.apply();
    ch.Lfoot.r  = -(state.lThighR + state.lShinR) * 0.35; ch.Lfoot.apply();
    ch.Rfoot.r  = -(state.rThighR + state.rShinR) * 0.35; ch.Rfoot.apply();
  }

  ch.torso.tx = 0; ch.torso.ty = state.torsoTy; ch.torso.r = state.torsoR; ch.torso.apply();
  ch.head.tx  = state.headTx; ch.head.ty = state.headTy; ch.head.r = state.headR; ch.head.apply();

  if (ch.__headTurnG) {
    const gx = (ch.__baseGazeX || 0) + (state.lookX || 0);
    const gy = (ch.__baseGazeY || 0) + (state.lookY || 0);
    ch.__headTurnG.setAttribute('transform', 'translate(' + gx.toFixed(2) + ', ' + gy.toFixed(2) + ')');
  }

  if (ch.Larm && ch.Lfore && ch.Lhand) {
    ch.Larm.r  = state.lArmR;  ch.Larm.apply();
    ch.Lfore.r = state.lForeR; ch.Lfore.apply();
    ch.Lhand.r = state.lHandR; ch.Lhand.apply();
    if (!ch.__holdsPhoneShowL) applyHandVecDeterministic(ch.Lhand, state.lVec);
  }
  if (ch.Rarm && ch.Rfore && ch.Rhand) {
    ch.Rarm.r  = state.rArmR;  ch.Rarm.apply();
    ch.Rfore.r = state.rForeR; ch.Rfore.apply();
    ch.Rhand.r = state.rHandR; ch.Rhand.apply();
    if (!ch.__holdsPhoneShowR && !ch.__holdsPhoneR) applyHandVecDeterministic(ch.Rhand, state.rVec);
  }

  if (ch.faces) {
    for (const k in ch.faces) {
      ch.faces[k].setAttribute('opacity', k === 'normal' ? '1' : '0');
    }
  }
  const ph = (ch.anim && ch.anim.phaseOffset) || 0;
  const blinkCyc = (t + 0.65 + ph * 1.7) % 4.0;
  const isFullBlink = blinkCyc >= 3.80 && blinkCyc <= 3.88;
  const isHalfBlink = !isFullBlink && ((blinkCyc >= 3.76 && blinkCyc < 3.80) || (blinkCyc > 3.88 && blinkCyc <= 3.92));
  if (ch.lidG) ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');
  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');

  updateCharSpeech(ch, t, isSpeaking);
}

// Backwards-compatible alias that routes through the 100% smooth deterministic rig (zero 1-frame pose snaps!)
function animateSceneActor(ch, t, modeOrTimeline = 'presentRight', isSpeaking = false, stageStartT = 0) {
  if (!ch) return;
  if (Array.isArray(modeOrTimeline)) {
    animateLeadPresenter(ch, t, stageStartT, modeOrTimeline, isSpeaking);
  } else {
    animateLeadPresenter(ch, t, stageStartT, [{ t: stageStartT, dur: 0, pose: modeOrTimeline }], isSpeaking);
  }
}

/* ============================================================================
   BESPOKE WORLD: AUTONOMOUS CRM SOLUTION & RECOMMENDATION HUB ROOM (TH01..TH07)
   - Architectural Twilight Skyline Windows + Warm Walnut Acoustic Slat Pillars
   - Rear Omnichannel Customer Pulse Wall & Seated Live CRM Analysts (100% Smooth Motion!)
============================================================================ */
function populateInsightFgBokeh(stage, variant = 'command') {
  if (!stage || !stage.fgBokeh) return;
  const { fgBokeh } = stage;
  fgBokeh.setAttribute('filter', 'url(#dofBokeh)');
  fgBokeh.setAttribute('opacity', variant === 'command' ? '0.72' : '0.58');
  R(-95, 968, 240, 140, '#09122A', 28, fgBokeh, { opacity: 0.42 });
  R(1775, 968, 240, 140, '#09122A', 28, fgBokeh, { opacity: 0.42 });
  [
    { x: 64,   y: 120, rx: 46, ry: 54, col: TEAL_LIGHT,  op: 0.25 },
    { x: 1856, y: 128, rx: 50, ry: 58, col: GOLD_ACCENT, op: 0.22 },
    { x: 56,   y: 882, rx: 52, ry: 62, col: TEAL,        op: 0.24 },
    { x: 1864, y: 868, rx: 50, ry: 60, col: MINT_OK,     op: 0.22 }
  ].forEach((o) => EL(o.x, o.y, o.rx, o.ry, o.col, fgBokeh, { opacity: o.op }));
}

function drawOfficePlant(parent, x, y, sc = 1.0) {
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')' }, parent);
  EL(0, 48, 34, 8, 'rgba(12,24,56,0.14)', g);
  PA('M -26 4 L 26 4 L 20 46 C 10 50 -10 50 -20 46 Z', '#D98E5F', g);
  R(-29, -2, 58, 9, '#E6A073', 4.5, g);
  PA('M 0 2 C -34 -22 -42 -66 -16 -84 C 0 -64 4 -24 0 2 Z', '#268C7E', g);
  PA('M 0 2 C 36 -24 44 -68 18 -86 C 2 -66 -2 -24 0 2 Z', '#2EAD99', g);
  PA('M 0 4 C -14 -36 -10 -86 2 -104 C 14 -84 12 -36 0 4 Z', '#38C6AD', g);
  return g;
}

function drawWorkstationDesk(parent, x, y, w = 270, opts = {}) {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const monDir = opts.monDir || 1;
  const monCol = opts.monCol || TEAL_LIGHT;
  const monScreen = opts.monScreen || '#152B61';
  const deskH = opts.deskH || 148;
  const hw = w / 2;
  EL(0, deskH, hw * 0.96, 11, 'rgba(10,20,48,0.16)', g);
  R(-hw + 16, 18, 16, deskH - 18, '#6F88A2', 4, g);
  R(hw - 32,  18, 16, deskH - 18, '#6F88A2', 4, g);
  R(-hw + 24, 22, w - 48, Math.min(86, deskH - 52), opts.deskBody || '#213263', 10, g);
  R(-hw, 0, w, 20, opts.deskTop || OAK_WARM, 8, g);
  if (!opts.noMonitor) {
    const mx = monDir * (hw * 0.42);
    const monHost = opts.monParent
      ? G({ transform: 'translate(' + (x + mx).toFixed(1) + ',' + y.toFixed(1) + ')' }, opts.monParent)
      : G({ transform: 'translate(' + mx.toFixed(1) + ', 0)' }, g);
    R(-24, -8, 48, 8, '#87A2BC', 4, monHost);
    R(-6, -28, 12, 22, '#738FA9', 3, monHost);
    R(-70, -120, 140, 96, '#101A3B', 12, monHost, { stroke: monCol, 'stroke-width': 2.8 });
    R(-62, -112, 124, 78, monScreen, 8, monHost);
    const statusDot = CI(48, -94, 4.2, MINT_OK, monHost);
    const line1 = R(-48, -98, 62, 10, monCol, 4, monHost);
    const line2 = R(-48, -81, 86, 8.5, 'rgba(255,255,255,0.82)', 3, monHost);
    const line3 = R(-48, -65, 64, 8.5, MINT_OK, 3, monHost);
    const cursorEl = R(18, -66, 4.5, 10.5, GOLD_ACCENT, 1.5, monHost);

    // Tactile keyboard chassis & 4 animated keycap clusters aligned right under the seated character's both hands
    const kbX = -monDir * (hw * 0.24);
    const kbG = G({ transform: 'translate(' + kbX.toFixed(1) + ', 0)' }, g);
    R(-34, -5, 68, 5, '#6E87A2', 2.5, kbG);
    R(-32, -8, 64, 4.5, '#9BB4CA', 2.2, kbG);
    const keycaps = [-22, -7, 7, 22].map((kx) => R(kx - 4.8, -11.2, 9.6, 3.6, '#E6F4FA', 1.4, kbG));

    const ph = opts.phaseOffset !== undefined ? opts.phaseOffset : ((Math.abs(x) * 0.013) % 3.14);
    ANIM((t) => {
      const burst = getTypingBurstEnvelope(t, ph);
      const cyc = ((t + ph * 0.73) % 2.60 + 2.60) % 2.60;
      const typeProg = clamp01(cyc / 1.65);
      const w2 = 38 + Math.round(54 * easeInOutCubic(clamp01(typeProg * 1.35)));
      const w3 = 20 + Math.round(62 * easeInOutCubic(clamp01((typeProg - 0.22) / 0.78)));
      line1.setAttribute('width', (52 + Math.round(14 * Math.sin((t + ph) * 1.4))).toString());
      line2.setAttribute('width', w2.toString());
      line3.setAttribute('width', w3.toString());
      cursorEl.setAttribute('x', (-48 + w3 + 4).toString());
      cursorEl.setAttribute('opacity', (Math.sin(t * 7.5 + ph) > -0.15 ? 0.95 : 0.18).toFixed(2));
      statusDot.setAttribute('opacity', (0.55 + 0.45 * Math.sin(t * 3.2 + ph)).toFixed(2));

      for (let ki = 0; ki < keycaps.length; ki++) {
        const press = Math.max(0, Math.sin((t + ph) * 4.25 + ki * 1.45)) * burst;
        keycaps[ki].setAttribute('y', (-11.2 + press * 2.1).toFixed(2));
        keycaps[ki].setAttribute('fill', press > 0.55 ? monCol : '#E6F4FA');
      }
    });
  }
  return g;
}

// Synchronized Seated Character + Ergonomic Swivel Chair + Open-Knee-Well Desk & Monitor Unit
function mkSeatedWorkstationActor(parent, seatX, floorY, sc, role, facing = 1, opts = {}) {
  const dir = facing >= 0 ? 1 : -1;
  const unitG = G({ 'data-is-char': '1' }, parent);
  const monBgG = G({}, unitG);
  const ch = mkInsightChar(unitG, seatX, floorY, sc, role, facing, Object.assign({}, opts, {
    seated: true,
    chairAccent: opts.monCol || TEAL_LIGHT
  }));
  const deskW = opts.deskW || Math.round(256 * sc);
  const deskH = Math.round(166 * sc);
  const deskX = seatX + dir * Math.round(118 * sc);
  const deskTopY = floorY - deskH;
  const deskG = drawWorkstationDesk(unitG, deskX, deskTopY, deskW, {
    monDir: dir,
    monCol: opts.monCol || TEAL_LIGHT,
    monScreen: opts.monScreen || '#152B61',
    deskBody: opts.deskBody || '#1D3060',
    deskTop: opts.deskTop || OAK_WARM,
    deskH,
    noMonitor: !!opts.noMonitor,
    monParent: monBgG,
    phaseOffset: (ch && ch.anim && ch.anim.phaseOffset) || 0
  });
  return { unitG, ch, deskG, deskX, deskTopY };
}

function buildInsightCommandRoom(stage, opts = {}) {
  const { bgFar, bgMid, hero } = stage;
  const B = opts.B || 0;
  const focusTopic = opts.topic || 'tri_stream';

  // 1. FAR PLANE: Twilight Enterprise Architecture + Walnut Slat Accent Pillars + Panoramic Skyline Windows
  R(-700, -360, 3320, 1140, '#101A3D', 0, bgFar);
  R(-700, -360, 3320, 210,  '#172654', 0, bgFar);

  // Warm walnut architectural acoustic slat pillars flanking the panoramic glass
  [-160, 560, 1160, 1790].forEach((px) => {
    R(px, 110, 86, 565, '#1D294D', 6, bgFar);
    for (let sx = px + 10; sx <= px + 74; sx += 16) {
      R(sx, 118, 6, 548, '#8D6240', 2, bgFar, { opacity: 0.55 });
    }
  });

  // Panoramic Twilight City-Skyline Windows & Wall-Mounted Customer Pulse Boards
  [
    { x: -40,  type: 'skyline' },
    { x: 675,  type: 'pulse_wall' },
    { x: 1275, type: 'skyline' }
  ].forEach((win) => {
    if (win.type === 'skyline') {
      R(win.x, 145, 480, 280, '#15295A', 16, bgFar, { stroke: 'rgba(130,190,230,0.34)', 'stroke-width': 2.6 });
      // Subtle twilight skyline silhouettes + warm glowing office lights
      [34, 118, 210, 312, 396].forEach((bx, bi) => {
        const bh = 110 + (bi % 3) * 44;
        R(win.x + bx, 420 - bh, 64, bh, '#0D1B40', 4, bgFar);
        R(win.x + bx + 12, 434 - bh, 14, 6, GOLD_ACCENT, 2, bgFar, { opacity: 0.45 });
        R(win.x + bx + 34, 452 - bh, 14, 6, TEAL_LIGHT, 2, bgFar, { opacity: 0.45 });
      });
    } else {
      // Center Rear Omnichannel Customer Pulse Wall
      const pw = G({ transform: 'translate(' + win.x + ', 145)' }, bgFar);
      R(0, 0, 455, 275, '#0C1636', 16, pw, { stroke: 'rgba(92,225,230,0.38)', 'stroke-width': 2.6 });
      R(18, 16, 419, 32, '#162A60', 8, pw);
      TX(227, 37, 'CRM CUSTOMER INSIGHT COMMAND', 12, TEAL_LIGHT, pw, { weight: 600, 'letter-spacing': '0.068em' });
      // 3 Mini telemetry tiles on wall: Behavior, Journey, VoC
      [
        { x: 24,  col: TEAL_LIGHT,  t: 'BEHAVIOR' },
        { x: 164, col: GOLD_ACCENT, t: 'JOURNEY' },
        { x: 304, col: MINT_OK,     t: 'LIVE VoC' }
      ].forEach((tl) => {
        R(tl.x, 62, 126, 92, '#132452', 10, pw, { stroke: tl.col, 'stroke-width': 1.6 });
        TX(tl.x + 63, 84, tl.t, 10.5, tl.col, pw, { weight: 700, 'letter-spacing': '0.065em' });
        PA('M ' + (tl.x + 16) + ' 132 L ' + (tl.x + 48) + ' 110 L ' + (tl.x + 80) + ' 122 L ' + (tl.x + 110) + ' 98', 'none', pw, {
          stroke: tl.col, 'stroke-width': 2.6, 'stroke-linecap': 'round'
        });
      });
      R(24, 168, 406, 86, '#11204A', 10, pw);
      LN('M 54 212 L 154 212 L 254 212 L 374 212', TEAL_LIGHT, 2.4, pw, { opacity: 0.65 });
      [54, 154, 254, 374].forEach((nx, ni) => CI(nx, 212, 8, ni === 2 ? CORAL_ALERT : MINT_OK, pw));
    }
  });

  // 2. MIDGROUND PLANE: Warm Slate-Navy Command Floor, Volumetric Lamps, & Curved Oak-Glass CRM Console
  R(-700, 682, 3320, 560, '#0B132E', 0, bgMid);
  R(-700, 682, 3320, 7, GOLD_ACCENT, 0, bgMid, { opacity: 0.58 });
  for (let fx = -360; fx <= 2280; fx += 240) {
    LN('M 960 682 L ' + fx + ' 1080', TEAL_LIGHT, 1.3, bgMid, { opacity: 0.09 });
  }

  [290, 880, 1460].forEach((lx, li) => {
    R(lx - 115, 22, 230, 15, '#192B60', 7.5, bgMid, { stroke: li === 1 ? GOLD_ACCENT : TEAL_LIGHT, 'stroke-width': 1.8 });
    R(lx - 94, 34, 188, 5, '#FFF9E6', 2.5, bgMid);
    drawVolumetricSpotlight(bgMid, lx, 40, lx, 695, 165, 430, li === 1 ? 'rgba(255,213,107,0.08)' : 'rgba(92,225,230,0.08)');
  });

  // Background CRM Team Seated Smoothly at Curved Oak-and-Midnight Insight Console ('x = 660..1090')
  const bgCrewG = G({ 'data-is-char': '1' }, bgMid);
  const rearConsoleMonBg = G({ transform: 'translate(880, 566)' }, bgCrewG);
  const bgNadia = mkInsightChar(bgCrewG, 755, 696, 0.80, 'nadia', 1, {
    seated: true,
    chairAccent: TEAL_LIGHT
  });
  const bgAgent = mkInsightChar(bgCrewG, 1005, 696, 0.80, opts.teamWaveAfter ? 'customer_f' : 'cs_agent', -1, {
    withHeadset: !opts.teamWaveAfter,
    seated: true,
    chairAccent: MINT_OK
  });

  const rearConsole = G({ transform: 'translate(880, 566)' }, bgCrewG);
  R(-235, 0, 470, 134, '#172859', 16, rearConsole, { stroke: 'rgba(92,225,230,0.45)', 'stroke-width': 2.4 });
  R(-248, -10, 496, 16, OAK_WARM, 7, rearConsole);
  R(-192, 28, 384, 72, '#0E1B40', 10, rearConsole, { stroke: 'rgba(255,213,107,0.38)', 'stroke-width': 1.6 });

  // Dual Tactile Keyboards on Oak Console Deck aligned right under bgNadia ('x = -58') and bgAgent ('x = +58') hands
  const kbLeftG = G({ transform: 'translate(-58, -10)' }, rearConsole);
  R(-28, -4, 56, 4, '#6E87A2', 2, kbLeftG);
  R(-26, -7, 52, 4, '#9BB4CA', 2, kbLeftG);
  const leftKeys = [-16, -5, 6, 17].map((kx) => R(kx - 3.8, -9.8, 7.6, 3.2, '#E6F4FA', 1.2, kbLeftG));

  const kbRightG = G({ transform: 'translate(58, -10)' }, rearConsole);
  R(-28, -4, 56, 4, '#6E87A2', 2, kbRightG);
  R(-26, -7, 52, 4, '#9BB4CA', 2, kbRightG);
  const rightKeys = [-16, -5, 6, 17].map((kx) => R(kx - 3.8, -9.8, 7.6, 3.2, '#E6F4FA', 1.2, kbRightG));

  // Contextual Console Screen on Rear Table matching the TH topic (placed in 'rearConsoleMonBg' so hands stay in front!)
  const conG = G({}, rearConsoleMonBg);
  let conAnimNodes = [];
  if (focusTopic === 'journey') {
    [-110, -36, 38, 112].forEach((jx, ji) => {
      if (ji < 3) LN('M ' + (jx + 14) + ' -36 L ' + (jx + 60) + ' -36', WHITE, 2.2, conG);
      conAnimNodes.push(CI(jx, -36, 13, ji === 2 ? CORAL_ALERT : TEAL_LIGHT, conG));
    });
  } else if (focusTopic === 'voc') {
    for (let bi = -110; bi <= 110; bi += 22) {
      const bh = 16 + (Math.abs(bi) % 3) * 14;
      conAnimNodes.push(R(bi - 5, -20 - bh, 10, bh, bi % 44 === 0 ? GOLD_ACCENT : MINT_OK, 4, conG));
    }
  } else {
    R(-125, -66, 110, 54, '#10224E', 9, conG, { stroke: TEAL_LIGHT, 'stroke-width': 2 });
    R(15, -66, 110, 54, '#10224E', 9, conG, { stroke: GOLD_ACCENT, 'stroke-width': 2 });
    conAnimNodes.push(CI(-70, -39, 14, TEAL_LIGHT, conG));
    conAnimNodes.push(CI(70, -39, 14, MINT_OK, conG));
  }

  drawOfficePlant(bgMid, 125, 650, 0.88);
  drawOfficePlant(bgMid, 1795, 650, 0.88);

  const bgNadiaTimeline = opts.teamWaveAfter !== undefined
    ? [
        { t: B + 0.00,               dur: 0.00, pose: 'typingSeated' },
        { t: B + opts.teamWaveAfter, dur: 0.95, pose: 'wave' }
      ]
    : [
        { t: B + 0.00,  dur: 0.00, pose: 'typingSeated' },
        { t: B + 2.10,  dur: 1.05, pose: 'inspectMonitorSeated' },
        { t: B + 4.50,  dur: 1.05, pose: 'pointRight' },
        { t: B + 7.10,  dur: 1.05, pose: 'typingSeated' },
        { t: B + 9.80,  dur: 1.05, pose: 'nodApproveSeated' },
        { t: B + 12.10, dur: 1.05, pose: 'typingSeated' }
      ];

  const bgAgentTimeline = opts.teamWaveAfter !== undefined
    ? [
        { t: B + 0.00,               dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: B + opts.teamWaveAfter, dur: 0.95, pose: 'wave' }
      ]
    : [
        { t: B + 0.00,  dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: B + 1.85,  dur: 1.05, pose: 'typingSeated' },
        { t: B + 4.80,  dur: 1.05, pose: 'nodApproveSeated' },
        { t: B + 7.40,  dur: 1.05, pose: 'presentLeft' },
        { t: B + 10.10, dur: 1.05, pose: 'typingSeated' },
        { t: B + 12.60, dur: 1.05, pose: 'inspectMonitorSeated' }
      ];

  const phN = (bgNadia && bgNadia.anim && bgNadia.anim.phaseOffset) || 0.4;
  const phA = (bgAgent && bgAgent.anim && bgAgent.anim.phaseOffset) || 1.7;

  ANIM((t) => {
    if (t < B - 0.2 || t > B + 14.95) return;
    animateLeadPresenter(bgNadia, t, B, bgNadiaTimeline, false);
    animateLeadPresenter(bgAgent, t, B, bgAgentTimeline, false);

    const bN = getTypingBurstEnvelope(t, phN);
    const bA = getTypingBurstEnvelope(t, phA);
    for (let i = 0; i < 4; i++) {
      const pL = Math.max(0, Math.sin((t + phN) * 4.25 + i * 1.45)) * bN;
      leftKeys[i].setAttribute('y', (-9.8 + pL * 1.8).toFixed(2));
      leftKeys[i].setAttribute('fill', pL > 0.55 ? TEAL_LIGHT : '#E6F4FA');

      const pR = Math.max(0, Math.sin((t + phA) * 4.25 + i * 1.45)) * bA;
      rightKeys[i].setAttribute('y', (-9.8 + pR * 1.8).toFixed(2));
      rightKeys[i].setAttribute('fill', pR > 0.55 ? MINT_OK : '#E6F4FA');
    }
    if (focusTopic === 'voc') {
      for (let bi = 0; bi < conAnimNodes.length; bi++) {
        const h = 14 + Math.round(18 * (0.5 + 0.5 * Math.sin(t * 2.6 + bi * 0.7)));
        conAnimNodes[bi].setAttribute('y', (-20 - h).toString());
        conAnimNodes[bi].setAttribute('height', h.toString());
      }
    }
  });

  // 3. FOREGROUND SPOTLIGHT ON LEAD CRM SPECIALIST RAKA
  drawVolumetricSpotlight(hero, 395, -40, 395, 920, 220, 520, 'rgba(255,250,224,0.08)');

  return { bgFar, bgMid, hero, bgNadia, bgAgent };
}


/* ============================================================================
   TC-271 LEVEL 3 · KB 3 · LU 3 — REKOMENDASI PENUTUPAN KESENJANGAN (GAP CLOSING)
   2D FLAT ANIMATION (LEMO-OPUSCAR + SOGTM STUDIO) · 3-LAYER SPATIAL SEPARATION
   1. Pemisahan Tegas 3 Layer Spasial:
      - Latar Belakang ('bgFar' 0.25x & 'bgMid' 0.55x): Dinding kantor, jendela kaca,
        kisi arsitektur, dan kanopi plafon ('y = -320..798').
      - Lantai ('floorG' di dalam 'hero' 1.00x): Baseboard, garis horison lantai 'y = 798',
        bidang lantai 2D flat, grid perspektif, karpet studio runner, dan pintu kaca ruangan
        yang terkunci 100% presisi dengan pijakan kaki karakter & meja kerja.
      - Latar Depan ('fgBokeh' 1.35x, 100% Crisp Vector tanpa blur): Pilar proscenium kiri-kanan
        dan siluet tanaman sudut depan yang memberi kedalaman multiplane 2D Flat Animation.
   2. Gerak Karakter Kontekstual (Acting Over Moving — Jangan Selalu Berjalan/Berlari):
      - Raka hanya melangkah santai pada 2 adegan transisi kontekstual ('Blok 01' & 'Blok 11').
      - Pada 16 adegan lainnya, Raka berdiri mantap di titik presentasi ('walks: []')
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

  // Update character world placement ('ch.place', 'ch.backHalo', 'ch.floorShadow')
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

  // Evaluate standing gesture state from 'poses'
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

  // Dynamic Storytelling Dual Question-Mark Icons Flanking Main Character's Head ('ch._storyCueG' — Left Sharp 94px '?' + Right Larger 142px Gaussian-Blurred DoF '?', ZERO Bubble Background!)
  if (!ch._storyCueG && ch.place && ch.place.parentNode) {
    const cueG = G({ opacity: '0', 'data-self-tf': '1' }, ch.place.parentNode);

    // 1) Left Question Mark ('kepala kiri karakter'): Sharp focal plane, 94px, tilted -14°
    const leftPosG = G({ 'data-self-tf': '1' }, cueG);
    const leftTiltG = G({ transform: 'rotate(-14)' }, leftPosG);
    const cueTxt = TX(0, 26, '?', 94, CORAL_ALERT, leftTiltG, {
      weight: 600,
      'letter-spacing': '0em',
      filter: 'url(#cardShadow)'
    });

    // 2) Right Question Mark ('sebelah kanan kepala karakter'): Larger size ('142px'), Gaussian Blur ('url(#dofQuestionBlur)') for optical Depth of Field!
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
      // Left '?' positioned cleanly beside the LEFT of the character's head ('0% overlap' with hair)
      const lx = finalX - 136 * sc;
      const ly = finalY - 462 * sc + Math.sin(t * 3.0) * 4.0;
      const lScale = (0.86 + 0.14 * cueEnv) * sc;
      ch._storyCueLeftPos.setAttribute('transform', 'translate(' + lx.toFixed(1) + ',' + ly.toFixed(1) + ') scale(' + lScale.toFixed(3) + ')');

      // Right '?' (larger + Gaussian Blur DoF) positioned cleanly beside the RIGHT of the character's head ('0% overlap' with hair)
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

// 1B. LEMO-OPUSCAR 2D FLAT ANIMATION ORNAMENTS & LIVING WORLD HELPERS ('midcentury-toon' + 'pictogram-motion' + 'memphis-diorama')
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
  // Drifting 2D Flat Pill Clouds ('memphis-diorama' §5 procedural motion)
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

// 2. DEDICATED FLOOR PLANE ('floorG') + DEFOCUSED BACK-WALL GLASS DOORWAYS ('bgMid') + NEAR-LENS BOKEH FOREGROUND ('fgBokeh')
function drawSeparatedFloorAndForeground(floorG, bgMid, fgBokeh, leftRoomCode, rightRoomCode, isDark = false, accentCol = TEAL_LIGHT, floorPalette = null) {
  const frameCol = isDark ? '#324B82' : '#7FAABF';
  const glassCol = isDark ? 'rgba(92, 225, 230, 0.12)' : 'rgba(255, 255, 255, 0.66)';

  const baseCol   = (floorPalette && floorPalette.base)   || (isDark ? '#091026' : '#112248');
  const apronCol  = (floorPalette && floorPalette.apron)  || (isDark ? '#101D42' : '#172E5E');
  const runnerCol = (floorPalette && floorPalette.runner) || (isDark ? '#162856' : '#1D3972');
  const skirtCol  = (floorPalette && floorPalette.skirt)  || (isDark ? '#1A2D5C' : '#C2D5E4');

  // A0. BACKGROUND MID-PLANE DEPTH ELEMENTS ('bgMid' — Blurred by '#dofMid' behind the characters!)
  if (bgMid) {
    // Subtle background office credenzas & potted plants along the back wall ('y = 695..780') so DoF blur is tangibly visible behind characters
    const credCol = isDark ? '#14224A' : '#C8DCEB';
    const credTop = isDark ? '#243B74' : '#9BBCD4';
    R(255, 706, 190, 74, credCol, 8, bgMid, { opacity: 0.78 });
    R(250, 700, 200, 10, credTop, 5, bgMid, { opacity: 0.85 });
    R(1475, 706, 190, 74, credCol, 8, bgMid, { opacity: 0.78 });
    R(1470, 700, 200, 10, credTop, 5, bgMid, { opacity: 0.85 });
    drawOfficePlant(bgMid, 185, 756, 0.82);
    drawOfficePlant(bgMid, 1735, 756, 0.82);

    // Back-wall Glass Doorway Frames placed in 'bgMid' (pure 2D flat color planes without heavy stroke)
    const leftDoorBg = G({}, bgMid);
    R(24, 265, 130, 533, glassCol, 12, leftDoorBg);
    R(24, 353, 130, 4, frameCol, 0, leftDoorBg, { opacity: 0.45 });
    R(130, 515, 8, 56, GOLD_ACCENT, 4, leftDoorBg);

    const rightDoorBg = G({}, bgMid);
    R(1766, 265, 130, 533, glassCol, 12, rightDoorBg);
    R(1766, 353, 130, 4, frameCol, 0, rightDoorBg, { opacity: 0.45 });
    R(1782, 515, 8, 56, GOLD_ACCENT, 4, rightDoorBg);

    // Aerial Perspective Depth Veil & Wall-Base Ambient Occlusion Cushion ('y = 752..798') for rich figure-ground separation
    R(-480, -320, 2880, 1118, isDark ? 'rgba(7, 13, 32, 0.22)' : 'rgba(236, 245, 253, 0.22)', 0, bgMid);
    R(-480, 756, 2880, 42, isDark ? 'rgba(5, 10, 26, 0.42)' : 'rgba(15, 28, 62, 0.16)', 0, bgMid);
  }

  // A. LAYER 2 — LANTAI ('floorG' inside 'hero' at 1.00x — 100% Tack-Sharp so character feet & desks NEVER slip!)
  // 1) Architectural Skirting / Baseboard ('y = 780..798')
  R(-480, 780, 2880, 18, skirtCol, 0, floorG);
  LN('M -480 780 L 2400 780', isDark ? '#2B4684' : '#9EBBD2', 2.2, floorG);

  // 2) Main 2D Flat Floor Plane ('y = 798..1280') + Upper Studio Floor Apron ('y = 798..858')
  R(-480, 798, 2880, 482, baseCol, 0, floorG);
  R(-480, 798, 2880, 58,  apronCol, 0, floorG);

  // 2B) 'memphis-diorama' Staggered Halftone Dot Field along Floor Apron ('y = 804..852')
  const dotG = G({ opacity: '0.22' }, floorG);
  for (let dx = -360; dx <= 2280; dx += 48) {
    CI(dx, 806, 2.4, accentCol, dotG);
    CI(dx + 24, 852, 2.4, GOLD_ACCENT, dotG);
  }

  // 3) 2D Flat Perspective Floor Tile Lines ('y = 798 -> 1220')
  for (let fx = -240; fx <= 2160; fx += 240) {
    const botX = 960 + (fx - 960) * 1.42;
    LN('M ' + fx + ' 798 L ' + botX.toFixed(0) + ' 1220', isDark ? 'rgba(92,225,230,0.13)' : 'rgba(92,225,230,0.16)', 1.8, floorG);
  }

  // 4) Studio Floor Runner Strip ('y = 812..846') + Animated Directional Guide Chevrons ('»')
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

  // 5) Crisp Floor Horizon Line ('y = 798')
  LN('M -480 798 L 2400 798', accentCol, 4.5, floorG);

  // B. LAYER 3 — LATAR DEPAN ('fgBokeh' at 1.45x Parallax — Clean Architectural Proscenium Framing, ZERO Lens Flare / Bokeh Orbs!)
  if (fgBokeh) {
    const fgCol = '#0C1838';
    const fgTrim = '#2796A3';

    // Left & Right Foreground Proscenium Architectural Pillars ('x = -120..16' & 'x = 1904..2040')
    R(-120, -140, 136, 1360, fgCol, 0, fgBokeh);
    R(12, -140, 5, 1360, fgTrim, 0, fgBokeh, { opacity: 0.78 });
    R(1904, -140, 136, 1360, fgCol, 0, fgBokeh);
    R(1903, -140, 5, 1360, fgTrim, 0, fgBokeh, { opacity: 0.78 });

    // Bottom-Left Foreground Botanical Planter Silhouette ('x = -30..85, y = 925..1120' — animated gentle wind sway!)
    const fgLeftPlant = G({ transform: 'translate(22, 1065)' }, fgBokeh);
    PA('M -36 0 L 36 0 L 28 65 L -28 65 Z', '#0A1530', fgLeftPlant);
    const leftLeaves = G({ 'data-self-tf': '1' }, fgLeftPlant);
    PA('M -6 2 C -38 -36 -52 -82 -24 -108 C -2 -86 4 -42 -6 2 Z', '#134E5E', leftLeaves);
    PA('M 6 0 C 4 -48 28 -96 58 -112 C 52 -72 30 -32 6 0 Z', '#1E7888', leftLeaves);
    PA('M 0 4 C -16 -38 -4 -84 18 -102 C 26 -68 16 -28 0 4 Z', '#2796A3', leftLeaves);

    // Bottom-Right Foreground Botanical Planter Silhouette ('x = 1835..1950, y = 925..1120')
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

  // Create the dedicated Floor group ('floorG') as the FIRST child of 'hero' ('1.00x' parallax)
  const floorG = G({ 'data-layer': 'floor', 'data-is-char': '1' }, hero);
  const floorAccent = '#2796A3';
  const floorPalette = { base: '#112248', apron: '#172E5E', runner: '#1D3972', skirt: '#C2D5E4' };

  // LAYER 1 — LATAR BELAKANG ('bgFar' 0.25x & 'bgMid' 0.55x: Unified Studio Wall Palette '#E6F2FA' / '#D4E6F4' + Smooth Contextual Window Daylight Glow)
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

  // LAYER 2 (LANTAI 'floorG'), MID-BACKGROUND DOORWAYS ('bgMid'), & LAYER 3 (LATAR DEPAN 'fgBokeh')
  const leftLbl = tourDoors ? tourDoors[0] : '';
  const rightLbl = tourDoors ? tourDoors[1] : '';
  drawSeparatedFloorAndForeground(floorG, bgMid, fgBokeh, leftLbl, rightLbl, isDark, floorAccent, floorPalette);

  // Continuous Cross-Scene Storytelling Thread ('drawStorylineThread' linking rooms horizontally!)
  drawStorylineThread(hero, slotIdx, isDark, floorAccent);

  // LAYER 4 (SCREEN-LOCKED 'stage.ui')
  drawLemoBroadcastHudAndTransitions(stage, slotIdx, isDark);

  return { bgFar, bgMid, floorG, hero, fgBokeh };
}

// 3B. FULL-FOCUS MOTION & INFOGRAPHIC STAGE ('buildFocusedInfographicStage' — 100% Unified Studio Palette, Zero Dark/Color Flashes, Zero Bokeh Orbs!)
function buildFocusedInfographicStage(stage, styleMode = 'blueprint_grid', headerTitle = '', headerSub = '', accentCol = TEAL_LIGHT) {
  const { bgFar, bgMid, hero, fgBokeh } = stage;
  stage._isInfographicStage = true;
  const slotIdx = Math.max(0, Math.min(17, Math.round((stage.startT || 0) / 15.0)));
  const isDark = false;
  const floorG = G({ 'data-layer': 'floor', 'data-is-char': '1' }, hero);

  // Unified Studio Wall Background ('#E6F2FA') across all infographic scenes so transitions never flash color!
  R(-480, -320, 2880, 1720, '#E6F2FA', 0, bgFar);

  if (styleMode === 'split_comparison_arena') {
    // Left & Right Symmetric Light Artboards ('#F7FCFE' — zero dark/purple half-screen flash!)
    R(90, 86, 856, 900, '#F7FCFE', 26, hero, {
      filter: 'url(#cardShadow)'
    });
    R(974, 86, 856, 900, '#F7FCFE', 26, hero, {
      filter: 'url(#cardShadow)'
    });
  } else {
    // Unified Clean Full-Screen 2D Flat Artboard ('1740x900' centered at '960, 536' — consistent '#F7FCFE' across all infographic scenes!)
    R(90, 86, 1740, 900, '#F7FCFE', 28, hero, {
      filter: 'url(#cardShadow)'
    });
  }

  // Continuous Golden-Teal Storytelling Thread flowing across the infographic board ('y = 515')
  drawStorylineThread(hero, slotIdx, isDark, accentCol);

  // Clean Editorial Context Header Bar at Top of Artboard ('y = 142' — animated entrance + breathing float!)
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
   - High-contrast readable Poppins typography, rounded editorial cards ('rx = 14'),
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

  // Stroke used ONLY when 'isDark' (Visual Focus & Emphasis node); standard nodes use clean 2D flat fill + soft shadow!
  const mainCircleAttrs = { filter: 'url(#cardShadow)' };
  if (isDark) {
    mainCircleAttrs.stroke = accentCol;
    mainCircleAttrs['stroke-width'] = 3.2;
  }
  CI(0, 0, r, isDark ? '#152754' : '#FFFFFF', floatG, mainCircleAttrs);
  CI(0, 0, r - 11, isDark ? '#1D356E' : '#EFF7FB', floatG);

  // Animated inner icon container ('iconHostG') — any custom icon appended by the caller is automatically animated!
  const iconHostG = G({ 'data-self-tf': '1' }, floatG);

  // Only show top label on small icon-only satellite nodes ('!titleTxt')
  if (stepLabel && !titleTxt) {
    const sw = Math.max(108, stepLabel.length * 9.8 + 34);
    const pillG = G({ 'data-self-tf': '1' }, floatG);
    R(-sw / 2, -r - 46, sw, 28, '#FFFFFF', 10, pillG, { filter: 'url(#cardShadow)' });
    CI(-sw / 2 + 13, -r - 32, 4.5, accentCol, pillG);
    TX(5, -r - 27, stepLabel, 12.2, NAVY_DEEP, pillG, { weight: 600, 'letter-spacing': '0.045em' });
  }

  // Clean Centered Editorial Card ('rx = 14', sibling of 'orbRev' so it NEVER double-scales!)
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

  // Selective Focus Stroke only when 'isDark' (emphasized primary station) is true
  const mainCircleAttrs = { filter: 'url(#cardShadow)' };
  if (isDark) {
    mainCircleAttrs.stroke = accentCol;
    mainCircleAttrs['stroke-width'] = 3.2;
  }
  CI(0, 0, r, isDark ? '#152754' : '#FFFFFF', orbG, mainCircleAttrs);
  CI(0, 0, r - 10, isDark ? '#1D356E' : '#EFF7FB', orbG);

  // Upright circular stage container ('iconHostG') — internal use-case scene elements animate independently!
  const iconHostG = G({ 'data-self-tf': '1' }, orbG);

  if (iconType === 'check') {
    drawAnimCheck(orbG, Math.round(r * 0.78), -Math.round(r * 0.78), t0 + 0.55, 17, WHITE, MINT_OK);
  } else if (iconType === 'cross') {
    drawAnimCross(orbG, Math.round(r * 0.78), -Math.round(r * 0.78), t0 + 0.55, 17, WHITE, CORAL_ALERT);
  }

  // B. 2.5D Isometric Pedestal sitting below the circle at 'y = +42' (sibling inside 'wrap', zero double-scale!)
  drawIsoPedestal(wrap, 0, 42, Math.max(200, r * 2.5), 38, 26, '#FFFFFF', '#D8EEF5', '#B0D8E6', accentCol, t0 > 0 ? t0 + 0.06 : 0);

  // C. Clean Centered Editorial Card ('rx = 14', sibling inside 'wrap', centered at local '0, 0'!)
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

// 4. Clean Human-Crafted Editorial Typography Card ('rx = 14', ZERO UNDERLINE, ZERO HORIZONTAL/VERTICAL LINE, Selective Focus Stroke, 100% Animated!)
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

  // All editorial text cards use clean solid fill + soft shadow ('stroke: 'none'', 0% border stroke!)
  const cardAttrs = { filter: 'url(#cardShadow)' };
  R(-hw, -hh, W, H, isDark ? '#15254E' : '#FFFFFF', 14, floatG, cardAttrs);

  const badgeCx = isShortIndex ? (-hw + 33) : (-hw + 22);
  const badgePulseG = G({ transform: 'translate(' + badgeCx.toFixed(1) + ', 0)', 'data-self-tf': '1' }, floatG);
  if (isShortIndex) {
    // Compact 38x38 rounded square index badge ('rx = 10') centered at '(0, 0)' inside 'badgePulseG'
    R(-19, -19, 38, 38, accentCol, 10, badgePulseG);
    TX(0, 6, cleanBadge, 14.5, NAVY_DEEP, badgePulseG, { weight: 600, 'letter-spacing': '0.03em' });
  } else {
    // Clean circular accent dot (zero line/bar!) centered at '(0, 0)' inside 'badgePulseG'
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

  // Clean Centered Editorial Card below the dial ('rx = 14', sibling inside 'wrap' so it NEVER double-scales!)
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

// 6. Living Multi-Layer Real-World CRM Use-Case Scene inside Circular Portals ('drawUseCaseSceneInCircle' — 100% Independently Animated Sub-Assets & Mini-Actors!)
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
    // BLOK 01 STATION 1 ('Gap Ditemukan'): Analyst inspecting CRM Ticket Monitor & Magnifier detecting Red SLA Gap
    R(-62, -62, 124, 124, '#E3F4FA', 0, stageG);
    R(-62, 28, 124, 36, '#172B5A', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // CRM Monitor Screen on Right ('x = -8..48, y = -36..18')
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

    // Animated CRM Analyst on Left ('x = -29, y = 62') inspecting the screen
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
    // BLOK 01 STATION 2 ('Prioritas Jelas'): Nadia Strategist ranking #1 Gold Priority Column & Rising Arrow
    R(-62, -62, 124, 124, '#FFF8E5', 0, stageG);
    R(-62, 28, 124, 36, '#1A2D5C', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Priority Board Frame on Right ('x = -6..48, y = -36..25')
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

    // Animated Nadia Strategist on Left ('x = -29, y = 62') pointing to Priority #1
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
    // BLOK 01 STATION 3 ('Analisis Saja Tidak Cukup!'): Analyst with Report Stack stopped at Unbridged Chasm!
    R(-62, -62, 124, 124, '#FFF0F3', 0, stageG);
    PA('M -62 18 L -8 18 L -12 62 L -62 62 Z', '#1B2F60', stageG);
    PA('M 18 18 L 62 18 L 62 62 L 22 62 Z', '#1B2F60', stageG);
    R(-62, 14, 54, 5, '#2796A3', 2, stageG);
    R(18, 14, 44, 5, MINT_OK, 2, stageG);

    // Analyst on Left Cliff ('x = -34, y = 58') + Stack of Analysis Documents at edge ('x = -16, y = -2..14')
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
    // BLOK 13 STATION 1 ('1. Identifikasi Gap'): Analyst inspecting CRM Chat & Database Disconnect with Scanner Lens!
    R(-62, -62, 124, 124, '#E7F5FA', 0, stageG);
    R(-62, 28, 124, 36, '#152650', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Dual Diagnostic Panels on Right ('x = -8..48, y = -34..20')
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

    // Pulsing Red Disconnect Alert & Scanning Magnifier Lens at 'x = 21, y = -10'
    const gapRing = CI(21, -10, 9, 'rgba(255, 100, 115, 0.25)', stageG, { stroke: CORAL_ALERT, 'stroke-width': 2.0, 'data-self-tf': '1' });
    const lensG = G({ 'data-self-tf': '1' }, stageG);
    CI(21, -10, 12, 'none', lensG, { stroke: '#15254E', 'stroke-width': 2.6 });
    LN('M 29 -2 L 38 7', '#15254E', 3.6, lensG, { 'stroke-linecap': 'round' });

    // Animated CRM Analyst on Left ('x = -30, y = 62')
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
    // BLOK 13 STATION 2 ('2. Skala Prioritas'): Nadia Strategist ranking 2x2 Impact-Urgency Matrix & Locking #1 Priority
    R(-62, -62, 124, 124, '#FFF9E6', 0, stageG);
    R(-62, 28, 124, 36, '#172A58', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // 2x2 Priority Matrix Board on Right ('x = -6..48, y = -34..20')
    R(-6, -34, 54, 54, '#FFFFFF', 6, stageG);
    R(21, -31, 24, 24, '#FFF0C2', 4, stageG);
    LN('M -2 -7 L 44 -7 M 21 -30 L 21 16', '#B8C9DC', 1.6, stageG);

    const n3 = CI(9, 5, 5, '#2796A3', stageG, { 'data-self-tf': '1' });
    const n2 = CI(9, -19, 6, MINT_OK, stageG, { 'data-self-tf': '1' });
    const n1G = G({ transform: 'translate(33, -19)', 'data-self-tf': '1' }, stageG);
    CI(0, 0, 9.5, GOLD_ACCENT, n1G, { stroke: CORAL_ALERT, 'stroke-width': 2.0 });
    CI(0, 0, 3.5, NAVY_DEEP, n1G);

    // Animated Nadia Strategist on Left ('x = -30, y = 62')
    spawnMiniCircleActor(stageG, -30, 62, 0.142, 'nadia', 1, B);

    ANIM((t) => {
      if (t < B - 1.0 || t > B + 15.95) return;
      const sc1 = (0.90 + 0.18 * Math.sin(t * 3.8)).toFixed(3);
      n1G.setAttribute('transform', 'translate(33, -19) scale(' + sc1 + ')');
      n2.setAttribute('cy', (-19 + Math.sin(t * 3.0) * 2.2).toFixed(1));
      n3.setAttribute('cx', (9 + Math.cos(t * 2.8) * 2.2).toFixed(1));
    });
  } else if (kind === 'b09_tested_solution') {
    // BLOK 13 STATION 3 ('3. Solusi & Rekomendasi'): CS Agent & Customer Connected by Green Solution Bridge Module (0% overlapping text!)
    R(-62, -62, 124, 124, '#10224A', 0, stageG);
    R(-62, 28, 124, 36, '#091530', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Left CS Agent ('x = -33') & Right Customer ('x = 33') collaborating smoothly!
    spawnMiniCircleActor(stageG, -33, 62, 0.132, 'cs_agent', 1, B, null, { withHeadset: true });
    spawnMiniCircleActor(stageG,  33, 62, 0.132, 'customer_f', -1, B);

    // Top-Center Interlocking Green CRM Solution Bridge ('x = -18..+18, y = -32..-8') with clean Checkmark (zero text overlap!)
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
    // BLOK 17 PILLAR 1 ('1. Opsi Konkret - Terjemahan Temuan Gap'):
    // Real Use-Case Activity: CRM Analyst ('nadia') at Strategy Board translating Red Gap Ticket into 3 Concrete Action Cards!
    R(-62, -62, 124, 124, '#E6F5FA', 0, stageG);
    R(-62, 28, 124, 36, '#162956', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Top-Center Input: Red Gap Finding Card ('!') + Golden Conversion Arrow ('x = -12..+4, y = -38..-20')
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

    // Animated CRM Analyst ('nadia') on Left ('x = -29, y = 62') actively presenting & pointing to the 3 concrete options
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
    // BLOK 17 PILLAR 2 ('2. Uji Kelayakan - Biaya, Kesiapan & Dampak CX'):
    // Real Use-Case Activity: Evaluator ('analyst_m') testing Feasibility Balance Scale (Cost Coins vs System Gears) + Live CX Impact Screen!
    R(-62, -62, 124, 124, '#FFF9E8', 0, stageG);
    R(-62, 28, 124, 36, '#162956', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Top-Right Customer Experience (CX) Impact Screen ('x = -6..46, y = -38..-16')
    const cxMonG = G({ 'data-self-tf': '1' }, stageG);
    R(-6, -38, 52, 21, '#14244E', 5, cxMonG);
    PA('M 0 -22 L 12 -27 L 22 -24 L 34 -32 L 41 -33', 'none', cxMonG, { stroke: MINT_OK, 'stroke-width': 2.5, 'stroke-linecap': 'round' });
    CI(41, -33, 3.0, GOLD_ACCENT, cxMonG);

    // Right-Center Active Balance Scale weighing Cost (Gold Coins) vs Readiness (System Gear) ('cx = 19, y = -6..25')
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

    // Animated Evaluator ('analyst_m') on Left ('x = -30, y = 62') evaluating the scale & CX screen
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
    // BLOK 17 PILLAR 3 ('3. Laporan Akhir - Rangkuman Utuh & Terukur'):
    // Real Use-Case Activity: Lead Specialist Raka ('raka') signing & stamping the Open 2-Page Master Recommendation Report!
    R(-62, -62, 124, 124, '#10224A', 0, stageG);
    R(-62, 28, 124, 36, '#091530', 0, stageG);
    R(-62, 25, 124, 5, OAK_WARM, 0, stageG);

    // Open 2-Page Executive Recommendation Report on Right ('x = -8..48, y = -32..22')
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

    // Animated Lead Specialist Raka ('raka') on Left ('x = -29, y = 62') presenting the final report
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
   - Raka berjalan menyusuri lorong kantor ('x = 175 -> 420 -> 725 -> 1520') TANPA memegang handphone/tablet.
   - Di sepanjang lorong, kamera tracking mengikuti langkah Raka melewati 3 Stasiun Koridor dengan
     ilustrasi scene use-case nyata yang setiap elemennya teranimasikan:
     (1) 'Gap Ditemukan ✓', (2) 'Prioritas Jelas ✓', dan (3) Celah Terputus 'Analisis Saja Tidak Cukup!'.
============================================================================ */
{
  const B = 0.0;
  const s = createStage('th01_gap_and_priority_not_enough', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'office_corridor_tour_start');

  // Inside the glass corridor window on the left ('env.bgMid'), Nadia works at her desktop PC ('y = 715' window sill, no handphone!)
  const nadiaDesk = mkSeatedWorkstationActor(env.bgMid, 240, 715, 0.62, 'nadia', 1, { monCol: TEAL_LIGHT });

  // 3 Corridor Stations positioned cleanly along the upper corridor wall ('x = 740', 'x = 1120', 'x = 1500', 'y = 415' — 380px apart, 0% overlap with Raka!)
  const st1 = drawPedestalOrbitalStation(env.hero, 740, 415, 80, '#2796A3', 'TAHAP 01', 'Gap Ditemukan', 'Diagnosis Selesai', B + 2.03, false, 'check');
  drawUseCaseSceneInCircle(st1, 'th01_gap_found', 80, B, B + 2.03);

  const st2 = drawPedestalOrbitalStation(env.hero, 1120, 400, 80, GOLD_ACCENT, 'TAHAP 02', 'Prioritas Jelas', 'Skala Utama #1', B + 3.36, false, 'check');
  drawUseCaseSceneInCircle(st2, 'th01_priority_ranked', 80, B, B + 3.36);

  // Station 3 ('x = 1500, y = 415'): Broken Isometric Bridge Chasm + Red Alert Orbital ('Analisis Saja Tidak Cukup!')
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

  // Clean Centered Editorial Card below the split pedestal ('y = +131' center, sibling inside 'st3Wrap', solid background without stroke!)
  const st3CardPos = G({ transform: 'translate(0, 131)' }, st3Wrap);
  const st3CardRev = REV(st3CardPos, B + 5.58, 0, 10);
  const st3CardFloat = G({ 'data-self-tf': '1' }, st3CardRev);
  R(-156, -33, 312, 66, '#14244E', 14, st3CardFloat, { filter: 'url(#cardShadow)' });
  TX(0, -6, 'Analisis Saja Tidak Cukup!', 17.5, WHITE, st3CardFloat, { weight: 600, 'letter-spacing': '0.03em' });
  TX(0, 17, 'Butuh Arah Tindak Lanjut', 13.8, '#C8DCF0', st3CardFloat, { weight: 400, 'letter-spacing': '0.025em' });

  addOfficeMetaphorContour(env.hero, 'M 832 339 L 1028 324', '#2796A3', B + 2.85, 0.65, 4.5);
  addOfficeMetaphorContour(env.hero, 'M 1212 324 L 1408 339', CORAL_ALERT, B + 5.15, 0.65, 4.5);

  // RAKA (100% HANDS-FREE — NO HANDPHONE/TABLET!) takes a calm opening stroll ('x = 260 -> 445') on the floor ('y = 798')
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
   CHARACTER SCENE LAYOUT B — FLIPPED RIGHT-SIDE INSPECTOR ('Raka on RIGHT x = 1545 facing LEFT', Analyst on LEFT 'x = 235'):
============================================================================ */
{
  const B = 15.0;
  const s = createStage('b01_findings_without_options_zero_value', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'marketing_war_room_editorial', ['← KORIDOR UTAMA', '→ RUANG 02 · NAVIGASI']);

  const analystDesk = mkSeatedWorkstationActor(env.bgMid, 235, 745, 0.66, 'analyst_m', 1, { monCol: CORAL_ALERT });
  const raka = mkInsightChar(env.hero, 1545, 798, 0.92, 'raka', -1, { withTablet: false, withPhone: false });

  // Left-Center ('x = 585, y = 410'): Floating 2.5D Layered Glass Finding Sheets (Each sheet staggered & animated, zero outer double-scale!)
  const stackG = G({ transform: 'translate(585, 410)' }, env.hero);
  drawIsoPedestal(stackG, 0, 95, 230, 36, 24, '#FFFFFF', '#DCEAF5', '#B9D2E6', '#2796A3', B + 0.25);
  const sheetFloatGs = [];
  [-52, -92, -132].forEach((ly, idx) => {
    const shWrap = G({ transform: 'translate(0,' + ly + ')' }, stackG);
    const shRev = REV(shWrap, B + 0.30 + idx * 0.14, 0, 12);
    const sh = G({ 'data-self-tf': '1' }, shRev);
    // Selective Focus Stroke ONLY on the top sheet ('idx === 2'); lower sheets are pure 2D flat + soft shadow!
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

  // Center Broken Track ('x = 890, y = 410') + Upper Alert Card ('y = 225', 0% overlap!)
  addOfficeMetaphorContour(env.hero, 'M 735 410 L 1030 410', CORAL_ALERT, B + 1.85, 0.70, 5.0);
  drawAnimCross(env.hero, 890, 410, B + 2.35, 22, WHITE, CORAL_ALERT);
  drawEditorialRibbon(env.hero, 890, 225, 340, 56, '', 'Tanpa Arah Tindak Lanjut', 'Terhenti di Meja Analisis', CORAL_ALERT, B + 2.95, true);

  // Right-Center ('x = 1195, y = 410'): Radial Zero-Meter Gauge right in front of Raka ('x = 1545')!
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
   CHARACTER SCENE LAYOUT C — MEDIUM CLOSE-UP HERO & STANDING NADIA COLLABORATION ('Raka sc = 1.05 at x = 480, y = 920' + 'Nadia Standing at x = 1560'):
=========================================================================== */
{
  const B = 30.0;
  const s = createStage('th02_actionable_recommendation_compass', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_blueprint_drafting_lab', ['← RUANG 01 · TEMUAN', '→ RUANG 03 · OPSI']);

  // Medium Close-Up framing: Raka closer on Left ('x = 480, y = 918, sc = 1.05') + Nadia standing on Right ('x = 1565, y = 798, sc = 0.90, facing = -1')!
  const raka = mkInsightChar(env.hero, 480, 918, 1.05, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaStand = mkInsightChar(env.hero, 1565, 798, 0.90, 'nadia', -1, { withTablet: false, withPhone: false });

  // Center ('x = 1015, y = 430'): Kinetic Gyro-Compass Hub (Zero dashed ring — clean solid compass dial!)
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
   CHARACTER ACTIVITY & VISUAL METAPHOR SCENE ('Raka Left x = 255', 'Gap Prioritas #1 x = 575' -> '3 Visual Action Orbs x = 1135', 'Nadia Desk Right x = 1705'):
=========================================================================== */
{
  const B = 45.0;
  const s = createStage('b02_translate_prioritized_gap_to_options', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_blueprint_drafting_lab', ['← RUANG 02 · KOMPAS AKSI', '→ RUANG 04 · OPSI TEKNIS']);

  const raka = mkInsightChar(env.hero, 255, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 1705, 798, 0.78, 'nadia', -1, { monCol: '#2796A3' });

  // Left Target Hub ('x = 575, y = 445'): Pedestal + Animated Use-Case Scene "Gap Prioritas #1"
  const gapOrb = drawPedestalOrbitalStation(env.hero, 575, 445, 86, GOLD_ACCENT, '', 'Gap Prioritas #1', 'Respons Layanan Lambat', B + 0.45, true, null);
  drawUseCaseSceneInCircle(gapOrb, 'b02_priority_gap_target', 86, B, B + 0.45);

  // 3 Smooth Conduit Paths ('x = 685 -> 975')
  addOfficeMetaphorContour(env.hero, 'M 685 375 C 810 375 845 245 975 245', '#2796A3', B + 1.45, 0.65, 4.5);
  addOfficeMetaphorContour(env.hero, 'M 685 375 L 975 435', GOLD_ACCENT, B + 1.75, 0.65, 4.5);
  addOfficeMetaphorContour(env.hero, 'M 685 375 C 810 375 845 625 975 625', MINT_OK, B + 2.05, 0.65, 4.5);

  // 3 Visual Action Nodes ('x = 1045', 'y = 245 / 435 / 625') with Animated Use-Case Mini-Scenes & Concise 2-Word Pills on Right ('x = 1295')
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
   CHARACTER ACTIVITY & VISUAL METAPHOR SCENE ('Left: Gantry Crane Feature Upgrade x = 470' | 'Center: Raka x = 960' | 'Right: 360° Omnichannel Hub x = 1450'):
=========================================================================== */
{
  const B = 60.0;
  const s = createStage('b03_feature_upgrade_and_system_integration', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_blueprint_drafting_lab', ['← RUANG 03 · OPSI TINDAKAN', '→ RUANG 05 · PELATIHAN TIM']);

  // LEFT MODULE ('x = 470, y = 465'): Gantry Crane + Feature Upgrade Orbital Station ('B + 0.65s')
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

  // CENTER presenter Raka ('x = 960, y = 798') guiding attention from Left Module to Right Hub
  const raka = mkInsightChar(env.hero, 960, 798, 0.92, 'raka', -1, { withTablet: false, withPhone: false });

  // RIGHT MODULE ('x = 1450, y = 465'): 360° Orbital Omnichannel Hub ('B + 4.95s')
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
   CHARACTER SCENE LAYOUT D — 3-CHARACTER COLLABORATIVE TRAINING WORKSHOP ('Nadia Left x = 265', 'Board Center x = 825', 'Raka Right x = 1410 facing LEFT', 'Agen CS Right x = 1705'):
=========================================================================== */
{
  const B = 75.0;
  const s = createStage('b04_workflow_adjustment_and_user_training', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_blueprint_drafting_lab', ['← RUANG 04 · INTEGRASI', '→ RUANG 06 · ARSITEKTUR IT']);

  const agent1Desk = mkSeatedWorkstationActor(env.hero, 265, 798, 0.80, 'nadia', 1, { monCol: '#2796A3' });
  const raka = mkInsightChar(env.hero, 1410, 798, 0.92, 'raka', -1, { withTablet: false, withPhone: false });
  const agent2Desk = mkSeatedWorkstationActor(env.hero, 1715, 798, 0.78, 'cs_agent', -1, { withHeadset: true, monCol: MINT_OK });

  // Orbital Node 1 ('x = 640, y = 390', 'B + 0.20s'): Penyesuaian SOP (Animated Use-Case Scene inside circle!)
  const sopOrb = drawKineticOrbitalNode(env.hero, 640, 390, 84, '#2796A3', '', 'Penyesuaian SOP', 'Alur 3 Langkah Rapi', B + 0.20, false);
  drawUseCaseSceneInCircle(sopOrb, 'b04_sop_workflow', 84, B, B + 0.20);
  drawAnimCheck(sopOrb, 65, -65, B + 1.15, 17, WHITE, MINT_OK);

  // Orbital Node 2 ('x = 1015, y = 390', 'B + 1.45s' — 375px apart!): Pelatihan Pengguna (Animated Use-Case Scene inside circle!)
  const trainOrb = drawKineticOrbitalNode(env.hero, 1015, 390, 84, GOLD_ACCENT, '', 'Pelatihan Pengguna', 'Pendampingan Tim Agen', B + 1.45, false);
  drawUseCaseSceneInCircle(trainOrb, 'b04_user_training', 84, B, B + 1.45);
  drawAnimCheck(trainOrb, 65, -65, B + 2.30, 17, WHITE, MINT_OK);

  // Bottom Editorial Shield Card ('x = 828, y = 655', 0% overlap, focal emphasis card!)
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
   CHARACTER ACTIVITY & VISUAL METAPHOR SCENE ('Raka Left x = 285', 'Tangled Custom Gears x = 710' -> 'Heavy Maintenance Weight & Cost Gauge x = 1210', 'Analis IT Right x = 1625'):
=========================================================================== */
{
  const B = 90.0;
  const s = createStage('b05_customization_maintenance_complexity_risk', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'marketing_war_room_editorial', ['← RUANG 05 · PELATIHAN TIM', '→ RUANG 07 · KOMPARASI OPSI']);

  const raka = mkInsightChar(env.hero, 285, 798, 0.92, 'raka', 1, { withTablet: false, withPhone: false });
  const itAnalyst = mkInsightChar(env.hero, 1625, 798, 0.90, 'analyst_m', -1, { withTablet: false, withPhone: false });

  // Center-Left ('x = 710, y = 425'): Over-Customized CRM UI & Code Patch Orb ('B + 0.55s')
  const gearOrb = drawKineticOrbitalNode(env.hero, 710, 425, 96, GOLD_ACCENT, '', 'Kustomisasi CRM Berlebih', 'Field Kustom & Ubah Kode Inti', B + 0.55, false);
  const crmWinG = G({ 'data-self-tf': '1' }, gearOrb);
  R(-54, -46, 108, 76, '#14244E', 8, crmWinG);
  R(-50, -32, 100, 58, '#FFF5F7', 5, crmWinG);
  CI(-42, -39, 2.5, CORAL_ALERT, crmWinG);
  CI(-34, -39, 2.5, GOLD_ACCENT, crmWinG);
  CI(-26, -39, 2.5, MINT_OK, crmWinG);
  // 4 Mandatory Custom Fields ('*') inside CRM Form
  [-24, -4].forEach((ry) => {
    [-44, 4].forEach((rx) => {
      R(rx, ry, 40, 14, '#FFE0E6', 3, crmWinG);
      R(rx + 4, ry + 5, 22, 4, '#14244E', 1.5, crmWinG);
      CI(rx + 33, ry + 7, 3, CORAL_ALERT, crmWinG);
    });
  });
  // Overlapping '</> Patch Kode' Badge + Custom Gear
  R(-46, 14, 62, 22, '#122044', 5, crmWinG);
  TX(-15, 29, '</> KODE', 9.5, GOLD_ACCENT, crmWinG, { weight: 600 });
  const gear1 = gearShape( gearOrb, 34, 24, 22, 10, 7, CORAL_ALERT, '#152754');
  const gear2 = gearShape( gearOrb, 12, 38, 16,  7, 6, GOLD_ACCENT, '#152754');
  const gear3 = gearShape( gearOrb, 44, -2, 14,  6, 6, TEAL_LIGHT,  '#152754');

  addOfficeMetaphorContour(env.hero, 'M 830 425 L 1090 425', CORAL_ALERT, B + 1.65, 0.70, 5.0);

  // Center-Right ('x = 1210, y = 425'): Heavy Maintenance Weight Ball + Cost Coins Metaphor ('B + 1.95s')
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
   - LEFT ZONE ('x = 505'): Nadia (Mentor) coaching Agen CS at workstation + Smooth 3-Step SOP Orb ('Alur Kerja & Pendampingan ✓' / 'Efektif & Proporsional').
   - CENTER ('x = 960, y = 445'): 'VS' Medallion.
   - RIGHT ZONE ('x = 1415'): IT Analyst weighed down by Tangled Custom Gears & Heavy Maintenance Ball ('Kustomisasi Sistem Rumit ✕' / 'Biaya & Beban Tinggi').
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

  // LEFT CHARACTER ACTIVITY ('Nadia' standing at 'x = 240' mentoring 'Agen CS' seated at 'x = 735' — 100% clear of top text & center screen!)
  const nadiaMentor = mkInsightChar(env.hero, 240, 798, 0.86, 'nadia', 1, { withTablet: false, withPhone: false });
  const csTraineeDesk = mkSeatedWorkstationActor(env.hero, 735, 798, 0.76, 'cs_agent', -1, { withHeadset: true, monCol: MINT_OK });

  // Top-Left Concise Comparison Pill ('x = 505, y = 205' — 180px above Nadia & CS Agent heads, 0% overlap, 0% stroke!)
  drawEditorialRibbon(env.hero, 505, 205, 390, 58, '', 'Alur Kerja & Pendampingan', 'Efektif & Proporsional', MINT_OK, B + 0.55, true, 'check');

  // Left Visual CRM Screen ('x = 495, y = 365'): Clean 3-Step Standard CRM SOP Screen (0% overlap with Nadia 'x = 240' or CS Agent 'x = 735'!)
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

  // CENTER 'VS' MEDALLION ('x = 960, y = 445' — solid fill, zero stroke!)
  const vsWrap = G({ transform: 'translate(960, 445)' }, env.hero);
  const vsRev = REV(vsWrap, B + 4.55, 0, 12);
  const vsG = G({ 'data-self-tf': '1' }, vsRev);
  CI(0, 0, 40, '#121E3E', vsG, { filter: 'url(#cardShadow)' });
  TX(0, 7, 'VS', 18.5, GOLD_ACCENT, vsG, { weight: 600, 'letter-spacing': '0.06em' });

  // RIGHT CHARACTER ACTIVITY ('Analis IT' standing at 'x = 1635' facing left toward Over-Customized CRM Screen at 'x = 1255' — 0% overlap!)
  const itOverloadChar = mkInsightChar(env.hero, 1635, 798, 0.86, 'analyst_m', -1, { withTablet: false, withPhone: false });

  // Top-Right Concise Comparison Pill ('x = 1415, y = 205' — aligned horizontally with Left Pill, 0% overlap, 0% stroke!)
  drawEditorialRibbon(env.hero, 1415, 205, 390, 58, '', 'Kustomisasi Sistem Rumit', 'Biaya & Beban Tinggi', CORAL_ALERT, B + 5.05, false, 'cross');

  // Right Visual CRM Over-Customization Station ('x = 1255, y = 395'):
  // Concrete CRM Context: Over-Customized CRM Form flooded with Mandatory Custom Fields ('*'), '</> Patch Kode' Terminal, & '4x Approval' Locks!
  const rightCrmWrap = G({ transform: 'translate(1255, 395)' }, env.hero);
  const rightCrmRev = REV(rightCrmWrap, B + 5.25, 0, 12);
  const rightCrmFloat = G({ 'data-self-tf': '1' }, rightCrmRev);
  R(-145, -92, 290, 184, '#14244E', 14, rightCrmFloat, { filter: 'url(#cardShadow)' });
  R(-137, -62, 274, 146, '#FFF5F7', 9, rightCrmFloat);
  CI(-124, -77, 4, CORAL_ALERT, rightCrmFloat);
  CI(-112, -77, 4, GOLD_ACCENT, rightCrmFloat);
  CI(-100, -77, 4, MINT_OK, rightCrmFloat);
  TX(10, -73, 'FORM CRM · +25 FIELD KUSTOM *', 10.5, '#FFD0D8', rightCrmFloat, { weight: 600, 'letter-spacing': '0.035em' });

  // 6 Red-Highlighted Mandatory Custom Input Boxes ('Field Kustom *') inside the CRM Screen
  for (let rIdx = 0; rIdx < 3; rIdx++) {
    for (let cIdx = 0; cIdx < 2; cIdx++) {
      const bx = -126 + cIdx * 130;
      const by = -50 + rIdx * 34;
      const fNum = rIdx * 2 + cIdx + 1;
      R(bx, by, 122, 26, '#FFE0E6', 5, rightCrmFloat);
      TX(bx + 10, by + 17, 'Field Kustom #' + fNum + ' *', 10.2, '#9E1B34', rightCrmFloat, { weight: 600, anchor: 'start' });
    }
  }

  // Bottom Bar inside CRM Screen: '</> Patch Kode Inti' + '4x Approval Lock'
  R(-126, 52, 134, 24, '#122044', 6, rightCrmFloat);
  TX(-59, 68, '</> Ubah Kode Inti', 10.0, GOLD_ACCENT, rightCrmFloat, { weight: 600 });
  R(16, 52, 110, 24, CORAL_ALERT, 6, rightCrmFloat);
  TX(71, 68, '4x Approval !', 10.0, WHITE, rightCrmFloat, { weight: 600 });
  drawAnimCross(rightCrmFloat, 135, -82, B + 6.15, 17, WHITE, CORAL_ALERT);

  // Physical Heavy Maintenance Ball ("BEBAN RAWAT") + Gold Cost Coins below the CRM Screen ('x = 1255, y = 665')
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
   CHARACTER SCENE LAYOUT E — OVER-THE-SHOULDER EXECUTIVE BOARDROOM ('Foreground Audience', 'Visual Funnel Easel Left x = 675', 'Raka Right x = 1310 facing LEFT'):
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

  // Top Stage ('y = -185'): 3 Candidate Option Dots entering Funnel + Label '1. Opsi Solusi'
  CI(-95, -185, 20, '#2796A3', boardFrameFloat);
  CI(  0, -195, 20, GOLD_ACCENT, boardFrameFloat);
  CI( 95, -185, 20, MINT_OK, boardFrameFloat);
  drawEditorialRibbon(boardWrapG, 0, -105, 340, 56, '01', 'Opsi Solusi', 'Kandidat Penutup Gap', '#2796A3', B + 1.15, false);

  // Middle Stage ('y = 10'): Feasibility Filter Sieve + Label '2. Saringan Uji'
  drawEditorialRibbon(boardWrapG, 0, 15, 340, 56, '02', 'Uji Kelayakan', 'Saringan Evaluasi', GOLD_ACCENT, B + 2.15, false);

  // Bottom Stage ('y = 145'): Verified Output Orb + Label '3. Lolos Seleksi ✓'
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


/* ============================================================================
   BLOK 10 · B07 (Slot 9: 135.0..150.0s | Video 01:03.14 – 01:15.41 · dur = 12.27s)
   VO: "Penilaian ini mempertimbangkan beberapa hal sekaligus: seberapa besar biaya dan waktu yang dibutuhkan,
        seberapa siap sumber daya manusia yang akan menjalankannya, serta seberapa selaras opsi tersebut dengan rancangan solusi CRM yang sedang dibangun."
   CHARACTER ACTIVITY & 3-PILLAR VISUAL METAPHOR SCENE ('Raka Left x = 235', '3 Visual Pedestals x = 590 / 960 / 1330', 'Nadia Right x = 1685'):
============================================================================ */
{
  const B = 135.0;
  const s = createStage('b07_three_feasibility_dimensions_scale', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'circular_strategy_amphitheater', ['← RUANG 08 · RAPAT EVALUASI', '→ RUANG 10 · SUDUT PANDANG']);

  const raka = mkInsightChar(env.hero, 235, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaStand = mkInsightChar(env.hero, 1685, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  // Horizontal Connecting Track across the 3 Visual Pedestals ('y = 435')
  addOfficeMetaphorContour(env.hero, 'M 590 435 L 960 435 L 1330 435', GOLD_ACCENT, B + 2.55, 1.25, 4.8);

  // PILLAR 1 ('B + 2.45s', Left 'x = 590, y = 435'): 1. Biaya & Waktu (Animated Balance Scale & Coins/Clock Scene!)
  const pCost = drawPedestalOrbitalStation(env.hero, 590, 435, 86, GOLD_ACCENT, '', '1. Biaya & Waktu', 'Efisiensi Sumber Daya', B + 2.45, false, 'check');
  drawUseCaseSceneInCircle(pCost, 'th06_feasibility_test', 86, B, B + 2.45);

  // PILLAR 2 ('B + 5.75s', Center 'x = 960, y = 435'): 2. Kesiapan SDM (Animated Team Training & Readiness Scene!)
  const pSdm = drawPedestalOrbitalStation(env.hero, 960, 435, 86, '#2796A3', '', '2. Kesiapan SDM', 'Tim Siap Menjalankan', B + 5.75, false, 'check');
  drawUseCaseSceneInCircle(pSdm, 'b04_user_training', 86, B, B + 5.75);

  // PILLAR 3 ('B + 8.65s', Right 'x = 1330, y = 435'): 3. Selaras Solusi CRM (Animated CRM Blueprint Alignment Scene!)
  const pAlign = drawPedestalOrbitalStation(env.hero, 1330, 435, 86, MINT_OK, '', '3. Selaras Solusi CRM', 'Sesuai Rancangan Sistem', B + 8.65, true, 'check');
  drawUseCaseSceneInCircle(pAlign, 'b09_tested_solution', 86, B, B + 8.65);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.45, dur: 0.75, pose: 'pointRight' },
        { t: B + 5.75, dur: 0.75, pose: 'presentRight' },
        { t: B + 8.65, dur: 0.75, pose: 'presentBoth' }
      ]
    }, false);
    animateLeadPresenter(nadiaStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 5.75, dur: 0.85, pose: 'presentLeft' },
      { t: B + 8.65, dur: 0.85, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   BLOK 11 · TH04 (Slot 10: 150.0..165.0s | Video 01:15.41 – 01:27.54 · dur = 12.13s)
   VO: "Dalam proses ini, sudut pandang pelanggan tetap menjadi pertimbangan utama,
        bukan sekadar kemudahan teknis implementasi."
   CHARACTER SCENE LAYOUT F — CROSS-STAGE BRIDGE WALK ('Raka walks Left-to-Right x = 280 -> 900' comparing 'Kemudahan Teknis Saja ✕' vs 'Sudut Pandang Pelanggan ✓'):
=========================================================================== */
{
  const B = 150.0;
  const s = createStage('th04_not_just_ideal_on_paper_but_realistic', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'circular_strategy_amphitheater', ['← RUANG 09 · EVALUASI', '→ RUANG 11 · UJI DAMPAK']);

  // LEFT ZONE ('x = 535, y = 435'): Mechanical Gear & Paper Plane Disc ("Kemudahan Teknis Saja ✕")
  const leftSketchG = G({ transform: 'translate(535, 435)' }, env.hero);
  const sketchOrbPos = G({ transform: 'translate(0, -55)' }, leftSketchG);
  const sketchOrbRev = REV(sketchOrbPos, B + 1.85, -14, 0);
  CI(0, 0, 84, '#FFFFFF', sketchOrbRev, {
    filter: 'url(#cardShadow)', 'data-self-tf': '1'
  });
  CI(0, 0, 70, '#EFF7FB', sketchOrbRev);
  const paperPlaneG = G({ transform: 'translate(0, -5)', 'data-self-tf': '1' }, sketchOrbRev);
  PA('M -56 14 L 56 -24 L -12 34 L -22 8 Z', '#2796A3', paperPlaneG);
  PA('M -56 14 L 56 -24 L -22 8 Z', '#5CE1E6', paperPlaneG);
  PA('M -22 8 L -12 34 L 8 16 Z', '#1B6E7A', paperPlaneG);
  drawAnimCross(sketchOrbRev, 66, -65, B + 3.65, 17, WHITE, CORAL_ALERT);

  drawEditorialRibbon(leftSketchG, 0, 88, 340, 62, '', 'Kemudahan Teknis Saja', 'Bukan Pertimbangan Tunggal', CORAL_ALERT, B + 2.15, false);

  // Solid Golden Transition Bridge ('x = 655 -> 1195')
  const bridgeLine = PA('M 655 380 C 850 275, 1020 275, 1195 380', 'none', env.hero, {
    stroke: GOLD_ACCENT, 'stroke-width': 5.0, 'stroke-linecap': 'round',
    pathLength: '1', 'stroke-dasharray': '1', 'stroke-dashoffset': '1'
  });
  const bridgeDot = CI(655, 380, 7.5, GOLD_ACCENT, env.hero, { opacity: '0' });

  // RIGHT ZONE ('x = 1315, y = 445'): 2.5D Customer Perspective Pedestal + Animated Customer Experience Scene ("Sudut Pandang Pelanggan ✓", 0% overlap with Nadia!)
  const launchOrb = drawPedestalOrbitalStation(env.hero, 1315, 445, 84, MINT_OK, '', 'Sudut Pandang Pelanggan', 'Pertimbangan Utama Evaluasi', B + 5.45, true, 'check');
  drawUseCaseSceneInCircle(launchOrb, 'b09_tested_solution', 84, B, B + 5.45);

  // Nadia operates the customer experience console on the far right ('x = 1715') while Raka walks from 'x = 280 -> 900'!
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 1715, 798, 0.78, 'nadia', -1, { monCol: MINT_OK });
  const raka = mkInsightChar(env.hero, 280, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const speaking = lt >= 0.30 && lt <= 12.10;

    const floatY = -5 + Math.sin(t * 2.8) * 7;
    const floatR = Math.sin(t * 2.1) * 4;
    paperPlaneG.setAttribute('transform', 'translate(0,' + floatY.toFixed(1) + ') rotate(' + floatR.toFixed(1) + ')');

    const brU = easeOutCubic(clamp01((lt - 4.80) / 1.10));
    bridgeLine.setAttribute('stroke-dashoffset', (1 - brU).toFixed(3));
    bridgeLine.setAttribute('opacity', (brU <= 0.01 ? 0 : 1).toFixed(2));
    if (lt >= 4.85) {
      const du = (lt - 4.85) % 1.6 / 1.6;
      const bx = (1 - du) * (1 - du) * 655 + 2 * (1 - du) * du * 925 + du * du * 1195;
      const by = (1 - du) * (1 - du) * 380 + 2 * (1 - du) * du * 295 + du * du * 380;
      bridgeDot.setAttribute('cx', bx.toFixed(1));
      bridgeDot.setAttribute('cy', by.toFixed(1));
      bridgeDot.setAttribute('opacity', (Math.sin(du * Math.PI) * 0.92).toFixed(3));
    } else {
      bridgeDot.setAttribute('opacity', '0');
    }

    animateOfficeTourRaka(raka, t, B, {
      walks: [
        { t0: B + 4.85, t1: B + 6.85, x0: 280, x1: 900, y0: 798, y1: 798 }
      ],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.15, dur: 0.80, pose: 'pointRight' },
        { t: B + 3.80, dur: 0.80, pose: 'ponderChin' },
        { t: B + 6.85, dur: 0.80, pose: 'presentRight' },
        { t: B + 8.80, dur: 0.85, pose: 'confidentChest' }
      ]
    }, speaking);

    animateLeadPresenter(nadiaDesk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
      { t: B + 5.45, dur: 0.85, pose: 'presentLeft' },
      { t: B + 7.60, dur: 0.85, pose: 'nodApproveSeated' }
    ], false);
  });
}

/* ============================================================================
   BLOK 12 · B08 (Slot 11: 165.0..180.0s | Video 01:27.54 – 01:37.68 · dur = 10.14s)
   VO: "Sebuah opsi yang murah dan cepat diterapkan tetap perlu dinilai dulu bagaimana pengaruhnya
        terhadap pengalaman pelanggan setelah diterapkan, sebelum benar-benar diajukan."
   CHARACTER ACTIVITY & CUSTOMER IMPACT STORY SCENE ('Raka Left x = 240', '3 Story Stations x = 590 / 960 / 1330', 'Pelanggan Kak Sari Right x = 1680'):
=========================================================================== */
{
  const B = 165.0;
  const s = createStage('b08_identified_gap_details_inventory', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'customer_experience_glass_pavilion', ['← RUANG 10 · SUDUT PANDANG', '→ RUANG 12 · RANTAI SOLUSI']);

  const raka = mkInsightChar(env.hero, 240, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const customerChar = mkInsightChar(env.hero, 1680, 798, 0.88, 'customer_f', -1, { withTablet: false, withPhone: false });

  // Connecting Flow Line across the 3 Customer Impact Story Stations ('x = 590 -> 960 -> 1330, y = 435')
  addOfficeMetaphorContour(env.hero, 'M 590 435 L 960 435 L 1330 435', '#2796A3', B + 1.15, 1.35, 4.8);

  // Station 1 ('x = 590, y = 435', 'B + 0.45s'): 1. Opsi Murah & Cepat
  const stCheap = drawPedestalOrbitalStation(env.hero, 590, 435, 86, GOLD_ACCENT, '', '1. Opsi Murah & Cepat', 'Kandidat Solusi Awal', B + 0.45, false, null);
  drawUseCaseSceneInCircle(stCheap, 'th06_feasibility_test', 86, B, B + 0.45);

  // Station 2 ('x = 960, y = 435', 'B + 3.25s'): 2. Uji Dampak Pelanggan
  const stCxTest = drawPedestalOrbitalStation(env.hero, 960, 435, 86, '#2796A3', '', '2. Uji Dampak Pelanggan', 'Pengalaman Saat Dipakai', B + 3.25, false, 'check');
  drawUseCaseSceneInCircle(stCxTest, 'b09_tested_solution', 86, B, B + 3.25);

  // Station 3 ('x = 1330, y = 435', 'B + 7.15s'): 3. Layak Diajukan ✓
  const stSubmit = drawPedestalOrbitalStation(env.hero, 1330, 435, 86, MINT_OK, '', '3. Layak Diajukan', 'Terbukti Nyaman & Efektif', B + 7.15, true, 'check');
  drawUseCaseSceneInCircle(stSubmit, 'b11_handover_dispatch', 86, B, B + 7.15);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 3.25, dur: 0.75, pose: 'pointRight' },
        { t: B + 7.15, dur: 0.75, pose: 'presentBoth' }
      ]
    }, false);
    animateLeadPresenter(customerChar, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 3.45, dur: 0.85, pose: 'presentLeft' },
      { t: B + 7.25, dur: 0.85, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   BLOK 13 · B09 (Slot 12: 180.0..195.0s | Video 01:37.68 – 01:47.52 · dur = 9.84s)
   VO: "penetapan skala prioritas, hingga alternatif solusi penutupan kesenjangan beserta rekomendasinya,"
   CHARACTER SCENE LAYOUT G — ASCENDING 3-STEP GALLERY WITH RAKA ON THE RIGHT ('x = 1585 facing LEFT'):
=========================================================================== */
{
  const B = 180.0;
  const s = createStage('b09_priority_to_solution_alternatives_chain', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'customer_experience_glass_pavilion', ['← RUANG 11 · UJI DAMPAK', '→ RUANG 13 · LAPORAN']);

  // Raka stands on the RIGHT ('x = 1585, y = 798, facing = -1' looking left at the ascending 3-step chain!)
  const raka = mkInsightChar(env.hero, 1585, 798, 0.94, 'raka', -1, { withTablet: false, withPhone: false });

  // Sweeping S-Curve Synthesis Track connecting 3 Ascending Pedestal Orbital Stations ('x = 390, 790, 1190' — 400px apart!)
  const goldArc = PA('M 390 430 C 590 430, 590 375, 790 375 C 990 375, 990 320, 1190 320', 'none', env.hero, {
    stroke: GOLD_ACCENT, 'stroke-width': 6.0, 'stroke-linecap': 'round',
    pathLength: '1', 'stroke-dasharray': '1', 'stroke-dashoffset': '1'
  });

  const st1 = drawPedestalOrbitalStation(env.hero, 390, 505, 88, '#2796A3', '', '1. Identifikasi Gap', 'Rincian Masalah CRM', B + 0.35, false, 'check');
  drawUseCaseSceneInCircle(st1, 'b09_gap_inventory', 88, B, B + 0.35);

  const st2 = drawPedestalOrbitalStation(env.hero, 790, 450, 88, GOLD_ACCENT, '', '2. Skala Prioritas', 'Urutan Kepentingan', B + 1.85, false, 'check');
  drawUseCaseSceneInCircle(st2, 'b09_priority_matrix', 88, B, B + 1.85);

  const st3 = drawPedestalOrbitalStation(env.hero, 1190, 395, 88, MINT_OK, '', '3. Solusi & Rekomendasi', 'Opsi Teruji Kelayakan', B + 3.25, true, 'check');
  drawUseCaseSceneInCircle(st3, 'b09_tested_solution', 88, B, B + 3.25);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    goldArc.setAttribute('stroke-dashoffset', (1 - easeOutCubic(clamp01((lt - 0.85) / 3.20))).toFixed(3));

    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 1.55, dur: 0.70, pose: 'pointLeft' },
        { t: B + 3.25, dur: 0.75, pose: 'presentBoth' }
      ]
    }, false);
  });
}

/* ============================================================================
   BLOK 14 · B10 (Slot 13: 195.0..210.0s | Video 01:47.52 – 01:58.55 · dur = 11.03s)
   VO: "pada akhirnya dituangkan dalam satu laporan rekomendasi yang merangkum kesenjangan yang ditemukan,
        prioritasnya, opsi penutupan yang diajukan, serta penilaian kelayakan dan dampaknya."
   CHARACTER ACTIVITY & 4-PILLAR REPORT ASSEMBLY SCENE ('Raka Left x = 225', '4-Quadrant Report Hub Center x = 960', 'Nadia Right x = 1695'):
=========================================================================== */
{
  const B = 195.0;
  const s = createStage('b10_four_pillars_recommendation_report', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'executive_launch_stage', ['← RUANG 12 · RANTAI SOLUSI', '→ RUANG 14 · PENYERAHAN']);

  const raka = mkInsightChar(env.hero, 195, 798, 0.86, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaStand = mkInsightChar(env.hero, 1725, 798, 0.86, 'nadia', -1, { withTablet: false, withPhone: false });

  // Centered Radial 4-Quadrant Blueprint Hub ('cx = 960, cy = 445' — Clean solid animated connectors, 0% overlap with Raka & Nadia!)
  const hubG = G({ transform: 'translate(960, 445)' }, env.hero);
  addOfficeMetaphorContour(hubG, 'M -90 -40 C -150 -100 -180 -150 -215 -150', '#2796A3', B + 3.35, 0.55, 3.8, false);
  addOfficeMetaphorContour(hubG, 'M  90 -40 C  150 -100  180 -150  215 -150', GOLD_ACCENT, B + 5.55, 0.55, 3.8, false);
  addOfficeMetaphorContour(hubG, 'M -90  40 C -150  100 -180  150 -215  150', '#2796A3', B + 6.70, 0.55, 3.8, false);
  addOfficeMetaphorContour(hubG, 'M  90  40 C  150  100  180  150  215  150', MINT_OK, B + 8.65, 0.55, 3.8, false);

  // Central Circular Blueprint Core ('B + 1.45s', 'r = 86', animated report scene inside circle!)
  const coreDoc = drawKineticOrbitalNode(hubG, 0, 0, 86, GOLD_ACCENT, '', 'Laporan Rekomendasi', 'Dokumen Keluaran Inti', B + 1.45, true);
  drawUseCaseSceneInCircle(coreDoc, 'b10_master_report_core', 86, B, B + 1.45);
  drawAnimCheck(coreDoc, 68, -68, B + 2.20, 17, WHITE, MINT_OK);

  // 4 Symmetrical Quadrant Editorial Cards at 'x = ±370, y = ±150' ('w = 310, h = 66' — 90px+ clear of Raka's hand!)
  drawEditorialRibbon(hubG, -370, -150, 310, 66, '01', 'Temuan Gap', 'Diagnosis Masalah', '#2796A3', B + 3.58, false, 'check');
  drawEditorialRibbon(hubG,  370, -150, 310, 66, '02', 'Skala Prioritas', 'Urutan Kepentingan', GOLD_ACCENT, B + 5.82, false, 'check');
  drawEditorialRibbon(hubG, -370,  150, 310, 66, '03', 'Opsi Penutupan', 'Fitur, Integrasi & SOP', '#2796A3', B + 6.94, false, 'check');
  drawEditorialRibbon(hubG,  370,  150, 310, 66, '04', 'Uji Kelayakan', 'Biaya, SDM & Dampak', MINT_OK, B + 8.89, true, 'check');

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 3.55, dur: 0.75, pose: 'pointRight' },
        { t: B + 6.90, dur: 0.75, pose: 'presentRight' }
      ]
    }, false);
    animateLeadPresenter(nadiaStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 5.80, dur: 0.85, pose: 'presentLeft' },
      { t: B + 8.85, dur: 0.85, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   BLOK 15 · TH05 (Slot 14: 210.0..225.0s | Video 01:58.55 – 02:03.51 · dur = 4.96s)
   VO: "Laporan ini disusun dengan tanggung jawab penuh atas simpulan dan rekomendasi yang diajukan,"
   CHARACTER SCENE LAYOUT H — DIRECT REPORT HANDOVER ('Raka Menyerahkan Laporan Rekomendasi CRM kepada Karakter Perempuan Nadia'):
=========================================================================== */
{
  const B = 210.0;
  const s = createStage('th05_full_accountability_for_recommendation', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'executive_launch_stage', ['← RUANG 13 · LAPORAN', '→ RUANG 15 · PENYERAHAN']);

  // Raka ('x = 640 -> 768, facing = 1') walks forward and hands over the Master Recommendation Report directly to Nadia ('x = 1152, facing = -1')!
  const raka = mkInsightChar(env.hero, 640, 798, 0.95, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaStand = mkInsightChar(env.hero, 1152, 798, 0.92, 'nadia', -1, { withTablet: false, withPhone: false });

  // Bring Raka's Rarm and Nadia's Larm in front of their outfits (before head.el) so both characters' arms extend cleanly into the handover!
  if (raka.torso && raka.torso.el && raka.head && raka.head.el && raka.Rarm && raka.Rarm.el) {
    raka.torso.el.insertBefore(raka.Rarm.el, raka.head.el);
  }
  if (nadiaStand.torso && nadiaStand.torso.el && nadiaStand.head && nadiaStand.head.el && nadiaStand.Larm && nadiaStand.Larm.el) {
    nadiaStand.torso.el.insertBefore(nadiaStand.Larm.el, nadiaStand.head.el);
  }
  if (raka.Rhand && raka.Rhand.el) {
    raka.Rhand.el.setAttribute('opacity', '0');
  }

  // Top Context Editorial Card ('x = 960, y = 230' — 100% clear above Raka, Nadia & Report Handover!)
  drawEditorialRibbon(env.hero, 960, 230, 490, 66, '', 'Tanggung Jawab Penuh', 'Simpulan & Rekomendasi Teruji Diserahkan', GOLD_ACCENT, B + 0.35, true, 'check');

  // Physical Executive Recommendation Report Binder ('reportHandoverG' — Layered ABOVE both characters' arms/palms per Rule 6!)
  const reportHandoverG = G({ transform: 'translate(835, 536)', 'data-self-tf': '1' }, env.hero);
  const binderCardG = G({ 'data-self-tf': '1' }, reportHandoverG);

  // Soft elevation shadow & Navy-Teal Hardcover Portfolio ('132 x 164', centered at '0, 0')
  R(-66, -78, 132, 164, 'rgba(10, 22, 54, 0.22)', 14, binderCardG, { transform: 'translate(4, 7)' });
  R(-66, -82, 132, 164, '#12244E', 14, binderCardG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  R(-66, -82, 20, 164, '#2796A3', 10, binderCardG);
  // Crisp White Inner Report Document Sheet ('98 x 142')
  R(-42, -71, 98, 142, '#FFFFFF', 9, binderCardG);
  R(-34, -61, 82, 18, '#2796A3', 5, binderCardG);
  TX(7, -48, 'LAPORAN CRM', 9.5, WHITE, binderCardG, { weight: 600, 'letter-spacing': '0.05em' });
  // 4 Structured Summary Rows inside Report Sheet (Gap, Prioritas, Opsi, Kelayakan)
  R(-34, -34, 54, 6.5, '#152754', 3, binderCardG);
  R(-34, -22, 76, 5.5, '#7E99B4', 2.5, binderCardG);
  R(-34, -10, 68, 5.5, '#2796A3', 2.5, binderCardG);
  R(-34,   2, 74, 5.5, MINT_OK,   2.5, binderCardG);
  // Mini Analytical Bar Chart & Golden Accountability Seal on Lower Page
  R(-32,  32, 11, 18, '#2796A3', 2.5, binderCardG);
  R(-17,  24, 11, 26, GOLD_ACCENT, 2.5, binderCardG);
  R( -2,  16, 11, 34, MINT_OK, 2.5, binderCardG);
  CI(30,  34, 15, GOLD_ACCENT, binderCardG);
  CI(30,  34, 10, '#12244E', binderCardG);
  PA('M 25 34 L 28.5 37.5 L 35.5 30.5', 'none', binderCardG, { stroke: GOLD_ACCENT, 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

  // Verified Check Badge on Report Corner ('B + 1.85s')
  drawAnimCheck(binderCardG, 58, -74, B + 1.85, 16, WHITE, MINT_OK);

  // Rule 6: Raka's Left-Bezel Wrapping Thumb & Fingertips ('x = -66', on top of the binder bezel!)
  const rakaGripG = G({ 'data-self-tf': '1' }, binderCardG);
  PA('M -72 -6 C -58 -12 -52 -4 -54 10 C -56 18 -66 20 -72 12 Z', '#FDFEFE', rakaGripG, { stroke: '#C6D6E6', 'stroke-width': 1.2 });
  [-28, -17, 20, 30].forEach((fy) => {
    R(-71, fy, 11, 6.5, '#FDFEFE', 3.2, rakaGripG, { stroke: '#C6D6E6', 'stroke-width': 1.1 });
  });

  // Rule 6: Nadia's Right-Bezel Receiving Thumb & Fingertips ('x = +66', on top of the binder bezel as she receives it!)
  const nadiaGripG = G({ opacity: '0', 'data-self-tf': '1' }, binderCardG);
  PA('M 72 -6 C 58 -12 52 -4 54 10 C 56 18 66 20 72 12 Z', '#FDFEFE', nadiaGripG, { stroke: '#C6D6E6', 'stroke-width': 1.2 });
  [-28, -17, 20, 30].forEach((fy) => {
    R(60, fy, 11, 6.5, '#FDFEFE', 3.2, nadiaGripG, { stroke: '#C6D6E6', 'stroke-width': 1.1 });
  });

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const speaking = lt >= 0.15 && lt <= 4.78;

    animateOfficeTourRaka(raka, t, B, {
      walks: [
        { t0: B + 0.08, t1: B + 1.35, x0: 640, x1: 768, y0: 798, y1: 798 }
      ],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.20, dur: 0.70, pose: 'presentRight' },
        { t: B + 2.80, dur: 0.75, pose: 'presentRight' }
      ]
    }, speaking);

    animateLeadPresenter(nadiaStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
      { t: B + 1.25, dur: 0.75, pose: 'presentLeft' },
      { t: B + 2.45, dur: 0.80, pose: 'presentLeft' }
    ], false);

    // Override Raka & Nadia arm kinematics smoothly for direct report handover & reception (Rule 6)!
    const handExtendU = easeInOutCubic(clamp01((lt - 0.10) / 1.25));
    const receiveU = easeInOutCubic(clamp01((lt - 0.85) / 0.85));
    const gentleBob = Math.sin(t * 2.4) * 2.2;

    if (raka.Rarm && raka.Rfore && raka.Rhand && raka.Larm && raka.Lfore) {
      raka.Rarm.r  = lerp(-54, -72, handExtendU) + Math.sin(t * 2.1) * 1.0; raka.Rarm.apply();
      raka.Rfore.r = lerp(-32, -16, handExtendU); raka.Rfore.apply();
      raka.Rhand.r = 0; raka.Rhand.apply();
      raka.Larm.r  = 14;  raka.Larm.apply();
      raka.Lfore.r = -16; raka.Lfore.apply();
    }
    if (nadiaStand.Larm && nadiaStand.Lfore && nadiaStand.Lhand && nadiaStand.Rarm && nadiaStand.Rfore) {
      nadiaStand.Larm.r  = lerp(36, 72, receiveU) - Math.sin(t * 2.1) * 1.0; nadiaStand.Larm.apply();
      nadiaStand.Lfore.r = lerp(28, 16, receiveU); nadiaStand.Lfore.apply();
      nadiaStand.Lhand.r = 0; nadiaStand.Lhand.apply();
      nadiaStand.Rarm.r  = -14; nadiaStand.Rarm.apply();
      nadiaStand.Rfore.r = 16;  nadiaStand.Rfore.apply();
      if (nadiaStand.Lhand.el) {
        nadiaStand.Lhand.el.setAttribute('opacity', (1 - receiveU).toFixed(2));
      }
      // Subtle approving nod from Nadia as she receives the report ('lt >= 1.85s')
      if (lt >= 1.85 && nadiaStand.head) {
        const nodEnv = Math.sin(clamp01((lt - 1.85) / 0.95) * Math.PI * 2) * 2.8;
        nadiaStand.head.r = (nadiaStand.head.r || 0) - nodEnv;
        nadiaStand.head.apply();
      }
    }

    // Move Report Binder smoothly from Raka's walking carry ('x = 835, y = 536') into the central handover ('x = 960, y = 526')!
    const passU = easeInOutCubic(clamp01((lt - 0.08) / 1.45));
    const repX = lerp(835, 960, passU);
    const repY = lerp(536, 526, passU) + gentleBob;
    const repTilt = lerp(-4.5, 0.0, passU);
    reportHandoverG.setAttribute('transform', 'translate(' + repX.toFixed(1) + ',' + repY.toFixed(1) + ') rotate(' + repTilt.toFixed(2) + ')');
    nadiaGripG.setAttribute('opacity', receiveU.toFixed(3));
  });
}

/* ============================================================================
   BLOK 16 · B11 (Slot 15: 225.0..240.0s | Video 02:03.51 – 02:10.27 · dur = 6.76s)
   VO: "siap disampaikan langsung kepada pelanggan atau organisasi sebagai keluaran akhir dari keseluruhan proses analisis."
   CHARACTER SCENE LAYOUT I — EXECUTIVE HANDOVER LOBBY ('Raka Left x = 355' → 'Output Hub x = 760' → 'Stakeholder & Customer on Right'):
=========================================================================== */
{
  const B = 225.0;
  const s = createStage('b11_direct_delivery_to_customer_and_organization', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'executive_launch_stage', ['← RUANG 14 · AKUNTABILITAS', '→ RUANG 16 · AUDITORIUM']);

  const raka = mkInsightChar(env.hero, 355, 798, 0.94, 'raka', 1, { withTablet: false, withPhone: false });
  const orgExecDesk = mkSeatedWorkstationActor(env.hero, 1435, 798, 0.80, 'analyst_m', -1, { monCol: GOLD_ACCENT });
  const custRepDesk = mkSeatedWorkstationActor(env.hero, 1735, 798, 0.80, 'customer_f', -1, { monCol: MINT_OK });

  const handG = G({ transform: 'translate(785, 445)' }, env.hero);
  const outOrb = drawKineticOrbitalNode(handG, -140, 0, 86, GOLD_ACCENT, '', 'Keluaran Akhir', 'Siap Diserahkan', B + 0.25, true);
  drawUseCaseSceneInCircle(outOrb, 'b11_handover_dispatch', 86, B, B + 0.25);
  drawAnimCheck(outOrb, 68, -68, B + 1.05, 16, WHITE, MINT_OK);

  addOfficeMetaphorContour(handG, 'M -40 -20 C 30 -85 60 -85 115 -85 M -40 20 C 30 85 60 85 115 85', '#2796A3', B + 1.45, 1.05, 5.0);
  const delivDot1 = CI(-40, -20, 6.5, GOLD_ACCENT, handG, { opacity: '0' });
  const delivDot2 = CI(-40,  20, 6.5, MINT_OK, handG, { opacity: '0' });

  drawEditorialRibbon(handG, 295, -85, 330, 68, '01', 'Organisasi', 'Keputusan Manajemen', GOLD_ACCENT, B + 1.50, false, 'check');
  drawEditorialRibbon(handG, 295,  85, 330, 68, '02', 'Pelanggan', 'Layanan Lebih Nyaman', MINT_OK, B + 1.85, true, 'check');

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    if (lt >= 1.50) {
      const u1 = ((lt - 1.50) * 0.75) % 1;
      const u2 = ((lt - 1.50) * 0.75 + 0.45) % 1;
      delivDot1.setAttribute('cx', lerp(-40, 115, u1).toFixed(1));
      delivDot1.setAttribute('cy', lerp(-20, -85, easeOutCubic(u1)).toFixed(1));
      delivDot1.setAttribute('opacity', (Math.sin(u1 * Math.PI) * 0.90).toFixed(3));
      delivDot2.setAttribute('cx', lerp(-40, 115, u2).toFixed(1));
      delivDot2.setAttribute('cy', lerp(20, 85, easeOutCubic(u2)).toFixed(1));
      delivDot2.setAttribute('opacity', (Math.sin(u2 * Math.PI) * 0.90).toFixed(3));
    } else {
      delivDot1.setAttribute('opacity', '0');
      delivDot2.setAttribute('opacity', '0');
    }
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.45, dur: 0.75, pose: 'pointRight' },
        { t: B + 3.40, dur: 0.75, pose: 'presentBoth' },
        { t: B + 5.20, dur: 0.75, pose: 'confidentChest' }
      ]
    }, false);

    animateLeadPresenter(orgExecDesk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
      { t: B + 1.60, dur: 0.85, pose: 'presentLeft' },
      { t: B + 3.90, dur: 0.85, pose: 'nodApproveSeated' }
    ], false);
    animateLeadPresenter(custRepDesk.ch, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'inspectMonitorSeated' },
      { t: B + 1.80, dur: 0.85, pose: 'presentLeft' },
      { t: B + 4.10, dur: 0.85, pose: 'nodApproveSeated' }
    ], false);
  });
}

/* ============================================================================
   BLOK 17 · TH06 (Slot 16: 240.0..255.0s | Video 02:10.27 – 02:23.50 · dur = 13.23s)
   VO: "Rekomendasi penutupan kesenjangan yang baik menerjemahkan temuan menjadi opsi konkret,
        dinilai kelayakannya dari sisi biaya, kesiapan, dan dampak terhadap pelanggan,
        lalu dirangkum dalam laporan yang siap ditindaklanjuti."
   CHARACTER ACTIVITY & 3-PILLAR EXECUTIVE SYNTHESIS SCENE ('Raka Left x = 225', '3 Pedestals x = 590 / 960 / 1330', 'Nadia Right x = 1695'):
=========================================================================== */
{
  const B = 240.0;
  const s = createStage('th06_closing_recommendation_synthesis', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'executive_launch_stage', ['← RUANG 15 · PENYERAHAN', '→ PLAZA TIM CRM']);

  const raka = mkInsightChar(env.hero, 225, 798, 0.90, 'raka', 1, { withTablet: false, withPhone: false });
  const nadiaStand = mkInsightChar(env.hero, 1695, 798, 0.88, 'nadia', -1, { withTablet: false, withPhone: false });

  // Connecting Flow Line across the 3 Grand Pillar Stations ('x = 590 -> 960 -> 1330, y = 435')
  addOfficeMetaphorContour(env.hero, 'M 590 435 L 960 435 L 1330 435', '#2796A3', B + 2.50, 1.40, 5.0);

  // Pillar 1 ('x = 590, y = 435', 'B + 2.37s'): Opsi Tindakan Konkret — Animated Use-Case Scene
  const s1 = drawPedestalOrbitalStation(env.hero, 590, 435, 92, '#2796A3', '', '1. Opsi Konkret', 'Terjemahan Temuan Gap', B + 2.37, false, 'check');
  drawUseCaseSceneInCircle(s1, 'th06_concrete_options', 92, B, B + 2.37);

  // Pillar 2 ('x = 960, y = 435', 'B + 5.39s'): Uji Kelayakan 3 Dimensi — Animated Use-Case Scene
  const s2 = drawPedestalOrbitalStation(env.hero, 960, 435, 92, GOLD_ACCENT, '', '2. Uji Kelayakan', 'Biaya, Kesiapan & Dampak CX', B + 5.39, false, 'check');
  drawUseCaseSceneInCircle(s2, 'th06_feasibility_test', 92, B, B + 5.39);

  // Pillar 3 ('x = 1330, y = 435', 'B + 10.02s'): Laporan Rekomendasi Akhir — Animated Use-Case Scene
  const s3 = drawPedestalOrbitalStation(env.hero, 1330, 435, 92, MINT_OK, '', '3. Laporan Akhir', 'Siap Ditindaklanjuti', B + 10.02, true, 'check');
  drawUseCaseSceneInCircle(s3, 'th06_final_report', 92, B, B + 10.02);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const speaking = lt >= 0.20 && lt <= 12.80;
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.37, dur: 0.75, pose: 'pointRight' },
        { t: B + 5.39, dur: 0.75, pose: 'presentRight' },
        { t: B + 10.02, dur: 0.75, pose: 'presentBoth' }
      ]
    }, speaking);
    animateLeadPresenter(nadiaStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 5.45, dur: 0.85, pose: 'presentLeft' },
      { t: B + 10.10, dur: 0.85, pose: 'confident' }
    ], false);
  });
}

/* ============================================================================
   BLOK 18 · TH07 (Slot 17: 255.0..270.0s | Video 02:23.50 – 02:28.60 · dur = 5.10s)
   VO: "Sampai jumpa di video lainnya."
   CHARACTER SCENE LAYOUT J — STANDING 3-CHARACTER TEAM FINALE PLAZA ('Nadia Left x = 620', 'Raka Center x = 960', 'Agen CS Right x = 1300'):
============================================================================ */
{
  const B = 255.0;
  const s = createStage('th07_command_finale_outro', B, B + 14.95, 'light');
  const env = buildRealWorldWorkspace(s, 'executive_launch_stage', ['← RUANG 16 · AUDITORIUM', 'PLAZA TIM CRM ✓']);

  const nadiaStand = mkInsightChar(env.hero, 620, 798, 0.90, 'nadia', 1, { frontGaze: true, withTablet: false, withPhone: false });
  const raka = mkInsightChar(env.hero, 960, 798, 0.98, 'raka', 1, { frontGaze: true, withTablet: false, withPhone: false });
  const csStand = mkInsightChar(env.hero, 1300, 798, 0.90, 'cs_agent', -1, { frontGaze: true, withTablet: false, withPhone: false });

  // Clean Solid Sign-Off Pill ('Sampai Jumpa!' ONLY — Solid fill, zero subtitle, zero checkmark, zero bullet dot, zero stroke!)
  const signOffWrap = G({ transform: 'translate(960, 238)' }, env.hero);
  const signOffRev = REV(signOffWrap, B + 0.35, 0, 12);
  const signOffFloat = G({ 'data-self-tf': '1' }, signOffRev);
  R(-132, -28, 264, 56, '#122044', 14, signOffFloat, { filter: 'url(#cardShadow)' });
  TX(0, 7, 'Sampai Jumpa!', 21.5, WHITE, signOffFloat, { weight: 600, 'letter-spacing': '0.036em' });
  drawFlatStarSparkle(env.hero, 480, 280, 14, GOLD_ACCENT, 0.2);
  drawFlatStarSparkle(env.hero, 1440, 260, 12, '#2796A3', 1.4);

  ANIM((t) => {
    if (t < B - 1.0 || t > B + 15.95) return;
    const lt = t - B;
    const speaking = lt >= 0.05 && lt <= 1.80;
    const sBob = (Math.sin(t * 2.2) * 2.2).toFixed(2);
    signOffFloat.setAttribute('transform', 'translate(0,' + sBob + ')');
    animateOfficeTourRaka(raka, t, B, {
      walks: [],
      poses: [
        { t: B + 0.00, dur: 0.00, pose: 'calmFront' },
        { t: B + 0.55, dur: 0.75, pose: 'wave' }
      ]
    }, speaking);

    animateLeadPresenter(nadiaStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 0.65, dur: 0.85, pose: 'wave' }
    ], false);
    animateLeadPresenter(csStand, t, B, [
      { t: B + 0.00, dur: 0.00, pose: 'calm' },
      { t: B + 0.75, dur: 0.85, pose: 'wave' }
    ], false);
  });
}

/* ============================================================================
   VARIED STORYLINE CAMERA CHOREOGRAPHY ('KEYS[st.id]' + 'camNull')
   - Setiap scene memiliki titik fokus & gerakan kamera yang berbeda sesuai layout:
     Wide Corridor Track, Right-Inspector Pan, Close-Up Hero Push-In, Full-Focus
     Blueprint/Matrix Scans, Split-Screen Reveal, dan Centered Radial Pull-Back.
============================================================================ */
const KEYS = {
  // 01: Left-to-Center Corridor Walk -> Smooth Wide Reveal -> Outgoing Pan Right
  th01_gap_and_priority_not_enough: [
    { t: 0.00,  cx: 750,  cy: 495, z: 1.10 },
    { t: 2.80,  cx: 885,  cy: 492, z: 1.04 },
    { t: 5.60,  cx: 960,  cy: 495, z: 1.00 },
    { t: 7.20,  cx: 960,  cy: 495, z: 1.00 },
    { t: 9.20,  cx: 1035, cy: 495, z: 1.06 }
  ],
  // 02: Flipped Right-Side Inspector -> Left-to-Center Track -> Outgoing Push
  b01_findings_without_options_zero_value: [
    { t: 15.00, cx: 875,  cy: 495, z: 1.08 },
    { t: 17.80, cx: 960,  cy: 495, z: 1.00 },
    { t: 20.10, cx: 960,  cy: 495, z: 1.00 },
    { t: 22.00, cx: 1010, cy: 490, z: 1.06 }
  ],
  // 03: Medium Close-Up Hero & Strategy Compass -> Pull-Back -> Outgoing Push to Compass
  th02_actionable_recommendation_compass: [
    { t: 30.00, cx: 910,  cy: 485, z: 1.09 },
    { t: 32.50, cx: 960,  cy: 490, z: 1.00 },
    { t: 34.00, cx: 960,  cy: 490, z: 1.00 },
    { t: 35.80, cx: 960,  cy: 485, z: 1.06 }
  ],
  // 04: Full-Focus Infographic 1 (Blueprint Translation) -> Left-to-Right Scan -> Outgoing Glide
  b02_translate_prioritized_gap_to_options: [
    { t: 45.00, cx: 850,  cy: 505, z: 1.08 },
    { t: 48.20, cx: 960,  cy: 505, z: 1.00 },
    { t: 51.60, cx: 960,  cy: 505, z: 1.00 },
    { t: 53.60, cx: 1020, cy: 505, z: 1.05 }
  ],
  // 05: Full-Focus Infographic 2 (Dual-Module Architecture) -> Left Module to Right Hub Track
  b03_feature_upgrade_and_system_integration: [
    { t: 60.00, cx: 840,  cy: 505, z: 1.08 },
    { t: 64.50, cx: 960,  cy: 505, z: 1.00 },
    { t: 69.80, cx: 960,  cy: 505, z: 1.00 },
    { t: 72.40, cx: 1020, cy: 505, z: 1.05 }
  ],
  // 06: 3-Character Workshop -> Right-to-Center Track -> Outgoing Glide Left
  b04_workflow_adjustment_and_user_training: [
    { t: 75.00, cx: 1030, cy: 495, z: 1.08 },
    { t: 77.60, cx: 960,  cy: 495, z: 1.00 },
    { t: 79.30, cx: 960,  cy: 495, z: 1.00 },
    { t: 81.10, cx: 905,  cy: 495, z: 1.06 }
  ],
  // 07: Full-Focus Infographic 3 (IT Architecture Warning) -> Left-to-Center Track -> Outgoing Push
  b05_customization_maintenance_complexity_risk: [
    { t: 90.00, cx: 860,  cy: 500, z: 1.08 },
    { t: 93.20, cx: 960,  cy: 500, z: 1.00 },
    { t: 95.60, cx: 960,  cy: 500, z: 1.00 },
    { t: 97.50, cx: 1015, cy: 500, z: 1.05 }
  ],
  // 08: Full-Focus Infographic 4 (50/50 Split Comparison) -> Left SOP Zone to Full Arena
  b06_proportional_workflow_vs_customization_split: [
    { t: 105.0, cx: 835,  cy: 510, z: 1.08 },
    { t: 109.8, cx: 960,  cy: 510, z: 1.00 },
    { t: 115.6, cx: 960,  cy: 510, z: 1.00 },
    { t: 117.8, cx: 1015, cy: 505, z: 1.05 }
  ],
  // 09: Over-The-Shoulder Boardroom -> Pull-Back Over Audience Shoulders -> Outgoing Push to Easel
  th03_feasibility_assessment_gate_ots: [
    { t: 120.0, cx: 905,  cy: 485, z: 1.08 },
    { t: 123.5, cx: 960,  cy: 495, z: 1.00 },
    { t: 125.6, cx: 960,  cy: 495, z: 1.00 },
    { t: 127.6, cx: 895,  cy: 490, z: 1.05 }
  ],
  // 10: Full-Focus Infographic 5 (3-Column Feasibility Matrix) -> Column 1-2-3 Scan
  b07_three_feasibility_dimensions_scale: [
    { t: 135.0, cx: 840,  cy: 500, z: 1.08 },
    { t: 140.2, cx: 960,  cy: 500, z: 1.00 },
    { t: 145.6, cx: 960,  cy: 500, z: 1.00 },
    { t: 147.8, cx: 1015, cy: 500, z: 1.05 }
  ],
  // 11: Cross-Stage Bridge Walk -> Tracks Raka Walking from Left Theory to Right Launchpad
  th04_not_just_ideal_on_paper_but_realistic: [
    { t: 150.0, cx: 825,  cy: 495, z: 1.09 },
    { t: 155.5, cx: 960,  cy: 495, z: 1.00 },
    { t: 160.4, cx: 960,  cy: 495, z: 1.00 },
    { t: 162.6, cx: 1020, cy: 490, z: 1.05 }
  ],
  // 12: Full-Focus Infographic 6 (Radar Scanner & 3 Breakdown Cards) -> Left Radar to Full Inventory
  b08_identified_gap_details_inventory: [
    { t: 165.0, cx: 845,  cy: 500, z: 1.08 },
    { t: 169.4, cx: 960,  cy: 500, z: 1.00 },
    { t: 175.0, cx: 960,  cy: 500, z: 1.00 },
    { t: 177.2, cx: 1015, cy: 500, z: 1.05 }
  ],
  // 13: Ascending 3-Step Gallery with Raka on Right -> Horizontal Track Across 3 Pillars
  b09_priority_to_solution_alternatives_chain: [
    { t: 180.0, cx: 840,  cy: 490, z: 1.08 },
    { t: 184.8, cx: 960,  cy: 490, z: 1.00 },
    { t: 189.8, cx: 960,  cy: 490, z: 1.00 },
    { t: 192.0, cx: 1015, cy: 490, z: 1.05 }
  ],
  // 14: Full-Focus Infographic 7 (Centered 4-Quadrant Master Report) -> Dolly-Out Reveal
  b10_four_pillars_recommendation_report: [
    { t: 195.0, cx: 960,  cy: 515, z: 1.09 },
    { t: 200.5, cx: 960,  cy: 515, z: 1.00 },
    { t: 206.6, cx: 960,  cy: 515, z: 1.00 },
    { t: 208.8, cx: 960,  cy: 510, z: 1.05 }
  ],
  // 15: Symmetrical Center-Podium Duo (Raka + Shield + Nadia) -> Pull-Back Reveal -> Outgoing Pan
  th05_full_accountability_for_recommendation: [
    { t: 210.0, cx: 960,  cy: 485, z: 1.08 },
    { t: 213.0, cx: 960,  cy: 495, z: 1.00 },
    { t: 215.4, cx: 960,  cy: 495, z: 1.00 },
    { t: 217.5, cx: 910,  cy: 495, z: 1.05 }
  ],
  // 16: Executive Handover -> Left-to-Center Delivery Track -> Outgoing Push
  b11_direct_delivery_to_customer_and_organization: [
    { t: 225.0, cx: 865,  cy: 495, z: 1.08 },
    { t: 228.5, cx: 960,  cy: 495, z: 1.00 },
    { t: 230.6, cx: 960,  cy: 495, z: 1.00 },
    { t: 232.6, cx: 1015, cy: 495, z: 1.05 }
  ],
  // 17: Full-Focus Infographic 8 (Grand 3-Pillar Executive Summary Board) -> Pillar 1-2-3 Scan
  th06_closing_recommendation_synthesis: [
    { t: 240.0, cx: 840,  cy: 500, z: 1.08 },
    { t: 246.2, cx: 960,  cy: 500, z: 1.00 },
    { t: 252.2, cx: 960,  cy: 500, z: 1.00 },
    { t: 254.4, cx: 960,  cy: 495, z: 1.05 }
  ],
  // 18: Standing 3-Character Plaza Finale -> Smooth Pull-Back to Full Team Wave
  th07_command_finale_outro: [
    { t: 255.0, cx: 960,  cy: 490, z: 1.08 },
    { t: 257.8, cx: 960,  cy: 495, z: 1.00 },
    { t: 269.9, cx: 960,  cy: 495, z: 1.00 }
  ]
};

const camNull = {
  x: 960, y: 500, z: 1.00,
  evalAt(kfs, t) {
    if (!kfs || !kfs.length) return { cx: 960, cy: 500, z: 1.00 };
    if (t <= kfs[0].t) return kfs[0];
    if (t >= kfs[kfs.length - 1].t) return kfs[kfs.length - 1];
    for (let i = 0; i < kfs.length - 1; i++) {
      const a = kfs[i], b = kfs[i + 1];
      if (t >= a.t && t <= b.t) {
        const dur = Math.max(0.0001, b.t - a.t);
        const u = easeInOutCubic(clamp01((t - a.t) / dur));
        return {
          cx: lerp(a.cx, b.cx, u),
          cy: lerp(a.cy, b.cy, u),
          z:  lerp(a.z,  b.z,  u)
        };
      }
    }
    return kfs[kfs.length - 1];
  }
};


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

// Disable spark burst flashes & dynamic lighting shifts (100% consistent studio lighting & colors)
function revMakeSpark(rv) { rv.sparkTried = true; }
function updateCinematicLighting() {}

// Override revBBox & revApply with 100% Monotonic Skew-Free Uniform Scale (Zero Overshoot Bounce, Zero Off-Center Snap!)
function revBBox(rv) {
  if (rv.bb) return rv.bb;
  if (rv.g && rv.g.querySelector && rv.g.querySelector('clipPath')) {
    rv.bb = { cx: 0, cy: 0, w: 160, h: 160 };
    return rv.bb;
  }
  const parTf = (rv.g && rv.g.parentNode && rv.g.parentNode.getAttribute && rv.g.parentNode.getAttribute('transform')) || '';
  if (parTf.indexOf('translate(') !== -1) {
    rv.bb = { cx: 0, cy: 0, w: 200, h: 100 };
    return rv.bb;
  }
  try {
    const b = rv.g.getBBox();
    if (b.width > 0.5 || b.height > 0.5) {
      rv.bb = { cx: b.x + b.width / 2, cy: b.y + b.height / 2, w: b.width, h: b.height };
    }
  } catch (e) {}
  return rv.bb;
}

function revApply(rv, t) {
  if (!REV_READY) revInit();
  const t0e = rv.t0 + (rv.stag || 0);
  const dur = 0.50;
  const w = (t - t0e) / dur;
  const outU = rv.t1 !== undefined ? clamp01((t - rv.t1) / 0.4) : 0;
  if (w <= 0 || outU >= 1) {
    rv.g.setAttribute('opacity', '0');
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    return;
  }
  const op = easeOutCubic(clamp01(w / 0.36)) * (1 - outU);
  rv.g.setAttribute('opacity', op.toFixed(3));
  if (w >= 1.0 && outU === 0) {
    if (rv.g.hasAttribute('transform')) rv.g.removeAttribute('transform');
    return;
  }
  if (!rv.bb) revBBox(rv);
  const p = easeOutCubic(clamp01(w));
  const tx = rv.dx * (1 - p);
  const ty = rv.dy * (1 - p);
  const U = (0.95 + 0.05 * p) * (1 - 0.03 * sineIO(outU));
  const cx = rv.bb ? rv.bb.cx : 0, cy = rv.bb ? rv.bb.cy : 0;
  if (Math.abs(cx) < 0.1 && Math.abs(cy) < 0.1) {
    rv.g.setAttribute(
      'transform',
      'translate(' + tx.toFixed(2) + ',' + ty.toFixed(2) + ') scale(' + U.toFixed(4) + ')'
    );
  } else {
    rv.g.setAttribute(
      'transform',
      'translate(' + tx.toFixed(2) + ',' + ty.toFixed(2) + ') translate(' + cx.toFixed(1) + ',' + cy.toFixed(1) + ') scale(' + U.toFixed(4) + ') translate(' + (-cx).toFixed(1) + ',' + (-cy).toFixed(1) + ')'
    );
  }
}

function camAtKf(kf, t) {
  if (!kf || !kf.length) return { cx: 960, cy: 540, z: 1.0 };
  if (t <= kf[0].t) return kf[0];
  if (t >= kf[kf.length - 1].t) return kf[kf.length - 1];
  for (let i = 0; i < kf.length - 1; i++) {
    const a = kf[i], b = kf[i + 1];
    if (t >= a.t && t <= b.t) {
      const u = easeInOutCubic((t - a.t) / Math.max(0.0001, b.t - a.t));
      return {
        cx: lerp(a.cx, b.cx, u),
        cy: lerp(a.cy, b.cy, u),
        z:  lerp(a.z,  b.z,  u)
      };
    }
  }
  return kf[kf.length - 1];
}

const dofFarBlurEl   = document.querySelector('#dofFar feGaussianBlur');
const dofMidBlurEl   = document.querySelector('#dofMid feGaussianBlur');
const dofHeroBlurEl  = document.querySelector('#dofHero feGaussianBlur');
const dofBokehBlurEl = document.querySelector('#dofBokeh feGaussianBlur');
const whipBlurNodeEl = document.getElementById('whipBlurNode');

// Create Per-Stage Isolated Constant sRGB DoF Filters so prevStage and curStage NEVER collide or re-rasterize blur radius!
const masterDefsEl = document.getElementById('masterDefs');
STAGES.forEach((st, idx) => {
  if (masterDefsEl) {
    const mkStageBlurFilter = (prefix, initStd) => {
      const fid = prefix + '_st' + idx;
      const fEl = N('filter', {
        id: fid,
        x: '-45%',
        y: '-45%',
        width: '190%',
        height: '190%',
        'color-interpolation-filters': 'sRGB'
      }, masterDefsEl);
      const bEl = N('feGaussianBlur', { stdDeviation: String(initStd) }, fEl);
      return { fid, bEl };
    };
    const isInfo = !!st._isInfographicStage;
    const isOts = (st.id === 'th03_feasibility_assessment_gate_ots');
    const fFar = mkStageBlurFilter('dofFar', isInfo ? 0 : 8.2);
    const fMid = mkStageBlurFilter('dofMid', isInfo ? 0 : 5.2);
    const fBok = mkStageBlurFilter('dofBokeh', isInfo ? 0 : (isOts ? 3.4 : 5.6));
    st._blurFarEl = fFar.bEl;
    st._blurMidEl = fMid.bEl;
    st._blurBokehEl = fBok.bEl;
    if (st.bgFar) st.bgFar.setAttribute('filter', 'url(#' + fFar.fid + ')');
    if (st.bgMid) st.bgMid.setAttribute('filter', 'url(#' + fMid.fid + ')');
    if (st.hero) st.hero.removeAttribute('filter');
    if (st.fgBokeh) {
      st.fgBokeh.setAttribute('filter', 'url(#' + fBok.fid + ')');
      st.fgBokeh.setAttribute('opacity', isInfo ? '0' : '0.94');
    }
  }
});

const SLOT_VO_DUR = [7.83, 5.69, 5.62, 5.73, 9.14, 4.99, 5.76, 12.05, 6.33, 12.27, 12.13, 10.14, 9.84, 11.03, 4.96, 6.76, 13.23, 5.10];

// Standar Burn-In Caption / Subtitle CapCut SOGTM (Poppins SemiBold 600, #057A7C 55% Opacity, 30px @ 1080p, H=84px, R=16.8px, PadX=25px, cx=960, cy=934.5, 0-frame cut-to-cut)
const CAPCUT_SOGTM_SUBTITLES = [{"s": 2.03, "e": 3.36, "t": "kesenjangan sudah ditemukan"}, {"s": 3.36, "e": 5.42, "t": "prioritasnya sudah ditentukan"}, {"s": 5.42, "e": 7.64, "t": "tapi analisis saja tidak cukup"}, {"s": 8.0, "e": 9.72, "t": "tanpa opsi tindak lanjut yang konkret"}, {"s": 9.72, "e": 11.43, "t": "semua temuan itu tidak memberikan"}, {"s": 11.43, "e": 13.26, "t": "nilai apa pun bagi organisasi"}, {"s": 13.78, "e": 15.15, "t": "bagaimana merumuskan rekomendasi yang"}, {"s": 15.15, "e": 16.82, "t": "benar-benar bisa dijalankan?"}, {"s": 17.12, "e": 18.82, "t": "itu yang akan kita bahas di video ini"}, {"s": 19.19, "e": 21.14, "t": "kesenjangan yang sudah diprioritaskan"}, {"s": 21.14, "e": 22.74, "t": "perlu diterjemahkan menjadi"}, {"s": 22.74, "e": 24.6, "t": "opsi-opsi konkret untuk menutupnya"}, {"s": 25.1, "e": 26.32, "t": "opsi ini bisa berupa penambahan"}, {"s": 26.32, "e": 28.24, "t": "atau peningkatan fitur pada solusi"}, {"s": 28.24, "e": 29.48, "t": "CRM yang sudah ada"}, {"s": 29.86, "e": 31.55, "t": "integrasi antarsistem agar data bisa"}, {"s": 31.55, "e": 33.78, "t": "mengalir lintas instrumen komunikasi"}, {"s": 34.22, "e": 35.42, "t": "atau penyesuaian proses kerja dan"}, {"s": 35.42, "e": 36.95, "t": "pelatihan pengguna tanpa harus"}, {"s": 36.95, "e": 38.74, "t": "mengubah sistem itu sendiri"}, {"s": 39.12, "e": 41.27, "t": "menutup kesenjangan lewat kustomisasi sistem"}, {"s": 41.27, "e": 43.41, "t": "perlu mempertimbangkan risiko kompleksitas"}, {"s": 43.41, "e": 44.92, "t": "pemeliharaan di masa depan"}, {"s": 45.41, "e": 47.27, "t": "pada banyak kasus, penyesuaian proses kerja"}, {"s": 47.27, "e": 49.09, "t": "atau pelatihan justru menjadi opsi"}, {"s": 49.09, "e": 51.26, "t": "yang lebih proporsional dibandingkan"}, {"s": 51.26, "e": 52.7, "t": "menambah kustomisasi pada sistem"}, {"s": 53.16, "e": 54.16, "t": "terutama untuk kesenjangan yang"}, {"s": 54.16, "e": 56.47, "t": "sifatnya bukan kesenjangan fungsional murni"}, {"s": 57.2, "e": 58.7, "t": "setiap opsi yang sudah disusun"}, {"s": 58.7, "e": 60.62, "t": "perlu dinilai kelayakannya sebelum"}, {"s": 60.62, "e": 62.48, "t": "diajukan sebagai rekomendasi akhir"}, {"s": 63.34, "e": 65.11, "t": "penilaian ini mencakup estimasi biaya"}, {"s": 65.11, "e": 66.75, "t": "dan waktu implementasi"}, {"s": 67.42, "e": 68.3, "t": "kesiapan sumber daya manusia"}, {"s": 68.3, "e": 69.86, "t": "yang akan menjalankannya"}, {"s": 70.31, "e": 72.03, "t": "serta keselarasan opsi tersebut dengan"}, {"s": 72.03, "e": 73.34, "t": "rancangan solusi CRM yang"}, {"s": 73.34, "e": 75.25, "t": "sudah ditetapkan sebelumnya"}, {"s": 75.81, "e": 77.33, "t": "namun, rekomendasi yang baik tidak"}, {"s": 77.33, "e": 79.64, "t": "berhenti pada aspek teknologi semata"}, {"s": 80.59, "e": 82.63, "t": "penilaian dampak juga perlu dilakukan"}, {"s": 82.63, "e": 84.35, "t": "dari sudut pandang pelanggan"}, {"s": 84.35, "e": 85.62, "t": "bukan hanya dari sudut pandang"}, {"s": 85.62, "e": 87.33, "t": "kemudahan teknis penerapannya"}, {"s": 88.01, "e": 89.62, "t": "sebuah opsi yang murah dan cepat diterapkan"}, {"s": 89.62, "e": 91.47, "t": "tetap perlu dinilai dulu bagaimana"}, {"s": 91.47, "e": 93.84, "t": "pengaruhnya terhadap pengalaman pelanggan"}, {"s": 93.84, "e": 95.58, "t": "setelah diterapkan"}, {"s": 95.58, "e": 97.21, "t": "sebelum benar-benar diajukan"}, {"s": 98.08, "e": 99.67, "t": "seluruh proses ini mulai dari"}, {"s": 99.67, "e": 101.83, "t": "identifikasi jenis kesenjangan"}, {"s": 101.83, "e": 104.05, "t": "analisis lintas instrumen komunikasi"}, {"s": 104.05, "e": 105.08, "t": "dan tatap muka"}, {"s": 105.08, "e": 107.27, "t": "hingga penilaian kelayakan opsi"}, {"s": 107.27, "e": 109.13, "t": "pada akhirnya dituangkan dalam satu"}, {"s": 109.13, "e": 110.99, "t": "laporan rekomendasi yang merangkum"}, {"s": 110.99, "e": 113.67, "t": "kesenjangan yang ditemukan, prioritasnya"}, {"s": 113.67, "e": 115.49, "t": "opsi penutupan yang diajukan"}, {"s": 115.49, "e": 118.31, "t": "serta penilaian kelayakan dan dampaknya"}, {"s": 118.6, "e": 119.95, "t": "laporan ini disusun dengan"}, {"s": 119.95, "e": 121.35, "t": "tanggung jawab penuh atas"}, {"s": 121.35, "e": 123.25, "t": "simpulan dan rekomendasi yang diajukan"}, {"s": 124.03, "e": 125.82, "t": "siap disampaikan langsung kepada pelanggan"}, {"s": 125.82, "e": 128.0, "t": "atau organisasi sebagai keluaran akhir"}, {"s": 128.0, "e": 129.89, "t": "dari keseluruhan proses analisis"}, {"s": 130.99, "e": 132.77, "t": "rekomendasi penutupan kesenjangan yang baik"}, {"s": 132.77, "e": 135.05, "t": "menerjemahkan temuan menjadi opsi konkret"}, {"s": 135.65, "e": 137.28, "t": "dinilai kelayakannya dari sisi biaya"}, {"s": 137.28, "e": 139.95, "t": "kesiapan, dan dampak terhadap pelanggan"}, {"s": 140.53, "e": 141.46, "t": "lalu dirangkum dalam laporan"}, {"s": 141.46, "e": 143.17, "t": "yang siap ditindaklanjuti"}, {"s": 143.81, "e": 145.39, "t": "sampai jumpa di video lainnya"}];

const capcutSubEl = document.createElement('div');
capcutSubEl.id = 'capcut-sogtm-subtitle-pill';
Object.assign(capcutSubEl.style, {
  position: 'absolute',
  left: '960px',
  top: '934.5px',
  transform: 'translate(-50%, -50%)',
  height: '71.4px',
  padding: '0 21.25px',
  borderRadius: '14.28px',
  background: 'rgba(5, 122, 124, 0.55)',
  display: 'none',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: "'Poppins', sans-serif",
  fontWeight: '600',
  fontSize: '25.5px',
  lineHeight: '30.6px',
  letterSpacing: '0em',
  fontKerning: 'normal',
  color: '#FFFFFF',
  textShadow: 'none',
  whiteSpace: 'nowrap',
  pointerEvents: 'none',
  zIndex: '9999',
  boxSizing: 'border-box',
  WebkitFontSmoothing: 'subpixel-antialiased'
});
const frameHostEl = document.getElementById('frame') || document.body;
frameHostEl.appendChild(capcutSubEl);

const ENABLE_BURN_IN_CAPTION = false;
function updateCapCutSogtmSubtitle(videoT) {
  if (!ENABLE_BURN_IN_CAPTION) {
    if (capcutSubEl.style.display !== 'none') capcutSubEl.style.display = 'none';
    return;
  }
  let activeTxt = '';
  for (let i = 0; i < CAPCUT_SOGTM_SUBTITLES.length; i++) {
    const c = CAPCUT_SOGTM_SUBTITLES[i];
    if (videoT >= c.s && videoT < c.e) {
      activeTxt = c.t;
      break;
    }
  }
  if (activeTxt) {
    if (capcutSubEl.textContent !== activeTxt) {
      capcutSubEl.textContent = activeTxt;
    }
    if (capcutSubEl.style.display !== 'inline-flex') {
      capcutSubEl.style.display = 'inline-flex';
    }
  } else {
    if (capcutSubEl.style.display !== 'none') {
      capcutSubEl.style.display = 'none';
    }
  }
}

function renderAt(t) {
  t = Math.max(0, Math.min(DUR, t));
  window.__T = t;
  const gk = Math.floor(t * 12);
  if (grainEl) {
    grainEl.style.transform = 'translate(' + ((gk * 37) % 40 - 20) + 'px, ' + ((gk * 61) % 40 - 20) + 'px)';
  }

  const activeSlot = Math.min(STAGES.length - 1, Math.max(0, Math.floor((t + 0.0005) / 15.0)));
  const curStage = STAGES[activeSlot];
  const curLt = Math.max(0, t - curStage.startT);
  const videoT = (SLOT_VSTART[activeSlot] || 0) + curLt;
  updateCapCutSogtmSubtitle(videoT);
  const TRANS_DUR = 0.72;
  const inTrans = activeSlot > 0 && curLt < TRANS_DUR;
  const transU = inTrans ? easeInOutCubic(clamp01(curLt / TRANS_DUR)) : 1.0;
  const prevSlot = activeSlot > 0 ? activeSlot - 1 : 0;
  const prevStageObj = STAGES[prevSlot];
  // 1.00x real-time continuation of previous stage during cross-dissolve (zero speed change or jump!)
  const prevEvalT = prevSlot * 15.0 + (SLOT_VO_DUR[prevSlot] || 8.0) + curLt;

  STAGES.forEach((st, idx) => {
    const isCur  = idx === activeSlot;
    const isPrev = inTrans && idx === activeSlot - 1;
    const visible = isCur || isPrev;
    st.root.style.display = visible ? 'block' : 'none';
    st.root.removeAttribute('transform');
    if (!visible) {
      st.root.removeAttribute('clip-path');
      return;
    }

    const evalT = isPrev ? prevEvalT : t;
    const c = camAtKf(KEYS[st.id], evalT);

    // Pure Smooth Cross-Dissolve (Zero stageScale Jump, Zero camAddX/Y/Z Snap, Zero Alpha Dip!)
    if (inTrans) {
      st.root.setAttribute('clip-path', 'url(#stageViewportClip)');
      st.root.style.opacity = isPrev ? '1.000' : transU.toFixed(3);
    } else {
      st.root.removeAttribute('clip-path');
      st.root.style.opacity = '1.000';
    }

    st.cam.x = c.cx;
    st.cam.y = c.cy;
    st.cam.z = Math.max(0.85, c.z);
    st.cam.ox = 0;
    st.cam.oy = 0;
    st.applyCam();

    if (st.tick) st.tick(evalT);
    if (isCur) {
      updateReactTitlePills(t);
    }
  });

  if (whipBlurNodeEl) {
    whipBlurNodeEl.setAttribute('stdDeviation', '0 0');
  }

  for (const sw of TSWAPS) {
    let txt = sw.list[0][1];
    for (const e of sw.list) { if (t >= e[0]) txt = e[1]; }
    if (sw.el.textContent !== txt) sw.el.textContent = txt;
  }
  for (const ch of ALL_CHARS) {
    if (!ch.customRig) {
      const isPrevCh = inTrans && prevStageObj && ch.place && prevStageObj.root.contains(ch.place);
      evaluateCharAt(ch, isPrevCh ? prevEvalT : t);
    }
  }
  for (const f of ANIMS) {
    if (inTrans && f._stageIdx === prevSlot) f(prevEvalT);
    else f(t);
  }
  for (const rv of REVEALS) {
    const isCurRv  = curStage && curStage.root.contains(rv.g);
    const isPrevRv = inTrans && prevStageObj && prevStageObj.root.contains(rv.g);
    if (!isCurRv && !isPrevRv) continue;
    revApply(rv, isPrevRv ? prevEvalT : t);
  }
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
tl.to(proxy, {
  t: DUR,
  duration: DUR,
  ease: 'none',
  onUpdate() { renderAt(proxy.t); }
}, 0);

window.OPENER = {
  W, H, DURATION: DUR, tl, ready: false,
  seek(t) {
    tl.pause(t, false);
    proxy.t = t;
    renderAt(t);
  },
  seekFrame(t) {
    this.seek(t);
    return new Promise((r) => setTimeout(r, 0));
  }
};
window.seekTo = (t) => { window.OPENER.seek(t); return true; };

document.fonts.ready.then(() => {
  renderAt(0.5);
  window.OPENER.ready = true;
  window.__ready = true;
});
</script>
</body>
</html>`;

fs.writeFileSync(path.join(__dirname, 'master_engine.html'), html, 'utf8');
console.log('Generated master_engine.html (' + html.length + ' bytes)');
