#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ART_DIR  = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const KIT_DIR  = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/kits/sogtm-brand';
const HERMES_SVG_DIR = '/Users/macbookpro/Documents/Hermes/knowledge/Asset Video HPL/Karakter Illustrasi Animasi/SVG';

fs.mkdirSync(KIT_DIR, { recursive: true });

// Load the 100% authentic Adobe Illustrator vector files from Asset Video HPL/Karakter Illustrasi Animasi/SVG
const s1Path = fs.existsSync(path.join(HERMES_SVG_DIR, 'design-01.svg'))
  ? path.join(HERMES_SVG_DIR, 'design-01.svg')
  : path.join(__dirname, 'assets/svg/design-01.svg');
const s2Path = fs.existsSync(path.join(HERMES_SVG_DIR, 'design-02.svg'))
  ? path.join(HERMES_SVG_DIR, 'design-02.svg')
  : path.join(__dirname, 'assets/svg/design-02.svg');

const s1Raw = fs.readFileSync(s1Path, 'utf8');
const s2Raw = fs.readFileSync(s2Path, 'utf8');

function extractBetween(str, startMarker, endMarker) {
  const i = str.indexOf(startMarker);
  if (i === -1) throw new Error('Start marker not found: ' + startMarker);
  const j = str.indexOf(endMarker, i);
  if (j === -1) throw new Error('End marker not found: ' + endMarker);
  return str.slice(i, j);
}

// Convert Illustrator classes (.st1..st7) to inline SVG attributes so they are never overridden by page CSS!
function inlineIllustratorStyles(xml, opts = {}) {
  let out = xml.replace(/\sid="[^"]+"/g, '');
  if (opts.removeNeck) {
    out = out.replace(/<path[^>]*d="M3395\.52,856\.87[\s\S]*?\/>/g, '');
  }
  out = out
    .replace(/class="st1"/g, 'fill="#222C51" stroke="none"')
    .replace(/class="st2"/g, 'fill="#FDFEFE" stroke="none"')
    .replace(/class="st3"/g, 'fill="#232C51" stroke="none"')
    .replace(/class="st4"/g, 'fill="#FFFFFF" stroke="none"')
    .replace(/class="st5"/g, 'fill="none" stroke="#232C51" stroke-width="5.2" stroke-miterlimit="10"')
    .replace(/class="st6"/g, 'fill="none" stroke="#232C51" stroke-width="5.0" stroke-miterlimit="10"')
    .replace(/class="st7"/g, 'fill="#C7C6C6" stroke="none"');
  return out;
}

// 1. Exact Illustrator Full Body (Girl & Boy) from design-01.svg & design-02.svg
const girlFullBodyRaw = inlineIllustratorStyles(
  extractBetween(s1Raw, '<g id="GIRL_', '</g>\r\n</g>\r\n<g id="expression">') + '</g>'
);
const boyFullBodyRaw = inlineIllustratorStyles(
  extractBetween(s2Raw, '<g id="BOY_', '</g>\r\n</g>\r\n<g id="expression">') + '</g>'
);

// 2. Exact Illustrator Body Only (without front V-Neck & Head, for 180° Back A-Pose!)
const girlBackBodyOnlyRaw = inlineIllustratorStyles(
  extractBetween(s1Raw, '<g id="BODY_', '</g>\r\n\t\t<g id="HEAD_') + '</g>',
  { removeNeck: true }
);
const boyBackBodyOnlyRaw = inlineIllustratorStyles(
  extractBetween(s2Raw, '<g id="BODY_', '</g>\r\n\t\t<g id="HEAD_') + '</g>',
  { removeNeck: true }
);

// 3. Exact Illustrator 5 Facial Expression Heads for Girl (design-01.svg) & Boy (design-02.svg)
const girlHeadNormal = inlineIllustratorStyles(extractBetween(s1Raw, '<g id="HEAD_', '</g>\r\n\t</g>\r\n</g>\r\n<g id="expression">') + '</g>');
const girlHeadPoker  = inlineIllustratorStyles(extractBetween(s1Raw, '<g id="poker_', '</g>\r\n\t\t<g id="SAD_') + '</g>');
const girlHeadSad    = inlineIllustratorStyles(extractBetween(s1Raw, '<g id="SAD_', '</g>\r\n\t\t<g id="HAPPY_') + '</g>');
const girlHeadHappy  = inlineIllustratorStyles(extractBetween(s1Raw, '<g id="HAPPY_', '</g>\r\n\t\t<g id="Angry_') + '</g>');
const girlHeadAngry  = inlineIllustratorStyles(extractBetween(s1Raw, '<g id="Angry_', '</g>\r\n\t</g>\r\n</g>\r\n<g id="Layer_4">') + '</g>');

const boyHeadNormal = inlineIllustratorStyles(extractBetween(s2Raw, '<g id="HEAD_', '</g>\r\n\t</g>\r\n</g>\r\n<g id="expression">') + '</g>');
const boyHeadPoker  = inlineIllustratorStyles(extractBetween(s2Raw, '<g id="poker">', '</g>\r\n\t\t<g id="SAD">') + '</g>');
const boyHeadSad    = inlineIllustratorStyles(extractBetween(s2Raw, '<g id="SAD">', '</g>\r\n\t\t<g id="HAPPY">') + '</g>');
const boyHeadHappy  = inlineIllustratorStyles(extractBetween(s2Raw, '<g id="HAPPY">', '</g>\r\n\t\t<g id="Angry">') + '</g>');
const boyHeadAngry  = inlineIllustratorStyles(extractBetween(s2Raw, '<g id="Angry">', '</g>\r\n\t</g>\r\n</g>\r\n<g id="Layer_4">') + '</g>');

function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let msgId = 0;
    const pending = new Map();
    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}, timeoutMs = 25000) {
          const id = ++msgId;
          return new Promise((res, rej) => {
            const timer = setTimeout(() => { pending.delete(id); rej(new Error(`Timeout ${method}`)); }, timeoutMs);
            pending.set(id, { res: (v) => { clearTimeout(timer); res(v); }, rej: (e) => { clearTimeout(timer); rej(e); } });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        close() { try { ws.close(); } catch {} }
      });
    });
    ws.addEventListener('error', reject);
    ws.addEventListener('message', (ev) => {
      const data = JSON.parse(ev.data);
      if (data.id && pending.has(data.id)) {
        const { res, rej } = pending.get(data.id);
        pending.delete(data.id);
        if (data.error) rej(new Error(JSON.stringify(data.error)));
        else res(data.result);
      }
    });
  });
}

const userDataDir = path.join(__dirname, '.chrome_charsheet');
try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
fs.mkdirSync(userDataDir, { recursive: true });

const url = `file://${encodeURI(path.join(__dirname, 'broll_engine.html'))}?clean=1`;
const chrome = spawn(CHROME_PATH, [
  '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
  '--hide-scrollbars', '--mute-audio', '--allow-file-access-from-files',
  '--window-size=1920,1080', `--user-data-dir=${userDataDir}`, '--remote-debugging-port=0', url
], { stdio: ['ignore', 'pipe', 'pipe'] });

const browserWsUrl = await new Promise((resolve, reject) => {
  let stderr = '';
  const timer = setTimeout(() => reject(new Error('Timeout waiting for Chrome WS')), 25000);
  chrome.stderr.on('data', (chunk) => {
    stderr += chunk.toString();
    const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
    if (match) { clearTimeout(timer); resolve(match[1]); }
  });
});

const httpBase = browserWsUrl.replace(/^ws:\/\//, 'http://').split('/devtools/')[0];
let pageTarget = null;
for (let i = 0; i < 35; i++) {
  const targets = await fetch(`${httpBase}/json/list`).then(r => r.json()).catch(() => []);
  pageTarget = targets.find(t => t.type === 'page');
  if (pageTarget) break;
  await new Promise(r => setTimeout(r, 150));
}

const client = await createCdpClient(pageTarget.webSocketDebuggerUrl);
await client.send('Page.enable');
await client.send('Runtime.enable');
await client.send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 2, mobile: false });
await new Promise(r => setTimeout(r, 700));
await client.send('Runtime.evaluate', { expression: `document.fonts.ready.then(() => true)`, awaitPromise: true });

