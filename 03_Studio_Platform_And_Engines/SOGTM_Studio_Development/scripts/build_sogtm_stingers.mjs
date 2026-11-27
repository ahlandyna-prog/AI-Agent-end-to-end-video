// Generates pixel-identical RGBA SOGTM Bumper Transitions (Zero Text):
// 1. Bumper In -> Materi: Portal Masking + Exponential Zoom-In straight through the Person Icon inside the Telkom CorpU Star (from 4K master plate!)
// 2. Materi -> Bumper Out: Smooth Filmic Luminous Flash-Dissolve (soft pearl-mint radial bloom S-curve)
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { attachPage, findChrome, launchChrome } from '../src/chrome.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const BRAND_DIR = join(ROOT, 'assets', 'brand');
const KIT_ASSETS = fileURLToPath(new URL('../../kits/sogtm-brand/assets', import.meta.url));
mkdirSync(BRAND_DIR, { recursive: true });

// Exact measured sub-pixel coordinates of the Person Icon's circular keyhole head inside the Telkom CorpU Star (1920x1080 reference):
// Center = (646.75, 516.25), inner hole radius = 12.25px, outer teal head radius = 28.0px, max zoom = 56x
export const PORTAL_RENDER_FN_SOURCE = `
function drawBumperPortalZoomIn(ctx, w, h, u, plateImg, underImg) {
  const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
  u = clamp(u);
  const easeInOutCubic = x => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const easeOutCubic = x => 1 - Math.pow(1 - clamp(x), 3);

  // Sub-pixel concentric bullseye of Person Icon's Teal Head C inside Telkom CorpU Star (657.00, 531.25 at 1920x1080; r_in=10.5, r_out=27.2)
  const px = 0.3421875 * w;
  const py = 0.4918981 * h;
  const k = h / 1080;

  // Smooth optical log-space zoom (1x -> 58x) + smooth glide of Person Icon to screen center
  const zCurve = 0.22 * (u * u) + 0.78 * Math.pow(u, 3.15);
  const zoom = Math.exp(Math.log(58) * zCurve);
  const panP = easeInOutCubic(clamp(u / 0.68));
  const sx = px + (w * 0.5 - px) * panP;
  const sy = py + (h * 0.5 - py) * panP;

  // Portal radius in 1080p bumper-space: starts at exact 10.5px inner head hole, dilates concentrically to 27.4px exact outer Teal Head ring!
  const rWorld = (10.5 + 16.9 * easeInOutCubic(clamp((u - 0.05) / 0.80))) * k;
  const rScreen = rWorld * zoom;
  const portalAlpha = clamp(u / 0.10); // smooth 3-frame portal awakening inside the keyhole

  ctx.save();
  // 1. If underImg (Lesson Scene 1) is supplied (Live Preview), draw it emerging with subtle 2.5D depth (0.88 -> 1.00)
  if (underImg) {
    const scUnder = 0.88 + 0.12 * easeOutCubic(u);
    const ux = sx + (w * 0.5 - sx) * easeOutCubic(u);
    const uy = sy + (h * 0.5 - sy) * easeOutCubic(u);
    ctx.save();
    ctx.translate(ux, uy);
    ctx.scale(scUnder, scUnder);
    ctx.drawImage(underImg, -w * 0.5, -h * 0.5, w, h);
    ctx.restore();
  } else {
    ctx.clearRect(0, 0, w, h);
  }

  // 2. Render zoomed Bumper In 4K plate onto offscreen/layer and punch feathered alpha portal through Person Icon!
  const off = drawBumperPortalZoomIn._off || (drawBumperPortalZoomIn._off = document.createElement('canvas'));
  if (off.width !== w || off.height !== h) { off.width = w; off.height = h; }
  const octx = off.getContext('2d');
  octx.clearRect(0, 0, w, h);

  if (plateImg) {
    octx.save();
    octx.translate(sx, sy);
    octx.scale(zoom, zoom);
    octx.drawImage(plateImg, -px, -py, w, h);
    octx.restore();
  }

  // Vector reinforcement of the Teal Person Head Ring so at 10x..58x zoom the portal rim is 100% razor-sharp infinite vector!
  if (u > 0.08 && rScreen < Math.hypot(w, h)) {
    const outerScreen = Math.max(rScreen + 2 * k, 28.2 * k * zoom);
    const ringAlpha = clamp((u - 0.08) / 0.18) * (1 - clamp((u - 0.86) / 0.14));
    if (ringAlpha > 0.005 && outerScreen > rScreen + 0.5) {
      octx.save();
      octx.globalAlpha = ringAlpha;
      octx.strokeStyle = '#26999E';
      octx.lineWidth = Math.min(outerScreen - rScreen, 90 * k);
      octx.beginPath();
      octx.arc(sx, sy, (rScreen + Math.min(outerScreen, rScreen + 90 * k)) * 0.5, 0, Math.PI * 2);
      octx.stroke();
      octx.restore();
    }
  }

  // Punch smooth feathered transparent Portal Mask right inside the Person Icon!
  if (portalAlpha > 0.001 && rScreen > 0.5) {
    octx.save();
    octx.globalCompositeOperation = 'destination-out';
    const feather = Math.max(2.5 * k, Math.min(26 * k, rScreen * 0.085));
    const r0 = Math.max(0, rScreen - feather);
    const r1 = rScreen + feather * 0.35;
    const mg = octx.createRadialGradient(sx, sy, r0, sx, sy, r1);
    mg.addColorStop(0, 'rgba(0,0,0,' + portalAlpha.toFixed(4) + ')');
    mg.addColorStop(0.7, 'rgba(0,0,0,' + (portalAlpha * 0.85).toFixed(4) + ')');
    mg.addColorStop(1, 'rgba(0,0,0,0)');
    octx.fillStyle = mg;
    octx.beginPath();
    octx.arc(sx, sy, r1 + 2, 0, Math.PI * 2);
    octx.fill();
    octx.restore();
  }

  ctx.drawImage(off, 0, 0);

  // Subtle SOGTM Cyan/Teal optical rim-glow along the portal edge as we fly through
  if (u > 0.06 && u < 0.96 && rScreen < Math.hypot(w, h) * 0.95) {
    const glowAlpha = Math.sin(Math.PI * clamp((u - 0.06) / 0.90)) * 0.42;
    const gw = Math.max(4 * k, Math.min(34 * k, rScreen * 0.12));
    const gg = ctx.createRadialGradient(sx, sy, Math.max(0, rScreen - gw * 0.6), sx, sy, rScreen + gw);
    gg.addColorStop(0, 'rgba(92, 225, 230, 0)');
    gg.addColorStop(0.55, 'rgba(92, 225, 230, ' + glowAlpha.toFixed(4) + ')');
    gg.addColorStop(1, 'rgba(5, 122, 124, 0)');
    ctx.save();
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.arc(sx, sy, rScreen + gw + 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawBumperOutSmoothFlashDissolve(ctx, w, h, u) {
  const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
  u = clamp(u);
  if (u <= 0 || u >= 1) return;
  // Silky raised-sine bell peaking at u = 0.50 (exact cut point into Bumper Out), zero text, soft luminous pearl-mint bloom!
  const bell = Math.pow(Math.sin(Math.PI * u), 1.55);
  ctx.save();
  const rg = ctx.createRadialGradient(w * 0.5, h * 0.5, 0, w * 0.5, h * 0.5, Math.hypot(w, h) * 0.62);
  rg.addColorStop(0, 'rgba(255, 255, 255, ' + Math.min(1, bell * 0.98).toFixed(4) + ')');
  rg.addColorStop(0.58, 'rgba(240, 251, 251, ' + Math.min(1, bell * 0.95).toFixed(4) + ')');
  rg.addColorStop(1, 'rgba(225, 244, 245, ' + Math.min(1, bell * 0.91).toFixed(4) + ')');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}
`;

