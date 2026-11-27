import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const genPath = path.join(__dirname, '_gen_broll_html.mjs');
let src = fs.readFileSync(genPath, 'utf8');

// 1. Add _vo_env_60hz_lu2.json and _scenes_kurz_kokbisa_lu2.js loader at top
const loaderSnippet = `const voEnvLu2 = JSON.parse(fs.readFileSync(path.join(__dirname, '_vo_env_60hz_lu2.json'), 'utf8'));
const kurzKokBisaScenesRaw = fs.readFileSync(path.join(__dirname, '_scenes_kurz_kokbisa_lu2.js'), 'utf8');
`;

if (!src.includes('kurzKokBisaScenesRaw')) {
  src = src.replace(
    'const html = `<!doctype html>',
    loaderSnippet + '\nconst html = `<!doctype html>'
  );
}

// 2. Enable subtle Kurzgesagt x Kok Bisa fine grain + optical vignette
src = src.replace(
  `<div id="grainFineLayer" style="display:none!important;opacity:0!important;"></div>\n  <div id="vignetteLayer" style="display:none!important;opacity:0!important;"></div>`,
  `<div id="grainFineLayer" style="opacity:0.085!important;"></div>\n  <div id="vignetteLayer" style="display:block!important;opacity:1!important;background:radial-gradient(ellipse 84% 80% at 50% 48%, transparent 56%, rgba(4,9,26,0.36) 100%)!important;"></div>`
);

// 3. Replace SLOT_VSTART + getRealVoMouthOpen with exact LU2 313.0s 60Hz lip-sync
const oldLipSyncStart = src.indexOf('const SLOT_VSTART = [');
const oldLipSyncEnd = src.indexOf('function getSmoothedVoMouthOpen(t)');
if (oldLipSyncStart === -1 || oldLipSyncEnd === -1) {
  throw new Error('Could not locate SLOT_VSTART / getSmoothedVoMouthOpen');
}
const newLipSyncBlock = `const VO_MASTER_DUR = \${voEnvLu2.durSec};
const VO_ENV_60HZ = "\${voEnvLu2.envStr}";
const SLOT_VSTART = \${JSON.stringify(voEnvLu2.slotVStart)};
const _ENV_LUT = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

function getRealVoMouthOpen(engineT) {
  if (typeof VO_ENV_60HZ !== 'string' || !VO_ENV_60HZ.length) return -1;
  const slot = (window.__FORCED_SLOT !== undefined && window.__FORCED_SLOT !== null)
    ? Math.max(0, Math.min(17, window.__FORCED_SLOT))
    : Math.max(0, Math.min(17, Math.floor((engineT + 0.001) / 15.0)));
  const lt = Math.max(0, engineT - slot * 15.0);
  const vSec = (SLOT_VSTART[slot] || 0) + lt;
  const maxDur = typeof VO_MASTER_DUR === 'number' ? VO_MASTER_DUR : 313.0;
  if (vSec < 0.0 || vSec > maxDur) return 0;
  const fIdx = vSec * 60.0;
  const i0 = Math.max(0, Math.min(VO_ENV_60HZ.length - 1, Math.floor(fIdx)));
  const i1 = Math.min(VO_ENV_60HZ.length - 1, i0 + 1);
  const frac = fIdx - i0;
  const v0 = Math.max(0, _ENV_LUT.indexOf(VO_ENV_60HZ[i0])) / 61.0;
  const v1 = Math.max(0, _ENV_LUT.indexOf(VO_ENV_60HZ[i1])) / 61.0;
  return v0 + (v1 - v0) * frac;
}

`;
src = src.slice(0, oldLipSyncStart) + newLipSyncBlock + src.slice(oldLipSyncEnd);

// 4. Replace old Lemo scenes + KEYS with ${kurzKokBisaScenesRaw}
const oldScenesMarker = "// Bespoke Lemo-Opuscar 'isometric-picture-book' x 'transit-map' Environments";
const afterKeysMarker = "const grainEl = $('#grainLayer');";
const iScenes = src.indexOf(oldScenesMarker);
const iAfterKeys = src.indexOf(afterKeysMarker);
if (iScenes === -1 || iAfterKeys === -1) {
  throw new Error('Could not locate old scenes / afterKeys marker: ' + iScenes + ', ' + iAfterKeys);
}
// Wait: inside template literal `const html = \`...\``, `${kurzKokBisaScenesRaw}` evaluates directly to the raw JS code!
src = src.slice(0, iScenes) + '// Kurzgesagt x Kok Bisa 18 Living 2D Visual Storytelling Worlds\n${kurzKokBisaScenesRaw}\n\n' + src.slice(iAfterKeys);

fs.writeFileSync(genPath, src, 'utf8');
console.log('Successfully wired Kurzgesagt x Kok Bisa engine & 60Hz VO lip-sync into _gen_broll_html.mjs!');