// Inject the 100% Authentic Adobe Illustrator vector templates into <defs>
const INJECT_DEFS = `(() => {
  window.P = PA;
  window.CR = CI;
  const defs = document.getElementById('masterDefs') || document.querySelector('svg defs');

  function addRawTpl(id, xform, innerXml) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('id', id);
    g.setAttribute('transform', xform);
    g.innerHTML = innerXml;
    defs.appendChild(g);
  }

  // Full Body 0° Front templates anchored at shoe sole (0,0) with exact 0.255 scale!
  addRawTpl('hpl-boy-full-front',  'scale(0.255) translate(-3435.8, -2120.34)', ${JSON.stringify(boyFullBodyRaw)});
  addRawTpl('hpl-girl-full-front', 'scale(0.255) translate(-3435.8, -2120.34)', ${JSON.stringify(girlFullBodyRaw)});

  // Back Body Only (Shoes + Pants + HANDs + Shirt without V-Neck) anchored at shoe sole (0,0)!
  addRawTpl('hpl-boy-body-back',  'scale(0.255) translate(-3435.8, -2120.34)', ${JSON.stringify(boyBackBodyOnlyRaw)});
  addRawTpl('hpl-girl-body-back', 'scale(0.255) translate(-3435.8, -2120.34)', ${JSON.stringify(girlBackBodyOnlyRaw)});

  // 10 Authentic Illustrator Head Expression Templates anchored at Chin (0,0)!
  addRawTpl('hpl-boy-head-normal', 'scale(0.255) translate(-3435.8, -856.87)',  ${JSON.stringify(boyHeadNormal)});
  addRawTpl('hpl-boy-head-poker',  'scale(0.270) translate(-810.71, -941.90)',  ${JSON.stringify(boyHeadPoker)});
  addRawTpl('hpl-boy-head-sad',    'scale(0.270) translate(-1904.01, -1912.39)', ${JSON.stringify(boyHeadSad)});
  addRawTpl('hpl-boy-head-happy',  'scale(0.270) translate(-810.71, -1912.39)',  ${JSON.stringify(boyHeadHappy)});
  addRawTpl('hpl-boy-head-angry',  'scale(0.270) translate(-1904.01, -941.90)',  ${JSON.stringify(boyHeadAngry)});

  addRawTpl('hpl-girl-head-normal', 'scale(0.255) translate(-3435.8, -856.87)',  ${JSON.stringify(girlHeadNormal)});
  addRawTpl('hpl-girl-head-poker',  'scale(0.270) translate(-810.71, -941.90)',  ${JSON.stringify(girlHeadPoker)});
  addRawTpl('hpl-girl-head-sad',    'scale(0.270) translate(-1904.01, -1912.39)', ${JSON.stringify(girlHeadSad)});
  addRawTpl('hpl-girl-head-happy',  'scale(0.270) translate(-810.71, -1912.39)',  ${JSON.stringify(girlHeadHappy)});
  addRawTpl('hpl-girl-head-angry',  'scale(0.270) translate(-1904.01, -941.90)',  ${JSON.stringify(girlHeadAngry)});

  // Helper 1: Authentic Illustrator 0° Front (A-Pose) from design-01.svg / design-02.svg
  window.drawAuthenticHplFront = function(parent, x, y, scale, role = 'raka') {
    const isF = role === 'nadia' || role === 'female';
    const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + scale + ')' }, parent);
    USE(isF ? '#hpl-girl-full-front' : '#hpl-boy-full-front', g);
    return g;
  };

  // Helper 2: Authentic Illustrator 180° Back (A-Pose) matching Character_back_view_reference_sheet_4K.jpg & Female_character_back_view_sheet_4K.jpg
  window.drawAuthenticHplBack = function(parent, x, y, scale, role = 'raka') {
    const isF = role === 'nadia' || role === 'female';
    const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + scale + ')' }, parent);
    // Exact Illustrator Body (Shoes, Pants, HANDs, Shirt)
    USE(isF ? '#hpl-girl-body-back' : '#hpl-boy-body-back', g);
    // Back Head & Hair anchored at Chin/Neck y = -322.2
    const headG = G({ transform: 'translate(0, -322.2)' }, g);
    if (isF) {
      // White neck + Exact Girl Bob Hair silhouette from design-01.svg / Female_character_back_view_sheet_4K.jpg
      PA('M -18 -14 L 18 -14 L 19 6 L -19 6 Z', '#FDFEFE', headG, { stroke: '#232C51', 'stroke-width': '1.6' });
      PA('M 0 -189.5 C -16 -194 -60 -189 -84 -152 C -104 -118 -110 -62 -106 -14 C -105 -7 -98 -5 -86 -6 C -44 -10 44 -10 86 -6 C 98 -5 105 -7 106 -14 C 110 -62 104 -118 84 -152 C 60 -189 16 -194 0 -189.5 Z', '#222C51', headG);
    } else {
      // Lower-cheek crescent slivers + Exact Boy Spherical Back Hair with 2 Pointed Nape Tufts from media_1795415033889_74e6a96e.jpg!
      PA('M -68 -52 C -58 -24 -38 -11 -18 -9 L -18 -15 C -36 -18 -52 -30 -62 -54 Z', '#FDFEFE', headG, { stroke: '#232C51', 'stroke-width': '1.4', 'stroke-linejoin': 'round' });
      PA('M 68 -52 C 58 -24 38 -11 12 -9 L 12 -15 C 34 -18 52 -30 62 -54 Z', '#FDFEFE', headG, { stroke: '#232C51', 'stroke-width': '1.4', 'stroke-linejoin': 'round' });
      PA(
        'M -8 -166 C -52 -175 -94 -141 -94 -85 C -94 -45 -68 -17 -18 -9 ' +
        'L -12 1 L -3 -8 L 4 1 L 12 -9 ' +
        'C 64 -17 94 -45 94 -87 C 94 -143 52 -177 6 -166 C 0 -164 -4 -164 -8 -166 Z',
        '#222C51',
        headG
      );
    }
    return g;
  };

  // Helper 3: Rear-3/4 Head Angle (+/-135 deg) from Character_back_view_reference_sheet_4K.jpg & Female_character_back_view_sheet_4K.jpg
  window.drawAuthenticHplRear34Head = function(parent, x, y, scale, role = 'raka', facing = 1) {
    const isF = role === 'nadia' || role === 'female';
    const dir = facing < 0 ? -1 : 1;
    const g = G({ transform: 'translate(' + x + ',' + y + ') scale(' + (scale * dir) + ',' + scale + ')' }, parent);
    if (isF) {
      // Female_character_back_view_sheet_4K.jpg: angled collar + white neck + sleek bob with stepped front bangs ledge!
      PA('M -18 -14 L 18 -18 L 20 8 L -20 8 Z', '#FDFEFE', g, { stroke: '#232C51', 'stroke-width': '1.6' });
      PA('M -38 14 C -28 2 18 -2 38 8 L 24 22 L -32 22 Z', '#222C51', g);
      PA(
        'M -94 -6 C -106 -60 -90 -174 -14 -189.5 C 0 -183 12 -188 26 -188 ' +
        'C 68 -182 86 -126 88 -74 L 78 -73 ' +
        'C 80 -36 74 -2 62 10 C 18 0 -46 -4 -94 -6 Z',
        '#222C51',
        g
      );
    } else {
      // Character_back_view_reference_sheet_4K.jpg: Rear-3/4 head showing spherical back hair + 1 nape tuft + C-ear + rounded cheek jaw + neck!
      PA('M -20 -10 L -20 10 L 14 14 L 14 -6 C 46 -12 66 -36 68 -74 L 30 -84 Z', '#FDFEFE', g, { stroke: '#232C51', 'stroke-width': '1.8', 'stroke-linejoin': 'round' });
      PA(
        'M -8 -166 C -54 -175 -96 -140 -96 -84 C -96 -36 -62 -10 -22 -6 ' +
        'L -18 4 L -6 -6 ' +
        'C 18 -12 36 -28 46 -48 ' +
        'L 36 -54 ' +
        'C 42 -68 58 -72 64 -56 ' +
        'C 76 -66 84 -88 82 -114 ' +
        'C 78 -152 44 -174 6 -166 C 0 -164 -4 -164 -8 -166 Z',
        '#222C51',
        g
      );
      // C-Ear seamlessly bridging cheek and hair
      PA('M 34 -46 C 32 -64 46 -74 56 -64 C 62 -56 58 -38 44 -34 Z', '#FDFEFE', g);
    }
    return g;
  };
})()`;

const initRes = await client.send('Runtime.evaluate', { expression: INJECT_DEFS, returnByValue: true });
if (initRes.exceptionDetails) {
  console.error('Exception in INJECT_DEFS:', initRes.exceptionDetails);
  process.exit(1);
}

async function captureSheet(sheetName, drawExpr, copyNames = []) {
  const ev = await client.send('Runtime.evaluate', { expression: drawExpr, returnByValue: true });
  if (ev.exceptionDetails) {
    console.error(`Exception in ${sheetName}:`, ev.exceptionDetails);
    process.exit(1);
  }
  await new Promise(r => setTimeout(r, 220));
  const shot = await client.send('Page.captureScreenshot', { format: 'jpeg', quality: 95 });
  const buf = Buffer.from(shot.data, 'base64');
  const allNames = [sheetName, ...copyNames];
  for (const nm of allNames) {
    const pProj = path.join(__dirname, nm);
    const pArt  = path.join(ART_DIR, nm);
    const pKit  = path.join(KIT_DIR, nm);
    fs.writeFileSync(pProj, buf);
    fs.writeFileSync(pArt, buf);
    fs.writeFileSync(pKit, buf);
  }
  console.log(`Saved 3840x2160 4K Retina Sheet: ${sheetName}`);
}

