import fs from 'fs';
import path from 'path';

const dir = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB3_LU3';
let code = fs.readFileSync(path.join(dir, 'scenes_kb3_lu3_opsi1_studio_backup.js'), 'utf8');

// 1. Upgrade header comment to reflect TC-271 L3 KB3 LU3 Marketing & CRM Division Office Metaphors + Interactive Motionformat
code = code.replace(
  /\/\* ============================================================================\n   TC-271 LEVEL 3 KB 2 LU 2[\s\S]*?============================================================================ \*\//,
  `/* ============================================================================
   TC-271 LEVEL 3 KB 3 LU 3 — MENYUSUN REKOMENDASI PENUTUPAN KESENJANGAN CRM
   MARKETING & CRM DIVISION OFFICE · ANALOGI & METAFORA REALITA KERJA NYATA
   - 18 Blok Utuh (00:00.00 – 02:28.60 = 148.60s, 18 x 15.0s 1:1 Real-Time Slots)
   - Situasi Perkantoran Divisi Marketing & CRM (Strategy Hub, Omnichannel VoC Room,
     Ruang Rapat Evaluasi 3/4 OTS, Customer Digital Lounge, & Executive Boardroom)
   - Interactive Motionformat Glowing Contours (drawGlowingContour) & Motion Arcs (drawWindArcs)
============================================================================ */`
);

// 2. Enhance buildRealWorldWorkspace with authentic Marketing & CRM Division Office architectural signage, acoustic walnut slats, and subtle Motionformat contour accents
const oldWorkspaceFn = `  // Sunlit Modern CRM Strategy & Decision Office (\`crm_office_warm\`)
  R(-480, -320, 2880, 1020, '#E7F0F7', 0, bgFar);
  R(-480, -320, 2880, 205,  '#F3F8FC', 0, bgFar);
  [145, 755, 1365].forEach((wx) => {
    R(wx, 120, 405, 260, '#CBE4F5', 16, bgMid, { stroke: '#9ABBD2', 'stroke-width': 3 });
    R(wx + 48, 215, 76, 160, '#AED0E6', 8, bgMid);
    R(wx + 152, 170, 94, 205, '#9BC3DE', 8, bgMid);
    R(wx + 272, 230, 80, 145, '#B5D5EA', 8, bgMid);
  });
  drawOfficePlant(bgMid, 105, 650, 0.95);
  drawOfficePlant(bgMid, 1815, 650, 0.95);
  [440, 960, 1480].forEach((lx) => {
    R(lx - 105, 18, 210, 15, '#203264', 7.5, bgMid);
    R(lx - 86, 30, 172, 5, '#FFFBE2', 2.5, bgMid);
    drawVolumetricSpotlight(bgMid, lx, 36, lx, 700, 160, 430, 'rgba(255,248,212,0.20)');
  });
  R(-480, 695, 2880, 520, '#192954', 0, bgMid);
  R(-480, 695, 2880, 8, TEAL_LIGHT, 0, bgMid, { opacity: 0.84 });
  return { hero };`;

const newWorkspaceFn = `  // Sunlit Modern Marketing & CRM Division Strategy Office (\`crm_office_warm\`)
  R(-480, -320, 2880, 1020, '#E7F0F7', 0, bgFar);
  R(-480, -320, 2880, 205,  '#F3F8FC', 0, bgFar);
  // Warm walnut acoustic office slat pilasters flanking the Marketing & CRM Division windows
  [36, 628, 1238, 1824].forEach((px) => {
    R(px, 108, 64, 585, '#D8E4EE', 6, bgFar);
    for (let sx = px + 8; sx <= px + 54; sx += 14) {
      R(sx, 116, 5, 570, '#C69568', 2, bgFar, { opacity: 0.42 });
    }
  });
  // Architectural Marketing & CRM Division Glass Fascia Strip (High on rear wall y=64..98, 100% clear of scene cards)
  R(690, 62, 540, 34, 'rgba(20, 40, 84, 0.88)', 17, bgMid, { stroke: TEAL_LIGHT, 'stroke-width': 1.8 });
  CI(720, 79, 6, MINT_OK, bgMid);
  TX(960, 84, 'DIVISI MARKETING & CRM · STRATEGY HUB', 11.5, WHITE, bgMid, { weight: 600, 'letter-spacing': '0.075em' });
  [145, 755, 1365].forEach((wx, wi) => {
    R(wx, 120, 405, 260, '#CBE4F5', 16, bgMid, { stroke: '#9ABBD2', 'stroke-width': 3 });
    R(wx + 48, 215, 76, 160, '#AED0E6', 8, bgMid);
    R(wx + 152, 170, 94, 205, '#9BC3DE', 8, bgMid);
    R(wx + 272, 230, 80, 145, '#B5D5EA', 8, bgMid);
    // Subtle translucent glass partition mullion lines
    LN('M ' + (wx + 202) + ' 120 L ' + (wx + 202) + ' 380', 'rgba(255,255,255,0.55)', 2.2, bgMid);
    LN('M ' + wx + ' 250 L ' + (wx + 405) + ' 250', 'rgba(255,255,255,0.45)', 2.0, bgMid);
  });
  drawOfficePlant(bgMid, 105, 650, 0.95);
  drawOfficePlant(bgMid, 1815, 650, 0.95);
  [440, 960, 1480].forEach((lx) => {
    R(lx - 105, 18, 210, 15, '#203264', 7.5, bgMid);
    R(lx - 86, 30, 172, 5, '#FFFBE2', 2.5, bgMid);
    drawVolumetricSpotlight(bgMid, lx, 36, lx, 700, 160, 430, 'rgba(255,248,212,0.20)');
  });
  R(-480, 695, 2880, 520, '#192954', 0, bgMid);
  R(-480, 695, 2880, 8, TEAL_LIGHT, 0, bgMid, { opacity: 0.84 });
  return { hero };`;

