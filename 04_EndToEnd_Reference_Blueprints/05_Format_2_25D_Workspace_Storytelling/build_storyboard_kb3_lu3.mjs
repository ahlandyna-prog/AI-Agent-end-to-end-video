import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIR = __dirname;
const ENGINE_SRC_DIR = path.join(__dirname, '../CRM_Program_Interaksi_LU3');
const ART_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const EXT_DIR = '/Volumes/Crayon_2/CORPU_SOGTM/Bahan Edit_HPL/Prioritas 3/TC-271/Level 3/KB 3/LU 3/Storyboard_Preview';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const snapDir = path.join(DIR, 'snapshots_kb3_lu3');
fs.mkdirSync(snapDir, { recursive: true });
try {
  if (fs.existsSync('/Volumes/Crayon_2')) fs.mkdirSync(EXT_DIR, { recursive: true });
} catch (e) {}

// 1. Extract the SVG Character Rig + Grainy-Gradient Engine from CRM_Program_Interaksi_LU3 (lines 1..3882)
const lu3Master = fs.readFileSync(path.join(ENGINE_SRC_DIR, 'generate_lu3_master.mjs'), 'utf8');
const lu3Lines = lu3Master.split('\n');

const engineHeader = lu3Lines
  .slice(0, 3882)
  .join('\n')
  .replace(
    'Pemanfaatan CRM untuk Program Interaksi Pelanggan — Master Storyboard & Animasi (LU 3 · 17 Scene Metafora Kapal Pesiar)',
    'TC-271 L3 KB3 LU3 — Merumuskan Rekomendasi Penutupan Kesenjangan Fitur CRM'
  )
  .replace('const W = 1920, H = 1080, DUR = 220.0;', 'const W = 1920, H = 1080, DUR = 270.0;')
  .replace('<g id="worldRoot" filter="url(#whipTransitionBlur)"></g>', '<g id="worldRoot"></g>')
  .replace(
    'background: radial-gradient(78% 74% at 50% 50%, transparent 60%, rgba(15, 20, 48, 0.42) 100%);',
    'display: none !important; opacity: 0 !important;'
  )
  .replace(
    `<div id="cinematicLightLayer" style="position:absolute;inset:0;pointer-events:none;z-index:39;mix-blend-mode:screen;opacity:0.65;"></div>\n  <div id="grainyGradientMesh"></div>\n  <div id="grainLayer"></div>\n  <div id="grainFineLayer"></div>\n  <div id="vignetteLayer"></div>`,
    `<div id="cinematicLightLayer" style="display:none!important;opacity:0!important;"></div>\n  <div id="grainyGradientMesh" style="display:none!important;opacity:0!important;"></div>\n  <div id="grainLayer" style="display:none!important;opacity:0!important;"></div>\n  <div id="grainFineLayer" style="display:none!important;opacity:0!important;"></div>\n  <div id="vignetteLayer" style="display:none!important;opacity:0!important;"></div>`
  )
  .replace(
    `const backHalo = EL(x, groundY - 210 * scale, 145 * scale, 165 * scale, 'url(#charBackHalo)', parent);`,
    `const backHalo = EL(x, groundY - 210 * scale, 145 * scale, 165 * scale, 'none', parent, { display: 'none', opacity: 0 });`
  )
  .replace(
    `<feFlood flood-color="#8CF1F4" flood-opacity="0.6" result="rimCol" />`,
    `<feFlood flood-color="#8CF1F4" flood-opacity="0" result="rimCol" />`
  )
  .replace('--bg-deep: #151C3E;', '--bg-deep: #E6F2FA;')
  .replace('background: #0D122A;', 'background: #E6F2FA;')
  .replace(
    `<filter id="dofFar" x="-45%" y="-45%" width="190%" height="190%">`,
    `<filter id="dofFar" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">`
  )
  .replace(
    `<filter id="dofMid" x="-35%" y="-35%" width="170%" height="170%">`,
    `<filter id="dofMid" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB">`
  )
  .replace(
    `<filter id="dofBokeh" x="-45%" y="-45%" width="190%" height="190%">\n        <feGaussianBlur stdDeviation="10.0" />\n      </filter>`,
    `<clipPath id="stageViewportClip"><rect x="0" y="0" width="1920" height="1080" /></clipPath>\n      <filter id="dofQuestionBlur" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB">\n        <feGaussianBlur stdDeviation="4.8" />\n      </filter>\n      <filter id="dofHero" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB">\n        <feGaussianBlur stdDeviation="0" />\n      </filter>\n      <filter id="dofBokeh" x="-45%" y="-45%" width="190%" height="190%" color-interpolation-filters="sRGB">\n        <feGaussianBlur stdDeviation="0" />\n      </filter>`
  )
  .replace(
    `PA('M -200 960 L 300 785 L 1620 785 L 2120 960 L 2120 1180 L -200 1180 Z', 'url(#coolFloorGrad)', bgMid);`,
    `/* 2D Flat Animation: legacy trapezoid floor removed; floorG is separated cleanly */`
  )
  .replace(
    `PA('M -200 960 L 300 785 L 1620 785 L 2120 960 L 2120 1180 L -200 1180 Z', '#171C3A', bgMid);`,
    `/* 2D Flat Animation: legacy dark trapezoid floor removed; floorG is separated cleanly */`
  )
  .replace(
    `<feDropShadow dx="-2" dy="-2" stdDeviation="4.5" flood-color="#5CE1E6" flood-opacity="0.36" />\n        <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#090E24" flood-opacity="0.32" />\n        <feDropShadow dx="0" dy="4" stdDeviation="7" flood-color="#090E24" flood-opacity="0.15" />`,
    `<feDropShadow dx="5" dy="7" stdDeviation="0" flood-color="#0E1838" flood-opacity="0.22" />`
  )
  .replace(
    `<feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#1F2855" flood-opacity="0.22" />\n        <feDropShadow dx="0" dy="5" stdDeviation="9" flood-color="#1F2855" flood-opacity="0.12" />`,
    `<feDropShadow dx="5" dy="7" stdDeviation="0" flood-color="#0E1838" flood-opacity="0.20" />`
  )
  .replace(
    `const TX = (x, y, text, size, fill, p = worldRoot, a = {}) => {\n  const t = N('text', { x: Math.round(x), y: Math.round(y), 'font-size': Math.round(size), fill, 'font-weight': a.weight || 700, 'text-anchor': a.anchor || 'middle', 'font-family': "'Poppins', sans-serif", style: 'transform:translate3d(0,0,0);-webkit-font-smoothing:subpixel-antialiased;text-rendering:optimizeLegibility;', ...a }, p);\n  t.textContent = text;\n  return t;\n};`,
    `const TX = (x, y, text, size, fill, p = worldRoot, a = {}) => {\n  const safeWeight = Math.min(600, a.weight || 600);\n  const safeTrack = a['letter-spacing'] || '0.036em';\n  const rest = Object.assign({}, a); delete rest.weight; delete rest.anchor;\n  const t = N('text', { x: Math.round(x), y: Math.round(y), 'font-size': Math.round(size), fill, 'font-weight': safeWeight, 'letter-spacing': safeTrack, 'text-anchor': a.anchor || 'middle', 'font-family': "'Poppins', sans-serif", style: 'font-kerning:normal;transform:translate3d(0,0,0);-webkit-font-smoothing:subpixel-antialiased;text-rendering:optimizeLegibility;', ...rest }, p);\n  t.textContent = text;\n  return t;\n};`
  )
  .replace(
    `const KEEP_UPPER = new Set(['CRM', 'CSAT', 'NPS', 'WA', 'B2B', 'SLA', 'Q4', 'VP', 'CX', 'UI', '24/7']);`,
    `const KEEP_UPPER = new Set(['CRM', 'CSAT', 'NPS', 'WA', 'B2B', 'SLA', 'Q1', 'Q2', 'Q3', 'Q4', 'VP', 'CX', 'UI', '24/7', 'VOC', 'VoC', 'CS', 'VIP', 'FAQ', 'CTR', 'WIB', 'LU1', 'LU2', 'LU3', 'SOP', 'SDM', 'TP', 'IT']);`
  )
  .replace(
    `function ANIM(fn) { ANIMS.push(fn); }`,
    `function ANIM(fn) { fn._stageIdx = STAGES.length > 0 ? STAGES.length - 1 : -1; ANIMS.push(fn); }`
  )
  .replace(
    `function REV(parent, t0, dx, dy, t1, noSpark) {\n  const g = G({ opacity: 0 }, parent);\n  REVEALS.push({ g, t0, dx: dx || 0, dy: dy === undefined ? 36 : dy, dur: 0.55, t1, noSpark: !!noSpark });\n  return g;\n}`,
    `function REV(parent, t0, dx, dy, t1, noSpark) {\n  let g;\n  if (parent && parent.childNodes && parent.childNodes.length > 0) {\n    g = G({ opacity: 0 });\n    while (parent.firstChild) g.appendChild(parent.firstChild);\n    parent.appendChild(g);\n  } else {\n    g = G({ opacity: 0 }, parent);\n  }\n  REVEALS.push({ g, t0, dx: dx || 0, dy: dy === undefined ? 36 : dy, dur: 0.55, t1, noSpark: !!noSpark });\n  return g;\n}`
  )
  .replace(/[\x08](Crm|Vip|Wa|Csat|Sla|H-3|Whatsapp)[\x08]/g, '\\\\b$1\\\\b')
  .replace(
    `boxShadow: '0 6px 18px rgba(20, 29, 66, 0.22), 0 2px 6px rgba(39, 150, 163, 0.16)',`,
    `boxShadow: '0 3px 10px rgba(20, 29, 66, 0.13)',`
  )
  .replace(
    `letterSpacing: isAllCaps ? '0.06em' : '0.04em',`,
    `letterSpacing: isAllCaps ? '0.068em' : '0.048em',`
  )
  .replace(
    `_measureSpan.style.letterSpacing = isAllCaps ? '0.06em' : '0.04em';`,
    `_measureSpan.style.letterSpacing = isAllCaps ? '0.068em' : '0.048em';`
  )
  .replace(
    `  const isFullBlink = blinkCyc >= 3.51 && blinkCyc <= 3.59;\n  const isHalfBlink = !isFullBlink && ((blinkCyc >= 3.47 && blinkCyc < 3.51) || (blinkCyc > 3.59 && blinkCyc <= 3.63));\n  ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');\n  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');`,
    `  const _canBlink = ch.anim.expr === 'normal';\n  const isFullBlink = _canBlink && blinkCyc >= 3.51 && blinkCyc <= 3.59;\n  const isHalfBlink = _canBlink && !isFullBlink && ((blinkCyc >= 3.47 && blinkCyc < 3.51) || (blinkCyc > 3.59 && blinkCyc <= 3.63));\n  ch.lidG.setAttribute('opacity', isFullBlink ? '1' : '0');\n  if (ch.lidHalfG) ch.lidHalfG.setAttribute('opacity', isHalfBlink ? '1' : '0');`
  )
  .replace(
    `  const rawBoxW = Math.round(smoothTextW + iPadX * 2);\n  const autoBoxWidth = rawBoxW + (rawBoxW % 2);\n\n  return React.createElement(\n    'div',\n    {\n      className: 'react-typewriter-title-pill',\n      'data-typing': isTyping ? 'true' : 'false',\n      style: {\n        display: 'inline-block',`,
    `  const rawBoxW = Math.round(smoothTextW + iPadX * 2);\n  const autoBoxWidth = rawBoxW + (rawBoxW % 2);\n  const pillAppearOp = currentTime < startTime - 0.005 ? 0 : Math.min(1, Math.max(0, (currentTime - (startTime - 0.005)) / 0.11));\n\n  return React.createElement(\n    'div',\n    {\n      className: 'react-typewriter-title-pill',\n      'data-typing': isTyping ? 'true' : 'false',\n      style: {\n        display: 'inline-block',\n        opacity: pillAppearOp.toFixed(3),`
  );