async function renderMov(page, outMov, framesCount, evalExprFn) {
  const tmp = mkdtempSync(join(tmpdir(), 'sogtm-portal-'));
  try {
    for (let f = 0; f < framesCount; f++) {
      const u = framesCount > 1 ? f / (framesCount - 1) : 0.5;
      const b64 = await page.evaluate(evalExprFn(u));
      writeFileSync(join(tmp, `f_${String(f).padStart(3, '0')}.png`), Buffer.from(b64, 'base64'));
    }
    spawnSync('ffmpeg', [
      '-y', '-v', 'error', '-framerate', '30', '-i', join(tmp, 'f_%03d.png'),
      '-c:v', 'png', '-pix_fmt', 'rgba', outMov,
    ], { stdio: 'inherit' });
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const hold4k = join(BRAND_DIR, 'bumper_in_hold_4k.jpg');
  if (!existsSync(hold4k)) {
    spawnSync('ffmpeg', ['-y', '-v', 'error', '-ss', '12.5', '-i', join(BRAND_DIR, 'bumper_in_telkom_corpu_1080p.mp4'), '-q:v', '2', hold4k]);
  }
  const plateDataUrl = 'data:image/jpeg;base64,' + readFileSync(hold4k).toString('base64');

  const browser = await launchChrome({ chromePath: findChrome() });
  try {
    const page = await attachPage(browser);
    const html = `<!doctype html><html><head><meta charset="utf-8"></head>
      <body style="margin:0;background:transparent"><canvas id="c" width="1920" height="1080"></canvas>
      <img id="plate" src="${plateDataUrl}" style="display:none">
      <script>${PORTAL_RENDER_FN_SOURCE}</script></body></html>`;
    await page.navigate('data:text/html;charset=utf-8,' + encodeURIComponent(html));
    await page.evaluate(`new Promise(r => { const im = document.getElementById('plate'); if (im.complete) r(); else im.onload = r; })`);

    const inMov = join(BRAND_DIR, 'stinger_in_sogtm_1080p.mov');
    const outMov = join(BRAND_DIR, 'stinger_out_sogtm_1080p.mov');

    // 27 frames = 0.90s Portal Mask + Zoom-In into Person Icon inside Telkom CorpU Star!
    await renderMov(page, inMov, 27, u => `(() => {
      const c = document.getElementById('c'), ctx = c.getContext('2d'), plate = document.getElementById('plate');
      ctx.clearRect(0, 0, c.width, c.height);
      drawBumperPortalZoomIn(ctx, c.width, c.height, ${u.toFixed(6)}, plate, null);
      return c.toDataURL('image/png').split(',')[1];
    })()`);

    // 33 frames = 1.10s Smooth Luminous Flash-Dissolve for Bumper Out!
    await renderMov(page, outMov, 33, u => `(() => {
      const c = document.getElementById('c'), ctx = c.getContext('2d');
      ctx.clearRect(0, 0, c.width, c.height);
      drawBumperOutSmoothFlashDissolve(ctx, c.width, c.height, ${u.toFixed(6)});
      return c.toDataURL('image/png').split(',')[1];
    })()`);

    if (existsSync(dirname(KIT_ASSETS))) {
      mkdirSync(KIT_ASSETS, { recursive: true });
      for (const f of [hold4k, inMov, outMov]) copyFileSync(f, join(KIT_ASSETS, f.split('/').pop()));
    }
    console.log('Built Portal Zoom-In & Smooth Flash-Dissolve (.mov RGBA):', { hold4k, inMov, outMov });
  } finally {
    await browser.close();
  }
}
