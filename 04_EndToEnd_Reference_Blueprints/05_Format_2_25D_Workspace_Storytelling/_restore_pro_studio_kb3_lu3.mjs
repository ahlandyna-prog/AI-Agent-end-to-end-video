import fs from 'node:fs';
import path from 'node:path';

const DIR = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB3_LU3';
const KB2_LU2_FILE = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/CRM_Analisis_Mandiri_VoC_LU2/scenes_kb2_lu2_insight.js';

// 1. Read the proven, ultra-smooth Corporate CRM Studio Helper Header from KB2_LU2 (lines 1..1648)
const kb2Lines = fs.readFileSync(KB2_LU2_FILE, 'utf8').split('\n');
let proHeader = kb2Lines.slice(0, 1649).join('\n');

// Replace KB2_LU2's SLOT_VSTART & maxDur with KB3_LU3's exact 1:1 157.75s Sadaltager VO lookup
proHeader = proHeader.replace(
  /const SLOT_VSTART = \[[\s\S]*?\];/,
  `const SLOT_VSTART = [
  -2.00,   // 00: TH01 (vo 0.00..8.44s)
  8.44,    // 01: B01  (vo 8.44..14.59s)
  14.59,   // 02: TH02 (vo 14.59..20.68s)
  20.68,   // 03: B02  (vo 20.68..26.88s)
  26.88,   // 04: B03  (vo 26.88..36.65s)
  36.65,   // 05: B04  (vo 36.65..41.95s)
  41.95,   // 06: B05  (vo 41.95..48.19s)
  48.19,   // 07: B06  (vo 48.19..60.47s)
  60.47,   // 08: TH03 (vo 60.47..66.65s)
  66.65,   // 09: B07  (vo 66.65..80.02s)
  80.02,   // 10: TH04 (vo 80.02..92.72s)
  92.72,   // 11: B08  (vo 92.72..103.38s)
  103.38,  // 12: B09  (vo 103.38..114.38s)
  114.38,  // 13: B10  (vo 114.38..126.16s)
  126.16,  // 14: TH05 (vo 126.16..131.68s)
  131.68,  // 15: B11  (vo 131.68..139.15s)
  139.15,  // 16: TH06 (vo 139.15..152.72s)
  152.72   // 17: TH07 (vo 152.72..157.75s)
];`
).replace(
  'const maxDur = typeof VO_MASTER_DUR === \'number\' ? VO_MASTER_DUR : 155.18;',
  'const maxDur = typeof VO_MASTER_DUR === \'number\' ? VO_MASTER_DUR : 157.75;'
).replace(
  'CRM CUSTOMER INSIGHT COMMAND',
  'CRM SOLUTION & RECOMMENDATION HUB'
);

// Append addTopicPopUpCard helper (used at major chapter transitions)
const popUpHelper = `
/* ============================================================================
   SELECTIVE POP-UP TOPIC CARD WITH SMOOTH OPTICAL RACK-FOCUS & STEADY LIGHTING
   - Gentle 0.45s optical rack-focus blur and subtle 0.22 scrim (zero dark flash!)
============================================================================ */
function addTopicPopUpCard(stage, B, enterLt, exitLt, badgeTxt, titleTxt, accentCol = GOLD_ACCENT) {
  const prevDofFn = stage.dofFn;
  stage.dofFn = (t) => {
    const base = typeof prevDofFn === 'function'
      ? prevDofFn(t)
      : { far: 2.25, mid: 0.55, hero: 0.0, bokeh: 8.5 };
    const lt = Math.max(0, t - B);
    const inU  = easeInOutCubic(clamp01((lt - enterLt) / 0.44));
    const outU = easeInOutCubic(clamp01((lt - exitLt) / 0.44));
    const blurU = inU * (1 - outU);
    if (blurU <= 0.001) return base;
    return {
      far:   lerp(base.far !== undefined ? base.far : 2.25, 9.5, blurU),
      mid:   lerp(base.mid !== undefined ? base.mid : 0.55, 7.8, blurU),
      hero:  lerp(base.hero !== undefined ? base.hero : 0.0, 6.5, blurU),
      bokeh: lerp(base.bokeh !== undefined ? base.bokeh : 8.5, 13.0, blurU)
    };
  };

  const popRoot = G({ opacity: '0', 'data-self-tf': '1' }, stage.ui);
  const veil = R(-120, -120, 2160, 1320, 'rgba(8, 15, 36, 0.22)', 0, popRoot);
  const cardWrap = G({ transform: 'translate(960, 520)' }, popRoot);
  const cardG = G({}, cardWrap);

  const initW = Math.max(520, Math.round(titleTxt.length * 19.5 + 96));
  const cardH = 104;

  const bgRect = R(-initW / 2, -cardH / 2, initW, cardH, TEAL, 26, cardG, {
    filter: 'url(#cardShadow)'
  });

  const titleEl = TX(0, 12, titleTxt, 34, WHITE, cardG, { weight: 600, 'letter-spacing': '0.036em' });
  let measured = false;

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.95) return;
    if (!measured && titleEl && typeof titleEl.getComputedTextLength === 'function') {
      const tw = titleEl.getComputedTextLength();
      if (tw > 40) {
        const wFit = Math.round(tw + 96);
        bgRect.setAttribute('x', String(-Math.round(wFit / 2)));
        bgRect.setAttribute('width', String(wFit));
        measured = true;
      }
    }
    const lt = t - B;
    const wIn = (lt - enterLt) / 0.46;
    const outU = clamp01((lt - exitLt) / 0.42);
    if (wIn <= 0 || outU >= 1) {
      popRoot.setAttribute('opacity', '0');
      return;
    }
    const opIn = easeInOutCubic(clamp01(wIn / 0.36));
    const op = opIn * (1 - easeInOutCubic(outU));
    popRoot.setAttribute('opacity', op.toFixed(3));
    veil.setAttribute('opacity', (op * 0.85).toFixed(3));

    const pIn = backOutC(clamp01(wIn), 1.28);
    const U = (0.86 + 0.14 * pIn) * (1 - 0.06 * easeInOutCubic(outU));
    const liftY = 20 * (1 - pIn) - 12 * easeInOutCubic(outU);
    cardG.setAttribute('transform', 'translate(0,' + liftY.toFixed(2) + ') scale(' + U.toFixed(4) + ')');
  });

  return popRoot;
}
`;