if (!code.includes(oldWorkspaceFn)) {
  throw new Error('Could not find oldWorkspaceFn in scenes_kb3_lu3_opsi1_studio_backup.js');
}
code = code.replace(oldWorkspaceFn, newWorkspaceFn);

// Also enhance voc_command_dark with a sleek Omnichannel Marketing & CRM Operations header strip on the far wall
const oldDarkFn = `    R(-480, 695, 2880, 520, '#0B1633', 0, bgMid);
    R(-480, 695, 2880, 8, TEAL_LIGHT, 0, bgMid, { opacity: 0.82 });
    drawVolumetricSpotlight(bgMid, 960, -40, 960, 820, 420, 1280, 'rgba(92,225,230,0.09)');
    return { hero };`;

const newDarkFn = `    // Architectural Omnichannel Marketing & CRM Operations Wall Strip (y=58..92, 100% clear of foreground metaphors)
    R(660, 56, 600, 34, 'rgba(13, 28, 66, 0.92)', 17, bgMid, { stroke: TEAL_LIGHT, 'stroke-width': 1.8 });
    CI(692, 73, 6, GOLD_ACCENT, bgMid);
    TX(960, 78, 'DIVISI MARKETING & CRM · OMNICHANNEL LAB', 11.5, TEAL_LIGHT, bgMid, { weight: 600, 'letter-spacing': '0.075em' });
    drawOfficePlant(bgMid, 96, 652, 0.88);
    drawOfficePlant(bgMid, 1824, 652, 0.88);
    R(-480, 695, 2880, 520, '#0B1633', 0, bgMid);
    R(-480, 695, 2880, 8, TEAL_LIGHT, 0, bgMid, { opacity: 0.82 });
    drawVolumetricSpotlight(bgMid, 960, -40, 960, 820, 420, 1280, 'rgba(92,225,230,0.09)');
    return { hero };`;

if (!code.includes(oldDarkFn)) {
  throw new Error('Could not find oldDarkFn in scenes_kb3_lu3_opsi1_studio_backup.js');
}
code = code.replace(oldDarkFn, newDarkFn);

// 3. Inject Interactive Motionformat glowing contours (drawGlowingContour) & motion arcs (drawWindArcs) into the 18 scenes
// Let's add a clean helper right before BLOK 01 that attaches Motionformat interactive glowing contours & flow arcs to each stage
const motionformatHelper = `
/* ============================================================================
   INTERACTIVE MOTIONFORMAT CONTOUR & ENERGY FLOW ACCENTS FOR CRM OFFICE SCENES
   - Adds sleek draw-on glowing contours (drawGlowingContour) and kinetic arcs
     (drawWindArcs) that reinforce each scene's real-world Marketing/CRM metaphor
     with 0% text overlap!
============================================================================ */
function addOfficeMetaphorContour(parent, dPath, col, tStart, dur = 1.15, w = 4.2, closed = false) {
  if (typeof drawGlowingContour === 'function') {
    return drawGlowingContour(parent, dPath, col, tStart, dur, w, { closed, glow: true });
  }
  return null;
}
function addOfficeKineticArcs(parent, cx, cy, col, tStart, dir = 1) {
  if (typeof drawWindArcs === 'function') {
    return drawWindArcs(parent, cx, cy, col, tStart, dir, 0.85);
  }
  return null;
}
`;

