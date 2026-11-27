// Story & Camera Choreography for TC-002 L3 KB1 LU2 — 2D Vintage Animation (Flat 2D Cartoon in Hand-Painted 3D World)
// Renders contiguous Vintage frames vf = 0 .. 4617 (9 blocks: B01..B06 + B16..B18) at 1920x1080 @ 30fps.
// Strict compliance: Linear spatial camera interpolation + easeInOutCubic temporal easing (zero Math.sin camera wobble),
// Uniform Scale scale(U) 1:1 on VO keyword timestamps, deterministic character posing.

export const FPS = 30;
export const N = 4618;

export const SHOTS = [
  { name: 'B01', a: 0,    b: 662,  g0: 0.0000,   zone: 'trail' },
  { name: 'B02', a: 663,  b: 1532, g0: 22.1000,  zone: 'nusanet' },
  { name: 'B03', a: 1533, b: 2201, g0: 51.1000,  zone: 'inventory' },
  { name: 'B04', a: 2202, b: 2698, g0: 73.4000,  zone: 'vrio' },
  { name: 'B05', a: 2699, b: 2969, g0: 89.9667,  zone: 'vrio' },
  { name: 'B06', a: 2970, b: 3370, g0: 99.0000,  zone: 'vrio' },
  { name: 'B16', a: 3371, b: 4095, g0: 271.4333, zone: 'boardroom' },
  { name: 'B17', a: 4096, b: 4491, g0: 295.6000, zone: 'bridge' },
  { name: 'B18', a: 4492, b: 4617, g0: 308.8000, zone: 'bridge' },
];

export function shotAt(f) {
  for (const s of SHOTS) if (f >= s.a && f <= s.b) return s;
  return SHOTS[SHOTS.length - 1];
}

export function globalTimeAt(f) {
  const s = shotAt(f);
  return s.g0 + (f - s.a) / FPS;
}

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const easeCubic = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const backOut = (t, s = 1.35) => {
  const x = clamp01(t);
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const c = x - 1;
  return 1 + (s + 1) * c * c * c + s * c * c;
};
export const popScale = (gt, tOn, dur = 0.42) => backOut((gt - tOn) / dur, 1.32);

const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

// Pure linear spatial interpolation + easeInOutCubic temporal easing (Rule 2: max 2-3 keyframes, zero wobble)
function camFromKeys(gt, keys) {
  if (gt <= keys[0].t) return { pos: keys[0].pos, look: keys[0].look, fov: keys[0].fov };
  for (let i = 0; i < keys.length - 1; i++) {
    const k0 = keys[i], k1 = keys[i + 1];
    if (gt <= k1.t) {
      const u = easeCubic((gt - k0.t) / Math.max(0.001, k1.t - k0.t));
      return {
        pos: lerp3(k0.pos, k1.pos, u),
        look: lerp3(k0.look, k1.look, u),
        fov: lerp(k0.fov, k1.fov, u),
      };
    }
  }
  const kl = keys[keys.length - 1];
  return { pos: kl.pos, look: kl.look, fov: kl.fov };
}