// 2. Read the 18-Block Professional Enterprise CRM & Metaphor Scenes (_scenes_body_kb3_lu3.js)
//    and align local timestamps 1:1 with the 157.75s Sadaltager VO
let proBody = fs.readFileSync(path.join(DIR, '_scenes_body_kb3_lu3.js'), 'utf8');

// Align B06 & B08 split-screen wipe times and B07/TH04/B10/TH06 reveal times to the 157.75s VO with natural pauses
proBody = proBody
  // TH01 speaking end
  .replace('const speaking = lt >= 2.00 && lt <= 7.68;', 'const speaking = lt >= 2.00 && lt <= 8.20;')
  // TH02 speaking end
  .replace('const speaking = lt >= 0.04 && lt <= 5.25;', 'const speaking = lt >= 0.04 && lt <= 5.85;')
  // B06 split-screen wipe at lt = 5.85s ("dibandingkan menambah kustomisasi pada sistem")
  .replace('const splitU = easeInOutCubic(clamp01((lt - 5.30) / 0.58));', 'const splitU = easeInOutCubic(clamp01((lt - 5.85) / 0.58));')
  .replace('REV(custWarn, B + 5.75, 16, 0);', 'REV(custWarn, B + 6.30, 16, 0);')
  .replace('drawAnimCross(custWarn, 148, -82, B + 6.55, 19, CORAL_ALERT, WHITE);', 'drawAnimCross(custWarn, 148, -82, B + 7.15, 19, CORAL_ALERT, WHITE);')
  // TH03 speaking end
  .replace('const speaking = lt >= 0.25 && lt <= 5.58;', 'const speaking = lt >= 0.25 && lt <= 5.95;')
  // B07 pillar 2 & 3 timings
  .replace('REV(c2, B + 4.15, 0, -18);', 'REV(c2, B + 4.75, 0, -18);')
  .replace('drawAnimCheck(c2, 96, -96, B + 5.65, 17, WHITE, MINT_OK);', 'drawAnimCheck(c2, 96, -96, B + 6.45, 17, WHITE, MINT_OK);')
  .replace('REV(c3, B + 7.09, 0, -18);', 'REV(c3, B + 8.00, 0, -18);')
  .replace('drawAnimCheck(c3, 96, -96, B + 8.95, 17, WHITE, MINT_OK);', 'drawAnimCheck(c3, 96, -96, B + 10.20, 17, WHITE, MINT_OK);')
  // TH04 speaking end
  .replace('const speaking = lt >= 0.06 && lt <= 11.35;', 'const speaking = lt >= 0.06 && lt <= 12.35;')
  // B08 split-screen wipe at lt = 7.85s ("sebelum benar-benar diajukan")
  .replace('const splitU = easeInOutCubic(clamp01((lt - 7.45) / 0.56));', 'const splitU = easeInOutCubic(clamp01((lt - 7.85) / 0.56));')
  .replace('REV(rushMaze, B + 7.62, 16, 0);', 'REV(rushMaze, B + 8.05, 16, 0);')
  .replace('drawAnimCross(rushMaze, 114, 67, B + 8.25, 16, CORAL_ALERT, WHITE);', 'drawAnimCross(rushMaze, 114, 67, B + 8.65, 16, CORAL_ALERT, WHITE);')
  // B09 milestone 2 & 3 timings
  .replace('{ x: 0,    t0: B + 4.10, col: GOLD_ACCENT, kind: \'multi\', label: \'Lintas Instrumen\' },', '{ x: 0,    t0: B + 4.60, col: GOLD_ACCENT, kind: \'multi\', label: \'Lintas Instrumen\' },')
  .replace('{ x: 340,  t0: B + 7.45, col: MINT_OK,     kind: \'scale\', label: \'Uji Kelayakan\' }', '{ x: 340,  t0: B + 8.15, col: MINT_OK,     kind: \'scale\', label: \'Uji Kelayakan\' }')
  // B10 4 report modules timings
  .replace('{ x: -230, y: -92, t0: B + 3.45, col: TEAL_LIGHT,  kind: \'gap\',      label: \'Temuan Gap\' },', '{ x: -230, y: -92, t0: B + 4.10, col: TEAL_LIGHT,  kind: \'gap\',      label: \'Temuan Gap\' },')
  .replace('{ x:  230, y: -92, t0: B + 5.28, col: GOLD_ACCENT, kind: \'priority\', label: \'Skala Prioritas\' },', '{ x:  230, y: -92, t0: B + 5.83, col: GOLD_ACCENT, kind: \'priority\', label: \'Skala Prioritas\' },')
  .replace('{ x: -230, y:  92, t0: B + 6.12, col: \'#69B8FF\',   kind: \'option\',   label: \'Opsi Penutupan\' },', '{ x: -230, y:  92, t0: B + 6.77, col: \'#69B8FF\',   kind: \'option\',   label: \'Opsi Penutupan\' },')
  .replace('{ x:  230, y:  92, t0: B + 8.18, col: MINT_OK,     kind: \'impact\',   label: \'Kelayakan & Dampak\' }', '{ x:  230, y:  92, t0: B + 9.09, col: MINT_OK,     kind: \'impact\',   label: \'Kelayakan & Dampak\' }')
  // TH05 speaking end
  .replace('const speaking = lt >= 0.15 && lt <= 4.70;', 'const speaking = lt >= 0.15 && lt <= 5.25;')
  // TH06 slide timings & speaking end
  .replace('{ x: -228, t0: B + 2.10, col: TEAL_LIGHT,  kind: \'puzzle\', label: \'Opsi Konkret\' },', '{ x: -228, t0: B + 2.40, col: TEAL_LIGHT,  kind: \'puzzle\', label: \'Opsi Konkret\' },')
  .replace('{ x:    0, t0: B + 4.44, col: GOLD_ACCENT, kind: \'scale\',  label: \'Uji Kelayakan\' },', '{ x:    0, t0: B + 5.46, col: GOLD_ACCENT, kind: \'scale\',  label: \'Uji Kelayakan\' },')
  .replace('{ x:  228, t0: B + 8.80, col: MINT_OK,     kind: \'report\', label: \'Laporan Akhir\' }', '{ x:  228, t0: B + 10.15, col: MINT_OK,     kind: \'report\', label: \'Laporan Akhir\' }')
  .replace('drawAnimCheck(monReady, 196, 0, B + 10.15, 16, WHITE, NAVY);\n  REV(monReady, B + 9.45, 0, 12);', 'drawAnimCheck(monReady, 196, 0, B + 11.45, 16, WHITE, NAVY);\n  REV(monReady, B + 10.80, 0, 12);')
  .replace('const speaking = lt >= 0.12 && lt <= 12.00;', 'const speaking = lt >= 0.12 && lt <= 13.20;')
  // TH07 speaking end
  .replace('const speaking = lt >= 0.05 && lt <= 1.68;', 'const speaking = lt >= 0.05 && lt <= 1.85;');

const fullHelper = proHeader + '\n' + popUpHelper;
fs.writeFileSync(path.join(DIR, '_base_helpers_kb3_lu3.js'), fullHelper, 'utf8');
fs.writeFileSync(path.join(DIR, 'scenes_kb3_lu3_recommendation.js'), fullHelper + '\n' + proBody, 'utf8');
console.log('Restored professional Enterprise CRM Studio scenes_kb3_lu3_recommendation.js (' + (fullHelper.length + proBody.length) + ' bytes)');
