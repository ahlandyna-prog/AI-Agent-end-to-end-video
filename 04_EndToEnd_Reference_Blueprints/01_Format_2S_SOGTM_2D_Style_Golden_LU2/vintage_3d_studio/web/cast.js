// Cast for TC-002 L3 KB1 LU2 (2D Vintage Cartoon in Hand-Painted 3D World)
import { Pen, bodyFront, bodySide, INK, SKIN, SKINS, mix, shade, fxBurst, fxPuff, fxStars } from './toonbase.js';

export const OUT = {
  raka:    { jacket: '#1f3f78', pants: '#27324c', boots: '#1c2336', hat: 'hair', hair: '#1d243b', hairCut: 0.26, skin: SKINS[0], buttons: '#f4f1ea' },
  nadia:   { jacket: '#1f8c96', pants: '#25304a', boots: '#3d2c28', hat: 'long', hair: '#1e2438', hairCut: 0.28, dress: '#f2c45a', skin: SKIN, buttons: '#fdfbf4' },
  atasan:  { jacket: '#2f3a56', pants: '#1e2538', boots: '#1a1d28', hat: 'hair', hair: '#2c3142', hairCut: 0.25, skin: SKINS[1], buttons: '#f0b642' },
  pendaki: { jacket: '#d85638', pants: '#3b4b5e', boots: '#6a4428', hat: 'hair', hair: '#3a2a20', hairCut: 0.27, skin: SKINS[1], buttons: '#f6e7c1' },
  agen:    { jacket: '#289882', pants: '#27344d', boots: '#2b2630', hat: 'long', hair: '#2c2234', hairCut: 0.28, dress: '#e8f5f2', skin: SKIN, buttons: '#ffffff' },
};

const L2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
function poseP(name, side, c) {
  const { S, T, HH, u, tcx, chin, torsoBot } = c, X = (k, d = 0) => tcx + side * (k * T.a + d * u);
  switch (name) {
    case 'hang':   return { pts: [S, [X(1.12, 4), S[1] + 0.48 * HH], [X(1.12, 7), chin + 1.04 * HH]], front: false };
    case 'point':  return { pts: [S, [X(1.18, 16), S[1] + 0.08 * HH], [X(1.36, 48), S[1] - 0.14 * HH]], front: false };
    case 'reach':  return { pts: [S, [X(1.15, 14), S[1] + 0.22 * HH], [X(1.25, 42), S[1] + 0.16 * HH]], front: false };
    case 'hold':   return { pts: [S, [X(1.06, 8), S[1] + 0.38 * HH], [X(0.42, 6), S[1] + 0.26 * HH]], front: true };
    case 'open':   return { pts: [S, [X(1.15, 12), S[1] + 0.05 * HH], [X(1.25, 22), S[1] - 0.24 * HH]], front: false };
    case 'wave':   return { pts: [S, [X(1.14, 14), S[1] - 0.12 * HH], [X(1.28, 26), S[1] - 0.54 * HH]], front: false };
    case 'hip':    return { pts: [S, [X(1.25, 12), S[1] + 0.30 * HH], [X(0.95, 2), torsoBot - 0.18 * HH]], front: false };
    case 'cheek':  return { pts: [S, [X(1.10, 6), S[1] + 0.30 * HH], [X(0.55), chin - 0.32 * HH]], front: true };
    case 'clutch': return { pts: [S, [X(1.00, 4), S[1] + 0.42 * HH], [X(0.14), S[1] + 0.20 * HH]], front: true };
    case 'up':     return { pts: [S, [X(1.12, 12), S[1] - 0.22 * HH], [X(1.15, 16), S[1] - 0.66 * HH]], front: false };
    default: return null;
  }
}

function pose(spec, side, c) {
  if (!spec) return null;
  if (typeof spec === 'string') return poseP(spec, side, c);
  const a = poseP(spec[0], side, c), b = poseP(spec[1], side, c), t = spec[2];
  return { pts: a.pts.map((q, i) => L2(q, b.pts[i], t)), front: t < 0.5 ? a.front : b.front };
}