const CAM_KEYS = {
  // B01 (0.00 - 22.10s): Trailhead map & supplies (-3.4) -> glide right to Scenic Overlook (+3.4)
  B01: [
    { t: 0.00,  pos: [-3.1, 2.05, 6.6], look: [-3.1, 1.55, 0.0], fov: 36 },
    { t: 9.20,  pos: [-2.2, 2.05, 6.8], look: [-2.2, 1.55, 0.0], fov: 36 },
    { t: 12.60, pos: [3.3,  2.15, 7.2], look: [3.3,  1.65, 0.0], fov: 36 },
    { t: 22.10, pos: [3.5,  2.15, 7.6], look: [3.5,  1.65, 0.0], fov: 37 },
  ],
  // B02 (22.10 - 51.10s): NusaNet CS Hall — Briefing left (-5.2) -> Truck horizontally across 5 stations -> Wide overview
  B02: [
    { t: 22.10, pos: [-5.0, 2.10, 6.6], look: [-5.0, 1.55, 0.0], fov: 36 },
    { t: 33.60, pos: [-4.6, 2.10, 6.8], look: [-4.6, 1.55, 0.0], fov: 36 },
    { t: 47.20, pos: [4.8,  2.10, 7.2], look: [4.8,  1.55, 0.0], fov: 37 },
    { t: 51.10, pos: [1.2,  2.45, 11.4], look: [1.2, 1.60, 0.0], fov: 39 },
  ],
  // B03 (51.10 - 73.40s): Langkah 1 — Left Resource Vault (-3.8) -> Right Capability Desk (+3.8) -> Center Checklist (0.0)
  B03: [
    { t: 51.10, pos: [-3.5, 2.10, 7.2], look: [-3.5, 1.55, 0.0], fov: 36 },
    { t: 61.20, pos: [-3.3, 2.10, 7.2], look: [-3.3, 1.55, 0.0], fov: 36 },
    { t: 63.80, pos: [3.5,  2.10, 7.2], look: [3.5,  1.55, 0.0], fov: 36 },
    { t: 67.60, pos: [3.5,  2.10, 7.2], look: [3.5,  1.55, 0.0], fov: 36 },
    { t: 69.80, pos: [0.0,  2.35, 11.2], look: [0.0, 1.68, 0.0], fov: 39 },
  ],
  // B04 (73.40 - 89.97s): Langkah 2 — 4 Stone VRIO Gates (-5.4 .. +5.4) -> Golden Podium (+8.6)
  B04: [
    { t: 73.40, pos: [-4.2, 2.20, 7.6], look: [-4.2, 1.75, 0.0], fov: 37 },
    { t: 83.20, pos: [3.6,  2.20, 7.8], look: [3.6,  1.75, 0.0], fov: 37 },
    { t: 86.60, pos: [7.6,  2.25, 7.8], look: [7.6,  1.75, 0.0], fov: 37 },
    { t: 89.97, pos: [2.2,  2.60, 12.2], look: [2.2, 1.80, 0.0], fov: 39 },
  ],
  // B05 (89.97 - 99.00s): Experienced Agents reach Golden Podium (+7.4) -> Pull left to Gate R Parity (-1.8)
  B05: [
    { t: 89.97, pos: [7.2,  2.15, 7.8], look: [7.2,  1.70, 0.0], fov: 37 },
    { t: 93.10, pos: [7.4,  2.15, 7.8], look: [7.4,  1.70, 0.0], fov: 37 },
    { t: 95.20, pos: [-2.0, 2.15, 7.6], look: [-2.0, 1.70, 0.0], fov: 37 },
    { t: 99.00, pos: [-2.0, 2.15, 7.8], look: [-2.0, 1.70, 0.0], fov: 37 },
  ],
  // B06 (99.00 - 112.37s): FCR passes V-R-I to Gate O (+5.4) -> Decision Table right (+8.4)
  B06: [
    { t: 99.00,  pos: [1.6, 2.15, 7.8], look: [1.6, 1.70, 0.0], fov: 37 },
    { t: 104.20, pos: [4.8, 2.15, 7.8], look: [4.8, 1.70, 0.0], fov: 37 },
    { t: 107.60, pos: [7.2, 2.20, 9.4], look: [7.2, 1.70, 0.0], fov: 38 },
    { t: 112.37, pos: [6.6, 2.25, 9.8], look: [6.6, 1.70, 0.0], fov: 38 },
  ],
  // B16 (271.43 - 295.60s): Executive Boardroom — 1-Page Easel (-1.4) -> Handover to Atasan (+2.4)
  B16: [
    { t: 271.43, pos: [-1.4, 2.15, 6.8], look: [-1.4, 1.70, 0.0], fov: 36 },
    { t: 288.20, pos: [-0.8, 2.15, 7.2], look: [-0.8, 1.70, 0.0], fov: 36 },
    { t: 291.40, pos: [1.2,  2.12, 7.4], look: [1.2,  1.65, 0.1], fov: 37 },
    { t: 295.60, pos: [0.6,  2.20, 8.5], look: [0.6,  1.68, 0.0], fov: 38 },
  ],
  // B17 (295.60 - 308.80s): 3D Canyon Bridge — Pillars left (-2.8) -> Full 3-sign bridge span (+0.3)
  B17: [
    { t: 295.60, pos: [-2.4, 2.25, 8.6], look: [-2.2, 1.72, 0.0], fov: 37 },
    { t: 301.20, pos: [0.2,  2.30, 9.4], look: [0.2,  1.75, 0.0], fov: 38 },
    { t: 305.40, pos: [1.8,  2.30, 9.6], look: [1.8,  1.75, 0.0], fov: 38 },
    { t: 308.80, pos: [0.3,  2.40, 11.4], look: [0.3, 1.75, 0.0], fov: 39 },
  ],
  // B18 (308.80 - 313.00s): Warm Golden-Hour Vista Outro — Simple dolly-out focused on characters + "Sampai Jumpa!"
  B18: [
    { t: 308.80, pos: [3.4, 2.05, 6.5], look: [3.4, 1.60, 0.4], fov: 35 },
    { t: 313.00, pos: [3.4, 2.10, 7.1], look: [3.4, 1.62, 0.4], fov: 36 },
  ],
};

