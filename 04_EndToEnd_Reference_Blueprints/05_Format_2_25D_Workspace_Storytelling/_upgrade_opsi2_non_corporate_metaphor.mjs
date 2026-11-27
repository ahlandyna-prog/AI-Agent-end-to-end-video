import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read from the clean backup of scenes_kb3_lu3_opsi1_studio_backup.js so we transform deterministically
const srcPath = path.join(__dirname, 'scenes_kb3_lu3_opsi1_studio_backup.js');
const dstPath = path.join(__dirname, 'scenes_kb3_lu3_recommendation.js');
let code = fs.readFileSync(srcPath, 'utf8');

// ---------------------------------------------------------------------------
// 1. NON-CORPORATE EXPLORER & VILLAGE CRAFTER WARDROBE + ROLLED MAP SCROLL PROP
//    - Replace corporate suits/ties/headsets/smartphones with warm outdoor explorer vests,
//      adventurer scarves, and rolled parchment map scrolls!
// ---------------------------------------------------------------------------
const oldWardrobeBlock = `  // 100% SEAMLESS STROKE-FREE WARDROBE (Bespoke CRM Specialist Smart-Casual Blazers, Cardigans & Polos — ZERO Lab Coats!)
  const WARDROBE = {
    raka:            { style: 'smart_blazer', front: '#22366E', frontShade: '#1B2B59', rear: '#1A2A57', rearShade: '#142044', sideShade: 'rgba(6,12,34,0.18)', cuff: '#F4F9FD', inner: '#EFF8FB', lapel: '#2D468A', badge: 'CRM', pantsA: '#17224A', pantsB: '#111A3B', shoe: '#0C122A' },
    nadia:           { style: 'cardigan',     front: '#228B99', frontShade: '#1B7783', rear: '#19717C', rearShade: '#135E68', sideShade: 'rgba(8,44,54,0.14)', cuff: '#228B99', inner: '#F9FCFE', pantsA: '#192550', pantsB: '#131C3E', shoe: '#0E1532' },
    analyst_m:       { style: 'polo_pro',     front: '#2B5B9C', frontShade: '#224C84', rear: '#1F467A', rearShade: '#183864', sideShade: 'rgba(8,24,62,0.14)', cuff: '#2B5B9C', inner: '#FFFFFF', collar: '#193566', pantsA: '#1C2854', pantsB: '#151E41', shoe: '#0E1634' },
    cs_agent:        { style: 'polo_pro',     front: '#2596A4', frontShade: '#1E8390', rear: '#1C7C88', rearShade: '#166974', sideShade: 'rgba(9,50,62,0.14)', cuff: '#2596A4', inner: '#FFFFFF', collar: '#173263', pantsA: '#1B2752', pantsB: '#141D40', shoe: '#0F1736' },
    customer_f:      { style: 'cardigan',     front: '#F26B7A', frontShade: '#E25A69', rear: '#DA5463', rearShade: '#C74655', sideShade: 'rgba(110,22,38,0.12)', cuff: '#F26B7A', inner: '#FFF7EB', pantsA: '#243B6B', pantsB: '#1B2E55', shoe: '#172347' },
    customer_m:      { style: 'casual_top',   front: '#F0B352', frontShade: '#E0A342', rear: '#D79A3A', rearShade: '#C48A2D', sideShade: 'rgba(110,66,8,0.12)', cuff: '#F0B352', inner: '#FFFFFF', pantsA: '#233863', pantsB: '#1A2A4D', shoe: '#152040' },
    staff_manual:    { style: 'casual_top',   front: '#5D708A', frontShade: '#4D5F77', rear: '#485970', rearShade: '#3B4A5E', sideShade: 'rgba(14,22,38,0.16)', cuff: '#5D708A', inner: '#E8EEF5', pantsA: '#1E2846', pantsB: '#171F38', shoe: '#0E1428' },
    assumption_exec: { style: 'exec_suit',    front: '#3A2463', frontShade: '#2F1D52', rear: '#281847', rearShade: '#1E1138', sideShade: 'rgba(8,6,24,0.20)',   cuff: '#F3F8FC', inner: '#FFFFFF', tie: CORAL_ALERT, lapel: '#4B317D', pantsA: '#231742', pantsB: '#180F30', shoe: '#0D0920' }
  };`;

const newWardrobeBlock = `  // 100% NON-CORPORATE EXPLORER & VILLAGE CRAFTER WARDROBE (Casual Field Tunics, vests, warm scarves, trail boots — ZERO Suits/Ties!)
  const WARDROBE = {
    raka:            { style: 'cardigan',   front: '#26687A', frontShade: '#1D5261', rear: '#1B4D5B', rearShade: '#143B46', sideShade: 'rgba(8,32,42,0.16)', cuff: '#F7EFE2', inner: '#FFF9ED', lapel: '#D99B52', scarf: '#FFD56B', pantsA: '#4A5D4E', pantsB: '#3B4B3E', shoe: '#4A3222' },
    nadia:           { style: 'cardigan',   front: '#D96B43', frontShade: '#BF5934', rear: '#B3522F', rearShade: '#964223', sideShade: 'rgba(68,24,12,0.14)', cuff: '#FFF6E8', inner: '#FFFDF7', scarf: '#5CE1E6', pantsA: '#2D4C63', pantsB: '#223B4E', shoe: '#4A3222' },
    analyst_m:       { style: 'casual_top', front: '#3B7A57', frontShade: '#2E6346', rear: '#29593F', rearShade: '#1F4530', sideShade: 'rgba(8,34,20,0.15)', cuff: '#F4E8D6', inner: '#FFF9EE', collar: '#C88B4B', pantsA: '#4E5B6E', pantsB: '#3D4858', shoe: '#453020' },
    cs_agent:        { style: 'casual_top', front: '#2E8B94', frontShade: '#237178', rear: '#1F666D', rearShade: '#185056', sideShade: 'rgba(9,45,52,0.14)', cuff: '#FDF6E9', inner: '#FFFDF8', collar: '#E09F56', pantsA: '#3B4F66', pantsB: '#2D3E52', shoe: '#453020' },
    customer_f:      { style: 'cardigan',   front: '#E86878', frontShade: '#D15464', rear: '#C44B5A', rearShade: '#A83B49', sideShade: 'rgba(95,20,32,0.12)', cuff: '#FFF6EB', inner: '#FFFBF2', scarf: '#FFE082', pantsA: '#344E73', pantsB: '#283D5C', shoe: '#4D3424' },
    customer_m:      { style: 'casual_top', front: '#E5A145', frontShade: '#CE8E35', rear: '#C2832D', rearShade: '#A86E20', sideShade: 'rgba(95,55,8,0.12)', cuff: '#FFF8EC', inner: '#FFFFFF', pantsA: '#3A4F6B', pantsB: '#2C3D54', shoe: '#4A3222' },
    staff_manual:    { style: 'casual_top', front: '#7A6552', frontShade: '#635141', rear: '#594839', rearShade: '#47392C', sideShade: 'rgba(28,18,10,0.16)', cuff: '#EDE3D5', inner: '#FAF4EB', pantsA: '#3E4856', pantsB: '#2F3742', shoe: '#3B281B' },
    assumption_exec: { style: 'cardigan',   front: '#6E476B', frontShade: '#583755', rear: '#4F314C', rearShade: '#3E253C', sideShade: 'rgba(24,8,24,0.18)', cuff: '#F5EBF7', inner: '#FCF7FD', pantsA: '#382C47', pantsB: '#2A2036', shoe: '#38241A' }
  };`;

if (!code.includes(oldWardrobeBlock)) {
  throw new Error('Could not find oldWardrobeBlock');
}
code = code.replace(oldWardrobeBlock, newWardrobeBlock);

// Disable call-center headsets completely in Opsi 2 (non-corporate!)
code = code.replace(
  `const withHeadset   = !!opts.withHeadset || role === 'cs_agent';`,
  `const withHeadset   = false; // 100% Non-Corporate: zero call-center headsets!`
);

// Add warm adventurer scarf / field collar detail to cardigan & casual_top in mkInsightChar
const oldCardiganEnd = `      EL(-42, -88, 10.5, 24, wd.sideShade, outfitG);

    } else if (wd.style === 'polo_pro') {`;

const newCardiganEnd = `      EL(-42, -88, 10.5, 24, wd.sideShade, outfitG);
      // Warm Non-Corporate Explorer Scarf / Field Bandana & Diagonal Leather Satchel Strap
      PA('M -32 -140 L 28 -18 L 38 -18 L -20 -140 Z', '#8C5832', outfitG, { opacity: 0.85 });
      CI(4, -76, 5.5, GOLD_ACCENT, outfitG);
      PA('M -28 -144 C -12 -124 12 -124 28 -144 L 34 -132 C 14 -112 -14 -112 -34 -132 Z', wd.scarf || GOLD_ACCENT, outfitG);

    } else if (wd.style === 'polo_pro') {`;

if (!code.includes(oldCardiganEnd)) {
  throw new Error('Could not find oldCardiganEnd');
}
code = code.replace(oldCardiganEnd, newCardiganEnd);