export function drawProp(p, kind, hx, hy, u, side, ang = 0) {
  const g = p.g;
  g.save();
  const [x, y] = p.P(hx, hy);
  g.translate(x, y); g.rotate(ang); g.translate(-x, -y);
  const keep = p.rot; p.rot = null;
  if (kind === 'binder') {
    const w = 32 * u, h = 40 * u;
    p.poly([[x - w, y - h], [x + w, y - h], [x + w, y + 10 * u], [x - w, y + 10 * u]], '#1f8c96', 2.2 * u);
    p.poly([[x - w + 5 * u, y - h + 6 * u], [x + w - 5 * u, y - h + 6 * u], [x + w - 5 * u, y + 4 * u], [x - w + 5 * u, y + 4 * u]], '#fdfbf4', 1.4 * u);
    p.stroke([[x - 16 * u, y - 24 * u], [x + 16 * u, y - 24 * u]], 2.6 * u, '#1f3f78');
    p.stroke([[x - 16 * u, y - 14 * u], [x + 12 * u, y - 14 * u]], 2.4 * u, '#289882');
    p.stroke([[x - 16 * u, y - 4 * u], [x + 14 * u, y - 4 * u]], 2.4 * u, '#f0b642');
  } else if (kind === 'clipboard') {
    const w = 26 * u, h = 34 * u;
    p.poly([[x - w, y - h], [x + w, y - h], [x + w, y + 8 * u], [x - w, y + 8 * u]], '#c88d52', 2.0 * u);
    p.poly([[x - w + 4 * u, y - h + 6 * u], [x + w - 4 * u, y - h + 6 * u], [x + w - 4 * u, y + 4 * u], [x - w + 4 * u, y + 4 * u]], '#ffffff', 1.2 * u);
    p.poly([[x - 10 * u, y - h - 3 * u], [x + 10 * u, y - h - 3 * u], [x + 10 * u, y - h + 4 * u], [x - 10 * u, y - h + 4 * u]], '#4b5568', 1.4 * u);
  } else if (kind === 'map') {
    const w = 34 * u, h = 26 * u;
    p.poly([[x - w, y - h], [x + w, y - h], [x + w, y + h * 0.4], [x - w, y + h * 0.4]], '#f7ebd2', 2.0 * u);
    p.stroke([[x - 20 * u, y - 4 * u], [x - 4 * u, y - 14 * u], [x + 18 * u, y - 8 * u]], 2.8 * u, '#d85638');
  }
  p.rot = keep;
  g.restore();
}

export function drawChar(canvas, s) {
  const g = canvas.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height);
  const k = canvas.width / 600; g.setTransform(k, 0, 0, k, 0, 0);
  if (s.flip) { g.translate(600, 0); g.scale(-1, 1); }
  const p = new Pen(g);
  const o = typeof s.outfit === 'string' ? OUT[s.outfit] : s.outfit;
  const EXPR_MAP = { open: 'grin', happy: 'smile_closed', think: 'soft', worried: 'sadlook' };
  const safeExpr = EXPR_MAP[s.expr] || s.expr || 'smile';
  canvas.hands = {};
  if (s.side) {
    bodySide(p, o, { phase: s.phase || 0, expr: safeExpr, mode: s.mode || 'march', blink: s.blink || 0, seed: s.seed || 1, stride: s.stride ?? 0.65, stomp: 0.5 });
    return;
  }
  bodyFront(p, o, {
    phase: s.phase || 0, expr: safeExpr, mode: s.mode || 'stand', look: s.look || 0, blink: s.blink || 0,
    tilt: s.tilt || 0, headTilt: s.headTilt || 0, facing: s.facing ?? 0, seed: s.seed || 1, light: s.light ?? (-120 * Math.PI / 180),
    armFn: (side, c) => pose(side < 0 ? s.armL : s.armR, side, c),
    onHand: (pp, side, hx, hy, u) => {
      canvas.hands[side < 0 ? 'L' : 'R'] = pp.P(hx, hy);
      const it = side < 0 ? s.holdL : s.holdR;
      if (it) drawProp(pp, it, hx, hy, u, side, (side < 0 ? s.angL : s.angR) || 0);
    },
    onFace: (pp, cx, hc, W, u, facing) => {
      if (s.blush) {
        for (const sd of [-1, 1]) {
          pp.g.globalAlpha = 0.45;
          pp.ell(cx + 7 * u * facing + sd * 24 * u, hc + 11 * u, 8 * u, 4.5 * u, '#ff8a8a', 0);
          pp.g.globalAlpha = 1;
        }
      }
    },
  });
}

export function drawFx(canvas, s) {
  const g = canvas.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height);
  const k = canvas.width / 600; g.setTransform(k, 0, 0, k, 0, 0);
  const p = new Pen(g); p.ol = 8;
  const t = s.t ?? 0;
  g.translate(300, 500); const kk = s.scale ?? 1; g.scale(kk, kk); g.translate(-300, -500);
  switch (s.fx) {
    case 'burst': fxBurst(p, t, s.col || '#fff3b0', s.rays || 12, 60, 280); break;
    case 'puff': fxPuff(p, t); break;
    case 'stars': fxStars(p, t); break;
    case 'sparkle': {
      for (let i = 0; i < 5; i++) {
        const ph = (t + i * 0.21) % 1, x = 120 + ((i * 97) % 360), y = 300 + ((i * 173) % 400), r = 34 * Math.sin(ph * Math.PI);
        if (r > 2) p.poly([[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28], [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], s.col || '#fff3b0', 5);
      }
      break;
    }
    case 'check': {
      p.ell(300, 500, 165, 165, '#28b88a', 10);
      p.stroke([[222, 506], [278, 562], [385, 442]], 28, '#ffffff');
      break;
    }
    case 'cross': {
      p.ell(300, 500, 165, 165, '#e25248', 10);
      p.stroke([[235, 435], [365, 565]], 26, '#ffffff');
      p.stroke([[365, 435], [235, 565]], 26, '#ffffff');
      break;
    }
  }
}