export function camAt(f) {
  const s = shotAt(f);
  const gt = globalTimeAt(f);
  return camFromKeys(gt, CAM_KEYS[s.name]);
}

export function lightFor(f) {
  const s = shotAt(f);
  switch (s.name) {
    case 'B01': return { preset: 'day', to: 'dawn', mix: 0.18, target: [0, 0, 0] };
    case 'B02': return { preset: 'day', to: 'golden', mix: 0.22, target: [1, 0, 0] };
    case 'B03': return { preset: 'day', to: 'dawn', mix: 0.15, target: [0, 0, 0] };
    case 'B04':
    case 'B05':
    case 'B06': return { preset: 'day', to: 'golden', mix: 0.28, target: [2, 0, 0] };
    case 'B16': return { preset: 'day', to: 'golden', mix: 0.34, target: [0, 0, 0] };
    case 'B17': return { preset: 'golden', to: 'day', mix: 0.35, el: 14, target: [1, 0, 0] };
    case 'B18': return { preset: 'golden', to: 'dawn', mix: 0.25, el: 11, target: [3.8, 0, 0] };
    default:    return { preset: 'day', to: null, mix: 0, target: [0, 0, 0] };
  }
}

export function flashAt() { return 0; }

export function dofAt(f, cam) {
  const c = camAt(f);
  const dx = c.pos[0] - c.look[0], dy = c.pos[1] - c.look[1], dz = c.pos[2] - c.look[2];
  const dist = Math.hypot(dx, dy, dz);
  return { focus: dist, cInf: 2.2 };
}

// Deterministic blink helper (clean natural blink every ~4.2s)
function blinkAt(gt, seed = 0) {
  const cyc = (gt + seed * 1.37) % 4.3;
  if (cyc > 4.12) return Math.sin(((cyc - 4.12) / 0.18) * Math.PI);
  return 0;
}

// Deterministic subtle talk/gesture phase
function talkExpr(gt, ranges, fallback = 'smile') {
  for (const [a, b, ex] of ranges) {
    if (gt >= a && gt <= b) {
      if (ex === 'talk') return Math.floor((gt - a) * 6.5) % 2 === 0 ? 'open' : 'smile';
      return ex;
    }
  }
  return fallback;
}