// Replace upright smartphone in hand (`attachNaturalSmartphoneGrip`) with a Rolled Parchment Map Scroll / Field Sketchbook!
const oldPhoneGripStart = `    if (modeType === 'clipboard') {`;
const oldPhoneGripEnd = `      // Upright Bottom Home Indicator Pill
      R(cx - 7.5, -15.2, 15, 2.1, 'rgba(255,255,255,0.58)', 1.05, showG);
    }`;

const startIdx = code.indexOf(oldPhoneGripStart);
const endIdx = code.indexOf(oldPhoneGripEnd);
if (startIdx === -1 || endIdx === -1) {
  throw new Error('Could not find phone grip block');
}
const replacementMapScrollProp = `    if (true) {
      // 100% Non-Corporate Hand Prop: Rolled Parchment Map Scroll with Wooden Rollers & Golden Wax Seal!
      R(cx - 22, -18, 44, 15, 'rgba(20, 14, 8, 0.16)', 7, showG);
      // Wooden scroll rollers at top & bottom
      R(cx - 26, -88, 52, 9, '#7A4B28', 4.5, showG);
      CI(cx - 26, -83.5, 4.5, GOLD_ACCENT, showG);
      CI(cx + 26, -83.5, 4.5, GOLD_ACCENT, showG);
      R(cx - 26, -14, 52, 9, '#7A4B28', 4.5, showG);
      CI(cx - 26, -9.5, 4.5, GOLD_ACCENT, showG);
      CI(cx + 26, -9.5, 4.5, GOLD_ACCENT, showG);
      // Warm parchment scroll body
      R(cx - 21, -80, 42, 67, '#FDF3DC', 5, showG, { stroke: '#D9B37C', 'stroke-width': 2.0 });
      // Illustrated map trail & compass star on the parchment scroll
      PA('M ' + (cx - 13) + ' -64 Q ' + cx + ' -52 ' + (cx + 12) + ' -62 T ' + (cx + 10) + ' -32', 'none', showG, {
        stroke: '#C86D3B',
        'stroke-width': 2.6,
        'stroke-dasharray': '5 4',
        'stroke-linecap': 'round'
      });
      CI(cx - 11, -64, 4.0, TEAL, showG);
      CI(cx + 10, -32, 5.0, MINT_OK, showG);
      // Red/Gold ribbon band & wax seal
      R(cx - 21, -48, 42, 7, CORAL_ALERT, 2, showG);
      CI(cx + 4, -44.5, 6.5, GOLD_ACCENT, showG, { stroke: WHITE, 'stroke-width': 1.4 });
    }`;

code = code.slice(0, startIdx) + replacementMapScrollProp + code.slice(endIdx + oldPhoneGripEnd.length);

// ---------------------------------------------------------------------------
// 2. REPLACE OFFICE CHAIR & COMPUTER DESK WITH WOODEN CRAFTSMAN BENCH & MAP DRAFTING TABLE
// ---------------------------------------------------------------------------
const oldChairBlockStart = `    const chairAccent = opts.chairAccent || TEAL_LIGHT;
    // Floor contact shadow & 5-star ergonomic swivel chair caster base (\`y = 0\` is exact floor!)`;
const oldChairBlockEnd = `    // Cushioned Ergonomic Chair Seat Pad (\`y = -114.. -94\`)
    R(-58, -114, 112, 20, '#162856', 10, seatRigG, { stroke: chairAccent, 'stroke-width': 2.2 });`;

const chStart = code.indexOf(oldChairBlockStart);
const chEnd = code.indexOf(oldChairBlockEnd);
if (chStart === -1 || chEnd === -1) {
  throw new Error('Could not find chair block');
}
const newWoodenBenchRig = `    const chairAccent = opts.chairAccent || GOLD_ACCENT;
    // 100% Non-Corporate Carved Timber Craftsman Stool & Bench (\`y = 0\` is exact floor!)
    EL(4 * dir, 4, 88, 12, 'rgba(24, 16, 8, 0.20)', seatRigG);
    // Sturdy angled oak bench legs & cross-beam
    R(-46, -102, 16, 100, '#6E4726', 4, seatRigG);
    R( 26, -102, 16, 100, '#6E4726', 4, seatRigG);
    R(-42, -48, 80, 12, '#8C5B32', 4, seatRigG);
    CI(-34, -42, 3.5, GOLD_ACCENT, seatRigG);
    CI( 30, -42, 3.5, GOLD_ACCENT, seatRigG);
    // Warm timber backrest post
    R(dir > 0 ? -64 : 32, -236, 28, 134, '#7A4F2B', 10, seatRigG, { stroke: '#A67244', 'stroke-width': 2.0 });

    // Far Seated Leg (\`wd.pantsB\` — horizontal thigh forward + 90-deg knee + vertical shin + trail boot on floor)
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

    // Carved Oak Bench Seat Plank (\`y = -114.. -94\`)
    R(-58, -114, 114, 20, '#9C6839', 8, seatRigG, { stroke: '#C8925A', 'stroke-width': 2.2 });`;

code = code.slice(0, chStart) + newWoodenBenchRig + code.slice(chEnd + oldChairBlockEnd.length);

// Now replace `drawOfficePlant` & `drawWorkstationDesk` & `buildInsightCommandRoom` & `buildRealWorldWorkspace`
// with 100% Non-Corporate Outdoor Scenic Valley, Pine Trees, Lanterns, & Timber Mapmaker Workbench!
const oldEnvStart = `function drawOfficePlant(parent, x, y, sc = 1.0) {`;
const oldEnvEnd = `// Compact Floating Status / Confidence Meter Bar helper`;
const envS = code.indexOf(oldEnvStart);
const envE = code.indexOf(oldEnvEnd);
if (envS === -1 || envE === -1) {
  throw new Error('Could not find environment block');
}