const motionHelpers = lu3Lines.slice(8344, 8481).join('\n');
const voEnvCode = fs.existsSync(path.join(DIR, 'vo_env_data.js'))
  ? fs.readFileSync(path.join(DIR, 'vo_env_data.js'), 'utf8').replace(/`/g, "'")
  : '';
const scenesCode = fs.readFileSync(path.join(DIR, 'scenes_kb3_lu3_recommendation.js'), 'utf8').replace(/`/g, "'");

const engineFooter = `
${motionHelpers}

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
</html>\`;

fs.writeFileSync(path.join(__dirname, 'master_engine.html'), html, 'utf8');
console.log('Generated master_engine.html (' + html.length + ' bytes)');
`;

const genScriptPath = path.join(DIR, '_gen_kb3_lu3_html.mjs');
fs.writeFileSync(genScriptPath, engineHeader + '\n' + voEnvCode + '\n' + scenesCode + '\n' + engineFooter, 'utf8');
execFileSync('node', [genScriptPath], { stdio: 'inherit' });

async function openBrowser(url, w, h) {
  const udd = path.join(DIR, '.chrome_profile_kb3_lu3');
  fs.rmSync(udd, { recursive: true, force: true });
  fs.mkdirSync(udd, { recursive: true });
  const chrome = spawn(
    CHROME,
    [
      '--headless=new',
      '--no-sandbox',
      '--hide-scrollbars',
      '--mute-audio',
      '--allow-file-access-from-files',
      '--window-size=' + w + ',' + h,
      '--user-data-dir=' + udd,
      '--remote-debugging-port=0',
      url
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] }
  );
  const ws0 = await new Promise((res) => {
    let e = '';
    chrome.stderr.on('data', (c) => {
      e += c;
      const m = e.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) res(m[1]);
    });
  });
  const base = ws0.replace('ws://', 'http://').split('/devtools/')[0];
  let pt;
  for (let i = 0; i < 25; i++) {
    const l = await fetch(base + '/json/list').then((r) => r.json());
    pt = l.find((t) => t.type === 'page');
    if (pt) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  const ws = new WebSocket(pt.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r));
  let id = 0;
  const pend = new Map();
  ws.addEventListener('message', (e) => {
    const d = JSON.parse(e.data);
    if (d.id && pend.has(d.id)) {
      pend.get(d.id)(d);
      pend.delete(d.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((res) => {
      const i = ++id;
      pend.set(i, res);
      ws.send(JSON.stringify({ id: i, method, params }));
    });
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: w,
    height: h,
    deviceScaleFactor: 1,
    mobile: false
  });
  await new Promise((r) => setTimeout(r, 1400));
  return {
    send,
    close() {
      try {
        chrome.kill('SIGKILL');
      } catch (e) {}
      try {
        fs.rmSync(udd, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
      } catch (e) {}
    }
  };
}

// 2. Daftar Lengkap 18 Blok Gabungan (Enterprise CRM Studio & Visual Metaphor Architecture — selaras 100% dengan KB 1, KB 2 & KB 3 LU 2)
export const BLOCKS = [
  {
    idx: 1, code: 'TH01', slot: 0, vStart: 0.00, vEnd: 7.83, dur: 7.83,
    tA: 3.60, tB: 6.80,
    type: 'ANALOGI METAFORA · JEMBATAN LAYANAN CRM YANG MASIH TERPUTUS TANPA OPSI SOLUSI',
    envName: 'Sunlit CRM Workspace · Nadia Mengetik & Raka Memaparkan Pilar 1 Gap Ditemukan (✓) + Pilar 2 Prioritas #1 Jelas (✓), namun Jembatan ke Kak Sari Masih Terputus (✕)',
    labelSingkat: 'Analisis Saja · Tidak Cukup',
    camDesc: 'Contextual Horizontal Camera Truck mengikuti Jembatan Layanan dari Pilar Diagnosis ke Celah yang Belum Tersambung (cx: 855 → 970, cy=490 tetap, z: 1.05 → 1.00)',
    vo: 'Kesenjangan sudah ditemukan, prioritasnya sudah ditentukan. Tapi analisis saja tidak cukup.',
    visual: 'Nadia mengetik di workstation dan Raka menunjuk Pilar 1 Temuan Gap (✓) serta Pilar 2 Prioritas #1 (✓), namun bentang jembatan menuju pelanggan (Kak Sari) masih terputus karena analisis saja tidak cukup tanpa opsi solusi (✕).'
  },
  {
    idx: 2, code: 'B01', slot: 1, vStart: 7.83, vEnd: 13.52, dur: 5.69,
    tA: 16.50, tB: 19.80,
    type: 'B-ROLL METAFORA NERACA TIMBANGAN · TUMPUKAN TEMUAN TANPA OPSI = NILAI 0',
    envName: 'Sunlit Modern CRM Workspace · Raka & Nadia Mengetik di Meja Kerja Menunjuk Neraca Timbangan Emas: Kiri Tumpukan Dokumen Temuan Berat vs Kanan Nilai Organisasi = 0 Tanpa Opsi Konkret (✕)',
    labelSingkat: 'Tanpa Opsi · Nilai = 0',
    camDesc: 'Contextual Horizontal Camera Truck dari Raka & Nadia ke Neraca Timbangan Emas (cx: 880 → 970, cy=490 terkunci mendatar, z: 1.05 → 1.00)',
    vo: '— tanpa opsi tindak lanjut yang konkret, semua temuan itu tidak memberikan nilai apa pun bagi organisasi.',
    visual: 'Di ruang kerja CRM yang terang, Raka dan Nadia yang sedang mengetik di workstation menunjuk Neraca Timbangan Emas yang berat sebelah: tumpukan dokumen temuan di piring kiri tidak menghasilkan nilai apa pun ("Nilai = 0" ✕) tanpa opsi tindak lanjut konkret.'
  },
  {
    idx: 3, code: 'TH02', slot: 2, vStart: 13.52, vEnd: 19.14, dur: 5.62,
    tA: 30.80, tB: 34.40,
    type: 'ANALOGI METAFORA · KOMPAS PETUNJUK SOLUSI & 3 PERKAKAS PERBAIKAN CRM YANG BISA DIJALANKAN',
    envName: 'Sunlit CRM Workspace · Nadia Mengetik di Kiri & Raka di Kanan Memandu Kompas Emas Solusi + 3 Perkakas Perbaikan (Opsi Fitur, Uji Kelayakan, Dampak Nyata ✓)',
    labelSingkat: 'Rekomendasi · Bisa Dijalankan',
    camDesc: 'Contextual Camera Truck dari Workstation Nadia ke Kompas Emas & 3 Perkakas Solusi (cx: 885 → 965, cy=490 tetap, z: 1.04 → 1.00)',
    vo: 'Bagaimana merumuskan rekomendasi yang benar-benar bisa dijalankan? Itu yang akan kita bahas di video ini.',
    visual: 'Nadia mengetik di workstation sementara Raka memandu Kompas Emas Penentu Arah dan 3 Perkakas Solusi (Opsi Fitur, Uji Kelayakan, Dampak Nyata) yang mengunci ke target "Rekomendasi Bisa Dijalankan" (✓).'
  },
  {
    idx: 4, code: 'B02', slot: 3, vStart: 19.14, vEnd: 24.87, dur: 5.73,
    tA: 45.75, tB: 49.80,
    type: 'POP-UP BAB 01 + TRANSFORMASI BATU PRIORITAS MENJADI 3 OPSI KONKRET',
    envName: 'Pop-Up Chapter 01 ("Turn Priority Gaps into Concrete Options") → Unblur ke Raka & Nadia Mengetik di Workstation Mengubah Prioritas Gap Menjadi 3 Opsi Konkret (✓)',
    labelSingkat: 'Turn Priority Gaps into Concrete Options',
    camDesc: 'Contextual Camera Truck dari Kartu Prioritas Gap (Kiri) ke 3 Opsi Konkret (Kanan, cx: 875 → 975, cy=490 terkunci mendatar, z: 1.05 → 1.00)',
    vo: 'Kesenjangan yang sudah diprioritaskan perlu diterjemahkan menjadi opsi-opsi konkret untuk menutupnya.',
    visual: 'Dibuka dengan Pop-Up Chapter 01 "Turn Priority Gaps into Concrete Options", lalu Raka dan Nadia menerjemahkan Kartu Prioritas Gap melalui jembatan arah menjadi 3 Opsi Konkret Penutupan Kesenjangan (✓).'
  },
  {
    idx: 5, code: 'B03', slot: 4, vStart: 24.87, vEnd: 34.01, dur: 9.14,
    tA: 63.60, tB: 68.40,
    type: 'B-ROLL METAFORA · DEREK KEPING PUZZLE FITUR CRM & PIPA MANIFOLD INTEGRASI LINTAS INSTRUMEN',
    envName: 'Kiri: Raka Mengarahkan Derek Menurunkan Kepingan Puzzle Fitur CRM (+) · Kanan: Nadia Mengetik & Memutar Katup Pipa Integrasi Lintas Instrumen Komunikasi (✓)',
    labelSingkat: 'Upgrade Fitur · Integrasi Sistem',
    camDesc: '2-Act Contextual Horizontal Camera Truck dari Derek Upgrade Fitur (cx: 855, z: 1.06) ke Pipa Integrasi Lintas Instrumen (cx: 975, cy=490 tetap, z: 1.00)',
    vo: 'Opsi ini bisa berupa penambahan atau peningkatan fitur pada solusi CRM yang sudah ada, integrasi antar-sistem agar data bisa mengalir lintas instrumen komunikasi,',
    visual: 'Di sisi kiri Raka memandu derek presisi memasang keping puzzle peningkatan fitur ke modul CRM (+), lalu kamera bergeser mendatar ke kanan saat Nadia membuka aliran pipa transparan lintas instrumen komunikasi (✓).'
  },
  {
    idx: 6, code: 'B04', slot: 5, vStart: 34.01, vEnd: 39.00, dur: 4.99,
    tA: 76.40, tB: 79.40,
    type: 'B-ROLL METAFORA · PENYESUAIAN ALUR KERJA (SOP) & PELATIHAN PENGGUNA TANPA UBAH SISTEM',
    envName: 'Sunlit Modern CRM Workspace · Raka Memandu Papan Alur Kerja Baru (SOP ✓) & Nadia Mendampingi Pelatihan Agen CS yang Mengetik Live Tanpa Mengubah Sistem Inti (✓)',
    labelSingkat: 'Proses Kerja (SOP) · Pelatihan Tim',
    camDesc: 'Contextual Camera Truck dari Papan Alur Kerja ke Meja Pelatihan Agen CS (cx: 895 → 970, cy=490 tetap, z: 1.04 → 1.00)',
    vo: 'atau penyesuaian proses kerja dan pelatihan pengguna tanpa harus mengubah sistem itu sendiri.',
    visual: 'Tanpa membongkar sistem inti CRM, Raka menyelaraskan Papan Alur Kerja (SOP) dan Nadia mendampingi pelatihan langsung Agen CS yang aktif mengetik di meja kerja (✓).'
  },
  {
    idx: 7, code: 'B05', slot: 6, vStart: 39.00, vEnd: 44.76, dur: 5.76,
    tA: 91.50, tB: 94.80,
    type: 'B-ROLL METAFORA · MENARA RODA GIGI KUSTOMISASI RUMIT & BEBAN PEMELIHARAAN "1 TON"',
    envName: 'CRM Technical Architecture Stage · Raka & Teknisi Mengetik Mengamati Menara Roda Gigi Kustomisasi Rumit + Beban Bola Besi Pemeliharaan "1 TON" di Masa Depan (✕)',
    labelSingkat: 'Risiko Kustomisasi · Beban Pemeliharaan',
    camDesc: 'Contextual Dolly/Truck menuju Menara Roda Gigi Kustomisasi & Beban Pemeliharaan (cx: 920 → 985, cy=490 tetap, z: 1.00 → 1.05)',
    vo: 'Menutup kesenjangan lewat kustomisasi sistem perlu mempertimbangkan risiko kompleksitas pemeliharaan di masa depan.',
    visual: 'Raka dan teknisi memperingatkan risiko tumpukan roda gigi kustomisasi sistem yang rumit dan memicu beban pemeliharaan jangka panjang seberat "1 TON" di masa depan (✕).'
  },
  {
    idx: 8, code: 'B06', slot: 7, vStart: 44.76, vEnd: 56.81, dur: 12.05,
    tA: 109.00, tB: 115.20,
    type: 'USECASE DUNIA KERJA NYATA CRM · FORM STANDAR SOP 3 LANGKAH (✓) vs FORM KUSTOM 42 FIELD WAJIB (✕)',
    envName: 'Babak 1: Nadia Mengetik di Layar CRM Standar 3 Field Inti + SOP & Pelatihan (✓) → Babak 2 (lt=5.75s): Split-Screen Usecase Kustomisasi Berlebih Form CRM 42 Field Wajib + 4x Approval untuk Gap Non-Fungsional (✕)',
    labelSingkat: 'SOP Ringkas vs Form Kustom 42 Field',
    camDesc: 'Full-Frame 1.00x Lock (cx: 960, cy: 495, z: 1.00) · Split-Screen Wipe presisi pada kata "dibandingkan"',
    vo: 'Pada banyak kasus, penyesuaian proses kerja atau pelatihan justru menjadi opsi yang lebih proporsional dibandingkan menambah kustomisasi pada sistem, terutama untuk kesenjangan yang sifatnya bukan kesenjangan fungsional murni.',
    visual: 'Nadia menampilkan layar tiket CRM standar yang proporsional (3 Field Inti + SOP 3 Langkah & Pelatihan Agen ✓), lalu layar terbelah menampilkan contoh usecase nyata kustomisasi berlebihan di CRM: merombak form tiket menjadi 42 Field Wajib + 4x Approval & Script Kustom rumit hanya untuk mengatasi masalah disiplin pengisian yang sebenarnya bukan gap fungsional murni (✕).'
  },
  {
    idx: 9, code: 'TH03', slot: 8, vStart: 56.81, vEnd: 63.14, dur: 6.33,
    tA: 120.75, tB: 125.40,
    type: 'POP-UP BAB 02 + RUANG RAPAT OTS 3/4 PENILAIAN KELAYAKAN 3 GERBANG SARINGAN',
    envName: 'Pop-Up Chapter 02 ("Feasibility & Customer Impact Check") → Unblur ke Ruang Rapat Evaluasi (OTS 3/4) Raka & Peserta Rapat Menguji Opsi Melewati 3 Gerbang Kelayakan (✓)',
    labelSingkat: 'Feasibility & Customer Impact Check',
    camDesc: 'Focus pada Papan Presentasi 3 Gerbang Kelayakan (cx: 990, cy: 505, z: 1.08) → Smooth Pull-Back ke Komposisi Ruang Rapat OTS 3/4 (cx: 960, cy: 540, z: 1.00)',
    vo: 'Setiap opsi yang sudah disusun perlu dinilai kelayakannya sebelum diajukan sebagai rekomendasi akhir.',
    visual: 'Dibuka dengan Pop-Up Chapter 02 "Feasibility & Customer Impact Check", lalu di ruang rapat evaluasi (komposisi Over-The-Shoulder 3/4) Raka memandu penyaringan setiap opsi melewati 3 Gerbang Uji Kelayakan sebelum menjadi rekomendasi akhir (✓).'
  },
  {
    idx: 10, code: 'B07', slot: 9, vStart: 63.14, vEnd: 75.41, dur: 12.27,
    tA: 139.50, tB: 146.20,
    type: 'B-ROLL 3 PILAR UJI KELAYAKAN · BIAYA & WAKTU, KESIAPAN SDM, & KESELARASAN ARSITEKTUR CRM',
    envName: 'Nadia Mengetik di Kiri & Raka di Kanan · Pilar 1: Biaya & Waktu (✓) · Pilar 2: Kesiapan SDM (✓) · Pilar 3: Selaras Solusi CRM (✓)',
    labelSingkat: 'Biaya & Waktu · SDM · Selaras CRM',
    camDesc: '3-Pillar Contextual Horizontal Camera Truck melintasi 3 Pilar Uji Kelayakan (cx: 865 → 945 → 965, cy=490 terkunci mendatar, z: 1.05 → 1.00)',
    vo: 'Penilaian ini mencakup estimasi biaya dan waktu implementasi, kesiapan sumber daya manusia yang akan menjalankannya, serta keselarasan opsi tersebut dengan rancangan solusi CRM yang sudah ditetapkan sebelumnya.',
    visual: 'Kamera bergeser mendatar mengikuti tiga pilar uji kelayakan yang muncul berurutan 1:1 sesuai VO: (1) Estimasi biaya & waktu implementasi, (2) Kesiapan SDM pelaksana, dan (3) Keselarasan dengan rancangan solusi CRM (✓).'
  },
  {
    idx: 11, code: 'TH04', slot: 10, vStart: 75.41, vEnd: 87.54, dur: 12.13,
    tA: 150.85, tB: 160.20,
    type: 'ANALOGI METAFORA · JENDELA PANORAMA & JEMBATAN PELANGGAN (✓) vs DINDING LUBANG KUNCI SEMPIT TEKNIS (✕)',
    envName: 'Sunlit CRM Stage · Raka Membandingkan Jendela Panorama Lebar & Jembatan Nyaman Pelanggan Kak Sari (✓) vs Dinding Sekat Lubang Kunci Sempit di mana Teknisi Hanya Melihat Kemudahan IT Semata (✕)',
    labelSingkat: 'Jendela Panorama Pelanggan vs Lubang Kunci Teknis',
    camDesc: 'Contextual Camera Truck dari Dinding Lubang Kunci Sempit Teknis (cx: 1035) → Jendela Panorama Lebar Pelanggan (cx: 895) → Perbandingan Utuh (cx: 965, cy=490 tetap, z: 1.00)',
    vo: 'Namun, rekomendasi yang baik tidak berhenti pada aspek teknologi semata — penilaian dampak juga perlu dilakukan dari sudut pandang pelanggan, bukan hanya dari sudut pandang kemudahan teknis penerapannya.',
    visual: 'Penyampaian visual secara metafora analogi: Raka membandingkan Dinding Sekat Lubang Kunci Sempit di kanan (teknisi hanya mengintip tuas "IT OK" sementara jalan pelanggan terhalang ✕) dengan Jendela Panorama Lebar & Jembatan Layanan Nyaman di tengah-kiri yang melihat pengalaman Kak Sari secara utuh dari sudut pandang pelanggan (✓).'
  },
  {
    idx: 12, code: 'B08', slot: 11, vStart: 87.54, vEnd: 97.68, dur: 10.14,
    tA: 170.50, tB: 174.60,
    type: 'SIMULASI PENGALAMAN PELANGGAN (0–7.85s) → SPLIT-SCREEN OPSI MURAH-CEPAT TANPA UJI CX (✕)',
    envName: 'Babak 1: Kak Sari Menguji Opsi Murah & Cepat di Layar Smartphone (Nyaman bagi Pelanggan ✓) → Babak 2 (lt=7.85s): Split-Screen Tanpa Uji Pelanggan (✕)',
    labelSingkat: 'Uji Pengalaman Pelanggan Dulu',
    camDesc: 'Full-Frame 1.00x Lock (cx: 960, cy: 495, z: 1.00) · Split-Screen Wipe presisi pada frasa "sebelum benar-benar diajukan"',
    vo: 'Sebuah opsi yang murah dan cepat diterapkan tetap perlu dinilai dulu bagaimana pengaruhnya terhadap pengalaman pelanggan setelah diterapkan, sebelum benar-benar diajukan.',
    visual: 'Kak Sari menguji pengaruh opsi murah dan cepat pada simulasi layar pengalaman pelanggan (✓), lalu layar terbelah menampilkan risiko mengajukan opsi tanpa uji pelanggan (✕).'
  },
  {
    idx: 13, code: 'B09', slot: 12, vStart: 97.68, vEnd: 107.52, dur: 9.84,
    tA: 185.20, tB: 189.40,
    type: 'B-ROLL METAFORA · RANGKAIAN EMAS 3 TONGGAK SINTESIS ANALISIS KB 3',
    envName: 'Raka di Kiri & Nadia Mengetik di Kanan Merangkai 3 Simpul Emas: Identifikasi Gap (✓) → Lintas Instrumen & Tatap Muka (✓) → Uji Kelayakan (✓)',
    labelSingkat: 'Identifikasi → Lintas Instrumen → Kelayakan',
    camDesc: 'Contextual Horizontal Camera Truck mengikuti Benang Emas 3 Simpul Sintesis (cx: 860 → 935 → 965, cy=490 terkunci mendatar, z: 1.05 → 1.00)',
    vo: 'Seluruh proses ini — mulai dari identifikasi jenis kesenjangan, analisis lintas instrumen komunikasi dan tatap muka, hingga penilaian kelayakan opsi —',
    visual: 'Raka dan Nadia merangkai tiga simpul tonggak proses analisis secara berurutan dengan benang emas: (1) Identifikasi Gap, (2) Analisis Lintas Instrumen & Tatap Muka, dan (3) Uji Kelayakan Opsi (✓).'
  },
  {
    idx: 14, code: 'B10', slot: 13, vStart: 107.52, vEnd: 118.55, dur: 11.03,
    tA: 195.85, tB: 205.20,
    type: 'POP-UP BAB 03 + NADIA MENGETIK & MENYUSUN MAP BINDER 4 MODUL LAPORAN REKOMENDASI',
    envName: 'Pop-Up Chapter 03 ("The Final Recommendation Blueprint") → Unblur ke Nadia Mengetik di Workstation Menyusun Map Binder 4 Modul Laporan Rekomendasi (✓)',
    labelSingkat: 'The Final Recommendation Blueprint',
    camDesc: 'Focus pada Nadia Mengetik Laporan (cx: 885, z: 1.03) → Smooth Horizontal Camera Truck ke Map Binder 4 Modul Rekomendasi (cx: 985, cy=490 tetap, z: 1.04)',
    vo: 'pada akhirnya dituangkan dalam satu laporan rekomendasi yang merangkum kesenjangan yang ditemukan, prioritasnya, opsi penutupan yang diajukan, serta penilaian kelayakan dan dampaknya.',
    visual: 'Dibuka dengan Pop-Up Chapter 03 "The Final Recommendation Blueprint", lalu Nadia mengetik dan merangkum 4 modul utama (Temuan Gap, Skala Prioritas, Opsi Penutupan, serta Kelayakan & Dampak) ke dalam Map Binder Laporan Rekomendasi (✓).'
  },
  {
    idx: 15, code: 'TH05', slot: 14, vStart: 118.55, vEnd: 123.51, dur: 4.96,
    tA: 211.20, tB: 213.80,
    type: 'ANALOGI METAFORA · PODIUM BLUEPRINT & PERISAI SEGEL TANGGUNG JAWAB PENUH TIM CRM',
    envName: 'Sunlit CRM Workspace · Nadia & Agen CS Mengetik Verifikasi Akhir di Kiri + Raka di Kanan Mengesahkan Podium Blueprint Laporan dengan Perisai Emas Tanggung Jawab Penuh (✓)',
    labelSingkat: 'Tanggung Jawab · Penuh 100%',
    camDesc: 'Contextual Camera Truck dari Workstation Nadia & Agen CS ke Podium Perisai Tanggung Jawab Penuh & Raka (cx: 895 → 965, cy=490 tetap, z: 1.04 → 1.00)',
    vo: 'Laporan ini disusun dengan tanggung jawab penuh atas simpulan dan rekomendasi yang diajukan,',
    visual: 'Nadia dan Agen CS mengetik verifikasi akhir lalu mengangguk setuju di workstation, sementara Raka mengesahkan Podium Blueprint Rekomendasi CRM dengan Perisai Emas dan Segel Tanggung Jawab Penuh (✓).'
  },
  {
    idx: 16, code: 'B11', slot: 15, vStart: 123.51, vEnd: 130.27, dur: 6.76,
    tA: 226.40, tB: 230.00,
    type: 'B-ROLL SERAH TERIMA LAPORAN REKOMENDASI KEPADA PELANGGAN & PIMPINAN ORGANISASI',
    envName: 'Sunlit Executive CRM Workspace · Raka Menyerahkan Folio Keluaran Akhir kepada Pimpinan Organisasi & Perwakilan Pelanggan yang Mengangguk Setuju (✓)',
    labelSingkat: 'Siap Disampaikan · Keluaran Akhir',
    camDesc: 'Contextual Horizontal Camera Truck dari Raka ke Pimpinan Organisasi & Pelanggan (cx: 890 → 970, cy=490 terkunci mendatar, z: 1.04 → 1.00)',
    vo: 'siap disampaikan langsung kepada pelanggan atau organisasi sebagai keluaran akhir dari keseluruhan proses analisis.',
    visual: 'Raka menyerahkan Folio Laporan Rekomendasi Akhir secara langsung kepada pimpinan organisasi dan perwakilan pelanggan sebagai keluaran akhir yang siap ditindaklanjuti (✓).'
  },
  {
    idx: 17, code: 'TH06', slot: 16, vStart: 130.27, vEnd: 143.50, dur: 13.23,
    tA: 244.50, tB: 251.80,
    type: 'RUANG RAPAT PRESENTASI MONITOR · RANGKUMAN 3 PILAR REKOMENDASI PENUTUPAN KESENJANGAN',
    envName: 'Executive Meeting Room Monitor Presentation · Raka Mempresentasikan 3 Pilar di Layar Monitor Rapat di Hadapan Nadia (Mengetik Catatan) & Pimpinan Organisasi (✓)',
    labelSingkat: 'Opsi Konkret · Uji Kelayakan · Laporan Akhir',
    camDesc: 'Focus pada Raka & Layar Monitor Rapat (cx: 880, z: 1.05) → Smooth Pull-Back merangkul Peserta Rapat di Kanan (cx: 960, cy=490 tetap, z: 1.00)',
    vo: 'Rekomendasi penutupan kesenjangan yang baik menerjemahkan temuan menjadi opsi konkret, dinilai kelayakannya dari sisi biaya, kesiapan, dan dampak terhadap pelanggan, lalu dirangkum dalam laporan yang siap ditindaklanjuti.',
    visual: 'Raka mempresentasikan 3 pilar rangkuman di Layar Monitor Rapat (Opsi Konkret, Uji Kelayakan, dan Laporan Akhir — Siap Ditindaklanjuti ✓) sementara Nadia mencatat di keyboard dan pimpinan organisasi mengangguk setuju.'
  },
  {
    idx: 18, code: 'TH07', slot: 17, vStart: 143.50, vEnd: 148.60, dur: 5.10,
    tA: 256.00, tB: 258.50,
    type: 'PENUTUP HANGAT FOKUS PENUH PADA KARAKTER TANPA DISTRAKSI KARTU/TEKS',
    envName: 'Autonomous CRM Insight Command Room · Raka, Nadia, & Agen CS Melambaikan Tangan Hangat Bersama (0% Floating Card / 0% Distraksi UI)',
    labelSingkat: 'Sampai Jumpa!',
    camDesc: 'Warm Character Focus (cx: 880, z: 1.02) → Smooth Wide Deep-Focus Pull-Back (cx: 920, cy: 505, z: 0.90) + Optical Unblur Seluruh Tim',
    vo: 'Sampai jumpa di video lainnya.',
    visual: 'Penutup simpel, bersih, dan hangat tanpa kartu rangkuman atau kode modul yang mendistraksi: kamera melakukan deep-focus pull-back sehingga Raka, Nadia, dan Agen CS terlihat tajam tersenyum melambaikan tangan bersama.'
  }
];

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(2).padStart(5, '0');
  return String(m).padStart(2, '0') + ':' + s;
}

const b = await openBrowser('file://' + encodeURI(path.join(DIR, 'master_engine.html')) + '?clean=1', 1920, 1080);

// Verify 0 JS runtime errors on load
const errEval = await b.send('Runtime.evaluate', {
  expression: 'JSON.stringify(window.__errs || [])',
  returnByValue: true
});
const errs = JSON.parse(errEval.result?.result?.value || '[]');
if (errs.length > 0) {
  console.error('RUNTIME ERRORS IN MASTER ENGINE:', errs);
  b.close();
  process.exit(1);
}
console.log('Master engine verified: 0 runtime errors!');

for (const blk of BLOCKS) {
  const pad = String(blk.idx).padStart(2, '0');
  const fA = path.join(snapDir, `blk${pad}_a.jpg`);
  const fB = path.join(snapDir, `blk${pad}_b.jpg`);
  const fHero = path.join(snapDir, `kb3_lu3_scene_${pad}_${blk.code}.jpg`);

  const evA = await b.send('Runtime.evaluate', { expression: `window.OPENER.seek(${blk.tA.toFixed(2)})` });
  if (evA.result?.exceptionDetails) {
    console.error(`SEEK EXCEPTION @ ${blk.tA}s:`, evA.result.exceptionDetails.exception?.description || evA.result.exceptionDetails.text);
    process.exit(1);
  }
  await new Promise((r) => setTimeout(r, 90));
  const shotA = await b.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  const bufA = Buffer.from(shotA.result.data, 'base64');
  fs.writeFileSync(fA, bufA);
  fs.writeFileSync(path.join(ART_DIR, `kb3_lu3_popup_${pad}_${blk.code}.jpg`), bufA);

  const evB = await b.send('Runtime.evaluate', { expression: `window.OPENER.seek(${blk.tB.toFixed(2)})` });
  if (evB.result?.exceptionDetails) {
    console.error(`SEEK EXCEPTION @ ${blk.tB}s:`, evB.result.exceptionDetails.exception?.description || evB.result.exceptionDetails.text);
    process.exit(1);
  }
  await new Promise((r) => setTimeout(r, 90));
  const shotB = await b.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  const bufB = Buffer.from(shotB.result.data, 'base64');
  fs.writeFileSync(fB, bufB);
  fs.writeFileSync(fHero, bufB);
  fs.writeFileSync(path.join(ART_DIR, `kb3_lu3_scene_${pad}_${blk.code}.jpg`), bufB);
  try {
    if (fs.existsSync(EXT_DIR)) fs.writeFileSync(path.join(EXT_DIR, `kb3_lu3_scene_${pad}_${blk.code}.jpg`), bufB);
  } catch (e) {}
  console.log(`Captured Block ${pad} (${blk.code}) @ ${blk.tA}s & ${blk.tB}s`);
}

const postErrEval = await b.send('Runtime.evaluate', {
  expression: 'JSON.stringify(window.__errs || [])',
  returnByValue: true
});
const postErrs = JSON.parse(postErrEval.result?.result?.value || '[]');
if (postErrs.length > 0) {
  console.error('POST-SEEK RUNTIME ERRORS:', postErrs);
  b.close();
  process.exit(1);
}
b.close();

async function shotSheetPage(fileName, htmlContent, w, h) {
  const htmlPath = path.join(DIR, fileName + '.html');
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');
  const pb = await openBrowser('file://' + encodeURI(htmlPath), w, h);
  await new Promise((r) => setTimeout(r, 850));
  const shot = await pb.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
  const buf = Buffer.from(shot.result.data, 'base64');
  fs.writeFileSync(path.join(DIR, fileName + '.jpg'), buf);
  fs.writeFileSync(path.join(ART_DIR, fileName + '.jpg'), buf);
  try {
    if (fs.existsSync(EXT_DIR)) fs.writeFileSync(path.join(EXT_DIR, fileName + '.jpg'), buf);
  } catch (e) {}
  pb.close();
  console.log('Rendered Sheet:', fileName + '.jpg');
}

// 3. Render 1 Master Contact Sheet Gabungan (18 Blok dalam 1 Halaman Lebar)
const masterCardsHtml = BLOCKS.map((blk) => {
  const pad = String(blk.idx).padStart(2, '0');
  const isTH = blk.code.startsWith('TH');
  const badgeBg = isTH ? '#0E1938' : '#1E7A85';
  const badgeBorder = isTH ? '#FFD56B' : '#5CE1E6';
  return `
    <div class="mcard">
      <div class="mhdr" style="background:${badgeBg};border-bottom:2px solid ${badgeBorder};">
        <span class="mcode">BLOK ${pad} · ${blk.code}</span>
        <span class="mtime">${fmtTime(blk.vStart)} – ${fmtTime(blk.vEnd)} (${blk.dur.toFixed(2)}s)</span>
      </div>
      <div class="mimgs">
        <div class="mimgwrap"><img src="snapshots_kb3_lu3/blk${pad}_a.jpg"><span class="mtag">Awal</span></div>
        <div class="mimgwrap"><img src="snapshots_kb3_lu3/blk${pad}_b.jpg"><span class="mtag">Puncak</span></div>
      </div>
      <div class="mbody">
        <div class="menv">${blk.type} — ${blk.envName}</div>
        <div class="mvo">"${blk.vo}"</div>
      </div>
    </div>
  `;
}).join('\n');

const masterSheetHtml = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Regular.ttf');font-weight:400}
  @font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-SemiBold.ttf');font-weight:600}
  @font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Bold.ttf');font-weight:700}
  body {
    margin: 0; padding: 28px 34px;
    width: 2560px; box-sizing: border-box;
    background: #0A1024; color: #FDFEFE;
    font-family: 'Poppins', sans-serif;
  }
  .top {
    display: flex; justify-content: space-between; align-items: center;
    background: linear-gradient(90deg, #12204E, #1D6E7A);
    padding: 20px 28px; border-radius: 18px;
    border: 2px solid #5CE1E6; margin-bottom: 22px;
  }
  .top h1 { margin: 0; font-size: 25px; letter-spacing: 0.036em; }
  .top p { margin: 5px 0 0; font-size: 15px; color: #D6F6F8; letter-spacing: 0.025em; }
  .meta-pill {
    background: #0E1530; border: 2px solid #FFD56B; color: #FFD56B;
    padding: 10px 20px; border-radius: 999px; font-weight: 700; font-size: 16px; letter-spacing: 0.035em;
  }
  .grid {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;
  }
  .mcard {
    background: #131C3E; border: 1.5px solid rgba(92,225,230,0.38);
    border-radius: 14px; overflow: hidden; display: flex; flex-direction: column;
  }
  .mhdr {
    padding: 8px 14px; display: flex; justify-content: space-between; align-items: center;
    font-size: 13px; font-weight: 700;
  }
  .mcode { color: #FFD56B; letter-spacing: 0.045em; }
  .mtime { color: #FDFEFE; background: rgba(0,0,0,0.35); padding: 2px 8px; border-radius: 99px; }
  .mimgs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 6px; background: #090E22; }
  .mimgwrap { position: relative; aspect-ratio: 16/9; overflow: hidden; border-radius: 6px; }
  .mimgwrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .mtag {
    position: absolute; bottom: 4px; right: 6px;
    background: rgba(10,16,36,0.82); color: #5CE1E6;
    font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 4px;
  }
  .mbody { padding: 9px 12px; font-size: 12px; line-height: 1.38; }
  .menv { color: #5CE1E6; font-weight: 700; margin-bottom: 4px; font-size: 11.5px; }
  .mvo { color: #E8EEF5; font-style: italic; }
</style>
</head>
<body>
  <div class="top">
    <div>
      <h1>MASTER STORYBOARD SHEET — TC-271 LEVEL 3 KB 3 LU 3: REKOMENDASI PENUTUPAN KESENJANGAN FITUR CRM</h1>
      <p>Enterprise CRM Studio &amp; Visual Metaphor Architecture (Autonomous CRM Insight Command Room · Sunlit CRM Workspace · Meeting Room Monitor · 3-Plane DoF)</p>
    </div>
    <div class="meta-pill">TOTAL DURASI: 02:28.60 (148.60s) · 18 BLOK UTUH · 0 HOT-CUT VO</div>
  </div>
  <div class="grid">
    ${masterCardsHtml}
  </div>
</body>
</html>`;

await shotSheetPage('Storyboard_Master_Sheet_KB3_LU3', masterSheetHtml, 2560, 2060);

// 4. Render 4 Lembar Detail Storyboard Sheets (kb3_lu3_full_sheet_1..4.jpg)
const groups = [
  { idx: 1, h: 1980, title: 'BAGIAN 1 (BLOK 01 – 04 · 00:00.00 – 00:24.87)', items: BLOCKS.slice(0, 4) },
  { idx: 2, h: 2440, title: 'BAGIAN 2 (BLOK 05 – 09 · 00:24.87 – 01:03.14)', items: BLOCKS.slice(4, 9) },
  { idx: 3, h: 1980, title: 'BAGIAN 3 (BLOK 10 – 13 · 01:03.14 – 01:47.52)', items: BLOCKS.slice(9, 13) },
  { idx: 4, h: 2460, title: 'BAGIAN 4 (BLOK 14 – 18 · 01:47.52 – 02:28.60)', items: BLOCKS.slice(13, 18) }
];

for (const grp of groups) {
  const rowsHtml = grp.items.map((blk) => {
    const pad = String(blk.idx).padStart(2, '0');
    const isTH = blk.code.startsWith('TH');
    return `
      <div class="row">
        <div class="meta">
          <div class="badge ${isTH ? 'th' : 'br'}">BLOK ${pad} · ${blk.code} (${blk.type})</div>
          <div class="time">${fmtTime(blk.vStart)} – ${fmtTime(blk.vEnd)} · Durasi ${blk.dur.toFixed(2)}s</div>
          <div class="env">${blk.envName}</div>
          <div class="vo"><b>Voice Over:</b> "${blk.vo}"</div>
          <div class="vis"><b>Storytelling & Aktivitas Karakter + Metafora:</b> ${blk.visual}</div>
          <div class="cam"><b>Kamera & Optical DoF (camNull):</b> ${blk.camDesc}</div>
        </div>
        <div class="shot"><img src="snapshots_kb3_lu3/blk${pad}_a.jpg"><div class="cap">Frame Awal (${blk.code}-A)</div></div>
        <div class="shot"><img src="snapshots_kb3_lu3/blk${pad}_b.jpg"><div class="cap">Frame Puncak (${blk.code}-B)</div></div>
      </div>
    `;
  }).join('\n');

  const subHtml = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  @font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Regular.ttf');font-weight:400}
  @font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-SemiBold.ttf');font-weight:600}
  @font-face{font-family:'Poppins';src:url('assets/fonts/Poppins-Bold.ttf');font-weight:700}
  body {
    margin: 0; padding: 24px 30px; width: 2200px; box-sizing: border-box;
    background: #0B1228; color: #FDFEFE;
    font-family: 'Poppins', sans-serif;
  }
  .hdr {
    display: flex; justify-content: space-between; align-items: center;
    background: #15224F; border: 2px solid #5CE1E6; border-radius: 14px;
    padding: 14px 22px; margin-bottom: 18px;
  }
  .hdr h2 { margin: 0; font-size: 21px; color: #FDFEFE; letter-spacing: 0.03em; }
  .hdr span { color: #FFD56B; font-weight: 700; font-size: 15.5px; }
  .row {
    display: grid; grid-template-columns: 1.15fr 1fr 1fr; gap: 16px;
    background: #131D42; border: 1.5px solid rgba(92,225,230,0.35);
    border-radius: 14px; padding: 14px; margin-bottom: 14px; align-items: center;
  }
  .badge {
    display: inline-block; padding: 4px 12px; border-radius: 99px;
    font-weight: 700; font-size: 12.5px; margin-bottom: 6px; letter-spacing: 0.03em;
  }
  .badge.th { background: #FFD56B; color: #0E1530; }
  .badge.br { background: #2796A3; color: #FDFEFE; }
  .time { font-size: 15px; font-weight: 700; color: #5CE1E6; margin-bottom: 4px; }
  .env { font-size: 14.5px; font-weight: 700; color: #FFD56B; margin-bottom: 8px; }
  .vo { font-size: 13.5px; color: #FFFFFF; background: rgba(0,0,0,0.28); padding: 8px 10px; border-radius: 8px; margin-bottom: 7px; font-style: italic; }
  .vis, .cam { font-size: 12.5px; color: #D5E2F2; line-height: 1.4; margin-bottom: 4px; }
  .shot { background: #090E22; padding: 6px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.14); }
  .shot img { width: 100%; aspect-ratio: 16/9; object-fit: cover; border-radius: 6px; display: block; }
  .cap { text-align: center; font-size: 12px; font-weight: 600; color: #5CE1E6; margin-top: 5px; }
</style>
</head>
<body>
  <div class="hdr">
    <h2>STORYBOARD DETAIL — TC-271 L3 KB3 LU3 · ${grp.title}</h2>
    <span>Konsep 3: Aktivitas Nyata Karakter + Metafora Visual Kontekstual (1-by-1 Reveal)</span>
  </div>
  ${rowsHtml}
</body>
</html>`;

  await shotSheetPage(`kb3_lu3_full_sheet_${grp.idx}`, subHtml, 2200, grp.h);
}

console.log('ALL 18 KB3_LU3 STORYBOARD SNAPSHOTS & MASTER SHEETS GENERATED SUCCESSFULLY!');
process.exit(0);