export function worldAt(f) {
  const s = shotAt(f);
  const gt = globalTimeAt(f);
  return {
    zone: s.zone,
    shot: s.name,
    gt,
    // B01 reveals
    b01_map:      popScale(gt, 0.90),
    b01_bekal:    popScale(gt, 4.10),
    b01_sepatu:   popScale(gt, 7.75),
    b01_dalam:    popScale(gt, 12.10),
    b01_depan:    popScale(gt, 15.10),
    b01_enam:     popScale(gt, 18.80),
    // B02 reveals (NusaNet brief + 5 stations)
    b02_brief:    popScale(gt, 23.20),
    b02_st1:      popScale(gt, 35.05),
    b02_st2:      popScale(gt, 37.55),
    b02_st3:      popScale(gt, 39.85),
    b02_st4:      popScale(gt, 42.45),
    b02_st5:      popScale(gt, 46.15),
    // B03 reveals (Sumber Daya vs Kapabilitas + ~5 Butir)
    b03_sdHead:   popScale(gt, 54.40),
    b03_sd1:      popScale(gt, 57.75),
    b03_sd2:      popScale(gt, 58.75),
    b03_sd3:      popScale(gt, 59.85),
    b03_kapHead:  popScale(gt, 62.25),
    b03_kapAct:   popScale(gt, 65.40),
    b03_five:     popScale(gt, 68.10),
    // B04..B06 VRIO courtyard reveals
    vrio_V:       s.name === 'B04' ? popScale(gt, 77.50) : 1,
    vrio_R:       s.name === 'B04' ? popScale(gt, 78.95) : 1,
    vrio_I:       s.name === 'B04' ? popScale(gt, 80.75) : 1,
    vrio_O:       s.name === 'B04' ? popScale(gt, 82.25) : 1,
    vrio_podium:  s.name === 'B04' ? popScale(gt, 85.90) : (s.name === 'B05' ? 1 : 0),
    // B05 specific
    b05_agenWin:  s.name === 'B05' ? popScale(gt, 90.30) : 0,
    b05_parity:   s.name === 'B05' ? popScale(gt, 93.80) : 0,
    // B06 specific
    b06_fcrToken: s.name === 'B06' ? popScale(gt, 99.40) : 0,
    b06_fcrX:     s.name === 'B06' ? lerp(-3.8, 3.65, easeCubic((gt - 99.60) / 3.8)) : -3.8,
    b06_gateOBar: s.name === 'B06' ? popScale(gt, 103.75) : 0,
    b06_fixOrg:   s.name === 'B06' ? popScale(gt, 107.45) : 0,
    b06_noHire:   s.name === 'B06' ? popScale(gt, 109.60) : 0,
    // B16 1-Page Easel 5 plaques + binder handover
    b16_easel:    popScale(gt, 271.80),
    b16_p1:       popScale(gt, 274.15),
    b16_p2:       popScale(gt, 277.15),
    b16_p3:       popScale(gt, 279.55),
    b16_p4:       popScale(gt, 282.75),
    b16_p5:       popScale(gt, 286.45),
    b16_ready:    popScale(gt, 291.30),
    // B17 Bridge pillars & span (hidden in B18 so outro stays 100% clean)
    b17_pil1:     s.name === 'B17' ? popScale(gt, 295.75) : 0,
    b17_pil2:     s.name === 'B17' ? popScale(gt, 299.35) : 0,
    b17_goal:     s.name === 'B17' ? popScale(gt, 303.15) : 0,
    // B18 Simple warm outro sign
    b18_bye:      s.name === 'B18' ? popScale(gt, 309.05) : 0,
  };
}