// ============================================================================
// SHEET 1: MASTER TURNAROUND SHEET (100% Authentic design-01.svg & design-02.svg + Canon Side Profile + Minimal-Stroke Cel-Shaded Production Cast)
// ============================================================================
const SHEET_01_EXPR = `(() => {
  const mainSvg = document.querySelector('svg');
  Array.from(mainSvg.children).forEach((ch) => {
    if (ch.tagName.toLowerCase() !== 'defs') ch.style.display = 'none';
  });
  mainSvg.setAttribute('viewBox', '0 0 1920 1080');
  const root = G({}, mainSvg);
  R(0, 0, 1920, 1080, '#0B1630', 0, root);

  // Header
  R(28, 16, 1864, 62, '#132752', 16, root);
  R(28, 16, 1864, 5, '#5CE1E6', 2.5, root);
  TX(54, 44, 'MASTER CHARACTER TURNAROUND SHEET (01/04) — ASSET VIDEO HPL (design-01.svg & design-02.svg) & MINIMAL-STROKE RIG', 17.5, '#FFFFFF', root, { weight: 700, anchor: 'start' });
  TX(54, 65, 'Konsistensi Volume 1:1 dari Vector Asli Asset Video HPL (0° Front · +90° Right Side · -90° Left Side · 180° Back) & 5 Pilar Minimal-Stroke Cel-Shading', 11.6, '#8CE8FA', root, { weight: 500, anchor: 'start' });
  R(1532, 29, 334, 34, '#145947', 17, root);
  TX(1699, 51, '100% Vector HPL · Minimal-Stroke ✓', 12.0, '#FFD166', root, { weight: 700 });

  // ROW 1: CANON HPL BASE TURNAROUND (Exact Illustrator design-02.svg & design-01.svg on #878787 HPL grey!)
  {
    const yTop = 88, h = 478;
    const pg = G({}, root);
    R(28, yTop, 1864, h, '#172E5C', 18, pg);
    R(28, yTop, 1864, 38, '#102145', 14, pg);
    R(28, yTop, 1864, 5, '#FFD166', 2.5, pg);
    TX(54, yTop + 25, 'PANEL A · REFERENSI ASLI ASSET VIDEO HPL (design-02.svg BOY & design-01.svg GIRL — 0° FRONT · +90° SIDE · -90° SIDE · 180° BACK)', 13.8, '#FFFFFF', pg, { weight: 700, anchor: 'start' });
    R(1346, yTop + 7, 522, 24, '#0B1734', 12, pg);
    TX(1607, yTop + 23, 'Exact Illustrator Bezier · Solid Volume · Rolled Cuffs · Pointed Nape Tufts', 10.4, '#FFD166', pg, { weight: 700 });

    // Left Studio Grey Stage (#878787 exact st0 from design-01.svg/design-02.svg!): BOY Turnaround
    R(46, yTop + 48, 904, h - 62, '#878787', 14, pg, { stroke: 'rgba(255,255,255,0.25)', 'stroke-width': '1.5' });
    // Right Studio Grey Stage (#878787): GIRL Turnaround
    R(970, yTop + 48, 904, h - 62, '#878787', 14, pg, { stroke: 'rgba(255,255,255,0.25)', 'stroke-width': '1.5' });

    const floorY = yTop + h - 54;
    const sc = 0.64;
    // Exact Orthographic Alignment Lines from design-02.svg / design-01.svg at scale(0.255):
    // Boy Hair Top = -488.2, Eye = -375.3, Chin/Collar = -322.2, Sweater Hem & Rolled Cuff = -204.8, Floor = 0
    const orthoLines = [
      { dy: -488.2 * sc, col: 'rgba(255,255,255,0.32)' },
      { dy: -375.3 * sc, col: 'rgba(140,232,250,0.45)' },
      { dy: -322.2 * sc, col: 'rgba(255,209,102,0.45)' },
      { dy: -204.8 * sc, col: 'rgba(255,255,255,0.34)' },
      { dy: 0,           col: 'rgba(46,213,152,0.70)', solid: true }
    ];
    orthoLines.forEach((ol) => {
      const gy = Math.round(floorY + ol.dy);
      LN('M 56 ' + gy + ' L 1864 ' + gy, ol.col, ol.solid ? 2.0 : 1.1, pg, ol.solid ? {} : { 'stroke-dasharray': '5 5' });
    });

    // 4 Boy Figures on Left #878787 Stage (Exact design-02.svg + media_1795403116868_5bc4a335.jpg + Character_back_view_reference_sheet_4K.jpg)
    const rxs = [182, 412, 578, 808];
    const rLabels = ['Boy · 0° Front (SVG)', '+90° Right Side', '-90° Left Side', 'Boy · 180° Back'];
    drawAuthenticHplFront(pg, rxs[0], floorY, sc, 'raka');
    const rSideR = mkSideActor(pg, rxs[1], floorY, sc, 'raka', 1, { rawCanon: true });
    animateSideProfileActor(rSideR, 0, 'turnaround', false);
    const rSideL = mkSideActor(pg, rxs[2], floorY, sc, 'raka', -1, { rawCanon: true });
    animateSideProfileActor(rSideL, 0, 'turnaround', false);
    drawAuthenticHplBack(pg, rxs[3], floorY, sc, 'raka');

    rxs.forEach((cx, i) => {
      const isSide = i === 1 || i === 2;
      R(cx - 76, floorY + 13, 152, 24, isSide ? '#122855' : 'rgba(16,33,69,0.86)', 12, pg);
      TX(cx, floorY + 29, rLabels[i], 10.0, isSide ? '#FFD166' : '#FFFFFF', pg, { weight: 700 });
    });

    // 4 Girl Figures on Right #878787 Stage (Exact design-01.svg + Female_character_back_view_sheet_4K.jpg + Side Bob Profile)
    const nxs = [1106, 1336, 1502, 1732];
    const nLabels = ['Girl · 0° Front (SVG)', '+90° Side Bob', '-90° Side Bob', 'Girl · 180° Back'];
    drawAuthenticHplFront(pg, nxs[0], floorY, sc, 'nadia');
    const nSideR = mkSideActor(pg, nxs[1], floorY, sc, 'nadia', 1, { rawCanon: true });
    animateSideProfileActor(nSideR, 0, 'turnaround', false);
    const nSideL = mkSideActor(pg, nxs[2], floorY, sc, 'nadia', -1, { rawCanon: true });
    animateSideProfileActor(nSideL, 0, 'turnaround', false);
    drawAuthenticHplBack(pg, nxs[3], floorY, sc, 'nadia');

    nxs.forEach((cx, i) => {
      const isSide = i === 1 || i === 2;
      R(cx - 76, floorY + 13, 152, 24, isSide ? '#122855' : 'rgba(16,33,69,0.86)', 12, pg);
      TX(cx, floorY + 29, nLabels[i], 10.0, isSide ? '#5CE1E6' : '#FFFFFF', pg, { weight: 700 });
    });
  }

  // ROW 2: SOGTM MINIMAL-STROKE / LINELESS CEL-SHADED PRODUCTION CAST TURNAROUND
  {
    const yTop = 580, h = 480;
    const pg = G({}, root);
    R(28, yTop, 1864, h, '#172E5C', 18, pg);
    R(28, yTop, 1864, 38, '#102145', 14, pg);
    R(28, yTop, 1864, 5, '#5CE1E6', 2.5, pg);
    TX(54, yTop + 25, 'PANEL B · 5 PILAR MINIMAL-STROKE / LINELESS PRODUCTION RIG (KONTRAS VALUE · CEL-SHADING · SOLID DRAWING · OVERLAPPING ACTION)', 13.6, '#FFFFFF', pg, { weight: 700, anchor: 'start' });
    R(1330, yTop + 7, 538, 24, '#0B1734', 12, pg);
    TX(1599, yTop + 23, '0% Harsh Outline · 3-Tone Cel-Shading · Proporsi Volume Terjaga 0°..180°', 10.4, '#5CE1E6', pg, { weight: 700 });

    R(46, yTop + 48, 1828, h - 62, '#1E385B', 14, pg);
    const floorY = yTop + h - 54;
    const sc = 0.62;
    const orthoLines = [-488.2 * sc, -375.3 * sc, -322.2 * sc, -204.8 * sc, 0];
    orthoLines.forEach((dy, idx) => {
      const gy = Math.round(floorY + dy);
      LN('M 56 ' + gy + ' L 1864 ' + gy, idx === 4 ? 'rgba(46,213,152,0.65)' : 'rgba(255,255,255,0.22)', idx === 4 ? 2.0 : 1.1, pg, idx === 4 ? {} : { 'stroke-dasharray': '5 5' });
    });

    const cols = [158, 376, 594, 812, 1030, 1252, 1468, 1712];
    const labels = [
      'Raka · 0° Front',
      'Raka · +42° 3/4 Turn',
      'Raka · +90° Side',
      'Raka · -42° 3/4 Turn',
      'Raka · 180° Back',
      'Nadia · -42° 3/4',
      'Teknisi · +90° Side',
      'Atasan · -42° 3/4'
    ];

    const cFront = mkDirActor(pg, cols[0], floorY, sc, 'raka', 1, { frontGaze: true, architect: true });
    actDirChar(cFront, 1.2, 0, 'idle', 'warmSmile');

    const c34R = mkDirActor(pg, cols[1], floorY, sc, 'raka', 1, { architect: true });
    actDirChar(c34R, 1.2, 0, 'presentRight', 'proud');

    const cSideR = mkSideActor(pg, cols[2], floorY, sc, 'raka', 1);
    animateSideProfileActor(cSideR, 0, 'turnaround', false);

    const c34L = mkDirActor(pg, cols[3], floorY, sc, 'raka', -1, { architect: true });
    actDirChar(c34L, 1.2, 0, 'presentLeft', 'warmSmile');

    drawRearViewStandingActor(pg, cols[4], floorY, sc, 'raka', { staticSheet: true, aPose: true });

    const n34L = mkDirActor(pg, cols[5], floorY, sc, 'nadia', -1);
    actDirChar(n34L, 1.2, 0, 'presentLeft', 'proud');

    const tSideR = mkSideActor(pg, cols[6], floorY, sc, 'teknisi', 1);
    animateSideProfileActor(tSideR, 0, 'turnaround', false);

    const b34L = mkDirActor(pg, cols[7], floorY, sc, 'boss_m', -1, { glasses: false });
    actDirChar(b34L, 1.2, 0, 'presentLeft', 'serious');

    cols.forEach((cx, i) => {
      const isSide = i === 2 || i === 6;
      R(cx - 94, floorY + 13, 188, 24, isSide ? '#0E244D' : '#1B2D4F', 12, pg);
      TX(cx, floorY + 29, labels[i], 10.2, isSide ? '#FFD166' : '#FFFFFF', pg, { weight: 700 });
    });
  }
  return 'OK';
})()`;

await captureSheet('Character_Sheet_01_Turnaround_Master.jpg', SHEET_01_EXPR, ['Character_Sheet_SOGTM_2D_Turnaround.jpg']);