const newOutdoorWorldBlock = `function drawOfficePlant(parent, x, y, sc = 1.0) {
  // 100% Non-Corporate Scenic Outdoor Pine Tree & Riverbank Bush!
  const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + sc + ')' }, parent);
  EL(0, 48, 48, 10, 'rgba(14,32,28,0.16)', g);
  // Warm tree trunk
  R(-9, -12, 18, 58, '#6E4726', 4, g);
  // Layered pine foliage cones
  PA('M -52 6 L 0 -58 L 52 6 Z', '#237A6E', g);
  PA('M -44 -24 L 0 -86 L 44 -24 Z', '#2E9687', g);
  PA('M -34 -54 L 0 -112 L 34 -54 Z', '#42B39F', g);
  // Small riverbank bush & flowers at base
  CI(-28, 38, 16, '#2E9687', g);
  CI( 26, 40, 14, '#38AD9B', g);
  CI(-24, 34, 4.0, GOLD_ACCENT, g);
  CI( 28, 36, 3.5, CORAL_ALERT, g);
  return g;
}

function drawWorkstationDesk(parent, x, y, w = 270, opts = {}) {
  // 100% Non-Corporate Timber Mapmaker & Bridge-Crafter Workbench (Papan Peta Perkamen + Lentera + Pahatan Kayu!)
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const monDir = opts.monDir || 1;
  const monCol = opts.monCol || TEAL_LIGHT;
  const deskH = opts.deskH || 148;
  const hw = w / 2;
  EL(0, deskH, hw * 0.96, 12, 'rgba(20,14,8,0.18)', g);
  // Sturdy Timber A-Frame Workbench Legs & Cross-Beam
  R(-hw + 16, 18, 18, deskH - 18, '#6E4726', 4, g);
  R(hw - 34,  18, 18, deskH - 18, '#6E4726', 4, g);
  R(-hw + 22, 24, w - 44, Math.min(82, deskH - 54), '#8B5A32', 8, g, { stroke: '#B57D4A', 'stroke-width': 2.0 });
  // Cross brace X on wooden workbench front
  LN('M ' + (-hw + 32) + ' 32 L ' + (hw - 32) + ' 96 M ' + (hw - 32) + ' 32 L ' + (-hw + 32) + ' 96', '#6E4726', 4.0, g);
  // Thick Hewn Oak Tabletop Plank
  R(-hw - 4, 0, w + 8, 22, '#C88D54', 8, g, { stroke: '#7A4B26', 'stroke-width': 2.2 });

  if (!opts.noMonitor) {
    const mx = monDir * (hw * 0.38);
    const monHost = opts.monParent
      ? G({ transform: 'translate(' + (x + mx).toFixed(1) + ',' + y.toFixed(1) + ')' }, opts.monParent)
      : G({ transform: 'translate(' + mx.toFixed(1) + ', 0)' }, g);
    // 100% Non-Corporate Physical Miniature Wooden Arch Bridge Model & Hanging Brass Lantern (Zero Screen/Monitor!)
    // Bridge stone abutments on tabletop
    R(-66, -38, 24, 38, '#5C7694', 5, monHost, { stroke: '#8CA6C4', 'stroke-width': 1.8 });
    R( 42, -38, 24, 38, '#5C7694', 5, monHost, { stroke: '#8CA6C4', 'stroke-width': 1.8 });
    // Arched Wooden Bridge Deck & Railings
    PA('M -68 -34 Q 0 -76 68 -34 L 68 -18 Q 0 -60 -68 -18 Z', '#D99B52', monHost, { stroke: '#6E4726', 'stroke-width': 2.2 });
    PA('M -58 -48 Q 0 -88 58 -48', 'none', monHost, { stroke: '#8B5A32', 'stroke-width': 3.0, 'stroke-dasharray': '10 6' });
    // Central Brass Lantern Post on the Miniature Bridge
    LN('M 0 -54 L 0 -98', '#6E4726', 4.5, monHost, { 'stroke-linecap': 'round' });
    LN('M -18 -98 L 18 -98', '#8B5A32', 4.0, monHost, { 'stroke-linecap': 'round' });
    const statusDot = CI(0, -110, 12, monCol, monHost, { stroke: GOLD_ACCENT, 'stroke-width': 2.5 });
    const cursorEl = CI(0, -110, 5.5, WHITE, monHost);
    // Small Pennant Flags on Bridge Piers
    const line1 = R(-56, -68, 24, 10, GOLD_ACCENT, 3, monHost);
    const line2 = R( 32, -68, 24, 10, MINT_OK, 3, monHost);
    const line3 = R(-14, -28, 28, 6, TEAL_LIGHT, 3, monHost);

    // Tactile Parchment Drafting Scroll & 4 Wooden Bridge Blocks right under the character's two hands!
    const kbX = -monDir * (hw * 0.24);
    const kbG = G({ transform: 'translate(' + kbX.toFixed(1) + ', 0)' }, g);
    R(-36, -6, 72, 6, '#8B5A32', 3, kbG);
    R(-34, -10, 68, 5, '#FDF3DC', 2.5, kbG, { stroke: '#C8925A', 'stroke-width': 1.2 });
    const keycaps = [-22, -7, 7, 22].map((kx) => R(kx - 4.8, -13.2, 9.6, 4.2, GOLD_ACCENT, 1.8, kbG, { stroke: '#7A4B26', 'stroke-width': 1.0 }));

    const ph = opts.phaseOffset !== undefined ? opts.phaseOffset : ((Math.abs(x) * 0.013) % 3.14);
    ANIM((t) => {
      const burst = getTypingBurstEnvelope(t, ph);
      statusDot.setAttribute('opacity', (0.72 + 0.28 * Math.sin(t * 3.2 + ph)).toFixed(2));
      cursorEl.setAttribute('opacity', (0.65 + 0.35 * Math.sin(t * 5.0 + ph)).toFixed(2));
      line1.setAttribute('y', (-68 + Math.sin(t * 3.0 + ph) * 1.8).toFixed(2));
      line2.setAttribute('y', (-68 + Math.cos(t * 3.0 + ph) * 1.8).toFixed(2));

      for (let ki = 0; ki < keycaps.length; ki++) {
        const press = Math.max(0, Math.sin((t + ph) * 4.25 + ki * 1.45)) * burst;
        keycaps[ki].setAttribute('y', (-13.2 + press * 2.1).toFixed(2));
        keycaps[ki].setAttribute('fill', press > 0.55 ? monCol : GOLD_ACCENT);
      }
    });
  }
  return g;
}

// Synchronized Seated Character + Carved Wooden Bench + Timber Mapmaker Workbench Unit
function mkSeatedWorkstationActor(parent, seatX, floorY, sc, role, facing = 1, opts = {}) {
  const dir = facing >= 0 ? 1 : -1;
  const unitG = G({ 'data-is-char': '1' }, parent);
  const monBgG = G({}, unitG);
  const ch = mkInsightChar(unitG, seatX, floorY, sc, role, facing, Object.assign({}, opts, {
    seated: true,
    chairAccent: opts.monCol || GOLD_ACCENT
  }));
  const deskW = opts.deskW || Math.round(256 * sc);
  const deskH = Math.round(166 * sc);
  const deskX = seatX + dir * Math.round(118 * sc);
  const deskTopY = floorY - deskH;
  const deskG = drawWorkstationDesk(unitG, deskX, deskTopY, deskW, {
    monDir: dir,
    monCol: opts.monCol || TEAL_LIGHT,
    deskH,
    noMonitor: !!opts.noMonitor,
    monParent: monBgG,
    phaseOffset: (ch && ch.anim && ch.anim.phaseOffset) || 0
  });
  return { unitG, ch, deskG, deskX, deskTopY };
}

function buildInsightCommandRoom(stage, opts = {}) {
  // 100% NON-CORPORATE SUNSET VILLAGE BRIDGE OVERLOOK (For Finale TH07 — Scenic Valley, Arch Bridge, Lanterns!)
  const { bgFar, bgMid, hero } = stage;
  const B = opts.B || 0;

  // 1. FAR PLANE: Golden-Twilight Canyon Sky, Glowing Sun/Moon, & Layered Mountain Peaks
  R(-700, -360, 3320, 1140, '#1B335E', 0, bgFar);
  R(-700, 180,  3320, 520,  '#2C5380', 0, bgFar);
  CI(1480, 190, 92, 'rgba(255, 213, 107, 0.24)', bgFar);
  CI(1480, 190, 54, '#FFE082', bgFar);

  // Soft drifting clouds
  [[-120, 140, 1.1], [480, 110, 0.95], [1120, 155, 1.05], [1680, 125, 0.9]].forEach(([cx, cy, sc]) => {
    const cg = G({ transform: 'translate(' + cx + ',' + cy + ') scale(' + sc + ')', opacity: 0.35 }, bgFar);
    R(-65, -14, 130, 28, '#FFF8E7', 14, cg);
    CI(-24, -14, 24, '#FFF8E7', cg);
    CI( 18, -18, 28, '#FFF8E7', cg);
  });

  // Distant Mountain Range & Scenic Stone Arch Bridge spanning the valley river
  PA('M -500 685 L -120 340 L 280 560 L 740 295 L 1220 550 L 1640 320 L 2180 685 Z', '#23426E', bgFar);
  PA('M -500 685 L 140 420 L 560 610 L 1040 385 L 1490 590 L 1980 410 L 2300 685 Z', '#1D5E69', bgFar);

  // Illuminated Stone-and-Timber Village Bridge in the background valley (x = 580..1180)
  const valleyBridgeG = G({ transform: 'translate(880, 465)' }, bgFar);
  R(-280, -18, 560, 24, '#C88D54', 8, valleyBridgeG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  PA('M -260 6 L -260 185 L -190 185 L -190 68 A 75 58 0 0 1 -40 68 L -40 185 L 40 185 L 40 68 A 75 58 0 0 1 190 68 L 190 185 L 260 185 L 260 6 Z', '#5C7694', valleyBridgeG, { stroke: '#8CA6C4', 'stroke-width': 2.2 });
  [-210, -70, 70, 210].forEach((lx) => {
    LN('M ' + lx + ' -18 L ' + lx + ' -54', '#7A4B26', 4.0, valleyBridgeG);
    CI(lx, -58, 10, GOLD_ACCENT, valleyBridgeG);
  });

  // 2. MIDGROUND PLANE: Timber Overlook Deck, Hanging Garden Lanterns, Pine Trees, & Rustic Map Table
  R(-700, 682, 3320, 560, '#3D2B1F', 0, bgMid);
  R(-700, 682, 3320, 14, '#C88D54', 0, bgMid);
  for (let fx = -360; fx <= 2280; fx += 180) {
    LN('M ' + fx + ' 696 L ' + (fx - 60) + ' 1080', '#2A1D14', 3.0, bgMid, { opacity: 0.45 });
  }

  // Hanging warm village lanterns along top timber pergola beam
  R(-400, 12, 2720, 18, '#6E4726', 6, bgMid);
  [290, 880, 1460].forEach((lx, li) => {
    LN('M ' + lx + ' 30 L ' + lx + ' 68', '#8C5B32', 4.0, bgMid);
    CI(lx, 78, 18, li === 1 ? GOLD_ACCENT : TEAL_LIGHT, bgMid, { stroke: WHITE, 'stroke-width': 2.2 });
    drawVolumetricSpotlight(bgMid, lx, 82, lx, 695, 140, 410, li === 1 ? 'rgba(255,213,107,0.10)' : 'rgba(92,225,230,0.09)');
  });

  // Background Village Mapmakers seated at a Rustic Timber Map Table (x = 660..1090)
  const bgCrewG = G({ 'data-is-char': '1' }, bgMid);
  const rearConsoleMonBg = G({ transform: 'translate(880, 566)' }, bgCrewG);
  const bgNadia = mkInsightChar(bgCrewG, 755, 696, 0.80, 'nadia', 1, {
    seated: true,
    chairAccent: GOLD_ACCENT
  });
  const bgAgent = mkInsightChar(bgCrewG, 1005, 696, 0.80, opts.teamWaveAfter ? 'customer_f' : 'cs_agent', -1, {
    seated: true,
    chairAccent: MINT_OK
  });

  const rearConsole = G({ transform: 'translate(880, 566)' }, bgCrewG);
  R(-235, 0, 470, 134, '#7A4F2B', 16, rearConsole, { stroke: '#C8925A', 'stroke-width': 2.8 });
  R(-248, -12, 496, 18, '#D99B52', 8, rearConsole, { stroke: '#6E4726', 'stroke-width': 2.0 });
  R(-192, 26, 384, 74, '#5C3A1E', 10, rearConsole, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });

  // Dual Parchment Scrolls on Timber Table Deck
  const kbLeftG = G({ transform: 'translate(-58, -12)' }, rearConsole);
  R(-28, -8, 56, 6, '#FDF3DC', 3, kbLeftG);
  const leftKeys = [-16, -5, 6, 17].map((kx) => R(kx - 3.8, -11.2, 7.6, 3.6, GOLD_ACCENT, 1.4, kbLeftG));

  const kbRightG = G({ transform: 'translate(58, -12)' }, rearConsole);
  R(-28, -8, 56, 6, '#FDF3DC', 3, kbRightG);
  const rightKeys = [-16, -5, 6, 17].map((kx) => R(kx - 3.8, -11.2, 7.6, 3.6, MINT_OK, 1.4, kbRightG));

  const conG = G({}, rearConsoleMonBg);
  let conAnimNodes = [];
  for (let bi = -90; bi <= 90; bi += 30) {
    const bh = 16 + (Math.abs(bi) % 3) * 12;
    conAnimNodes.push(R(bi - 5, -20 - bh, 10, bh, bi % 60 === 0 ? GOLD_ACCENT : MINT_OK, 4, conG));
  }

  drawOfficePlant(bgMid, 125, 648, 0.96);
  drawOfficePlant(bgMid, 1795, 648, 0.96);

  const bgNadiaTimeline = opts.teamWaveAfter !== undefined
    ? [
        { t: B + 0.00,               dur: 0.00, pose: 'typingSeated' },
        { t: B + opts.teamWaveAfter, dur: 0.95, pose: 'wave' }
      ]
    : [
        { t: B + 0.00,  dur: 0.00, pose: 'typingSeated' },
        { t: B + 2.10,  dur: 1.05, pose: 'inspectMonitorSeated' },
        { t: B + 4.50,  dur: 1.05, pose: 'pointRight' },
        { t: B + 7.10,  dur: 1.05, pose: 'typingSeated' }
      ];

  const bgAgentTimeline = opts.teamWaveAfter !== undefined
    ? [
        { t: B + 0.00,               dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: B + opts.teamWaveAfter, dur: 0.95, pose: 'wave' }
      ]
    : [
        { t: B + 0.00,  dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: B + 1.85,  dur: 1.05, pose: 'typingSeated' },
        { t: B + 4.80,  dur: 1.05, pose: 'nodApproveSeated' }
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
      leftKeys[i].setAttribute('y', (-11.2 + pL * 1.8).toFixed(2));
      const pR = Math.max(0, Math.sin((t + phA) * 4.25 + i * 1.45)) * bA;
      rightKeys[i].setAttribute('y', (-11.2 + pR * 1.8).toFixed(2));
    }
  });

  drawVolumetricSpotlight(hero, 395, -40, 395, 920, 220, 520, 'rgba(255,250,224,0.08)');
  return { bgFar, bgMid, hero, bgNadia, bgAgent };
}

/* ============================================================================
   100% NON-CORPORATE OUTDOOR SCENIC VALLEY, RIVER CANYON, & GARDEN BRIDGE WORLDS
============================================================================ */
function buildRealWorldWorkspace(stage, variant = 'crm_office_warm') {
  const { bgFar, bgMid, hero } = stage;

  if (variant === 'customer_lounge_full') {
    // Warm Golden-Hour Riverside Garden & Village Bridge Plaza (-480..2400)
    R(-480, -320, 2880, 1020, '#FBE6C8', 0, bgFar);
    R(-480, -320, 2880, 240,  '#FFF4E2', 0, bgFar);
    // Warm golden sun & soft clouds
    CI(1520, 185, 86, 'rgba(255, 198, 92, 0.32)', bgFar);
    CI(1520, 185, 52, '#FFD166', bgFar);
    // Rolling sunset valley hills & distant river
    PA('M -480 695 L -80 410 L 380 560 L 920 380 L 1460 545 L 1940 395 L 2400 695 Z', '#E2B488', bgFar);
    PA('M -480 695 L 180 485 L 680 610 L 1220 465 L 1760 595 L 2400 475 L 2400 695 Z', '#529E92', bgMid);
    // Flowing golden-teal river ribbon along the valley edge
    R(-480, 625, 2880, 72, '#2B8C99', 0, bgMid);
    LN('M -420 655 L 2320 655', '#88E8EE', 3.2, bgMid, { 'stroke-dasharray': '48 34', opacity: 0.75 });

    // Hanging Warm Garden Festoon Lanterns on Top Timber Pergola Beam
    R(-480, 8, 2880, 18, '#6E4726', 6, bgMid);
    [480, 960, 1480].forEach((lx) => {
      LN('M ' + lx + ' 26 L ' + lx + ' 88', '#7A4B26', 3.5, bgMid);
      PA('M ' + (lx - 42) + ' 88 C ' + (lx - 32) + ' 56 ' + (lx + 32) + ' 56 ' + (lx + 42) + ' 88 Z', '#C87A3B', bgMid);
      CI(lx, 94, 14, '#FFF3B0', bgMid);
      drawVolumetricSpotlight(bgMid, lx, 98, lx, 705, 92, 370, 'rgba(255,226,172,0.22)');
    });
    drawOfficePlant(bgMid, 105, 646, 0.96);
    drawOfficePlant(bgMid, 1815, 646, 0.96);
    // Warm Timber & Cobblestone Village Boardwalk Floor
    R(-480, 695, 2880, 520, '#5E422F', 0, bgMid);
    R(-480, 695, 2880, 14, '#C88D54', 0, bgMid);
    return { hero };
  }

  if (variant === 'voc_command_dark') {
    // Scenic Twilight River Canyon & Lantern-Lit Stone Pier (-480..2400)
    R(-480, -320, 2880, 1030, '#142850', 0, bgFar);
    R(-480, 220,  2880, 480,  '#1E3B6E', 0, bgFar);
    // Crescent moon & stars in twilight sky
    CI(1620, 155, 42, '#FFE89E', bgFar);
    CI(1636, 145, 36, '#142850', bgFar);
    [[240, 120], [520, 95], [880, 135], [1240, 105], [1420, 165]].forEach(([sx, sy]) => {
      CI(sx, sy, 3.0, '#FFF8D6', bgFar, { opacity: 0.75 });
    });
    // Layered Twilight Canyon Ridges & Flowing River
    PA('M -480 695 L -60 365 L 410 555 L 910 345 L 1420 540 L 1890 360 L 2400 695 Z', '#1B3564', bgFar);
    PA('M -480 695 L 210 465 L 720 605 L 1240 450 L 1780 595 L 2400 470 L 2400 695 Z', '#195463', bgMid);
    R(-480, 632, 2880, 65, '#13405E', 0, bgMid);
    LN('M -380 662 L 2280 662', TEAL_LIGHT, 3.0, bgMid, { 'stroke-dasharray': '54 38', opacity: 0.55 });

    drawOfficePlant(bgMid, 95, 648, 0.94);
    drawOfficePlant(bgMid, 1825, 648, 0.94);
    // Carved Canyon Stone & Timber Pier Floor
    R(-480, 695, 2880, 520, '#101D3B', 0, bgMid);
    R(-480, 695, 2880, 12, '#C88D54', 0, bgMid);
    drawVolumetricSpotlight(bgMid, 960, -40, 960, 820, 420, 1280, 'rgba(92,225,230,0.08)');
    return { hero };
  }

  // Default ('crm_office_warm'): Sunny Day River Valley, Meadow Hills, Pine Trees, & Timber Pier!
  R(-480, -320, 2880, 1020, '#D4EFFC', 0, bgFar);
  R(-480, -320, 2880, 230,  '#EAF8FE', 0, bgFar);
  // Warm Sun & Soft White Clouds
  CI(1580, 155, 76, 'rgba(255, 224, 130, 0.38)', bgFar);
  CI(1580, 155, 46, '#FFD56B', bgFar);
  [[220, 135, 1.0], [780, 110, 1.12], [1280, 145, 0.92]].forEach(([cx, cy, sc]) => {
    const cg = G({ transform: 'translate(' + cx + ',' + cy + ') scale(' + sc + ')' }, bgFar);
    R(-68, -15, 136, 30, '#FFFFFF', 15, cg, { opacity: 0.88 });
    CI(-24, -15, 25, '#FFFFFF', cg, { opacity: 0.88 });
    CI( 20, -19, 29, '#FFFFFF', cg, { opacity: 0.88 });
  });

  // Distant Blue-Teal Mountain Peaks & Rolling Green Meadow Hills
  PA('M -480 695 L -90 360 L 380 555 L 880 335 L 1390 540 L 1860 350 L 2400 695 Z', '#9CC7E0', bgFar);
  PA('M -480 695 L 180 465 L 690 600 L 1190 445 L 1710 585 L 2400 455 L 2400 695 Z', '#58B09C', bgMid);
  // Sparkling Valley River Stream along the meadow edge
  R(-480, 632, 2880, 65, '#349FB0', 0, bgMid);
  LN('M -420 662 L 2320 662', '#B5F6FA', 3.4, bgMid, { 'stroke-dasharray': '52 36', opacity: 0.80 });

  drawOfficePlant(bgMid, 105, 646, 0.98);
  drawOfficePlant(bgMid, 1815, 646, 0.98);

  // Warm Timber & Stone Village Bridge Pier Floor
  R(-480, 695, 2880, 520, '#4A3525', 0, bgMid);
  R(-480, 695, 2880, 14, '#D99B52', 0, bgMid, { stroke: '#7A4B26', 'stroke-width': 2.0 });
  return { hero };
}

`;