code = code.replace(
  '/* ============================================================================\n   BLOK 01 · TH01',
  motionformatHelper + '\n/* ============================================================================\n   BLOK 01 · TH01'
);

// Inject contour accents per block:
// Blok 01 (TH01): Glowing contour along the Service Bridge deck & kinetic arc across the unbridged gap
code = code.replace(
  "REV(warnBridgePill, B + 5.75, 0, 14);",
  `REV(warnBridgePill, B + 5.75, 0, 14);
  addOfficeMetaphorContour(bridgeStage, 'M -452 62 L -208 62 M -167 62 L 77 62', TEAL_LIGHT, B + 2.15, 1.25, 4.5);
  addOfficeMetaphorContour(bridgeStage, 'M 130 62 L 380 62', CORAL_ALERT, B + 5.45, 0.95, 4.5);
  addOfficeKineticArcs(bridgeStage, -185, -35, GOLD_ACCENT, B + 3.40, 1);`
);

// Blok 02 (B01): Glowing contour on the Organizational Value Balance Scale pedestal & beam
code = code.replace(
  "REV(scaleWrap, B + 1.85, 0, 18);",
  `REV(scaleWrap, B + 1.85, 0, 18);
  addOfficeMetaphorContour(scaleWrap, 'M -110 167 L 110 167 M 0 155 L 0 -95', GOLD_ACCENT, B + 1.95, 1.10, 4.2);
  addOfficeKineticArcs(scaleWrap, 195, -45, CORAL_ALERT, B + 2.35, 1);`
);

// Blok 03 (TH02): Glowing contour ring around the Actionable CRM Compass & connectors to 3 Solution Tools
code = code.replace(
  "drawObjectTagPill(triG, 0, 206, 'Rekomendasi Bisa Dijalankan', MINT_OK, NAVY_DEEP, B + 3.15);",
  `drawObjectTagPill(triG, 0, 206, 'Rekomendasi Bisa Dijalankan', MINT_OK, NAVY_DEEP, B + 3.15);
  addOfficeMetaphorContour(triG, 'M -230 -100 L -110 -20 M 0 -166 L 0 -75 M 230 -100 L 110 -20', GOLD_ACCENT, B + 1.75, 1.20, 4.0);
  addOfficeKineticArcs(triG, 0, 32, MINT_OK, B + 2.65, 1);`
);

// Blok 04 (B02): Glowing contour along the Translation Gear Bridge into the 3 Concrete Options
code = code.replace(
  "REV(bridgeG, B + 2.15, 0, 16);",
  `REV(bridgeG, B + 2.15, 0, 16);
  addOfficeMetaphorContour(bridgeG, 'M -110 0 L 110 0', TEAL_LIGHT, B + 2.20, 0.95, 4.8);
  addOfficeKineticArcs(bridgeG, 0, -78, GOLD_ACCENT, B + 2.45, 1);`
);

// Blok 05 (B03): Glowing contour on the Modular CRM Stack & Omnichannel Glass Data Conduits
code = code.replace(
  "REV(coreTankG, B + 6.35, 0, 16);",
  `REV(coreTankG, B + 6.35, 0, 16);
  addOfficeMetaphorContour(modTowerWrap, 'M -155 154 L 155 154', GOLD_ACCENT, B + 0.95, 1.10, 4.5);
  addOfficeMetaphorContour(pipeSystemWrap, 'M -185 -105 L -185 -10 L 185 -10 L 185 -105', TEAL_LIGHT, B + 5.00, 1.35, 4.2);`
);

// Blok 06 (B04): Glowing contour linking SOP Flowchart & Team Training to Tanpa Mengubah Sistem CRM
code = code.replace(
  "REV(noCodePill, B + 2.55, 0, 14);",
  `REV(noCodePill, B + 2.55, 0, 14);
  addOfficeMetaphorContour(env.hero, 'M 555 535 L 715 560 L 875 535', MINT_OK, B + 2.60, 1.05, 4.2);
  addOfficeKineticArcs(env.hero, 715, 300, GOLD_ACCENT, B + 1.55, 1);`
);

// Blok 07 (B05): Glowing warning contour linking Custom Gear Tower to Heavy Maintenance Ball
code = code.replace(
  "REV(ballWrap, B + 2.65, 18, 0);",
  `REV(ballWrap, B + 2.65, 18, 0);
  addOfficeMetaphorContour(env.hero, 'M 910 455 L 1000 455', CORAL_ALERT, B + 2.70, 0.85, 5.0);
  addOfficeKineticArcs(env.hero, 955, 320, CORAL_ALERT, B + 2.85, 1);`
);