// ============================================================================
// SHEET 2: MASTER FACIAL EXPRESSION & HEAD ANGLE GRID (Exact design-01.svg & design-02.svg + Back/3/4 Angles + Side-Profile)
// ============================================================================
const SHEET_02_EXPR = `(() => {
  const mainSvg = document.querySelector('svg');
  Array.from(mainSvg.children).forEach((ch) => {
    if (ch.tagName.toLowerCase() !== 'defs') ch.style.display = 'none';
  });
  mainSvg.setAttribute('viewBox', '0 0 1920 1080');
  const root = G({}, mainSvg);
  R(0, 0, 1920, 1080, '#0B1630', 0, root);

  // Header
  R(28, 16, 1864, 62, '#132752', 16, root);
  R(28, 16, 1864, 5, '#2ED598', 2.5, root);
  TX(54, 44, 'MASTER FACIAL EXPRESSION & HEAD TURNAROUND GRID (02/04) — ASSET VIDEO HPL & SHOW, DON\\'T TELL', 17.5, '#FFFFFF', root, { weight: 700, anchor: 'start' });
  TX(54, 65, '8 Ekspresi Vector Asli design-01.svg & design-02.svg (Poker · Angry #C7C6C6 · Happy · Sad) + 4 Acting 3/4 + 4 Side & Rear-3/4 Head Angles', 11.6, '#8CE8FA', root, { weight: 500, anchor: 'start' });
  R(1532, 29, 334, 34, '#145947', 17, root);
  TX(1699, 51, 'Exact SVG Bezier · 16 Cells ✓', 12.0, '#FFD166', root, { weight: 700 });

  const cells = [
    // Row 1: 4 Exact Illustrator Boy Expressions from design-02.svg
    { code: '01 · design-02.svg', title: 'Boy · Poker / Fokus', sub: 'Vector Asli HPL · Mata Half-Oval', type: 'svg_head', tpl: '#hpl-boy-head-poker', role: 'raka', col: '#5CE1E6' },
    { code: '02 · design-02.svg', title: 'Boy · Angry / Tersentak', sub: 'Vector Asli HPL · Shadow #C7C6C6', type: 'svg_head', tpl: '#hpl-boy-head-angry', role: 'raka', col: '#FF6B7A' },
    { code: '03 · design-02.svg', title: 'Boy · Happy / Senang', sub: 'Vector Asli HPL · Mata Arch D-Shape', type: 'svg_head', tpl: '#hpl-boy-head-happy', role: 'raka', col: '#2ED598' },
    { code: '04 · design-02.svg', title: 'Boy · Sad / Bingung', sub: 'Vector Asli HPL · Alis Miring Sedih', type: 'svg_head', tpl: '#hpl-boy-head-sad', role: 'raka', col: '#FFD166' },

    // Row 2: 4 Exact Illustrator Girl Expressions from design-01.svg
    { code: '05 · design-01.svg', title: 'Girl · Poker / Fokus', sub: 'Vector Asli HPL · Poni 2 Belahan (^ ^)', type: 'svg_head', tpl: '#hpl-girl-head-poker', role: 'nadia', col: '#5CE1E6' },
    { code: '06 · design-01.svg', title: 'Girl · Angry / Tersentak', sub: 'Vector Asli HPL · Shadow #C7C6C6', type: 'svg_head', tpl: '#hpl-girl-head-angry', role: 'nadia', col: '#FF6B7A' },
    { code: '07 · design-01.svg', title: 'Girl · Happy / Senang', sub: 'Vector Asli HPL · Mata Arch D-Shape', type: 'svg_head', tpl: '#hpl-girl-head-happy', role: 'nadia', col: '#2ED598' },
    { code: '08 · design-01.svg', title: 'Girl · Sad / Bingung', sub: 'Vector Asli HPL · Alis Miring Sedih', type: 'svg_head', tpl: '#hpl-girl-head-sad', role: 'nadia', col: '#FFD166' },

    // Row 3: 4 Production 3/4 Storytelling Expressions (Show, Don't Tell + 60Hz Lip-Sync)
    { code: '09 · ACTING 3/4', title: 'Curious / Ingin Tahu', sub: 'Tatapan 3/4 Analitis · Alis Asimetris', type: 'dir', mood: 'curious', role: 'raka', col: '#5CE1E6' },
    { code: '10 · ACTING 3/4', title: 'Worried / Cemas', sub: 'Alis Menanjak + Tetes Keringat', type: 'dir', mood: 'worried', role: 'raka', col: '#FF6B7A' },
    { code: '11 · ACTING 3/4', title: 'Proud / Solusi Terukur', sub: 'Senyum Optimis · Cel-Shaded Volume', type: 'dir', mood: 'proud', role: 'nadia', col: '#2ED598' },
    { code: '12 · 60Hz LIP-SYNC', title: 'Speaking / Vokal VO', sub: 'Artikulasi Vokal Sinkron Voice Over', type: 'dir', mood: 'warmSmile', speak: true, role: 'nadia', col: '#FFD166' },

    // Row 4: 4 Side-Profile (±90°) & Rear-3/4 (±135°) Canon Head Angles
    { code: '13 · +90° SIDE', title: 'Boy · +90° Side Profile', sub: 'Telinga C-Shape · Hidung Mungil · Cuff', type: 'side', sideMood: 'calm', facing: 1, role: 'raka', col: '#5CE1E6' },
    { code: '14 · -90° SIDE', title: 'Girl · -90° Side Bob', sub: 'Poni Samping · Rambut Bob · Cuff', type: 'side', sideMood: 'calm', facing: -1, role: 'nadia', col: '#2ED598' },
    { code: '15 · +135° REAR 3/4', title: 'Boy · +135° Rear-3/4', sub: 'Sesuai Back View Sheet 4K · Boy', type: 'rear34', facing: 1, role: 'raka', col: '#FFD166' },
    { code: '16 · -120° REAR 3/4', title: 'Girl · -120° Rear-3/4', sub: 'Sesuai Back View Sheet 4K · Girl', type: 'rear34', facing: -1, role: 'nadia', col: '#FF6B7A' }
  ];

  const colW = 454, rowH = 236;
  const startX = 28, startY = 90, gapX = 16, gapY = 12;
  const defs = mainSvg.querySelector('defs');

  cells.forEach((cell, idx) => {
    const c = idx % 4;
    const r = Math.floor(idx / 4);
    const x0 = startX + c * (colW + gapX);
    const y0 = startY + r * (rowH + gapY);

    const cg = G({}, root);
    R(x0, y0, colW, rowH, '#172E5C', 16, cg);
    R(x0, y0, colW, 4, cell.col, 2, cg);

    const clipId = 'expr_clip_v2_' + idx;
    const cp = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
    cp.setAttribute('id', clipId);
    R(x0 + 12, y0 + 14, 210, rowH - 28, '#000', 12, cp);
    defs.appendChild(cp);

    const isCanonBg = cell.type === 'svg_head' || cell.type === 'rear34';
    R(x0 + 12, y0 + 14, 210, rowH - 28, isCanonBg ? '#878787' : '#213B60', 12, cg, { stroke: 'rgba(255,255,255,0.22)', 'stroke-width': '1.2' });

    const portG = G({ 'clip-path': 'url(#' + clipId + ')' }, cg);
    const cx = x0 + 117;

    if (cell.type === 'svg_head') {
      // Render exact Adobe Illustrator head template from design-01.svg / design-02.svg!
      const hg = G({ transform: 'translate(' + cx + ',' + (y0 + rowH - 28) + ') scale(0.84)' }, portG);
      USE(cell.tpl, hg);
    } else if (cell.type === 'rear34') {
      drawAuthenticHplRear34Head(portG, cx, y0 + rowH - 36, 0.84, cell.role, cell.facing);
    } else if (cell.type === 'dir') {
      const floorY = y0 + rowH + 178;
      const ch = mkDirActor(portG, cx, floorY, 0.78, cell.role, 1, { frontGaze: false, architect: cell.role === 'raka' });
      actDirChar(ch, 0.35, cell.speak ? 0.85 : 0.0, 'idle', cell.mood);
    } else if (cell.type === 'side') {
      const floorY = y0 + rowH + 168;
      const ch = mkSideActor(portG, cx, floorY, 0.78, cell.role, cell.facing);
      animateSideProfileActor(ch, 0.3, 'turnaround', false);
    }

    R(x0 + 234, y0 + 18, 138, 22, '#0E2045', 11, cg);
    TX(x0 + 303, y0 + 33, cell.code, 9.8, cell.col, cg, { weight: 700 });
    TX(x0 + 234, y0 + 68, cell.title, 15.0, '#FFFFFF', cg, { weight: 700, anchor: 'start' });
    TX(x0 + 234, y0 + 92, cell.sub, 10.5, '#8CE8FA', cg, { weight: 500, anchor: 'start' });

    LN('M ' + (x0 + 234) + ' ' + (y0 + 108) + ' L ' + (x0 + colW - 16) + ' ' + (y0 + 108), 'rgba(255,255,255,0.14)', 1, cg);

    const rules = [
      cell.type === 'svg_head' ? '100% Vector Asli HPL SVG' : (cell.type === 'rear34' ? '100% Sesuai Back Sheet 4K' : 'Minimal-Stroke Cel-Shaded'),
      'Konsistensi Volume Solid 1:1',
      'Detail Terpilih · 0% AI-Slop'
    ];
    rules.forEach((rl, ri) => {
      CR(x0 + 242, y0 + 130 + ri * 24, 3.5, cell.col, cg);
      TX(x0 + 254, y0 + 134 + ri * 24, rl, 10.2, '#D5E6F7', cg, { weight: 500, anchor: 'start' });
    });

    R(x0 + 234, y0 + rowH - 36, 198, 22, '#10244A', 11, cg);
    TX(x0 + 333, y0 + rowH - 21, 'Karakter: ' + cell.role.toUpperCase(), 10, '#FFD166', cg, { weight: 700 });
  });

  return 'OK';
})()`;

await captureSheet('Character_Sheet_02_Facial_Expression_Grid.jpg', SHEET_02_EXPR);