code = code.slice(0, envS) + newOutdoorWorldBlock + code.slice(envE);

// ---------------------------------------------------------------------------
// 3. UPGRADE SCENE 06 (B04: 00:34.01 – 00:39.00) INTO THE MOVING WOODEN BOAT
//    WITH CHARACTERS HOLDING OARS/PADDLES & ROWING ACROSS THE RIVER!
// ---------------------------------------------------------------------------
const oldB04Start = `/* ============================================================================
   BLOK 06 · B04 (Slot 5: 75.0..90.0s | Video 00:34.01 – 00:39.00 · dur = 4.99s)`;
const oldB04End = `/* ============================================================================
   BLOK 07 · B05 (Slot 6: 90.0..105.0s | Video 00:39.00 – 00:44.76 · dur = 5.76s)`;
const b04S = code.indexOf(oldB04Start);
const b04E = code.indexOf(oldB04End);
if (b04S === -1 || b04E === -1) {
  throw new Error('Could not find B04 block');
}

const newB04BoatScene = `/* ============================================================================
   BLOK 06 · B04 (Slot 5: 75.0..90.0s | Video 00:34.01 – 00:39.00 · dur = 4.99s)
   VO (lt = 0.00..4.99s):
   "atau penyesuaian proses kerja(0.21-1.24) dan pelatihan pengguna(1.41-2.41)
    tanpa harus mengubah sistem itu sendiri.(2.41-4.73)"
   ANALOGI METAFORA NON-CORPORATE: RAMBU PANDUAN CARA KERJA & LATIHAN MENDAYUNG PERAHU BERSAMA DI SUNGAI
   - Kiri: Raka di tepi dermaga kayu memandu Papan Rambu Urutan Dayung 1-2-3 ("Atur Cara Kerja ✓") & Lencana "Latih Tim ✓"
   - Kanan-Tengah: Nadia & Pendayung di atas Perahu Kayu yang Melaju Mulus di Air Sungai sambil memegang Tongkat Dayung!
============================================================================ */
{
  const B = 75.0;
  const s = createStage('b04_workflow_adjustment_and_user_training', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // Expanded sparkling river channel across the lower stage (\`y = 665..865\`) for the moving boat!
  R(-480, 665, 2880, 195, '#1E7E90', 0, env.hero);
  R(-480, 665, 2880, 10, '#7CE8F0', 0, env.hero, { opacity: 0.75 });
  const waveLine1 = LN('M -380 725 L 2280 725', '#9CF4FA', 3.6, env.hero, { 'stroke-dasharray': '54 38', 'stroke-linecap': 'round', opacity: 0.72 });
  const waveLine2 = LN('M -320 795 L 2240 795', '#68D8E3', 3.2, env.hero, { 'stroke-dasharray': '42 32', 'stroke-linecap': 'round', opacity: 0.65 });

  // Left Wooden Pier Deck where Raka stands (\`x = -120..360, y = 650..865\`)
  R(-120, 658, 465, 210, '#6E4726', 8, env.hero);
  R(-125, 648, 475, 20, '#C88D54', 8, env.hero, { stroke: '#5C381C', 'stroke-width': 2.4 });
  [-60, 80, 220, 320].forEach((px) => R(px, 668, 22, 195, '#4E3119', 4, env.hero));

  const raka = mkInsightChar(env.hero, 185, 652, 0.90, 'raka', 1);

  // Visual 1 (\`B + 0.20s\`): Wooden Guidepost Signboard — Atur Cara Kerja (\`cx = 555, cy = 375\`)
  const sopCard = G({ transform: 'translate(555, 375)' }, env.hero);
  R(-140, -105, 280, 210, '#5C3A1E', 24, sopCard, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.4,
    filter: 'url(#cardShadow)'
  });
  R(-124, -89, 248, 132, '#FDF3DC', 16, sopCard, { stroke: '#C8925A', 'stroke-width': 2.2 });
  CI(-68, -56, 10, TEAL, sopCard);
  LN('M -44 -56 L 78 -56', '#5C3A1E', 5.0, sopCard, { 'stroke-linecap': 'round' });
  CI(-68, -24, 10, '#D96B43', sopCard);
  LN('M -44 -24 L 78 -24', '#5C3A1E', 5.0, sopCard, { 'stroke-linecap': 'round' });
  CI(-68, 8, 10, MINT_OK, sopCard);
  LN('M -44 8 L 78 8', '#5C3A1E', 5.0, sopCard, { 'stroke-linecap': 'round' });
  TX(0, 76, 'Atur Cara Kerja', 18.5, GOLD_ACCENT, sopCard, { weight: 700 });
  drawAnimCheck(sopCard, 104, -76, B + 1.15, 17, WHITE, MINT_OK);
  REV(sopCard, B + 0.20, 0, -18);

  // Visual 2 (\`B + 1.45s\`): Wooden Paddle & Teamwork Training Badge — Latih Pengguna (\`cx = 885, cy = 375\`)
  const trainCard = G({ transform: 'translate(885, 375)' }, env.hero);
  R(-140, -105, 280, 210, '#1B4D5B', 24, trainCard, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.4,
    filter: 'url(#cardShadow)'
  });
  CI(0, -24, 52, '#123540', trainCard, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  // Crossed wooden oars icon
  LN('M -30 6 L 30 -54 M -30 -54 L 30 6', '#E5A963', 5.5, trainCard, { 'stroke-linecap': 'round' });
  EL(26, -50, 14, 7, GOLD_ACCENT, trainCard, { transform: 'rotate(-45 26 -50)' });
  EL(-26, -50, 14, 7, TEAL_LIGHT, trainCard, { transform: 'rotate(45 -26 -50)' });
  TX(0, 76, 'Latih Pengguna', 18.5, WHITE, trainCard, { weight: 700 });
  drawAnimCheck(trainCard, 104, -76, B + 2.30, 17, WHITE, MINT_OK);
  REV(trainCard, B + 1.45, 0, -18);

  // Visual 3 (\`B + 2.55s\`): Tanpa Bongkar Perahu/Dermaga Pill (\`cx = 720, y = 545\`)
  const noCodePill = G({ transform: 'translate(720, 545)' }, env.hero);
  R(-225, -24, 450, 48, MINT_OK, 24, noCodePill, { stroke: WHITE, 'stroke-width': 2.5, filter: 'url(#cardShadow)' });
  TX(-16, 7, 'Tanpa Bongkar Bangunan Utama', 17.5, NAVY_DEEP, noCodePill, { weight: 700 });
  drawAnimCheck(noCodePill, 188, 0, B + 3.30, 17, WHITE, NAVY);
  REV(noCodePill, B + 2.55, 0, 14);

  // MOVING WOODEN EXPEDITION BOAT + 2 ROWERS HOLDING OARS IN HAND (\`boatWrap\`)!
  const boatWrap = G({ transform: 'translate(1320, 735)', 'data-self-tf': '1' }, env.hero);
  // Boat wake ripples behind stern
  const wakeG = G({}, boatWrap);
  EL(-295, 22, 56, 9, 'rgba(181, 246, 250, 0.65)', wakeG);
  EL(-355, 26, 38, 6, 'rgba(181, 246, 250, 0.45)', wakeG);

  // Rowers placed inside the boat hull (\`nadia\` at \`x = -85\`, \`cs_agent\` at \`x = +95\`)
  const rower1 = mkInsightChar(boatWrap, -85, 18, 0.80, 'nadia', 1, { seated: true });
  const rower2 = mkInsightChar(boatWrap,  95, 18, 0.80, 'cs_agent', 1, { seated: true });
  // Hide stool legs inside boat hull
  [rower1, rower2].forEach((rw) => {
    if (rw && rw.root && rw.root.el && rw.root.el.firstChild) {
      rw.root.el.firstChild.setAttribute('opacity', '0');
    }
  });

  // Carved Wooden Boat Hull layered over the lower legs so the crew sits naturally inside the boat!
  const hullG = G({}, boatWrap);
  PA('M -265 -36 L 285 -36 L 225 32 L -215 32 Z', '#8B5A32', hullG, {
    stroke: '#5C381C',
    'stroke-width': 3.4,
    filter: 'url(#cardShadow)'
  });
  PA('M -252 -12 L 266 -12 L 238 14 L -226 14 Z', '#A87042', hullG);
  R(-272, -44, 564, 12, '#D99B52', 6, hullG, { stroke: '#5C381C', 'stroke-width': 2.0 });
  // Golden Prow Lanterne at the front of the boat
  PA('M 268 -44 Q 305 -88 282 -118', 'none', hullG, { stroke: '#7A4B26', 'stroke-width': 6.0, 'stroke-linecap': 'round' });
  CI(282, -122, 14, GOLD_ACCENT, hullG, { stroke: WHITE, 'stroke-width': 2.2 });

  // Synchronized Wooden Oars / Paddles gripped directly by Rower 1 (\`x = -38\`) and Rower 2 (\`x = +142\`) dipping into the river!
  function createRowerPaddle(px) {
    const pPivot = G({ transform: 'translate(' + px + ', -44)', 'data-self-tf': '1' }, boatWrap);
    // Oarlock brass ring on gunwale
    CI(0, 6, 8, GOLD_ACCENT, pPivot, { stroke: '#5C381C', 'stroke-width': 2.0 });
    const shaftG = G({}, pPivot);
    // Oar handle aligned directly with the character's hands (\`y = -28..+88\`)
    LN('M -12 -28 L 22 92', '#5C381C', 8.5, shaftG, { 'stroke-linecap': 'round' });
    LN('M -12 -28 L 22 92', '#D99B52', 4.5, shaftG, { 'stroke-linecap': 'round' });
    CI(-12, -28, 6.0, GOLD_ACCENT, shaftG, { stroke: '#5C381C', 'stroke-width': 1.6 });
    // Paddle blade dipping into the water
    PA('M 12 74 L 30 68 L 44 118 L 18 124 Z', GOLD_ACCENT, shaftG, { stroke: '#5C381C', 'stroke-width': 2.2 });
    // Water splash droplet ring around blade
    EL(30, 108, 22, 6, 'rgba(181, 246, 250, 0.75)', shaftG);
    return shaftG;
  }
  const paddle1 = createRowerPaddle(-38);
  const paddle2 = createRowerPaddle(142);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    // Continuous river water flow & forward boat glide across the valley stream!
    waveLine1.setAttribute('stroke-dashoffset', (t * 68).toFixed(1));
    waveLine2.setAttribute('stroke-dashoffset', (t * 52).toFixed(1));

    const glideU = clamp01(lt / 6.5);
    const boatX = lerp(1240, 1510, easeInOutCubic(glideU));
    const boatBob = Math.sin(t * 3.2) * 4.5;
    const boatPitch = Math.cos(t * 3.2) * 1.2;
    boatWrap.setAttribute(
      'transform',
      'translate(' + boatX.toFixed(1) + ',' + (735 + boatBob).toFixed(1) + ') rotate(' + boatPitch.toFixed(2) + ')'
    );

    // Synchronized rowing stroke cycle for both paddles & rowers
    const rowAng = Math.sin(t * 4.2) * 24;
    paddle1.setAttribute('transform', 'rotate(' + rowAng.toFixed(2) + ')');
    paddle2.setAttribute('transform', 'rotate(' + rowAng.toFixed(2) + ')');

    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.40, dur: 0.85, pose: 'pointRight' },
        { t: B + 2.55, dur: 0.85, pose: 'wave' }
      ],
      false
    );
    animateLeadPresenter(rower1, t, B, [{ t: B, dur: 0, pose: 'typingSeated' }], false);
    animateLeadPresenter(rower2, t, B, [{ t: B, dur: 0, pose: 'typingSeated' }], false);
  });
}

`;