// Blok 08 (B06): Glowing contour around Proportional 3-Field CRM Ticket & Split-Screen Over-Customized Form
code = code.replace(
  "REV(balG, B + 3.45, 18, 0);",
  `REV(balG, B + 3.45, 18, 0);
  addOfficeMetaphorContour(propWrap, 'M 170 -35 L 207 -35', MINT_OK, B + 3.50, 0.85, 4.5);`
);

// Blok 09 (TH03): Glowing contour along the 3-Stage Feasibility Filter Funnel on the OTS Presentation Board
code = code.replace(
  "REV(w3, B + 3.45, 0, 16);",
  `REV(w3, B + 3.45, 0, 16);
  addOfficeMetaphorContour(uiWin, 'M 0 -110 L 0 -70 M 0 54 L 0 94', GOLD_ACCENT, B + 2.40, 1.15, 4.5);`
);

// Blok 10 (B07): Glowing contour connecting the 3 Feasibility Pillars (Biaya & Waktu, Kesiapan SDM, Selaras Solusi CRM)
code = code.replace(
  "REV(c3, B + 8.00, 0, -18);",
  `REV(c3, B + 8.00, 0, -18);
  addOfficeMetaphorContour(critWrap, 'M -185 0 L -135 0 M 135 0 L 185 0', GOLD_ACCENT, B + 4.85, 1.40, 4.5);
  addOfficeKineticArcs(critWrap, 0, -165, TEAL_LIGHT, B + 4.90, 1);`
);

// Blok 11 (TH04): Glowing contour on the Panoramic Customer Window Archway
code = code.replace(
  "REV(panoWinG, B + 5.15, -22, 0);",
  `REV(panoWinG, B + 5.15, -22, 0);
  addOfficeMetaphorContour(panoWinG, 'M -205 56 Q 0 10 205 56', GOLD_ACCENT, B + 5.45, 1.20, 4.5);
  addOfficeKineticArcs(panoWinG, 0, -198, MINT_OK, B + 5.65, 1);`
);

// Blok 12 (B08): Glowing contour on the Smartphone Experience Simulator journey flow
code = code.replace(
  "REV(passStamp, B + 5.65, 0, 14);",
  `REV(passStamp, B + 5.65, 0, 14);
  addOfficeMetaphorContour(simPhone, 'M -115 6 L 115 6', GOLD_ACCENT, B + 3.10, 1.10, 4.5);`
);

// Blok 14 (B10): Glowing contour on the Open Executive Recommendation Binder spine & modules
code = code.replace(
  "REV(binderG, B + 1.85, 18, 0);",
  `REV(binderG, B + 1.85, 18, 0);
  addOfficeMetaphorContour(binderG, 'M -420 0 L 420 0', GOLD_ACCENT, B + 3.65, 1.50, 3.8);`
);

// Blok 15 (TH05): Glowing contour on the Golden Shield of Full Responsibility
code = code.replace(
  "REV(fullTag, B + 1.85, 0, 12);",
  `REV(fullTag, B + 1.85, 0, 12);
  addOfficeMetaphorContour(shG, 'M 0 -76 L 68 -50 L 62 18 C 54 64 26 92 0 106 C -26 92 -54 64 -62 18 L -68 -50 Z', GOLD_ACCENT, B + 0.75, 1.25, 4.5, true);`
);

// Blok 16 (B11): Glowing contour along the Dual Delivery Streams to Organisasi & Pelanggan
code = code.replace(
  "REV(recivG, B + 1.50, 18, 0);",
  `REV(recivG, B + 1.50, 18, 0);
  addOfficeMetaphorContour(recivG, 'M -125 -10 L -45 -68 M -125 10 L -45 68', TEAL_LIGHT, B + 1.65, 1.10, 4.8);
  addOfficeKineticArcs(handG, 25, -165, GOLD_ACCENT, B + 1.85, 1);`
);

// Blok 17 (TH06): Glowing contour connecting the 3 Summary Slides inside the Meeting Room Monitor
code = code.replace(
  "REV(monReady, B + 10.80, 0, 12);",
  `REV(monReady, B + 10.80, 0, 12);
  addOfficeMetaphorContour(monG, 'M -126 -12 L -102 -12 M 102 -12 L 126 -12', GOLD_ACCENT, B + 5.50, 1.35, 4.5);`
);

fs.writeFileSync(path.join(dir, 'scenes_kb3_lu3_recommendation.js'), code, 'utf8');
console.log('Successfully generated scenes_kb3_lu3_recommendation.js (' + code.split('\\n').length + ' lines)');