// ============================================================================
// SHEET 3: MASTER DYNAMIC ACTION POSES & 5 PILLARS OF MINIMAL-STROKE ANIMATION
// ============================================================================
const SHEET_03_EXPR = `(() => {
  const mainSvg = document.querySelector('svg');
  Array.from(mainSvg.children).forEach((ch) => {
    if (ch.tagName.toLowerCase() !== 'defs') ch.style.display = 'none';
  });
  mainSvg.setAttribute('viewBox', '0 0 1920 1080');
  const root = G({}, mainSvg);
  R(0, 0, 1920, 1080, '#0B1630', 0, root);

  // Header
  R(28, 16, 1864, 62, '#132752', 16, root);
  R(28, 16, 1864, 5, '#FFD166', 2.5, root);
  TX(54, 44, 'MASTER DYNAMIC ACTION POSES & 5 CONTEXTUAL SIDE-VIEW DIRECTOR RULES (03/04) — MULTI-ANGLE & TURN ANIMATION', 17.2, '#FFFFFF', root, { weight: 700, anchor: 'start' });
  TX(54, 65, '5 Konteks Sutradara Side View (Two-Shot Profile · Lead Room · Progression · Mechanical Action · Object Scan) + Turn Animation Keyframes + 3/4 & DoF Acting', 11.4, '#8CE8FA', root, { weight: 500, anchor: 'start' });
  R(1532, 29, 334, 34, '#145947', 17, root);
  TX(1699, 51, 'Multi-Angle Director Bible ✓', 12.0, '#FFD166', root, { weight: 700 });

  const poses = [
    { code: 'KONTEKS 1 · TWO-SHOT', title: 'Profile Two-Shot Dialogue', sub: '2 Karakter Berhadapan Tatap Mata Sejajar', kind: 'twoShotProfile', col: '#5CE1E6' },
    { code: 'KONTEKS 2 · LEAD ROOM', title: 'Perenungan & Lead Room', sub: 'Menatap Ruang Kosong Luas di Depan Wajah', kind: 'leadRoomGaze', col: '#FFD166' },
    { code: 'KONTEKS 3 · PROGRESSION', title: 'Perjalanan Maju (+90° Walk)', sub: 'Melangkah ke Kanan Menuju Bab / Tujuan Baru', kind: 'sideWalk', col: '#2ED598' },
    { code: 'KONTEKS 4 · SILHOUETTE', title: 'Aksi Mekanis & Dorong Beban', sub: 'Siluet Mendorong Beban / Menarik Tuas Terbaca Jelas', kind: 'sidePush', col: '#FF6B7A' },

    { code: 'KONTEKS 5 · OBJECT SCAN', title: 'Mengamati Objek di Depan', sub: 'Reaksi Wajah + Objek yang Diamati dalam 1 Frame', kind: 'sidePoint', col: '#2ED598' },
    { code: 'RIGGING · TURN ANIMATION', title: 'Keyframe Gerak Berputar', sub: 'Transisi +90° Walk → +42° 3/4 → 0° Front', kind: 'turnKeyframes', col: '#5CE1E6' },
    { code: 'SEATED 3/4 · ARCHITECT', title: 'Duduk 3/4 Menggambar Denah', sub: 'Ekspresi 2 Mata 3/4 Terbaca di Meja Arsitek', kind: 'seatedArch34', col: '#FFD166' },
    { code: 'SEATED 3/4 · 2-BONE IK', title: 'Duduk 3/4 Mengetik Meja Terbuka', sub: 'Kontak Tangan Presisi & Knee-Well Terbuka', kind: 'seatedDesk', col: '#2ED598' },

    { code: '3/4 ACTING · LOUPE', title: 'Inspeksi Bukti & Analisis 3/4', sub: 'Tatapan 3/4 + Kaca Pembesar Akar Masalah', kind: 'holdMag', col: '#5CE1E6' },
    { code: '3/4 ACTING · EMPATI', title: 'Dialog Terbuka 3/4 ke Kamera', sub: 'Kedua Telapak Terbuka Menanyakan Bukti', kind: 'shrugBoth', col: '#FF6B7A' },
    { code: '180° REAR · FOREGROUND DOF', title: 'Rear-View Foreground Focus', sub: 'Karakter Belakang Blur + Fokus Peta/Rumah Tengah', kind: 'rearDofFocus', col: '#FFD166' },
    { code: '3/4 & 0° · FINALE', title: 'Presentasi & Lambaian Penutup', sub: 'Koneksi Emosional Hangat Menghadap Penonton', kind: 'waveFinal', col: '#2ED598' }
  ];

  const colW = 454, rowH = 316;
  const startX = 28, startY = 90, gapX = 16, gapY = 14;

  poses.forEach((p, idx) => {
    const c = idx % 4;
    const r = Math.floor(idx / 4);
    const x0 = startX + c * (colW + gapX);
    const y0 = startY + r * (rowH + gapY);

    const cg = G({}, root);
    R(x0, y0, colW, rowH, '#172E5C', 16, cg);
    R(x0, y0, colW, 34, '#102145', 12, cg);
    R(x0, y0, colW, 4, p.col, 2, cg);
    TX(x0 + 16, y0 + 22, p.code + ' — ' + p.title, 11.8, '#FFFFFF', cg, { weight: 700, anchor: 'start' });

    R(x0 + 12, y0 + 40, colW - 24, rowH - 80, '#1B3458', 12, cg);
    EL(x0 + colW * 0.5, y0 + 145, 130, 82, 'url(#kkHaloCyan)', cg, { opacity: '0.28' });
    const floorY = y0 + rowH - 52;
    R(x0 + 12, floorY, colW - 24, 12, '#102242', 0, cg);
    LN('M ' + (x0 + 24) + ' ' + floorY + ' L ' + (x0 + colW - 24) + ' ' + floorY, 'rgba(46,213,152,0.55)', 1.8, cg);

    const cx = x0 + colW * 0.5;
    const sc = 0.42;

    if (p.kind === 'twoShotProfile') {
      const cL = mkSideActor(cg, cx - 72, floorY, sc * 0.92, 'raka', 1);
      animateSideProfileActor(cL, 0.3, 'presentForward', true);
      const cR = mkSideActor(cg, cx + 72, floorY, sc * 0.92, 'teknisi', -1);
      animateSideProfileActor(cR, 0.3, 'pointForward', false);
      LN('M ' + (cx - 42) + ' ' + (floorY - 150) + ' L ' + (cx + 42) + ' ' + (floorY - 150), '#5CE1E6', 1.8, cg, { 'stroke-dasharray': '4 4' });
    } else if (p.kind === 'leadRoomGaze') {
      const ch = mkSideActor(cg, x0 + 96, floorY, sc, 'raka', 1);
      animateSideProfileActor(ch, 0.2, 'idle', false);
      R(x0 + 158, floorY - 162, 240, 86, 'rgba(92,225,230,0.08)', 12, cg, { stroke: '#FFD166', 'stroke-width': '1.6', 'stroke-dasharray': '6 5' });
      TX(x0 + 278, floorY - 115, 'LEAD ROOM (RUANG TATAP) →', 10.5, '#FFD166', cg, { weight: 700 });
    } else if (p.kind === 'sideWalk') {
      const ch = mkSideActor(cg, cx, floorY, sc, 'raka', 1);
      animateSideProfileActor(ch, 0.22, 'walkSide', false);
      ch.Lthigh.r = 22; ch.Lthigh.apply();
      ch.Rthigh.r = -22; ch.Rthigh.apply();
    } else if (p.kind === 'sidePush') {
      const ch = mkSideActor(cg, cx - 38, floorY, sc, 'raka', 1);
      animateSideProfileActor(ch, 0.3, 'pushCart', false);
      ch.Lthigh.r = -16; ch.Lthigh.apply();
      ch.Rthigh.r = 18; ch.Rthigh.apply();
      R(cx + 8, floorY - 86, 86, 86, '#C88A4B', 8, cg, { stroke: '#7A4E22', 'stroke-width': '2.5' });
      LN('M ' + (cx + 14) + ' ' + (floorY - 80) + ' L ' + (cx + 88) + ' ' + (floorY - 6), '#8D5B2B', 2.5, cg);
      TX(cx + 51, floorY - 40, 'BEBAN', 11, '#FFF3D6', cg, { weight: 700 });
    } else if (p.kind === 'sidePoint') {
      const ch = mkSideActor(cg, cx + 44, floorY, sc, 'nadia', -1);
      animateSideProfileActor(ch, 0.4, 'pointForward', true);
      R(cx - 112, floorY - 152, 88, 64, '#102754', 8, cg, { stroke: '#5CE1E6', 'stroke-width': '2' });
      P('M ' + (cx - 94) + ' ' + (floorY - 114) + ' L ' + (cx - 68) + ' ' + (floorY - 134) + ' L ' + (cx - 42) + ' ' + (floorY - 114) + ' Z', '#2ED598', cg);
      R(cx - 86, floorY - 114, 36, 22, '#FDFEFE', 3, cg);
    } else if (p.kind === 'turnKeyframes') {
      const k1 = mkSideActor(cg, cx - 108, floorY, sc * 0.84, 'raka', 1);
      animateSideProfileActor(k1, 0.2, 'walkSide', false);
      k1.Lthigh.r = 16; k1.Lthigh.apply(); k1.Rthigh.r = -16; k1.Rthigh.apply();
      k1.place.setAttribute('opacity', '0.58');
      const k2 = mkDirActor(cg, cx - 4, floorY, sc * 0.88, 'raka', 1, { architect: true });
      actDirChar(k2, 0.4, 0, 'presentRight', 'proud');
      const k3 = mkDirActor(cg, cx + 108, floorY, sc * 0.88, 'raka', 1, { frontGaze: true, architect: true });
      actDirChar(k3, 0.4, 0, 'idle', 'warmSmile');
    } else if (p.kind === 'seatedArch34') {
      const ch = mkDirActor(cg, cx - 34, floorY, sc * 0.96, 'raka', 1, { seated: true, architect: true });
      actDirChar(ch, 0.5, 0, 'typing', 'focused', { seated: true, posture: 'leanIn' });
      LN('M ' + (cx + 12) + ' ' + floorY + ' L ' + (cx + 28) + ' ' + (floorY - 96), '#2C4C84', 4, cg);
      LN('M ' + (cx + 66) + ' ' + floorY + ' L ' + (cx + 48) + ' ' + (floorY - 96), '#2C4C84', 4, cg);
      LN('M ' + (cx + 2) + ' ' + (floorY - 78) + ' L ' + (cx + 78) + ' ' + (floorY - 112), '#5CE1E6', 5, cg);
    } else if (p.kind === 'seatedDesk') {
      const ch = mkDirActor(cg, cx - 32, floorY, sc * 0.96, 'nadia', 1, { seated: true });
      actDirChar(ch, 0.4, 0, 'typing', 'focused', { seated: true });
      R(cx - 6, floorY - 82, 92, 7, '#C98A55', 3, cg);
      R(cx + 68, floorY - 75, 6, 75, '#1B3358', 2, cg);
      P('M ' + (cx + 10) + ' ' + (floorY - 82) + ' L ' + (cx + 44) + ' ' + (floorY - 82) + ' L ' + (cx + 54) + ' ' + (floorY - 106) + ' L ' + (cx + 42) + ' ' + (floorY - 106) + ' Z', '#8CE8FA', cg);
    } else if (p.kind === 'holdMag') {
      const ch = mkDirActor(cg, cx - 18, floorY, sc, 'raka', 1, { architect: true });
      actDirChar(ch, 0.5, 0, 'reachDoor', 'curious');
      CR(cx + 42, floorY - 122, 18, 'rgba(140,232,250,0.28)', cg, { stroke: '#5CE1E6', 'stroke-width': '3' });
      LN('M ' + (cx + 30) + ' ' + (floorY - 108) + ' L ' + (cx + 18) + ' ' + (floorY - 94), '#FFD166', 3.5, cg);
    } else if (p.kind === 'shrugBoth') {
      const ch = mkDirActor(cg, cx, floorY, sc, 'nadia', -1);
      actDirChar(ch, 0.6, 0, 'shrugQuestion', 'worried');
    } else if (p.kind === 'rearDofFocus') {
      R(cx - 56, floorY - 148, 112, 74, '#102754', 10, cg, { stroke: '#5CE1E6', 'stroke-width': '2' });
      P('M ' + (cx - 38) + ' ' + (floorY - 104) + ' L ' + cx + ' ' + (floorY - 132) + ' L ' + (cx + 38) + ' ' + (floorY - 104) + ' Z', '#2ED598', cg);
      R(cx - 28, floorY - 104, 56, 26, '#FDFEFE', 3, cg);
      drawRearViewStandingActor(cg, cx - 118, floorY + 8, sc * 0.88, 'raka', { staticSheet: true });
      drawRearViewStandingActor(cg, cx + 118, floorY + 8, sc * 0.86, 'nadia', { staticSheet: true });
    } else if (p.kind === 'waveFinal') {
      const ch = mkDirActor(cg, cx - 26, floorY, sc, 'raka', 1, { architect: true });
      actDirChar(ch, 0.4, 0, 'wave', 'warmSmile');
      P('M ' + (cx + 36) + ' ' + (floorY - 118) + ' L ' + (cx + 62) + ' ' + (floorY - 136) + ' L ' + (cx + 88) + ' ' + (floorY - 118) + ' Z', '#2ED598', cg);
      R(cx + 42, floorY - 118, 40, 28, '#FDFEFE', 4, cg);
    }

    R(x0 + 14, y0 + rowH - 33, colW - 28, 23, '#0E2045', 11, cg);
    TX(x0 + colW * 0.5, y0 + rowH - 18, p.sub, 10.5, '#8CE8FA', cg, { weight: 600 });
  });

  return 'OK';
})()`;

await captureSheet('Character_Sheet_03_Dynamic_Action_Poses.jpg', SHEET_03_EXPR);