code = code.slice(0, b04S) + newB04BoatScene + code.slice(b04E);

// ---------------------------------------------------------------------------
// 4. TRANSFORM SCENE 09 (TH03: 00:56.81 – 01:03.14) FROM AN INDOOR CORPORATE
//    MEETING ROOM INTO AN OUTDOOR TIMBER VALLEY PAVILION & 3-TIER WOODEN SIEVE!
// ---------------------------------------------------------------------------
const oldTh03BgStart = `  // 1. ARCHITECTURAL DAYLIGHT MEETING ROOM IN 3/4 PERSPECTIVE
  {`;
const oldTh03BgEnd = `  s.dofFn = () => ({ far: 2.5, mid: 1.05, hero: 0.0, bokeh: 10.5 });`;
const th03S = code.indexOf(oldTh03BgStart);
const th03E = code.indexOf(oldTh03BgEnd);
if (th03S === -1 || th03E === -1) {
  throw new Error('Could not find TH03 background block');
}

const newTh03OutdoorPavilion = `  // 1. 100% NON-CORPORATE OUTDOOR TIMBER PAVILION OVERLOOKING THE VALLEY RIVER IN 3/4 PERSPECTIVE
  {
    const { bgFar, bgMid } = s;
    R(-320, -240, 2560, 1340, '#D4EFFC', 0, bgFar);
    CI(1560, 165, 68, 'rgba(255, 220, 120, 0.36)', bgFar);
    CI(1560, 165, 42, '#FFD56B', bgFar);
    // Distant Valley Mountains & River
    PA('M -320 720 L 120 350 L 580 540 L 1080 320 L 1580 520 L 2040 340 L 2240 720 Z', '#96C3DE', bgFar);
    PA('M -320 720 L 240 460 L 760 595 L 1280 440 L 1820 580 L 2240 460 L 2240 720 Z', '#52AA96', bgMid);
    R(-320, 650, 2560, 75, '#2E96A6', 0, bgMid);
    LN('M -260 685 L 2180 685', '#B2F4F8', 3.4, bgMid, { 'stroke-dasharray': '48 34', opacity: 0.80 });

    // Outdoor Timber Pergola Pillars & Warm Wooden Deck
    [-60, 340, 1420, 1840].forEach((px) => {
      R(px, -40, 34, 780, '#6E4726', 6, bgMid, { stroke: '#9C6839', 'stroke-width': 2.0 });
    });
    R(-180, 24, 2160, 28, '#7A4F2B', 8, bgMid, { stroke: '#C8925A', 'stroke-width': 2.4 });
    drawOfficePlant(bgMid, 165, 665, 1.02);
    drawOfficePlant(bgMid, 1640, 665, 1.02);
    R(-320, 720, 2560, 420, '#4E3624', 0, bgMid);
    R(-320, 720, 2560, 16, '#C88D54', 0, bgMid);
  }

  `;