export function actorsAt(f) {
  const s = shotAt(f);
  const gt = globalTimeAt(f);
  const list = [];

  if (s.name === 'B01') {
    // Pendaki at Trailhead (-4.2 .. -2.0)
    const pPoseR = gt < 3.9 ? 'point' : (gt < 7.7 ? 'open' : 'reach');
    list.push({
      id: 'pendaki', pos: [-3.9, 0, 1.0], s: 1.02, seed: 1,
      spec: {
        outfit: 'pendaki', expr: talkExpr(gt, [[0.8, 9.5, 'talk']], 'smile'),
        blink: blinkAt(gt, 1), facing: 0.35, look: gt < 3.9 ? 0.3 : 0.5,
        armL: 'hold', holdL: 'map', armR: pPoseR,
      },
    });
    // Raka & Nadia on Scenic Overlook (+2.2 & +4.7, elevated y=0.18)
    list.push({
      id: 'raka', pos: [2.15, 0.18, 1.05], s: 1.02, ground: 0.18, seed: 2,
      spec: {
        outfit: 'raka', expr: talkExpr(gt, [[10.0, 15.0, 'talk']], 'smile'),
        blink: blinkAt(gt, 2), facing: 0.25, look: gt < 15.0 ? -0.3 : 0.3,
        armL: gt > 11.8 && gt < 15.2 ? 'point' : 'hip', armR: 'hold', holdR: 'clipboard',
      },
    });
    list.push({
      id: 'nadia', pos: [4.85, 0.18, 1.05], s: 1.00, ground: 0.18, seed: 3,
      spec: {
        outfit: 'nadia', expr: talkExpr(gt, [[15.1, 21.6, 'talk']], 'smile'),
        blink: blinkAt(gt, 3), facing: -0.25, look: 0.25,
        armL: 'hold', holdL: 'binder', armR: gt > 15.0 ? 'point' : 'hang',
      },
    });
  } else if (s.name === 'B02') {
    // Atasan briefing Raka & Nadia on left, Agen at Station 1
    list.push({
      id: 'atasan', pos: [-6.4, 0, 1.15], s: 1.04, seed: 4,
      spec: {
        outfit: 'atasan', expr: talkExpr(gt, [[22.3, 33.8, 'talk']], 'smile'),
        blink: blinkAt(gt, 4), facing: 0.35, armL: 'hip', armR: gt < 34.0 ? 'open' : 'hang',
      },
    });
    const rx = lerp(-4.2, -3.75, easeCubic((gt - 34.0) / 6.0));
    list.push({
      id: 'raka', pos: [rx, 0, 1.45], s: 1.00, seed: 2,
      spec: {
        outfit: 'raka', expr: 'smile', blink: blinkAt(gt, 2), facing: gt < 34.0 ? -0.3 : 0.35,
        armL: 'hold', holdL: 'clipboard', armR: gt > 35.0 ? 'point' : 'hang',
      },
    });
    const nx = lerp(-3.0, 6.65, easeCubic((gt - 36.0) / 10.5));
    list.push({
      id: 'nadia', pos: [nx, 0, 1.55], s: 0.98, seed: 3,
      spec: {
        outfit: 'nadia', expr: talkExpr(gt, [[35.0, 50.5, 'talk']], 'smile'),
        blink: blinkAt(gt, 3), facing: 0.2, armL: 'hold', holdL: 'binder', armR: gt > 37.5 ? 'open' : 'hang',
      },
    });
    if (gt >= 34.8) {
      list.push({
        id: 'agen', pos: [-2.2, 0, 0.55], s: 0.95, seed: 5,
        spec: { outfit: 'agen', expr: 'happy', blink: blinkAt(gt, 5), facing: 0.1, armL: 'hang', armR: 'wave' },
      });
    }
  } else if (s.name === 'B03') {
    // Langkah 1: Raka at Sumber Daya (-5.55), Agen & Nadia flanking Kapabilitas (+1.85 & +5.65)
    list.push({
      id: 'raka', pos: [-5.55, 0, 1.2], s: 1.02, seed: 2,
      spec: {
        outfit: 'raka', expr: talkExpr(gt, [[51.3, 61.8, 'talk'], [68.0, 72.8, 'talk']], 'smile'),
        blink: blinkAt(gt, 2), facing: 0.3, armL: 'hold', holdL: 'clipboard', armR: gt < 62.0 ? 'point' : 'open',
      },
    });
    list.push({
      id: 'agen', pos: [1.85, 0, 1.15], s: 0.96, seed: 5,
      spec: {
        outfit: 'agen', expr: gt > 62.2 ? 'happy' : 'smile', blink: blinkAt(gt, 5),
        facing: 0.25, armL: 'hang', armR: gt > 62.4 ? 'open' : 'hang',
      },
    });
    list.push({
      id: 'nadia', pos: [5.65, 0, 1.2], s: 1.00, seed: 3,
      spec: {
        outfit: 'nadia', expr: talkExpr(gt, [[62.2, 67.8, 'talk']], 'smile'),
        blink: blinkAt(gt, 3), facing: -0.3, armL: gt > 62.2 ? 'point' : 'hang', armR: 'hold', holdR: 'binder',
      },
    });
  } else if (s.name === 'B04') {
    // VRIO 4 Archways — Raka guides left->mid, Nadia welcomes at Golden Podium
    const rx = lerp(-6.6, 1.2, easeCubic((gt - 75.5) / 8.5));
    list.push({
      id: 'raka', pos: [rx, 0, 1.45], s: 1.02, seed: 2,
      spec: {
        outfit: 'raka', expr: talkExpr(gt, [[73.6, 84.5, 'talk']], 'smile'),
        blink: blinkAt(gt, 2), facing: 0.35, armL: 'hold', holdL: 'clipboard', armR: 'point',
      },
    });
    list.push({
      id: 'nadia', pos: [6.9, 0, 1.35], s: 1.00, seed: 3,
      spec: {
        outfit: 'nadia', expr: talkExpr(gt, [[84.6, 89.5, 'talk']], 'happy'),
        blink: blinkAt(gt, 3), facing: -0.25, armL: gt > 85.8 ? 'up' : 'open', armR: 'hold', holdR: 'binder',
      },
    });
  } else if (s.name === 'B05') {
    // Agen Berpengalaman stands on Golden Podium (+8.6, y=0.46), Raka & Nadia inspect Gate R (-1.8)
    list.push({
      id: 'agen', pos: [8.55, 0.46, 0.55], ground: 0.46, s: 1.00, seed: 5,
      spec: { outfit: 'agen', expr: 'happy', blink: blinkAt(gt, 5), facing: -0.2, armL: 'up', armR: 'wave', blush: true },
    });
    list.push({
      id: 'raka', pos: [-3.65, 0, 1.4], s: 1.02, seed: 2,
      spec: {
        outfit: 'raka', expr: talkExpr(gt, [[93.4, 98.6, 'talk']], 'smile'),
        blink: blinkAt(gt, 2), facing: 0.3, armL: 'hold', holdL: 'clipboard', armR: 'point',
      },
    });
    list.push({
      id: 'nadia', pos: [0.15, 0, 1.4], s: 1.00, seed: 3,
      spec: {
        outfit: 'nadia', expr: gt > 94.0 ? 'think' : 'smile',
        blink: blinkAt(gt, 3), facing: -0.3, armL: 'open', armR: 'hold', holdR: 'binder',
      },
    });
  } else if (s.name === 'B06') {
    // Gate O bottleneck (+5.4) & Organizational Fix decision table (+8.2) — zero overlap
    list.push({
      id: 'raka', pos: [2.05, 0, 1.45], s: 1.02, seed: 2,
      spec: {
        outfit: 'raka', expr: talkExpr(gt, [[99.2, 107.2, 'talk']], gt > 103.8 && gt < 107.2 ? 'worried' : 'smile'),
        blink: blinkAt(gt, 2), facing: 0.3, armL: 'hold', holdL: 'clipboard', armR: 'open',
      },
    });
    list.push({
      id: 'nadia', pos: [10.15, 0, 1.45], s: 1.00, seed: 3,
      spec: {
        outfit: 'nadia', expr: talkExpr(gt, [[107.3, 112.0, 'talk']], 'smile'),
        blink: blinkAt(gt, 3), facing: -0.3, armL: gt > 107.4 ? 'open' : 'hang', armR: 'hold', holdR: 'binder',
      },
    });
  } else if (s.name === 'B16') {
    // Boardroom: Raka left of 1-Page Easel (-3.6), Nadia steps from +1.1 to +2.15 to hand binder to Atasan (+3.55)
    const handT = easeCubic((gt - 290.4) / 1.8);
    const handed = gt >= 292.0;
    list.push({
      id: 'raka', pos: [-3.75, 0, 1.2], s: 1.02, seed: 2,
      spec: {
        outfit: 'raka', expr: talkExpr(gt, [[271.6, 282.5, 'talk']], 'smile'),
        blink: blinkAt(gt, 2), facing: 0.3, armL: 'hold', holdL: 'clipboard', armR: 'open',
      },
    });
    list.push({
      id: 'nadia', pos: [lerp(1.15, 2.15, handT), 0, 1.3], s: 1.00, seed: 3,
      spec: {
        outfit: 'nadia', expr: talkExpr(gt, [[282.6, 294.8, 'talk']], 'happy'),
        blink: blinkAt(gt, 3), facing: handT > 0.2 ? 0.35 : -0.25,
        armL: handT < 0.2 ? 'point' : 'hang',
        armR: handed ? 'open' : (handT > 0.2 ? 'reach' : 'hold'),
        holdR: handed ? null : 'binder',
      },
    });
    list.push({
      id: 'atasan', pos: [3.65, 0, 1.25], s: 1.04, seed: 4,
      spec: {
        outfit: 'atasan', expr: handed ? 'happy' : 'smile',
        blink: blinkAt(gt, 4), facing: -0.35,
        armL: handed ? 'hold' : (handT > 0.3 ? 'reach' : 'hang'),
        holdL: handed ? 'binder' : null,
        armR: handed ? 'wave' : 'hip',
      },
    });
  } else if (s.name === 'B17') {
    // Crossing the 3D Canyon Bridge from left (-2.6) to summit (+2.6)
    const walkU = easeCubic((gt - 296.5) / 9.2);
    const walking = gt >= 296.5 && gt <= 305.7;
    list.push({
      id: 'raka', pos: [lerp(-2.8, 2.35, walkU), 0.28, 0.85], ground: 0.28, s: 1.00, seed: 2,
      spec: {
        outfit: 'raka', mode: walking ? 'walk' : 'stand', phase: (gt - 296.5) * 1.9,
        expr: talkExpr(gt, [[295.8, 303.0, 'talk']], 'happy'),
        blink: blinkAt(gt, 2), facing: 0.35, armL: 'hold', holdL: 'clipboard', armR: walking ? null : 'point',
      },
    });
    list.push({
      id: 'nadia', pos: [lerp(-4.1, 1.10, walkU), 0.28, 1.05], ground: 0.28, s: 0.98, seed: 3,
      spec: {
        outfit: 'nadia', mode: walking ? 'walk' : 'stand', phase: (gt - 296.2) * 1.9,
        expr: talkExpr(gt, [[303.1, 308.4, 'talk']], 'happy'),
        blink: blinkAt(gt, 3), facing: 0.35, armL: walking ? null : 'open', armR: 'hold', holdR: 'binder',
      },
    });
  } else if (s.name === 'B18') {
    // Simple Warm Outro: Raka, Nadia, & Atasan smiling & waving beside "Sampai Jumpa!" (Rule 4)
    list.push({
      id: 'raka', pos: [1.95, 0.28, 1.15], ground: 0.28, s: 1.02, seed: 2,
      spec: { outfit: 'raka', expr: 'happy', blink: blinkAt(gt, 2), facing: 0.15, armL: 'hip', armR: 'wave', blush: true },
    });
    list.push({
      id: 'nadia', pos: [3.40, 0.28, 1.25], ground: 0.28, s: 1.00, seed: 3,
      spec: { outfit: 'nadia', expr: 'happy', blink: blinkAt(gt, 3), facing: 0.0, armL: 'hold', holdL: 'binder', armR: 'wave', blush: true },
    });
    list.push({
      id: 'atasan', pos: [4.85, 0.28, 1.15], ground: 0.28, s: 1.04, seed: 4,
      spec: { outfit: 'atasan', expr: 'happy', blink: blinkAt(gt, 4), facing: -0.15, armL: 'wave', armR: 'hip' },
    });
  }

  return list;
}

export function fxAt(f) {
  const s = shotAt(f);
  const gt = globalTimeAt(f);
  const fx = [];

  if (s.name === 'B04' && gt >= 86.0) {
    fx.push({ id: 'fx_vrio_win', kind: 'fx', pos: [8.55, 3.85, 0.6], s: 0.65 * popScale(gt, 86.0), glow: true, spec: { fx: 'sparkle', t: (gt * 0.45) % 1, col: '#ffe88a' } });
  }
  if (s.name === 'B05' && gt >= 90.4 && gt <= 93.8) {
    fx.push({ id: 'fx_b05_spk', kind: 'fx', pos: [8.55, 2.35, 0.8], s: 0.68 * popScale(gt, 90.4), glow: true, spec: { fx: 'sparkle', t: (gt * 0.45) % 1, col: '#fff2a6' } });
  }
  if (s.name === 'B18') {
    fx.push({ id: 'fx_b18_spk', kind: 'fx', pos: [3.4, 3.35, 0.4], s: 0.68, glow: true, spec: { fx: 'sparkle', t: (gt * 0.35) % 1, col: '#fff2a6' } });
  }

  return fx;
}