// ============================================================================
// SHEET 4: ALL-IN-ONE MASTER CHARACTER BIBLE POSTER (Authentic HPL SVG + Expressions + Dynamic Poses)
// ============================================================================
const SHEET_04_EXPR = `(() => {
  const mainSvg = document.querySelector('svg');
  Array.from(mainSvg.children).forEach((ch) => {
    if (ch.tagName.toLowerCase() !== 'defs') ch.style.display = 'none';
  });
  mainSvg.setAttribute('viewBox', '0 0 1920 1080');
  const root = G({}, mainSvg);
  R(0, 0, 1920, 1080, '#0B1630', 0, root);

  // Header
  R(28, 14, 1864, 58, '#132752', 16, root);
  R(28, 14, 1864, 5, '#5CE1E6', 2.5, root);
  TX(54, 41, 'ALL-IN-ONE MASTER CHARACTER BIBLE (04/04) — ASSET VIDEO HPL VECTOR · EXPRESSIONS · MINIMAL-STROKE POSES', 17.2, '#FFFFFF', root, { weight: 700, anchor: 'start' });
  TX(54, 61, 'Konsistensi Bentuk 1:1 dari design-01.svg & design-02.svg + 5 Pilar Animasi 2D Minimal-Stroke (Kontras Value, Cel-Shading, Siluet, Follow-Through, Solid Volume)', 11.4, '#8CE8FA', root, { weight: 500, anchor: 'start' });
  R(1552, 25, 314, 34, '#145947', 17, root);
  TX(1709, 47, 'SOGTM 2D Animation Bible ✓', 12.2, '#FFD166', root, { weight: 700 });

  // QUADRANT 1 (Top-Left): CANON HPL BASE TURNAROUND (Exact design-02.svg on #878787 Grey)
  {
    const x0 = 28, y0 = 82, w = 922, h = 482;
    const pg = G({}, root);
    R(x0, y0, w, h, '#172E5C', 16, pg);
    R(x0, y0, w, 34, '#102145', 12, pg);
    R(x0, y0, w, 4, '#FFD166', 2, pg);
    TX(x0 + 20, y0 + 22, '1 · CANON HPL BASE TURNAROUND (design-02.svg 0° FRONT · +90° SIDE · -90° SIDE · 180° BACK)', 12.5, '#FFFFFF', pg, { weight: 700, anchor: 'start' });
    R(x0 + 14, y0 + 42, w - 28, h - 54, '#878787', 12, pg);

    const floorY = y0 + h - 46;
    const sc = 0.62;
    [-488.2 * sc, -375.3 * sc, -322.2 * sc, -204.8 * sc, 0].forEach((dy, i) => {
      const gy = Math.round(floorY + dy);
      LN('M ' + (x0 + 22) + ' ' + gy + ' L ' + (x0 + w - 22) + ' ' + gy, i === 4 ? 'rgba(46,213,152,0.65)' : 'rgba(255,255,255,0.32)', i === 4 ? 1.8 : 1.0, pg, i === 4 ? {} : { 'stroke-dasharray': '5 5' });
    });

    const xs = [x0 + 145, x0 + 382, x0 + 548, x0 + 780];
    const lbs = ['0° Front (SVG)', '+90° Right Side', '-90° Left Side', '180° Back (SVG)'];
    drawAuthenticHplFront(pg, xs[0], floorY, sc, 'raka');
    const sr = mkSideActor(pg, xs[1], floorY, sc, 'raka', 1, { rawCanon: true });
    animateSideProfileActor(sr, 0, 'turnaround', false);
    const sl = mkSideActor(pg, xs[2], floorY, sc, 'raka', -1, { rawCanon: true });
    animateSideProfileActor(sl, 0, 'turnaround', false);
    drawAuthenticHplBack(pg, xs[3], floorY, sc, 'raka');

    xs.forEach((cx, i) => {
      R(cx - 72, floorY + 10, 144, 22, (i === 1 || i === 2) ? '#122855' : 'rgba(16,33,69,0.86)', 11, pg);
      TX(cx, floorY + 25, lbs[i], 9.8, (i === 1 || i === 2) ? '#FFD166' : '#FFFFFF', pg, { weight: 700 });
    });
  }

  // QUADRANT 2 (Top-Right): MINIMAL-STROKE CEL-SHADED PRODUCTION CAST TURNAROUND
  {
    const x0 = 970, y0 = 82, w = 922, h = 482;
    const pg = G({}, root);
    R(x0, y0, w, h, '#172E5C', 16, pg);
    R(x0, y0, w, 34, '#102145', 12, pg);
    R(x0, y0, w, 4, '#5CE1E6', 2, pg);
    TX(x0 + 20, y0 + 22, '2 · MINIMAL-STROKE CEL-SHADED PRODUCTION CAST (RAKA · NADIA · TEKNISI · ATASAN)', 12.5, '#FFFFFF', pg, { weight: 700, anchor: 'start' });
    R(x0 + 14, y0 + 42, w - 28, h - 54, '#1E385B', 12, pg);

    const floorY = y0 + h - 46;
    const sc = 0.58;
    [-488.2 * sc, -375.3 * sc, -322.2 * sc, -204.8 * sc, 0].forEach((dy, i) => {
      const gy = Math.round(floorY + dy);
      LN('M ' + (x0 + 22) + ' ' + gy + ' L ' + (x0 + w - 22) + ' ' + gy, i === 4 ? 'rgba(46,213,152,0.65)' : 'rgba(255,255,255,0.22)', i === 4 ? 1.8 : 1.0, pg, i === 4 ? {} : { 'stroke-dasharray': '5 5' });
    });

    const xs = [x0 + 106, x0 + 280, x0 + 458, x0 + 634, x0 + 812];
    const lbs = ['Raka · 0° Front', 'Raka · +42° 3/4 Turn', 'Raka · +90° Side', 'Nadia · -42° 3/4', 'Teknisi · +90° Side'];

    const rf = mkDirActor(pg, xs[0], floorY, sc, 'raka', 1, { frontGaze: true, architect: true });
    actDirChar(rf, 1.0, 0, 'idle', 'warmSmile');
    const r34 = mkDirActor(pg, xs[1], floorY, sc, 'raka', 1, { architect: true });
    actDirChar(r34, 1.0, 0, 'presentRight', 'proud');
    const rs = mkSideActor(pg, xs[2], floorY, sc, 'raka', 1);
    animateSideProfileActor(rs, 0, 'turnaround', false);
    const n34 = mkDirActor(pg, xs[3], floorY, sc, 'nadia', -1);
    actDirChar(n34, 1.0, 0, 'presentLeft', 'warmSmile');
    const ts = mkSideActor(pg, xs[4], floorY, sc, 'teknisi', 1);
    animateSideProfileActor(ts, 0, 'turnaround', false);

    xs.forEach((cx, i) => {
      const isSide = i === 2 || i === 4;
      R(cx - 76, floorY + 10, 152, 22, isSide ? '#0E244D' : '#1B2D4F', 11, pg);
      TX(cx, floorY + 25, lbs[i], 9.8, isSide ? '#FFD166' : '#FFFFFF', pg, { weight: 700 });
    });
  }

  // QUADRANT 3 (Bottom-Left): FACIAL EXPRESSION GRID (Authentic design-01.svg & design-02.svg + Side & Rear-3/4)
  {
    const x0 = 28, y0 = 576, w = 922, h = 488;
    const pg = G({}, root);
    R(x0, y0, w, h, '#172E5C', 16, pg);
    R(x0, y0, w, 34, '#102145', 12, pg);
    R(x0, y0, w, 4, '#2ED598', 2, pg);
    TX(x0 + 20, y0 + 22, '3 · FACIAL EXPRESSION & HEAD ANGLE GRID (design-01.svg & design-02.svg + SIDE & REAR-3/4)', 12.5, '#FFFFFF', pg, { weight: 700, anchor: 'start' });

    const miniExprs = [
      { label: '01 · Boy Poker (SVG)', kind: 'svg', tpl: '#hpl-boy-head-poker' },
      { label: '02 · Boy Angry (#C7C6C6)', kind: 'svg', tpl: '#hpl-boy-head-angry' },
      { label: '03 · Boy Happy (SVG)', kind: 'svg', tpl: '#hpl-boy-head-happy' },
      { label: '04 · Boy +135° Rear-3/4', kind: 'rear34_boy' },
      { label: '05 · Girl Poker (SVG)', kind: 'svg', tpl: '#hpl-girl-head-poker' },
      { label: '06 · Girl Angry (#C7C6C6)', kind: 'svg', tpl: '#hpl-girl-head-angry' },
      { label: '07 · +90° Side Lip-Sync', kind: 'side_speak' },
      { label: '08 · -90° Side Bob Nadia', kind: 'side_nadia' }
    ];

    const cw = 212, chH = 204;
    const defs = mainSvg.querySelector('defs');
    miniExprs.forEach((me, idx) => {
      const mc = idx % 4;
      const mr = Math.floor(idx / 4);
      const mx = x0 + 16 + mc * (cw + 14);
      const my = y0 + 46 + mr * (chH + 16);

      const isCanon = me.kind === 'svg' || me.kind === 'rear34_boy';
      R(mx, my, cw, chH, isCanon ? '#878787' : '#213B60', 12, pg);
      const cid = 'q3_clip_v2_' + idx;
      const cp = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
      cp.setAttribute('id', cid);
      R(mx, my, cw, chH - 28, '#000', 12, cp);
      defs.appendChild(cp);

      const mg = G({ 'clip-path': 'url(#' + cid + ')' }, pg);
      const mcx = mx + cw * 0.5;

      if (me.kind === 'svg') {
        const hg = G({ transform: 'translate(' + mcx + ',' + (my + chH - 32) + ') scale(0.74)' }, mg);
        USE(me.tpl, hg);
      } else if (me.kind === 'rear34_boy') {
        drawAuthenticHplRear34Head(mg, mcx, my + chH - 38, 0.74, 'raka', 1);
      } else if (me.kind === 'side_speak') {
        const c = mkSideActor(mg, mcx, my + chH + 126, 0.68, 'raka', 1);
        animateSideProfileActor(c, 0.3, 'turnaround', true);
      } else if (me.kind === 'side_nadia') {
        const c = mkSideActor(mg, mcx, my + chH + 126, 0.68, 'nadia', -1);
        animateSideProfileActor(c, 0.3, 'turnaround', false);
      }

      R(mx + 8, my + chH - 26, cw - 16, 20, '#0E2045', 10, pg);
      TX(mcx, my + chH - 12, me.label, 9.6, '#FFD166', pg, { weight: 700 });
    });
  }

  // QUADRANT 4 (Bottom-Right): DYNAMIC ACTION POSES (6 Key Minimal-Stroke Action Poses)
  {
    const x0 = 970, y0 = 576, w = 922, h = 488;
    const pg = G({}, root);
    R(x0, y0, w, h, '#172E5C', 16, pg);
    R(x0, y0, w, 34, '#102145', 12, pg);
    R(x0, y0, w, 4, '#FF6B7A', 2, pg);
    TX(x0 + 20, y0 + 22, '4 · DYNAMIC ACTION POSES (LINE OF ACTION · FOLLOW-THROUGH · 2-BONE IK)', 12.5, '#FFFFFF', pg, { weight: 700, anchor: 'start' });

    R(x0 + 14, y0 + 42, w - 28, h - 54, '#1B3458', 12, pg);
    const r1Floor = y0 + 232;
    const r2Floor = y0 + 440;
    LN('M ' + (x0 + 26) + ' ' + r1Floor + ' L ' + (x0 + w - 26) + ' ' + r1Floor, 'rgba(46,213,152,0.55)', 1.6, pg);
    LN('M ' + (x0 + 26) + ' ' + r2Floor + ' L ' + (x0 + w - 26) + ' ' + r2Floor, 'rgba(46,213,152,0.55)', 1.6, pg);

    const sc = 0.33;
    const pxs = [x0 + 165, x0 + 461, x0 + 757];

    const p1L = mkSideActor(pg, pxs[0] - 46, r1Floor, sc * 0.92, 'raka', 1);
    animateSideProfileActor(p1L, 0.3, 'presentForward', true);
    const p1R = mkSideActor(pg, pxs[0] + 46, r1Floor, sc * 0.92, 'teknisi', -1);
    animateSideProfileActor(p1R, 0.3, 'pointForward', false);
    R(pxs[0] - 88, r1Floor + 6, 176, 18, '#0E2045', 9, pg);
    TX(pxs[0], r1Floor + 19, '01 · Profile Two-Shot Dialog', 9.2, '#5CE1E6', pg, { weight: 700 });

    const pp = mkSideActor(pg, pxs[1] - 28, r1Floor, sc, 'raka', 1);
    animateSideProfileActor(pp, 0.3, 'pushCart', false);
    pp.Lthigh.r = -16; pp.Lthigh.apply(); pp.Rthigh.r = 18; pp.Rthigh.apply();
    R(pxs[1] + 10, r1Floor - 62, 62, 62, '#C88A4B', 6, pg, { stroke: '#7A4E22', 'stroke-width': '2' });
    R(pxs[1] - 88, r1Floor + 6, 176, 18, '#0E2045', 9, pg);
    TX(pxs[1], r1Floor + 19, '02 · Side Action Push Crate', 9.2, '#FF6B7A', pg, { weight: 700 });

    const tk1 = mkSideActor(pg, pxs[2] - 58, r1Floor, sc * 0.85, 'raka', 1);
    animateSideProfileActor(tk1, 0.2, 'walkSide', false);
    tk1.Lthigh.r = 16; tk1.Lthigh.apply(); tk1.Rthigh.r = -16; tk1.Rthigh.apply();
    tk1.place.setAttribute('opacity', '0.58');
    const tk2 = mkDirActor(pg, pxs[2] + 38, r1Floor, sc * 0.92, 'raka', 1, { architect: true });
    actDirChar(tk2, 0.4, 0, 'presentRight', 'proud');
    R(pxs[2] - 88, r1Floor + 6, 176, 18, '#0E2045', 9, pg);
    TX(pxs[2], r1Floor + 19, '03 · Turn (+90° Walk → 3/4)', 9.2, '#2ED598', pg, { weight: 700 });

    const pa = mkDirActor(pg, pxs[0] - 26, r2Floor, sc * 0.96, 'raka', 1, { seated: true, architect: true });
    actDirChar(pa, 0.5, 0, 'typing', 'focused', { seated: true, posture: 'leanIn' });
    LN('M ' + (pxs[0] + 6) + ' ' + (r2Floor - 58) + ' L ' + (pxs[0] + 62) + ' ' + (r2Floor - 86), '#5CE1E6', 4, pg);
    R(pxs[0] - 88, r2Floor + 6, 176, 18, '#0E2045', 9, pg);
    TX(pxs[0], r2Floor + 19, '04 · Seated 3/4 Architect', 9.2, '#FFD166', pg, { weight: 700 });

    const pd = mkDirActor(pg, pxs[1] - 24, r2Floor, sc * 0.96, 'nadia', 1, { seated: true });
    actDirChar(pd, 0.4, 0, 'typing', 'focused', { seated: true });
    R(pxs[1] - 4, r2Floor - 62, 66, 5, '#C98A55', 2, pg);
    R(pxs[1] - 88, r2Floor + 6, 176, 18, '#0E2045', 9, pg);
    TX(pxs[1], r2Floor + 19, '05 · Seated 2-Bone IK Typing', 9.2, '#5CE1E6', pg, { weight: 700 });

    const pf = mkDirActor(pg, pxs[2], r2Floor, sc, 'raka', 1, { architect: true });
    actDirChar(pf, 0.5, 0, 'boardroomPresentBoth', 'proud');
    R(pxs[2] - 88, r2Floor + 6, 176, 18, '#0E2045', 9, pg);
    TX(pxs[2], r2Floor + 19, '06 · 3/4 Dual Presentation', 9.2, '#2ED598', pg, { weight: 700 });
  }

  return 'OK';
})()`;