code = code.slice(0, th03S) + newTh03OutdoorPavilion + code.slice(th03E);

// Also replace the laptop in TH03 foreground OTS with a Rolled Parchment Map Scroll on the wooden rail!
code = code.replace(
  `PA('M 18 864 L 494 872 C 510 872 522 882 526 898 L 562 1095 L -22 1095 L -2 884 C 0 871 8 864 18 864 Z', '#5A6C86', fgLaptopG);`,
  `R(48, 912, 380, 44, '#FDF3DC', 18, fgLaptopG, { stroke: '#C8925A', 'stroke-width': 4.0 });`
);

// ---------------------------------------------------------------------------
// 5. TRANSFORM ALL REMAINING CORPORATE LABELS & CONTAINERS INTO NON-CORPORATE
//    OUTDOOR / BRIDGE / VILLAGE METAPHORS FOR LEVEL DEVELOPING
// ---------------------------------------------------------------------------
const textReplacements = [
  // Pop-up chapter cards -> warm Indonesian metaphor chapter titles
  [`'Turn Priority Gaps into Concrete Options'`, `'Ubah Titik Prioritas Jadi Langkah Nyata'`],
  [`'Hidden Risk of Over-Customization'`, `'Bahaya Bangunan Tambal-Sulam yang Rumit'`],
  [`'Feasibility Check Before Final Pitch'`, `'Saring & Uji Dulu Sebelum Diajukan'`],
  [`'Customer Impact Over Tech Convenience'`, `'Kenyamanan Pengguna di Atas Kemudahan Tukang'`],
  [`'The Final Recommendation Blueprint'`, `'Peta Besar Rekomendasi Penyeberangan'`],

  // Scene 01 (TH01)
  [`'Gap Ditemukan'`, `'Celah Ditemukan'`],
  [`'Prioritas Jelas'`, `'Prioritas #1 Jelas'`],
  [`'Jembatan Solusi'`, `'Jembatan Seberang'`],
  [`'Analisis Saja Tidak Cukup Tanpa Solusi'`, `'Analisis Saja Belum Menyeberangkan Warga'`],

  // Scene 02 (B01)
  [`'Tanpa Opsi'`, `'Tanpa Langkah'`],
  [`'Konkret'`, `'Nyata'`],
  [`'Temuan Gap'`, `'Tumpukan Peta'`],
  [`'Bagi Organisasi'`, `'Tanpa Jembatan'`],

  // Scene 03 (TH02)
  [`'Actionable CRM Recommendation'`, `'Kompas Penunjuk Solusi Nyata'`],
  [`'Opsi Fitur'`, `'Pilihan Cara'`],
  [`'Uji Kelayakan'`, `'Uji Kemampuan'`],
  [`'Dampak Nyata'`, `'Nyaman Dilewati'`],
  [`'Rekomendasi Bisa Dijalankan'`, `'Solusi Siap Dikerjakan'`],

  // Scene 04 (B02)
  [`'Gap Prioritas'`, `'Titik Prioritas'`],
  [`'Upgrade Fitur'`, `'Tambah Papan Baru'`],
  [`'Integrasi Sistem'`, `'Sambung Saluran Air'`],
  [`'SOP & Pelatihan'`, `'Rambu & Latihan'`],

  // Scene 07 (B05)
  [`'Kustomisasi Sistem'`, `'Mesin Tambal-Sulam'`],
  [`'MAINTENANCE'`, `'RAWAT MESIN'`],
  [`'Risiko Kompleksitas !'`, `'Sulit Dirawat Nantinya !'`],

  // Scene 08 (B06) — Non-Corporate Metaphor: Simple Wooden Footbridge Guidepost vs Over-Engineered 12-Padlock Iron Gate!
  [`'CRM TICKET · SOP STANDAR'`, `'JEMBATAN KAYU · 3 RAMBU MUDAH'`],
  [`'01 · Nama & Kontak'`, `'01 · Lihat Rambu Arah'`],
  [`'02 · Kategori Keluhan'`, `'02 · Ikuti Jalur Aman'`],
  [`'03 · Tindakan Solusi'`, `'03 · Seberangi Tertib'`],
  [`'SOP 3 Langkah'`, `'Rambu 3 Langkah'`],
  [`'Pelatihan Agen'`, `'Latihan Warga'`],
  [`'CRM FORM KUSTOM · 42 FIELD WAJIB *'`, `'GERBANG MESIN RUMIT · 42 GEMBOK *'`],
  [`'+34 Field Wajib *'`, `'+34 Gembok Besi *'`],
  [`'Field Kustom #'`, `'Gembok Rantai #'`],
  [`'! Wajib 4x Approval & Validasi Script Kustom'`, `'! Wajib Buka 4 Palang & Putar 12 Tuas Roda Gigi'`],
  [`'Kustomisasi Berlebih (Gap Non-Fungsional)'`, `'Mesin Berlebihan untuk Masalah Sepele'`],

  // Scene 09 (TH03)
  [`'FEASIBILITY FILTER'`, `'SARINGAN UJI SOLUSI'`],
  [`'01 · Daftar Opsi Solusi'`, `'01 · Kumpulkan Pilihan'`],
  [`'02 · Uji Kelayakan'`, `'02 · Saring Kemampuan'`],
  [`'03 · Rekomendasi Akhir'`, `'03 · Solusi Terpilih'`],

  // Scene 10 (B07)
  [`'Biaya & Waktu'`, `'Cukup Biaya & Waktu'`],
  [`'Kesiapan SDM'`, `'Tenaga Tukang Siap'`],
  [`'Selaras Solusi CRM'`, `'Pas dengan Pondasi'`],

  // Scene 11 (TH04)
  [`'LUBANG KUNCI SEMPIT (TEKNIS)'`, `'TEMBOK LUBANG KUNCI (TUKANG)'`],
  [`'IT OK'`, `'PASANG OK'`],
  [`'Kemudahan Teknis Semata'`, `'Mudah bagi Pembuat Saja'`],
  [`'JENDELA PANORAMA PELANGGAN'`, `'JENDELA PANORAMA WARGA'`],
  [`'Pelanggan'`, `'Warga Seberang'`],
  [`'Sudut Pandang Pelanggan'`, `'Sudut Pandang Pengguna'`],

  // Scene 12 (B08)
  [`'Opsi Murah & Cepat'`, `'Jembatan Murah & Cepat'`],
  [`'Nyaman bagi Pelanggan'`, `'Diuji Aman Dilewati'`],
  [`'Tanpa Uji Pelanggan'`, `'Papan Rapuh Tanpa Diuji'`],

  // Scene 13 (B09)
  [`'Identifikasi Gap'`, `'Temukan Celah'`],
  [`'Lintas Instrumen'`, `'Sambung 3 Jalur'`],

  // Scene 14 (B10)
  [`'Skala Prioritas'`, `'Bendera Prioritas'`],
  [`'Opsi Penutupan'`, `'Pilihan Jembatan'`],
  [`'Kelayakan & Dampak'`, `'Uji & Kenyamanan'`],

  // Scene 16 (B11)
  [`'Keluaran Akhir'`, `'Peta Siap Pakai'`],
  [`'Organisasi'`, `'Pengurus Desa'`],

  // Scene 17 (TH06) — Warm Timber Map Board in the Valley Pavilion
  [`'Opsi Konkret'`, `'Solusi Nyata'`],
  [`'Laporan Akhir'`, `'Peta Akhir'`],
  [`'Siap Ditindaklanjuti'`, `'Siap Dikerjakan Bersama'`]
];