await captureSheet('Master_Character_Bible_AllInOne_SOGTM_2D.jpg', SHEET_04_EXPR);

// ============================================================================
// SHEET 5: PURE HPL 4-POSE TURNAROUND REFERENCE (1:1 Match to media_1795415033889_74e6a96e.jpg on #878787 Grey)
// ============================================================================
const SHEET_05_EXPR = `(() => {
  const mainSvg = document.querySelector('svg');
  Array.from(mainSvg.children).forEach((ch) => {
    if (ch.tagName.toLowerCase() !== 'defs') ch.style.display = 'none';
  });
  mainSvg.setAttribute('viewBox', '0 0 1920 1080');
  const root = G({}, mainSvg);
  R(0, 0, 1920, 1080, '#878787', 0, root);

  const floorY = 935;
  const sc = 1.62;
  const xs = [355, 795, 1125, 1565];

  drawAuthenticHplFront(root, xs[0], floorY, sc, 'raka');
  const sr = mkSideActor(root, xs[1], floorY, sc, 'raka', 1, { rawCanon: true });
  animateSideProfileActor(sr, 0, 'turnaround', false);
  const sl = mkSideActor(root, xs[2], floorY, sc, 'raka', -1, { rawCanon: true });
  animateSideProfileActor(sl, 0, 'turnaround', false);
  drawAuthenticHplBack(root, xs[3], floorY, sc, 'raka');
  return 'OK';
})()`;

await captureSheet('Character_Sheet_HPL_Canon_Side_Turnaround.jpg', SHEET_05_EXPR);

// ============================================================================
// SHEET 6: 2D FLAT-VECTOR SIDE-VIEW CUT-OUT & BONE RIGGING PIPELINE (5 PILAR KOK BISA / DUIK / LIMBER)
// ============================================================================
const SHEET_06_RIG_EXPR = `(() => {
  const mainSvg = document.querySelector('svg');
  Array.from(mainSvg.children).forEach((ch) => {
    if (ch.tagName.toLowerCase() !== 'defs') ch.style.display = 'none';
  });
  mainSvg.setAttribute('viewBox', '0 0 1920 1080');
  const root = G({}, mainSvg);
  R(0, 0, 1920, 1080, '#0B1630', 0, root);

  // Header
  R(28, 14, 1864, 60, '#132752', 16, root);
  R(28, 14, 1864, 5, '#5CE1E6', 2.5, root);
  TX(54, 41, '2D FLAT-VECTOR SIDE-VIEW & 2.5D FAKE ROTATION RIGGING PIPELINE (KOK BISA × DUIK ANGELA × LIMBER)', 17.2, '#FFFFFF', root, { weight: 700, anchor: 'start' });
  TX(54, 62, '1. 2.5D Fake Rotation (5–8f @ 24fps) · 2. 4-Layer Head & 5-Layer Body Z-Index · 3. Head Leads 1–2f + Far Eye ScaleX 82% + Torso 65% · 4. Contrapposto 2-Bone IK Walk · 5. Auto-VO Protagonist', 10.8, '#8CE8FA', root, { weight: 500, anchor: 'start' });
  R(1532, 26, 334, 34, '#145947', 17, root);
  TX(1699, 48, '2.5D Fake Rotation & IK ✓', 12.0, '#FFD166', root, { weight: 700 });

  function drawAnchorCrosshair(parent, ax, ay, col, lbl, lblDx = 16, lblDy = 4) {
    CR(ax, ay, 8.5, 'rgba(8,17,38,0.85)', parent, { stroke: col, 'stroke-width': '2.2' });
    CR(ax, ay, 3.2, col, parent);
    LN('M ' + (ax - 12) + ' ' + ay + ' L ' + (ax + 12) + ' ' + ay + ' M ' + ax + ' ' + (ay - 12) + ' L ' + ax + ' ' + (ay + 12), col, 1.4, parent);
    if (lbl) {
      R(ax + lblDx - 6, ay + lblDy - 13, lbl.length * 6.2 + 14, 19, 'rgba(10, 22, 48, 0.90)', 9, parent, { stroke: col, 'stroke-width': '1.0' });
      TX(ax + lblDx + 2, ay + lblDy, lbl, 9.6, '#FFFFFF', parent, { weight: 700, anchor: 'start' });
    }
  }

  // PANEL 1 (Top-Left): HIERARKI 4-LAYER KEPALA & 5-LAYER BADAN (Z-INDEX) + TITIK POROS SENDI (ANCHOR POINT ⊙)
  {
    const x0 = 28, y0 = 84, w = 922, h = 468;
    const pg = G({}, root);
    R(x0, y0, w, h, '#172E5C', 16, pg);
    R(x0, y0, w, 36, '#102145', 12, pg);
    R(x0, y0, w, 4, '#5CE1E6', 2, pg);
    TX(x0 + 20, y0 + 23, '1 & 2 · HIERARKI 4-LAYER KEPALA & 5-LAYER BADAN (Z-INDEX DEPTH) + TITIK POROS SENDI (⊙)', 12.4, '#FFFFFF', pg, { weight: 700, anchor: 'start' });
    R(x0 + 14, y0 + 44, w - 28, h - 56, '#1B3458', 12, pg);

    const floorY = y0 + h - 42;
    const sc = 0.62;
    LN('M ' + (x0 + 26) + ' ' + floorY + ' L ' + (x0 + w - 26) + ' ' + floorY, 'rgba(46,213,152,0.55)', 1.8, pg);

    // Left figure: Full Side Rig with glowing Anchor Points (⊙) at every joint!
    const cx1 = x0 + 178;
    const ch1 = mkSideActor(pg, cx1, floorY, sc, 'raka', 1);
    animateSideProfileActor(ch1, 0, 'turnaround', false);
    ch1.Larm.r = -22; ch1.Larm.apply();
    ch1.Lfore.r = -26; ch1.Lfore.apply();
    ch1.Rarm.r = 22; ch1.Rarm.apply();
    ch1.Lthigh.r = -14; ch1.Lthigh.apply();
    ch1.Lshin.r = 16; ch1.Lshin.apply();
    ch1.Rthigh.r = 16; ch1.Rthigh.apply();

    // Draw Joint Anchor Points (⊙) on ch1
    drawAnchorCrosshair(pg, cx1, floorY - 322 * sc, '#FFD166', 'Poros Leher (Head)', 24, -12);
    drawAnchorCrosshair(pg, cx1 - 3 * sc, floorY - 306 * sc, '#5CE1E6', 'Poros Bahu (Shoulder)', 26, 4);
    drawAnchorCrosshair(pg, cx1 + 16, floorY - 256 * sc, '#5CE1E6', 'Poros Siku (Elbow)', 24, 4);
    drawAnchorCrosshair(pg, cx1, floorY - 192 * sc, '#2ED598', 'Poros Pinggul (Hip/Torso)', 26, 4);
    drawAnchorCrosshair(pg, cx1 + 12, floorY - 106 * sc, '#FF6B7A', 'Poros Lutut (Knee)', 24, 4);
    drawAnchorCrosshair(pg, cx1 + 2, floorY - 22 * sc, '#FFD166', 'Poros Kaki (Ankle)', 24, -4);

    // Right Diagram: 4-Layer Head + 5-Layer Body Z-Index Stack Cards
    const zCards = [
      { y: y0 + 60,  col: '#5CE1E6', bg: '#102952', z: 'KEPALA · 4 LAYER UTAMA (2.5D PARALLAX & TRACK MATTE)', title: '1. Front Hair/Bangs → 2. Facial Features (<clipPath>) → 3. Base Head → 4. Back Hair', sub: 'Facial Features & Poni geser ke arah tujuan (+1.35x); Back Hair berlawanan (-0.45x)' },
      { y: y0 + 184, col: '#FFD166', bg: '#132C58', z: 'BADAN ATAS · Z-LAYER DEPAN & TENGAH (NEAR ARM + TORSO)', title: 'Near Arm (Depan Torso) + Torso (Kompresi ScaleX 60–70% Saat Berputar)', sub: 'Kepala memimpin rotasi (Leading Action) 1–2 frame sebelum Torso menyempit' },
      { y: y0 + 308, col: '#FF6B7A', bg: '#142244', z: 'BADAN BAWAH & BELAKANG · LAYER SWAP (FAR ARM + LEGS)', title: 'Far Arm & Far Leg Dipindah ke Belakang Torso (Warna 10–15% Lebih Gelap)', sub: 'Near Leg di depan (#17224A) vs Far Leg & Far Arm di belakang (#111A3B & #162349)' }
    ];
    zCards.forEach((zc) => {
      const rx = x0 + 412;
      R(rx, zc.y, 482, 108, zc.bg, 14, pg, { stroke: zc.col, 'stroke-width': '1.6' });
      R(rx + 14, zc.y + 11, 384, 22, '#0A1733', 11, pg);
      TX(rx + 206, zc.y + 26, zc.z, 9.1, zc.col, pg, { weight: 700 });
      TX(rx + 16, zc.y + 56, zc.title, 9.8, '#FFFFFF', pg, { weight: 700, anchor: 'start' });
      TX(rx + 16, zc.y + 80, zc.sub, 9.3, '#8CE8FA', pg, { weight: 500, anchor: 'start' });
    });
  }

  // PANEL 2 (Top-Right): 3. MEKANIKA TRANSISI HADAP DEPAN -> SAMPING (5-8 FRAMES @ 24FPS) & AUTO-VO PROTAGONIST
  {
    const x0 = 970, y0 = 84, w = 922, h = 468;
    const pg = G({}, root);
    R(x0, y0, w, h, '#172E5C', 16, pg);
    R(x0, y0, w, 36, '#102145', 12, pg);
    R(x0, y0, w, 4, '#2ED598', 2, pg);
    TX(x0 + 20, y0 + 23, '3 · MEKANIKA TRANSISI HADAP DEPAN KE SAMPING (5–8 FRAMES @ 24FPS) & AUTO-PROTAGONIS VO', 12.4, '#FFFFFF', pg, { weight: 700, anchor: 'start' });
    R(x0 + 14, y0 + 44, w - 28, h - 56, '#1B3458', 12, pg);

    const floorY = y0 + h - 104;
    const sc = 0.50;
    LN('M ' + (x0 + 26) + ' ' + floorY + ' L ' + (x0 + w - 26) + ' ' + floorY, 'rgba(46,213,152,0.55)', 1.8, pg);

    // 4 Progressive Keyframes of the 5-8 Frame Front-to-Side 2.5D Fake Rotation:
    const turnSteps = [
      { cx: x0 + 128, lbl: 'F0 · 0° Front View',      sub: 'Torso 100% · Mata 100%', col: '#5CE1E6', mode: 'front' },
      { cx: x0 + 348, lbl: 'F2 · Head Leads (1–2f)',  sub: 'Mata Jauh ScaleX 82%',   col: '#FFD166', mode: 'lead34' },
      { cx: x0 + 572, lbl: 'F5 · Torso ScaleX 65%',   sub: 'Bahu Menyempit + Z-Swap', col: '#FF6B7A', mode: 'compress' },
      { cx: x0 + 792, lbl: 'F8 · +90° Side & Walk',   sub: 'Far Arm Gelap di Belakang', col: '#2ED598', mode: 'side' }
    ];

    turnSteps.forEach((ts) => {
      if (ts.mode === 'front') {
        const c = mkDirActor(pg, ts.cx, floorY, sc, 'raka', 1, { frontGaze: true, architect: true });
        actDirChar(c, 0.4, 0, 'idle', 'warmSmile');
      } else if (ts.mode === 'lead34') {
        const c = mkDirActor(pg, ts.cx, floorY, sc, 'raka', 1, { architect: true });
        actDirChar(c, 0.4, 0, 'presentRight', 'proud');
        if (c.head) { c.head.tx = 6.5; c.head.apply(); }
      } else if (ts.mode === 'compress') {
        const ta = mkTurnableActor(pg, ts.cx, floorY, sc, 'raka', 1);
        actDirChar(ta.dirChar, 0.4, 0, 'presentRight', 'proud');
        animateSideProfileActor(ta.sideChar, 0.4, 'idle', false);
        evalTurnableBlend(ta, ts.cx, floorY, 1, 0.46);
      } else {
        const c = mkSideActor(pg, ts.cx, floorY, sc, 'raka', 1);
        animateSideProfileActor(c, 0.4, 'walkSide', false);
        applySideWalkCycle4Pose(c, 0.0, 1.0);
      }
      R(ts.cx - 98, floorY + 10, 196, 36, '#0E2045', 10, pg, { stroke: ts.col, 'stroke-width': '1.2' });
      TX(ts.cx, floorY + 25, ts.lbl, 10.0, ts.col, pg, { weight: 700 });
      TX(ts.cx, floorY + 39, ts.sub, 8.6, '#D5E6F7', pg, { weight: 500 });
    });

    // Bottom Strip in Panel 2: Auto-Detect Protagonist from Voice Over Profile in Gate 1!
    R(x0 + 26, y0 + h - 52, w - 52, 36, '#0B1936', 10, pg, { stroke: '#FFD166', 'stroke-width': '1.3' });
    TX(x0 + w * 0.5, y0 + h - 30, 'AUTO-PROTAGONIS DARI VOICE OVER PROFILE (GATE 1): Suara Pria (Ardi/Puck/Orus) → RAKA · Suara Wanita (Gadis/Zephyr/Aoede) → NADIA (atau Request User)', 9.7, '#FFD166', pg, { weight: 700 });
  }

  // PANEL 3 (Bottom Full-Width): 4. SIKLUS BERJALAN TAMPAK SAMPING (4-POSE KEYFRAME WALK CYCLE: CONTACT -> DOWN -> PASSING -> UP)
  {
    const x0 = 28, y0 = 566, w = 1864, h = 498;
    const pg = G({}, root);
    R(x0, y0, w, h, '#172E5C', 16, pg);
    R(x0, y0, w, 38, '#102145', 12, pg);
    R(x0, y0, w, 4, '#FFD166', 2, pg);
    TX(x0 + 20, y0 + 25, '4 · SIKLUS BERJALAN TAMPAK SAMPING (4-POSE KEYFRAME WALK CYCLE: 1. CONTACT → 2. DOWN / RECOIL → 3. PASSING → 4. UP / HIGH POINT → 5. CONTACT)', 13.2, '#FFFFFF', pg, { weight: 700, anchor: 'start' });
    R(1450, y0 + 7, 420, 24, '#0B1734', 12, pg);
    TX(1660, y0 + 23, 'Gelombang Sinus Tinggi Kepala · Ayunan Lengan Berlawanan Kaki', 10.2, '#FFD166', pg, { weight: 700 });

    R(x0 + 14, y0 + 46, w - 28, h - 60, '#1B3458', 12, pg);
    const floorY = y0 + h - 78;
    const sc = 0.56;

    // Sinusoidal Head Bounce Wave Guide across the 5 walk-cycle poses!
    const baseHeadY = floorY - 488.2 * sc;
    LN('M 80 ' + Math.round(baseHeadY) + ' L 1840 ' + Math.round(baseHeadY), 'rgba(255,255,255,0.22)', 1.2, pg, { 'stroke-dasharray': '5 5' });
    PA(
      'M 215 ' + Math.round(baseHeadY + 1.5 * sc) +
      ' C 350 ' + Math.round(baseHeadY + 9.0 * sc) + ', 490 ' + Math.round(baseHeadY + 9.0 * sc) + ', 585 ' + Math.round(baseHeadY + 6.8 * sc) +
      ' C 710 ' + Math.round(baseHeadY + 3.0 * sc) + ', 840 ' + Math.round(baseHeadY + 1.5 * sc) + ', 960 ' + Math.round(baseHeadY) +
      ' C 1090 ' + Math.round(baseHeadY - 4.5 * sc) + ', 1210 ' + Math.round(baseHeadY - 7.5 * sc) + ', 1335 ' + Math.round(baseHeadY - 5.8 * sc) +
      ' C 1460 ' + Math.round(baseHeadY - 2.0 * sc) + ', 1590 ' + Math.round(baseHeadY + 0.5 * sc) + ', 1705 ' + Math.round(baseHeadY + 1.5 * sc),
      'none', pg, { stroke: '#FFD166', 'stroke-width': '2.6', 'stroke-dasharray': '8 5' }
    );
    LN('M 80 ' + floorY + ' L 1840 ' + floorY, 'rgba(46,213,152,0.70)', 2.2, pg);

    const walkPoses = [
      { cx: 235,  ph: 0.000, col: '#5CE1E6', tag: '1 · CONTACT (0.00)',       desc: 'Tumit depan menyentuh tanah (-13°), tangan ayun berlawanan' },
      { cx: 595,  ph: 0.125, col: '#FF6B7A', tag: '2 · DOWN / RECOIL (0.125)', desc: 'Berat badan turun (+6.8px), lutut depan menekuk (+28°) tahan beban' },
      { cx: 960,  ph: 0.250, col: '#2ED598', tag: '3 · PASSING (0.250)',       desc: 'Kaki belakang melewati kaki tumpuan (shin +50°), badan tegak' },
      { cx: 1325, ph: 0.375, col: '#FFD166', tag: '4 · UP / HIGH POINT (0.375)', desc: 'Kaki tumpuan mendorong tubuh ke titik tertinggi (-5.8px)' },
      { cx: 1685, ph: 0.500, col: '#5CE1E6', tag: '5 · CONTACT SISI SEBERANG', desc: 'Kaki belakang kini di depan (loop mulus berulang)' }
    ];

    walkPoses.forEach((wp) => {
      const ch = mkSideActor(pg, wp.cx, floorY, sc, 'raka', 1);
      animateSideProfileActor(ch, 0, 'walkSide', false);
      const dy = applySideWalkCycle4Pose(ch, wp.ph, 1.0);
      CR(wp.cx, baseHeadY + dy * sc, 5.5, wp.col, pg, { stroke: '#0B1630', 'stroke-width': '1.8' });

      R(wp.cx - 158, floorY + 12, 316, 48, '#0E2045', 12, pg, { stroke: wp.col, 'stroke-width': '1.3' });
      TX(wp.cx, floorY + 31, wp.tag, 11.2, wp.col, pg, { weight: 700 });
      TX(wp.cx, floorY + 49, wp.desc, 9.4, '#D5E6F7', pg, { weight: 500 });
    });
  }

  return 'OK';
})()`;

await captureSheet('Character_Sheet_05_SideView_CutOut_Rigging_WalkCycle.jpg', SHEET_06_RIG_EXPR);

// Sync master generator to kits/sogtm-brand
fs.copyFileSync(path.join(__dirname, 'build_sogtm_character_sheet.mjs'), path.join(KIT_DIR, 'build_sogtm_character_sheet.mjs'));

client.close();
chrome.kill('SIGKILL');
try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
console.log('All 4 Authentic HPL Master Character Sheets rendered and synced to Project, Artifact Dir, and kits/sogtm-brand!');