for (const [fromStr, toStr] of textReplacements) {
  code = code.split(fromStr).join(toStr);
}

// Style the large presentation board in Scene 17 (TH06) and Binder in Scene 14 (B10) as Warm Carved Timber & Parchment Map Boards instead of dark blue monitors!
code = code.replace(
  `// Domain-Authentic Enterprise CRM Window Frame Shell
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
  CI(-hw + (compact ? 48 : 60), -hh + 25, dotR, MINT_OK, g);`,
  `// 100% Non-Corporate Carved Timber & Brass Signboard Frame Shell
function drawCrmWindowShell(parent, x, y, w, h, moduleTitle, accentCol = TEAL_LIGHT, badgeTxt = 'SARING') {
  const g = G({ transform: 'translate(' + x + ',' + y + ')' }, parent);
  const hw = w / 2, hh = h / 2;
  R(-hw, -hh, w, h, '#263E4D', 24, g, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.6,
    filter: 'url(#cardShadow)'
  });
  R(-hw + 4, -hh + 4, w - 8, 42, '#6E4726', 18, g);
  const compact = w < 340;
  const dotR = compact ? 4.4 : 5.2;
  CI(-hw + (compact ? 20 : 28), -hh + 25, dotR, GOLD_ACCENT, g);
  CI(-hw + (compact ? 38 : 48), -hh + 25, dotR, GOLD_ACCENT, g);`
);

// Replace Bistro Cafe Side-Table & Coffee Cup with a Wooden Trail Milestone Post & Golden Lantern!
code = code.replace(
  `// Warm Bistro Side-Table + Ceramic Latte Cup for Real Customer Lounge Activity Scenes
function drawCafeSideTable(parent, x, floorY) {
  const g = G({ transform: 'translate(' + x + ',' + floorY + ')' }, parent);
  EL(0, 0, 58, 10, 'rgba(10,20,48,0.16)', g);
  EL(0, -4, 42, 8, '#4F5F76', g);
  R(-7, -148, 14, 144, '#6A7B93', 4, g);
  EL(0, -148, 68, 15, '#A86D3E', g);
  EL(0, -152, 68, 15, OAK_WARM, g);
  // Warm ceramic coffee cup & saucer
  EL(-16, -156, 19, 5, '#FFFFFF', g);
  PA('M -28 -175 L -4 -175 L -7 -157 L -25 -157 Z', '#F26B7A', g);
  PA('M -4 -172 C 4 -172 4 -161 -5 -161', 'none', g, { stroke: '#F26B7A', 'stroke-width': 3.0 });
  PA('M -20 -182 Q -23 -191 -18 -198 M -11 -182 Q -14 -191 -9 -198', 'none', g, {
    stroke: 'rgba(255,255,255,0.65)',
    'stroke-width': 2.0,
    'stroke-linecap': 'round'
  });
  return g;
}`,
  `// 100% Non-Corporate Carved Wooden Trail Milestone Post & Brass Wayfinder Lantern
function drawCafeSideTable(parent, x, floorY) {
  const g = G({ transform: 'translate(' + x + ',' + floorY + ')' }, parent);
  EL(0, 0, 52, 10, 'rgba(24,16,8,0.18)', g);
  R(-28, -18, 56, 18, '#5C3A1E', 6, g, { stroke: '#8C5B32', 'stroke-width': 2.0 });
  R(-11, -172, 22, 156, '#7A4F2B', 5, g, { stroke: '#A87042', 'stroke-width': 2.0 });
  // Wooden directional arrow sign & hanging lantern
  PA('M -44 -148 L 42 -148 L 58 -132 L 42 -116 L -44 -116 Z', '#D99B52', g, { stroke: '#5C3A1E', 'stroke-width': 2.2 });
  CI(-26, -132, 5, GOLD_ACCENT, g);
  LN('M 0 -172 L 36 -172 L 36 -152', '#5C3A1E', 4.0, g);
  CI(36, -144, 11, GOLD_ACCENT, g, { stroke: WHITE, 'stroke-width': 1.8 });
  return g;
}`
);

// Replace Smartphone Simulator in Blok 12 (B08) with a Carved Timber Bridge-Testing Frame
code = code.replace(
  `  // Visual Metaphor: Large Smartphone Experience Simulator Screen (\`x = +145, y = -10\`)
  const simPhone = G({ transform: 'translate(145, -10)' }, cxHeroWrap);
  R(-215, -165, 430, 330, '#102554', 32, simPhone, {
    stroke: MINT_OK,
    'stroke-width': 4.0,
    filter: 'url(#cardShadow)'
  });
  R(-195, -138, 390, 276, '#173778', 22, simPhone);
  // Top speaker notch
  R(-46, -154, 92, 8, '#3962A8', 4, simPhone);`,
  `  // 100% Non-Corporate Visual Metaphor: Carved Timber Bridge-Testing Board (\`x = +145, y = -10\`)
  const simPhone = G({ transform: 'translate(145, -10)' }, cxHeroWrap);
  R(-215, -165, 430, 330, '#5C3A1E', 26, simPhone, {
    stroke: GOLD_ACCENT,
    'stroke-width': 4.0,
    filter: 'url(#cardShadow)'
  });
  R(-226, -172, 452, 16, '#7A4F2B', 8, simPhone, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  R(-226,  156, 452, 16, '#7A4F2B', 8, simPhone, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  R(-195, -142, 390, 284, '#1B4958', 18, simPhone, { stroke: MINT_OK, 'stroke-width': 2.4 });`
);

// Replace window traffic-light dots in Blok 08 (B06) with Carved Timber Header & Golden Brass Bolts
code = code.replace(
  `  R(-168, -128, 336, 34, '#163868', 10, crmPropWin);
  CI(-146, -111, 5.5, CORAL_ALERT, crmPropWin);
  CI(-128, -111, 5.5, GOLD_ACCENT, crmPropWin);
  CI(-110, -111, 5.5, MINT_OK, crmPropWin);
  TX(18, -106, 'JEMBATAN KAYU · 3 RAMBU MUDAH', 12.5, MINT_OK, crmPropWin, { weight: 700, 'letter-spacing': '0.05em' });`,
  `  R(-168, -128, 336, 34, '#6E4726', 10, crmPropWin, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
  CI(-152, -111, 5.0, GOLD_ACCENT, crmPropWin);
  CI( 152, -111, 5.0, GOLD_ACCENT, crmPropWin);
  TX(0, -106, 'JEMBATAN KAYU · 3 RAMBU MUDAH', 11.8, GOLD_ACCENT, crmPropWin, { weight: 700, 'letter-spacing': '0.045em' });`
);

code = code.replace(
  `  R(-236, -162, 472, 36, '#481838', 10, custWarn);
  CI(-212, -144, 5.5, CORAL_ALERT, custWarn);
  CI(-194, -144, 5.5, GOLD_ACCENT, custWarn);
  TX(-22, -139, 'GERBANG MESIN RUMIT · 42 GEMBOK *', 12.5, '#FFD4DC', custWarn, { weight: 700, 'letter-spacing': '0.045em' });
  R(142, -156, 86, 24, CORAL_ALERT, 8, custWarn);
  TX(185, -140, 'OVERLOAD', 11.0, WHITE, custWarn, { weight: 700 });`,
  `  R(-236, -162, 472, 36, '#481838', 10, custWarn, { stroke: CORAL_ALERT, 'stroke-width': 1.8 });
  CI(-216, -144, 5.5, GOLD_ACCENT, custWarn);
  TX(-28, -139, 'GERBANG MESIN RUMIT · 42 GEMBOK *', 12.0, '#FFD4DC', custWarn, { weight: 700, 'letter-spacing': '0.045em' });
  R(142, -156, 86, 24, CORAL_ALERT, 8, custWarn);
  TX(185, -140, 'MACET !', 11.0, WHITE, custWarn, { weight: 700 });`
);

// Fix Blok 09 (TH03) OTS colleague tunic & 'SARING' badge, and Blok 11 (TH04) 'PASANG OK' pill width
code = code.replace(
  `const uiWin = drawCrmWindowShell(boardG, 0, 1, 520, 616, 'SARINGAN UJI SOLUSI', TEAL_LIGHT, 'GATE');`,
  `const uiWin = drawCrmWindowShell(boardG, 0, 1, 520, 616, 'SARINGAN UJI SOLUSI', TEAL_LIGHT, 'SARING');`
);

code = code.replace(
  `    PA('M -48 -144 C -60 -136 -65 -96 -72 -38 L -78 92 L 78 92 L 72 -38 C 65 -96 60 -136 48 -144 Z', '#1E3168', cSuitG);
    PA('M -48 -144 C -60 -136 -65 -96 -72 -38 L -78 92 L -46 92 C -49 -12 -46 -88 -36 -144 Z', '#172652', cSuitG);
    PA('M -27 -144 C -11 -150 13 -150 29 -143 L 25 -136 C 10 -141 -9 -141 -24 -137 Z', '#F5FAFD', cSuitG);`,
  `    PA('M -48 -144 C -60 -136 -65 -96 -72 -38 L -78 92 L 78 92 L 72 -38 C 65 -96 60 -136 48 -144 Z', '#2E6346', cSuitG);
    PA('M -48 -144 C -60 -136 -65 -96 -72 -38 L -78 92 L -46 92 C -49 -12 -46 -88 -36 -144 Z', '#234F37', cSuitG);
    PA('M -32 -144 C -12 -152 14 -152 34 -143 L 28 -132 C 10 -139 -10 -139 -28 -133 Z', GOLD_ACCENT, cSuitG);`
);

code = code.replace(
  `  R(-38, 24, 52, 22, CORAL_ALERT, 6, keyholeWallG);
  TX(-12, 39, 'PASANG OK', 11.0, WHITE, keyholeWallG, { weight: 700 });`,
  `  R(-48, 22, 72, 24, CORAL_ALERT, 7, keyholeWallG);
  TX(-12, 38, 'PASANG OK', 10.5, WHITE, keyholeWallG, { weight: 700 });`
);

code = code.replace(
  `  R(-95, 210, 190, 145, '#243B6B', 10, monG);
  R(-155, 345, 310, 20, '#172952', 10, monG);`,
  `  R(-220, 205, 28, 155, '#6E4726', 6, monG, { stroke: '#9C6839', 'stroke-width': 2.0 });
  R( 192, 205, 28, 155, '#6E4726', 6, monG, { stroke: '#9C6839', 'stroke-width': 2.0 });
  R(-245, 275, 490, 18, '#8B5A32', 6, monG, { stroke: GOLD_ACCENT, 'stroke-width': 1.8 });
  R(-265, 345, 530, 20, '#5C3A1E', 10, monG);`
);

code = code.replace(
  `  R(-390, -215, 780, 430, '#0D1C42', 26, monG, {
    stroke: TEAL_LIGHT,
    'stroke-width': 5.0,
    filter: 'url(#cardShadow)'
  });
  // Inner Monitor Display Screen
  R(-366, -191, 732, 382, '#132A60', 18, monG);
  // Top Presentation Status Bar on Monitor
  R(-366, -191, 732, 42, '#1B3B82', 14, monG);
  CI(-336, -170, 7, CORAL_ALERT, monG);
  CI(-314, -170, 7, GOLD_ACCENT, monG);
  CI(-292, -170, 7, MINT_OK, monG);`,
  `  // Outer Carved Timber Map Board Frame (\`w = 780, h = 430\`, Zero Computer Monitor!)
  R(-390, -215, 780, 430, '#5C3A1E', 26, monG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 5.0,
    filter: 'url(#cardShadow)'
  });
  // Top & Bottom Wooden Scroll Rollers
  R(-408, -222, 816, 18, '#7A4B26', 9, monG, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
  R(-408,  204, 816, 18, '#7A4B26', 9, monG, { stroke: GOLD_ACCENT, 'stroke-width': 2.2 });
  // Inner Warm Village Map Board Canvas
  R(-366, -191, 732, 382, '#1A3A4E', 18, monG);
  // Top Timber Header Beam with Golden Brass Rivets
  R(-366, -191, 732, 42, '#7A4F2B', 14, monG);
  CI(-336, -170, 7, GOLD_ACCENT, monG);
  CI( 336, -170, 7, GOLD_ACCENT, monG);`
);

code = code.replace(
  `  R(-460, -215, 920, 430, '#132A60', 30, binderG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.6,
    filter: 'url(#cardShadow)'
  });`,
  `  // Giant Unrolled Parchment & Timber Map Scroll Frame (Zero Corporate Binder!)
  R(-478, -230, 26, 460, '#7A4B26', 12, binderG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  R( 452, -230, 26, 460, '#7A4B26', 12, binderG, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  R(-460, -215, 920, 430, '#1D3E52', 30, binderG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.6,
    filter: 'url(#cardShadow)'
  });`
);

fs.writeFileSync(dstPath, code, 'utf8');
console.log('Successfully generated 100% Non-Corporate Visual Metaphor Storytelling scenes_kb3_lu3_recommendation.js!');
