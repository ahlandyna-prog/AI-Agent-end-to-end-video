// Engine: 2D Vintage Cartoon in Hand-Painted 3D World (1920x1080 @ 30fps) for TC-002 L3 KB1 LU2
import * as THREE from './three.module.js';
import * as PT from './paint.js';
import { drawChar, drawFx } from './cast.js';
import * as ST from './story.js';

const W = 1920, H = 1080;
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(37, W / H, 0.1, 900);

// ---------- toon materials ----------
const grad = new THREE.DataTexture(new Uint8Array([132, 132, 132, 255, 255, 255, 255, 255]), 2, 1);
grad.minFilter = grad.magFilter = THREE.NearestFilter; grad.needsUpdate = true;
const texOf = (c, rx = 1, ry = 1) => {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.repeat.set(rx, ry);
  return t;
};
const singleTex = (c) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
const toon = (c, map = null) => new THREE.MeshToonMaterial({ color: map ? 0xffffff : c, map, gradientMap: grad });

// ---------- ink contract: world meshes get normal/depth, cards get a mask ----------
const ndVert = `
#include <common>
varying vec3 vN; varying float vD;
void main(){
  #include <beginnormal_vertex>
  #include <defaultnormal_vertex>
  #include <begin_vertex>
  #include <project_vertex>
  vN = normalize(transformedNormal); vD = -mvPosition.z;
}`;
const ndMat = new THREE.ShaderMaterial({
  vertexShader: ndVert, side: THREE.DoubleSide,
  fragmentShader: `varying vec3 vN; varying float vD; void main(){ vec3 n = gl_FrontFacing ? vN : -vN; gl_FragColor = vec4(n*0.5+0.5, vD/1000.); }`
});
const cardNdMat = (map) => new THREE.ShaderMaterial({
  uniforms: { map: { value: map } }, side: THREE.DoubleSide,
  vertexShader: `varying vec2 vUv; varying float vD; void main(){ vUv = uv; vec4 mv = modelViewMatrix*vec4(position,1.); vD = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `uniform sampler2D map; varying vec2 vUv; varying float vD; void main(){ if(texture2D(map,vUv).a<0.5) discard; gl_FragColor = vec4(0.,0.,0.,vD/1000.); }`
});

function tbox(w, h, d, mat, tile = 2) {
  const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) {
    const k = f * 4 + i;
    uv.setXY(k, uv.getX(k) * dims[f][0] / tile, uv.getY(k) * dims[f][1] / tile);
  }
  return new THREE.Mesh(g, mat);
}
function add(m, x = 0, y = 0, z = 0, parent = scene, shadow = true) {
  m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
}
const grp = (x = 0, y = 0, z = 0, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const glowM = (c) => new THREE.MeshBasicMaterial({ color: c, fog: false });
const noNd = (m) => { m.userData.noNd = true; m.castShadow = false; return m; };

// Helper: crisp un-mirrored 3D wooden/navy sign board facing +Z (uniform scale pop-ready)
const woodDarkM = toon(0, texOf(PT.planks('#7d5230', { n: 4, vertical: false, seed: 3 })));
const woodWarmM = toon(0, texOf(PT.planks('#b87c44', { n: 4, vertical: false, seed: 8 })));
const stoneWarmM = toon(0, texOf(PT.stone('#bfb6a2', 4)));
const stoneCreamM = toon(0, texOf(PT.plaster('#f2ead8', 7)));
const navyTrimM = toon('#192b52');
const tealTrimM = toon('#1f8f9b');
const goldTrimM = toon('#f0b642');
const coralTrimM = toon('#df5448');
const greenTrimM = toon('#27a87e');

function makeSign3D(canvas, w, h, { frameMat = woodWarmM, postH = 0, parent = scene, x = 0, y = 1.8, z = 0 } = {}) {
  const g = grp(x, y, z, parent);
  add(tbox(w + 0.14, h + 0.14, 0.10, frameMat, 1.2), 0, 0, -0.06, g);
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: singleTex(canvas), fog: false })
  );
  noNd(face);
  add(face, 0, 0, 0.005, g, false);
  if (postH > 0) {
    for (const sx of [-w * 0.34, w * 0.34]) {
      add(tbox(0.10, postH, 0.10, woodDarkM, 1), sx, -h * 0.5 - postH * 0.5, -0.06, g);
    }
  }
  return g;
}

function setUniformPop(obj, s) {
  const k = Math.max(0, s);
  obj.visible = k > 0.015;
  if (obj.visible) obj.scale.setScalar(k);
}

// ---------- sky & lights ----------
const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() } };
const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), new THREE.ShaderMaterial({
  uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
  vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform vec3 top, hor; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y*2.2, 0., 1.); gl_FragColor = vec4(mix(hor, top, pow(h,0.8)), 1.); }`
}));
sky.userData.noNd = true; scene.add(sky);

const sun = new THREE.DirectionalLight(0xffffff, 2.5);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05;
const sc = sun.shadow.camera; sc.left = -18; sc.right = 18; sc.top = 14; sc.bottom = -14; sc.near = 1; sc.far = 150;
scene.add(sun); scene.add(sun.target);
const hemi = new THREE.HemisphereLight(0xffffff, 0x886644, 1.05); scene.add(hemi);
scene.fog = new THREE.Fog(0xd6ecf6, 48, 320);

const sunDisc = noNd(new THREE.Mesh(new THREE.CircleGeometry(18, 32), glowM('#fff8e0'))); scene.add(sunDisc);
const sunHalo = noNd(new THREE.Mesh(new THREE.CircleGeometry(42, 32), new THREE.MeshBasicMaterial({ color: '#ffd89a', transparent: true, opacity: 0.28, depthWrite: false, fog: false }))); scene.add(sunHalo);

const clouds = [];
for (let i = 0; i < 8; i++) {
  const m = noNd(new THREE.Mesh(
    new THREE.PlaneGeometry(34, 17),
    new THREE.MeshBasicMaterial({ map: singleTex(PT.cloud(i + 1)), transparent: true, depthWrite: false, fog: false })
  ));
  m.position.set(-140 + i * 42, 26 + (i % 3) * 6, -125 - (i % 2) * 20);
  scene.add(m); clouds.push(m);
}

const treeM = [toon('#3f7a3a'), toon('#4f8a3f'), toon('#5a9a44')], trunkM = toon('#6a4a2a');
function addTree(parent, x, z, s = 1, k = 0) {
  const g = grp(x, 0, z, parent);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.15 * s, 0.22 * s, 2 * s, 8), trunkM), 0, s, 0, g);
  if (k % 2) add(new THREE.Mesh(new THREE.ConeGeometry(1.35 * s, 3.8 * s, 10), treeM[k % 3]), 0, 3.4 * s, 0, g);
  else {
    add(new THREE.Mesh(new THREE.SphereGeometry(1.45 * s, 14, 10), treeM[k % 3]), 0, 2.9 * s, 0, g);
    add(new THREE.Mesh(new THREE.SphereGeometry(0.95 * s, 12, 8), treeM[(k + 1) % 3]), 0.75 * s, 3.65 * s, 0.25 * s, g);
  }
}

// =====================================================================
// ZONE 1: Mountain Trailhead & Scenic Overlook (B01)
// =====================================================================
const zoneTrail = grp(0, 0, 0);
const grassM = toon(0, texOf(PT.grass('#78a94c'), 45, 45));
const paveM = toon(0, texOf(PT.paving('#cfc09e'), 2, 2));
add(new THREE.Mesh(new THREE.PlaneGeometry(420, 420), grassM), 0, 0, 0, zoneTrail).rotation.x = -Math.PI / 2;
add(tbox(24, 0.05, 2.6, paveM, 1.4), 0, 0.025, 1.25, zoneTrail, false);
// Distant mountain peaks
for (const [mx, mz, mr, mh, col] of [[-28, -58, 22, 28, '#6c9888'], [-4, -68, 28, 36, '#588478'], [24, -60, 24, 30, '#74a28e'], [52, -72, 30, 34, '#5e8b7e']]) {
  add(new THREE.Mesh(new THREE.ConeGeometry(mr, mh, 7), toon(col)), mx, mh * 0.45, mz, zoneTrail, false);
  add(new THREE.Mesh(new THREE.ConeGeometry(mr * 0.34, mh * 0.34, 7), toon('#f8fafc')), mx, mh * 0.78, mz, zoneTrail, false);
}
for (const [tx, tz, ts, tk] of [[-8.2, -2.5, 1.35, 1], [-6.2, -3.4, 1.15, 0], [-0.4, -3.6, 1.25, 2], [7.6, -2.8, 1.35, 1], [9.8, -1.6, 1.1, 0]]) {
  addTree(zoneTrail, tx, tz, ts, tk);
}
// Trailhead Weather/Route Board + Supply Table + Boots
const b01MapBoard = makeSign3D(PT.trailMapBoard(), 2.55, 1.68, { frameMat: woodDarkM, postH: 1.05, parent: zoneTrail, x: -5.25, y: 1.92, z: -0.55 });
const supplyBench = grp(-1.85, 0, 0.15, zoneTrail);
add(tbox(2.3, 0.76, 0.95, woodWarmM, 1.2), 0, 0.38, 0, supplyBench);
// 3D Open Backpack + Water Canteen + Supply Pack
add(tbox(0.62, 0.68, 0.44, toon('#d85638'), 1), -0.45, 1.10, 0, supplyBench);
add(tbox(0.48, 0.26, 0.46, toon('#f0b642'), 1), -0.45, 1.24, 0.05, supplyBench);
add(new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.46, 12), tealTrimM), 0.18, 0.99, 0.08, supplyBench);
// 3D Sturdy Hiking Boots on stone step
add(tbox(0.95, 0.22, 0.75, stoneWarmM, 1), 0.72, 0.11, 0.75, supplyBench);
for (const bx of [0.54, 0.88]) {
  add(tbox(0.22, 0.28, 0.36, toon('#6a4428'), 1), bx, 0.36, 0.72, supplyBench);
  add(tbox(0.24, 0.08, 0.40, toon('#2b211b'), 1), bx, 0.24, 0.74, supplyBench);
}
const b01BekalSign = makeSign3D(PT.boardSign('Cek Bekal Cukup ✓', { badge: 'PERSIAPAN 01', bg: '#162850', badgeBg: '#1f8f9b', w: 860, h: 300 }), 1.85, 0.65, { frameMat: woodDarkM, postH: 0.4, parent: zoneTrail, x: -2.15, y: 2.18, z: -0.25 });
const b01SepatuSign = makeSign3D(PT.boardSign('Sepatu Siap ✓', { badge: 'PERSIAPAN 02', bg: '#1f6e58', badgeBg: '#f0b642', badgeFg: '#162850', w: 820, h: 300 }), 1.72, 0.63, { frameMat: woodDarkM, postH: 0.35, parent: zoneTrail, x: -0.25, y: 1.48, z: 0.55 });

// Scenic Overlook Deck on right (x = +3.5)
const overlookDeck = grp(3.5, 0, 0.4, zoneTrail);
add(tbox(5.8, 0.18, 3.2, woodWarmM, 1.4), 0, 0.09, 0, overlookDeck);
add(tbox(5.8, 0.08, 0.08, woodDarkM, 1), 0, 1.02, -1.48, overlookDeck);
for (let i = -2.6; i <= 2.65; i += 0.65) add(tbox(0.08, 0.88, 0.08, woodDarkM, 1), i, 0.58, -1.48, overlookDeck);
const b01DalamSign = makeSign3D(PT.boardSign('Menoleh ke Dalam', { sub: 'Ukur Daya Saing Fungsi', badge: 'ARAH 01 · INTERNAL', bg: '#162850', badgeBg: '#1f8f9b' }), 2.25, 0.86, { frameMat: woodDarkM, postH: 0.85, parent: zoneTrail, x: 1.95, y: 2.22, z: -0.85 });
const b01DepanSign = makeSign3D(PT.boardSign('Menoleh ke Depan', { sub: 'Baca Arah Tren Eksternal', badge: 'ARAH 02 · MASA DEPAN', bg: '#162850', badgeBg: '#27a87e' }), 2.25, 0.86, { frameMat: woodDarkM, postH: 0.85, parent: zoneTrail, x: 5.05, y: 2.22, z: -0.85 });
const b01EnamSign = makeSign3D(PT.boardSign('6 Langkah Ringkasan 1 Halaman ✓', { bg: '#f0b642', fg: '#162850', w: 1024, h: 240 }), 2.55, 0.58, { frameMat: navyTrimM, parent: zoneTrail, x: 3.5, y: 3.15, z: -0.85 });

// =====================================================================
// ZONE 2: NusaNet UKM Customer Service Hall (B02)
// =====================================================================
const zoneNusaNet = grp(0, 0, 0);
const floorTileM = toon(0, texOf(PT.paving('#d8d2c5', 22), 18, 18));
add(new THREE.Mesh(new THREE.PlaneGeometry(60, 36), floorTileM), 1, 0, 0, zoneNusaNet).rotation.x = -Math.PI / 2;
// Back & side warm plaster walls with arched windows
add(tbox(34, 6.2, 0.35, stoneCreamM, 3), 1, 3.1, -2.4, zoneNusaNet);
add(tbox(34, 0.45, 0.45, navyTrimM, 2), 1, 0.22, -2.2, zoneNusaNet);
for (const wx of [-6.5, -1.5, 3.5, 8.5]) {
  add(tbox(2.4, 2.8, 0.12, glowM('#dff2fa'), 1), wx, 3.3, -2.18, zoneNusaNet, false);
  add(tbox(2.6, 0.14, 0.22, woodWarmM, 1), wx, 1.88, -2.15, zoneNusaNet);
}
// Briefing desk left
add(tbox(2.1, 0.82, 1.0, woodWarmM, 1.2), -5.4, 0.41, 0.25, zoneNusaNet);
const b02BriefSign = makeSign3D(PT.boardSign('Pusat Bantuan UKM NusaNet', { sub: 'Nilai Daya Saing & Tren Fungsi', badge: 'STUDI KASUS · LAYANAN PELANGGAN', bg: '#162850', badgeBg: '#1f8f9b' }), 2.45, 0.92, { frameMat: woodDarkM, parent: zoneNusaNet, x: -5.3, y: 2.25, z: -1.65 });

// 5 Service Stations popping up 1:1
function makeCSStation(x, badge, title, sub, accentCol, propKind) {
  const g = grp(x, 0, -0.35, zoneNusaNet);
  add(tbox(1.95, 0.84, 0.92, woodWarmM, 1.2), 0, 0.42, 0, g);
  add(tbox(1.98, 0.10, 0.96, toon(accentCol), 1), 0, 0.86, 0, g);
  if (propKind === 'headset') {
    add(tbox(0.68, 0.44, 0.08, navyTrimM, 1), 0, 1.16, 0.1, g);
    add(new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.04, 8, 18, Math.PI), tealTrimM), -0.52, 1.05, 0.15, g);
  } else if (propKind === 'server') {
    add(tbox(0.72, 0.96, 0.54, navyTrimM, 1), 0, 1.36, 0, g);
    for (const ly of [1.12, 1.36, 1.60]) add(tbox(0.52, 0.08, 0.56, glowM('#4fe3c1'), 1), 0, ly, 0.02, g, false);
  } else if (propKind === 'clock') {
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 24), goldTrimM), 0, 1.34, 0, g).rotation.x = Math.PI / 2;
    add(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.14, 24), glowM('#ffffff')), 0, 1.34, 0.01, g, false).rotation.x = Math.PI / 2;
  } else if (propKind === 'fcr') {
    add(tbox(0.84, 0.56, 0.10, navyTrimM, 1), 0, 1.22, 0, g);
    add(tbox(0.50, 0.18, 0.12, goldTrimM, 1), -0.10, 1.22, 0.02, g);
  } else if (propKind === 'chat') {
    add(tbox(0.86, 0.58, 0.10, tealTrimM, 1), 0, 1.22, 0, g);
    add(tbox(0.62, 0.14, 0.12, glowM('#ffffff'), 1), -0.05, 1.30, 0.02, g, false);
    add(tbox(0.48, 0.14, 0.12, coralTrimM, 1), 0.06, 1.10, 0.02, g);
  }
  makeSign3D(PT.boardSign(title, { sub, badge, bg: '#162850', badgeBg: accentCol, w: 880, h: 360 }), 1.98, 0.82, { frameMat: woodDarkM, postH: 0.45, parent: g, x: 0, y: 2.38, z: -0.45 });
  return g;
}
const b02St1 = makeCSStation(-2.2, 'FAKTA 01', '80 Agen', 'Berpengalaman ✓', '#1f8f9b', 'headset');
const b02St2 = makeCSStation(0.35, 'FAKTA 02', 'Riwayat Terpusat', 'Sistem Pelanggan ✓', '#27a87e', 'server');
const b02St3 = makeCSStation(2.90, 'FAKTA 03', 'Bantuan 24 Jam', 'Siaga Penuh ✓', '#2b6cb0', 'clock');
const b02St4 = makeCSStation(5.45, 'FAKTA 04', 'Kontak Pertama 62%', 'Penyelesaian Awal', '#d99b26', 'fcr');
const b02St5 = makeCSStation(8.00, 'FAKTA 05', '18% Agen Chat', 'Percakapan Daring', '#df5448', 'chat');

// =====================================================================
// ZONE 3: Langkah 1 — Sumber Daya vs Kapabilitas Courtyard (B03)
// =====================================================================
const zoneInventory = grp(0, 0, 0);
add(new THREE.Mesh(new THREE.PlaneGeometry(60, 36), floorTileM), 0, 0, 0, zoneInventory).rotation.x = -Math.PI / 2;
add(tbox(30, 6.0, 0.35, stoneCreamM, 3), 0, 3.0, -2.5, zoneInventory);
// Left Pedestal: SUMBER DAYA
add(tbox(4.2, 0.82, 1.3, woodWarmM, 1.2), -3.3, 0.41, -0.1, zoneInventory);
const b03SdHead = makeSign3D(PT.boardSign('SUMBER DAYA', { sub: 'Apa yang Dimiliki Fungsi', badge: 'LANGKAH 1A · ASET', bg: '#162850', badgeBg: '#1f8f9b' }), 2.8, 0.95, { frameMat: woodDarkM, parent: zoneInventory, x: -3.3, y: 2.65, z: -1.75 });
const b03Sd1 = grp(-4.55, 0.82, -0.1, zoneInventory);
add(tbox(0.95, 0.55, 0.65, tealTrimM, 1), 0, 0.28, 0, b03Sd1);
makeSign3D(PT.boardSign('Karyawan', { bg: '#ffffff', fg: '#162850', w: 560, h: 200 }), 1.15, 0.42, { frameMat: navyTrimM, parent: b03Sd1, x: 0, y: 0.86, z: 0 });
const b03Sd2 = grp(-3.30, 0.82, -0.1, zoneInventory);
add(tbox(0.95, 0.58, 0.55, navyTrimM, 1), 0, 0.29, 0, b03Sd2);
makeSign3D(PT.boardSign('Peralatan', { bg: '#ffffff', fg: '#162850', w: 560, h: 200 }), 1.15, 0.42, { frameMat: tealTrimM, parent: b03Sd2, x: 0, y: 0.86, z: 0 });
const b03Sd3 = grp(-2.05, 0.82, -0.1, zoneInventory);
add(tbox(0.95, 0.52, 0.62, goldTrimM, 1), 0, 0.26, 0, b03Sd3);
makeSign3D(PT.boardSign('Kas / Dana', { bg: '#ffffff', fg: '#162850', w: 560, h: 200 }), 1.15, 0.42, { frameMat: goldTrimM, parent: b03Sd3, x: 0, y: 0.86, z: 0 });

// Right Desk: KAPABILITAS
add(tbox(3.4, 0.82, 1.2, woodWarmM, 1.2), 3.7, 0.41, -0.1, zoneInventory);
const b03KapHead = makeSign3D(PT.boardSign('KAPABILITAS', { sub: 'Kemampuan Menggunakannya', badge: 'LANGKAH 1B · KINERJA', bg: '#162850', badgeBg: '#27a87e' }), 2.8, 0.95, { frameMat: woodDarkM, parent: zoneInventory, x: 3.7, y: 2.85, z: -1.75 });
const b03KapAct = makeSign3D(PT.boardSign('Melayani Pelanggan Cepat ✓', { sub: 'Aksi Nyata Tim Layanan', bg: '#1f6e58', fg: '#ffffff', w: 860, h: 280 }), 2.35, 0.72, { frameMat: greenTrimM, postH: 0.65, parent: zoneInventory, x: 3.7, y: 1.62, z: -0.25 });

// Center Checklist Board (~5 Butir + Angka & Sumber)
const b03Five = makeSign3D(PT.boardSign('Batasi ~5 Butir Utama ✓', { sub: 'Sertakan Angka & Sumber Data', badge: 'ATURAN INVENTARISASI', bg: '#f0b642', fg: '#162850', subFg: '#1d3557', badgeBg: '#162850', badgeFg: '#ffffff' }), 2.35, 0.88, { frameMat: navyTrimM, postH: 1.35, parent: zoneInventory, x: 0.2, y: 2.18, z: 0.15 });

// =====================================================================
// ZONE 4: Langkah 2 — 4 Stone VRIO Archways & Golden Podium (B04, B05, B06)
// =====================================================================
const zoneVrio = grp(0, 0, 0);
add(new THREE.Mesh(new THREE.PlaneGeometry(80, 44), grassM), 2, 0, 0, zoneVrio).rotation.x = -Math.PI / 2;
add(tbox(26, 0.06, 3.2, paveM, 1.5), 2.0, 0.03, 0.4, zoneVrio, false);
for (const [tx, tz, ts, tk] of [[-9.2, -3.2, 1.3, 1], [-3.6, -3.8, 1.15, 0], [3.6, -3.8, 1.2, 2], [11.8, -3.0, 1.35, 1]]) {
  addTree(zoneVrio, tx, tz, ts, tk);
}
function makeVrioGate(x, letter, title, sub, col) {
  const g = grp(x, 0, 0.0, zoneVrio);
  for (const sx of [-0.95, 0.95]) add(tbox(0.36, 2.65, 0.42, stoneWarmM, 1.2), sx, 1.325, 0, g);
  add(tbox(2.45, 0.38, 0.52, stoneWarmM, 1.2), 0, 2.75, 0, g);
  makeSign3D(PT.boardSign(`${letter} · ${title}`, { sub, bg: '#162850', badge: `UJI VRIO [${letter}]`, badgeBg: col, w: 820, h: 340 }), 2.15, 0.86, { frameMat: woodDarkM, parent: g, x: 0, y: 3.38, z: 0.12 });
  return g;
}
const vrioGateV = makeVrioGate(-5.4, 'V', 'Bernilai', 'Beri Manfaat / Kurangi Risiko', '#1f8f9b');
const vrioGateR = makeVrioGate(-1.8, 'R', 'Jarang', 'Langka Dimiliki Pesaing', '#2b6cb0');
const vrioGateI = makeVrioGate(1.8,  'I', 'Sulit Ditiru', 'Tak Mudah Disalin', '#7b52ab');
const vrioGateO = makeVrioGate(5.4,  'O', 'Organisasi Siap', 'Sistem & Alur Mendukung', '#d99b26');

const vrioPodium = grp(8.55, 0, 0.35, zoneVrio);
add(tbox(2.3, 0.46, 1.8, goldTrimM, 1.2), 0, 0.23, 0, vrioPodium);
makeSign3D(PT.boardSign('Dasar Keunggulan ✓', { sub: 'Lolos Keempat Uji V · R · I · O', badge: 'KEUNGGULAN BERSAING', bg: '#1f6e58', badgeBg: '#f0b642', badgeFg: '#162850' }), 2.35, 0.88, { frameMat: goldTrimM, postH: 1.4, parent: vrioPodium, x: 0, y: 2.95, z: -0.65 });

// B05 specific props: Winner plaque cleanly left of podium + Gate R Parity barrier
const b05AgenWin = makeSign3D(PT.boardSign('80 Agen Berpengalaman ✓', { sub: 'Lolos V · R · I · O', bg: '#162850', fg: '#ffe88a', w: 800, h: 260 }), 1.95, 0.64, { frameMat: goldTrimM, postH: 0.95, parent: zoneVrio, x: 6.35, y: 1.42, z: 0.85 });
const b05ParityGrp = grp(-1.8, 0, 0.65, zoneVrio);
add(tbox(2.1, 0.14, 0.14, goldTrimM, 1), 0, 1.05, 0, b05ParityGrp);
makeSign3D(PT.boardSign('Setara Pesaing', { sub: 'Riwayat Terpusat & Bantuan 24 Jam', badge: 'TERHENTI DI [R] JARANG', bg: '#2b3a55', badgeBg: '#d99b26' }), 2.35, 0.88, { frameMat: woodDarkM, postH: 0.55, parent: b05ParityGrp, x: 0, y: 1.72, z: 0.15 });

// B06 specific props: Moving FCR 62% cart + Gate O Red Barrier + Organizational Fix boards
const b06FcrToken = grp(0, 0, 0.75, zoneVrio);
add(tbox(1.35, 0.62, 0.65, tealTrimM, 1), 0, 0.31, 0, b06FcrToken);
makeSign3D(PT.boardSign('Kontak Pertama 62%', { sub: 'Lolos V · R · I ✓', bg: '#162850', w: 720, h: 250 }), 1.55, 0.54, { frameMat: tealTrimM, parent: b06FcrToken, x: 0, y: 0.98, z: 0.08 });

const b06GateOBar = grp(5.4, 0, 0.65, zoneVrio);
add(tbox(2.15, 0.16, 0.16, coralTrimM, 1), 0, 1.12, 0, b06GateOBar);
makeSign3D(PT.boardSign('Sistem Pencatatan Belum Siap ✕', { sub: 'Tertahan di Uji [O] Organisasi', bg: '#7f1d1d', badge: 'HAMBATAN ORGANISASI', badgeBg: '#df5448' }), 2.28, 0.84, { frameMat: coralTrimM, parent: b06GateOBar, x: 0, y: 1.85, z: 0.15 });

const b06FixOrg = makeSign3D(PT.boardSign('Perbaikan Organisasi ✓', { sub: 'Benahi Sistem Pencatatan', badge: 'TINDAKAN TEPAT', bg: '#1f6e58', badgeBg: '#27a87e' }), 2.12, 0.80, { frameMat: greenTrimM, postH: 0.95, parent: zoneVrio, x: 8.15, y: 1.55, z: 0.55 });
const b06NoHire = makeSign3D(PT.boardSign('Bukan Perekrutan Baru ✕', { sub: 'Agen Sudah Kompeten', badge: 'HINDARI SALAH SOLUSI', bg: '#5b2328', badgeBg: '#df5448' }), 2.12, 0.80, { frameMat: coralTrimM, postH: 0.95, parent: zoneVrio, x: 8.15, y: 2.65, z: 0.55 });

// =====================================================================
// ZONE 5: Executive Boardroom & 1-Page Template Handover (B16)
// =====================================================================
const zoneBoardroom = grp(0, 0, 0);
const woodFloorM = toon(0, texOf(PT.planks('#9c6b3e', { n: 6, vertical: false, seed: 11 }), 14, 14));
add(new THREE.Mesh(new THREE.PlaneGeometry(46, 30), woodFloorM), 0, 0, 0, zoneBoardroom).rotation.x = -Math.PI / 2;
add(tbox(26, 6.0, 0.35, stoneCreamM, 3), 0, 3.0, -2.3, zoneBoardroom);
for (const wx of [-5.2, 0.0, 5.2]) add(tbox(2.6, 2.8, 0.12, glowM('#ffefc8'), 1), wx, 3.2, -2.08, zoneBoardroom, false);
// Executive Meeting Table on right
add(tbox(2.6, 0.80, 1.15, woodDarkM, 1.2), 2.85, 0.40, 0.35, zoneBoardroom);

// Large 1-Page Summary Easel on left-center (-1.35)
const b16Easel = grp(-1.35, 0, -0.35, zoneBoardroom);
add(tbox(4.2, 3.1, 0.14, woodDarkM, 1.5), 0, 2.05, -0.12, b16Easel);
add(tbox(3.95, 2.85, 0.08, stoneCreamM, 2), 0, 2.05, -0.02, b16Easel);
makeSign3D(PT.boardSign('TEMPLATE RINGKASAN 1 HALAMAN', { bg: '#162850', fg: '#ffffff', w: 1024, h: 170 }), 3.65, 0.44, { frameMat: tealTrimM, parent: b16Easel, x: 0, y: 3.18, z: 0.06 });

const b16P1 = makeSign3D(PT.boardSign('01 · Tabel VRIO', { sub: '5 Sumber Daya Utama', bg: '#162850', w: 760, h: 250 }), 1.72, 0.56, { frameMat: tealTrimM, parent: b16Easel, x: -0.95, y: 2.48, z: 0.08 });
const b16P2 = makeSign3D(PT.boardSign('02 · Rantai Nilai', { sub: 'Titik Hambatan 3 Hari', bg: '#162850', w: 760, h: 250 }), 1.72, 0.56, { frameMat: goldTrimM, parent: b16Easel, x: 0.95,  y: 2.48, z: 0.08 });
const b16P3 = makeSign3D(PT.boardSign('03 · SWOT Ringkas', { sub: '1–2 Butir / Kuadran', bg: '#162850', w: 760, h: 250 }), 1.72, 0.56, { frameMat: greenTrimM, parent: b16Easel, x: -0.95, y: 1.78, z: 0.08 });
const b16P4 = makeSign3D(PT.boardSign('04 · Maksimal 3 Tren', { sub: 'Dampak & Kemungkinan', bg: '#162850', w: 760, h: 250 }), 1.72, 0.56, { frameMat: navyTrimM, parent: b16Easel, x: 0.95,  y: 1.78, z: 0.08 });
const b16P5 = makeSign3D(PT.boardSign('05 · Implikasi: Chat Daring & Alur Tiket ✓', { bg: '#1f6e58', fg: '#ffffff', w: 1024, h: 210 }), 3.58, 0.52, { frameMat: greenTrimM, parent: b16Easel, x: 0.0,   y: 1.08, z: 0.08 });

const b16Ready = makeSign3D(PT.boardSign('Siap Jadi Kebutuhan Fungsi ✓', { badge: 'SERAH TERIMA KE ATASAN', bg: '#162850', badgeBg: '#f0b642', badgeFg: '#162850' }), 2.35, 0.78, { frameMat: goldTrimM, parent: zoneBoardroom, x: 2.85, y: 2.55, z: -0.65 });

// =====================================================================
// ZONE 6: Golden-Hour 3D Canyon Bridge & Warm Vista Outro (B17 & B18)
// =====================================================================
const zoneBridge = grp(0, 0, 0);
const waterM = toon(0, texOf(PT.water('#3f7fb0'), 24, 18));
add(new THREE.Mesh(new THREE.PlaneGeometry(360, 260), waterM), 0, -2.4, -30, zoneBridge, false).rotation.x = -Math.PI / 2;
// Left cliff, bridge span (cleanly raised at y=0.28, zero z-fighting), & right summit vista
add(tbox(12, 3.0, 9.0, grassM, 4), -10.8, -1.35, 0.6, zoneBridge);
add(tbox(18, 3.0, 9.0, grassM, 4), 13.8,  -1.35, 0.6, zoneBridge);
// Timber & Stone Bridge spanning x = -5.2 .. +5.6 at y = 0.28 (back railing only so characters are 100% unobstructed)
add(tbox(11.4, 0.28, 2.8, woodWarmM, 1.4), 0.2, 0.14, 0.8, zoneBridge);
add(tbox(11.4, 0.08, 0.08, woodDarkM, 1), 0.2, 1.04, -0.52, zoneBridge);
for (let bx = -5.0; bx <= 5.4; bx += 1.04) add(tbox(0.08, 0.82, 0.08, woodDarkM, 1), bx, 0.64, -0.52, zoneBridge);
for (const px of [-3.6, 0.2, 4.0]) add(tbox(0.55, 2.8, 2.4, stoneWarmM, 1.4), px, -1.35, 0.8, zoneBridge);
for (const [tx, tz, ts, tk] of [[-7.2, -1.8, 1.25, 1], [6.8, -1.6, 1.35, 0], [9.2, -2.2, 1.2, 2]]) {
  addTree(zoneBridge, tx, tz, ts, tk);
}

const b17Pil1 = makeSign3D(PT.boardSign('Daya Saing Analisis', { sub: 'Bukan Sekadar Kesan ✓', badge: 'PILAR 01 · INTERNAL', bg: '#162850', badgeBg: '#1f8f9b' }), 2.30, 0.86, { frameMat: woodDarkM, postH: 0.95, parent: zoneBridge, x: -2.85, y: 2.38, z: -0.65 });
const b17Pil2 = makeSign3D(PT.boardSign('Prioritas Tren Utama', { sub: 'Dampak × Kemungkinan ✓', badge: 'PILAR 02 · EKSTERNAL', bg: '#162850', badgeBg: '#27a87e' }), 2.30, 0.86, { frameMat: woodDarkM, postH: 0.95, parent: zoneBridge, x: 0.25, y: 2.38, z: -0.65 });
const b17Goal = makeSign3D(PT.boardSign('Menemukan Kesenjangan ✓', { sub: 'Pijakan Video Selanjutnya', badge: 'TUJUAN BERIKUTNYA', bg: '#1f6e58', badgeBg: '#f0b642', badgeFg: '#162850' }), 2.38, 0.88, { frameMat: goldTrimM, postH: 0.95, parent: zoneBridge, x: 3.40, y: 2.38, z: -0.65 });

// B18 Simple Warm Outro Board (Rule 4: solid capsule "Sampai Jumpa!", zero extra sub-text clutter)
const b18Bye = makeSign3D(PT.boardSign('Sampai Jumpa!', { bg: '#162850', fg: '#ffffff', w: 860, h: 250 }), 2.25, 0.66, { frameMat: goldTrimM, postH: 1.05, parent: zoneBridge, x: 3.40, y: 2.68, z: -0.35 });

const ZONES = {
  trail: zoneTrail,
  nusanet: zoneNusaNet,
  inventory: zoneInventory,
  vrio: zoneVrio,
  boardroom: zoneBoardroom,
  bridge: zoneBridge,
};

// =====================================================================
// ---------- 2D Cast Cards ----------
// =====================================================================
const cards = new Map();
const blobTex = (() => {
  const c = PT.cv(128, 128), g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(32,22,28,0.50)');
  gr.addColorStop(0.6, 'rgba(32,22,28,0.30)');
  gr.addColorStop(1, 'rgba(32,22,28,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
})();
const UNIT = 0.00225;
function getCard(id, res) {
  let c = cards.get(id);
  if (c) return c;
  const canvas = PT.cv(res === 'lo' ? 600 : 1200, res === 'lo' ? 1000 : 2000);
  const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  const geo = new THREE.PlaneGeometry(600 * UNIT, 1000 * UNIT); geo.translate(0, (500 - 25) * UNIT, 0);
  const mat = new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5 });
  mesh.userData.card = true; mesh.userData.ndMat = cardNdMat(map);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.userData.noNd = true; blob.renderOrder = 1;
  scene.add(mesh); scene.add(blob);
  c = { canvas, map, mesh, blob, key: '' };
  cards.set(id, c);
  return c;
}
const q = (v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v);
function drawActors(list, f, tint) {
  for (const c of cards.values()) { c.mesh.visible = false; c.blob.visible = false; }
  for (const a of list) {
    const c = getCard(a.id, a.res);
    const spec = a.spec, key = JSON.stringify(spec, (k, v) => q(v));
    if (key !== c.key) { (a.kind === 'fx' ? drawFx : drawChar)(c.canvas, spec); c.map.needsUpdate = true; c.key = key; }
    const m = c.mesh; m.visible = true;
    m.position.set(a.pos[0], a.pos[1], a.pos[2]);
    const s = a.s ?? 1;
    m.scale.set(s * (a.sx ?? 1), s * (a.sy ?? 1), s);
    const yaw = a.yaw ?? Math.atan2(cam.position.x - a.pos[0], cam.position.z - a.pos[2]);
    m.rotation.set(0, yaw, 0);
    if (a.face) m.lookAt(cam.position);
    m.material.color.set(a.kind === 'fx' && a.glow ? '#ffffff' : (a.tint || tint));
    m.castShadow = a.kind !== 'fx' && !a.noShadow;
    m.userData.fx = a.kind === 'fx';
    m.renderOrder = a.order || 0;
    if (a.kind !== 'fx' && a.blob !== false) {
      c.blob.visible = true;
      c.blob.position.set(a.pos[0], (a.ground ?? a.pos[1]) + 0.015, a.pos[2]);
      c.blob.scale.setScalar(0.9 * s);
    }
  }
}

// =====================================================================
// ---------- Render Targets / Ink + Grade + DoF Post ----------
// =====================================================================
const colorRT = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 2 });
const ndRT = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
const compRT = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
const qScene = new THREE.Scene(); qScene.add(quad);
const qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsVert = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const compMat = new THREE.ShaderMaterial({
  uniforms: {
    tC: { value: colorRT.texture }, tN: { value: ndRT.texture }, px: { value: new THREE.Vector2(1 / W, 1 / H) },
    inkR: { value: 2.6 }, inkCol: { value: new THREE.Color('#241726') },
    sat: { value: 1.12 }, gain: { value: new THREE.Vector3(1, 1, 1) }, lift: { value: new THREE.Vector3(0, 0, 0) },
    vig: { value: 0.28 }, flash: { value: 0 }
  },
  vertexShader: fsVert,
  fragmentShader: `
uniform sampler2D tC, tN; uniform vec2 px; uniform float inkR, sat, vig, flash; uniform vec3 inkCol, gain, lift; varying vec2 vUv;
bool isCard(vec4 s){ return dot(s.rgb, s.rgb) < 0.0001; }
void main(){
  vec3 col = texture2D(tC, vUv).rgb;
  vec4 c0 = texture2D(tN, vUv); c0.a *= 1000.;
  float ink = 0.;
  if(!isCard(c0) && c0.a < 999.){
    vec3 n0 = c0.rgb*2.-1.;
    for(int i=0;i<8;i++){
      float a = float(i)*0.785398;
      vec2 o = vec2(cos(a), sin(a))*px*inkR;
      vec4 s = texture2D(tN, vUv+o); s.a *= 1000.;
      if(isCard(s)) continue;
      float dd = (s.a - c0.a)/c0.a;
      ink = max(ink, smoothstep(0.03, 0.09, dd));
      if(s.a < 999. && abs(dd) < 0.05){ vec3 ns = s.rgb*2.-1.; ink = max(ink, 0.85*smoothstep(0.45, 0.75, 1.-dot(n0, ns))); }
    }
    ink *= 1. - smoothstep(140., 520., c0.a);
  }
  col = mix(col, inkCol*0.35, ink);
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, sat);
  col = col*gain + lift;
  vec2 d = vUv-0.5; d.x *= 1.0; col *= 1. - vig*smoothstep(0.32, 0.85, length(d));
  col = mix(col, vec3(1.), flash);
  gl_FragColor = vec4(max(col, 0.), 1.);
}`
});
const dofMat = new THREE.ShaderMaterial({
  uniforms: { tC: { value: compRT.texture }, tN: { value: ndRT.texture }, px: { value: new THREE.Vector2(1 / W, 1 / H) }, focus: { value: 7 }, cInf: { value: 0 } },
  vertexShader: fsVert,
  fragmentShader: `
uniform sampler2D tC, tN; uniform vec2 px; uniform float focus, cInf; varying vec2 vUv;
float coc(float d){ d *= 1000.; return clamp(cInf*abs(1. - focus/max(d, 0.01)), 0., 14.); }
void main(){
  float c0 = coc(texture2D(tN, vUv).a);
  vec3 acc = texture2D(tC, vUv).rgb; float wsum = 1.;
  for(int i=0;i<36;i++){
    float fi = float(i)+0.5; float r = sqrt(fi/36.)*14.; float a = fi*2.39996;
    vec2 o = vec2(cos(a), sin(a))*r;
    vec2 uv = vUv + o*px;
    float cs = coc(texture2D(tN, uv).a);
    float cmax = texture2D(tN, uv).a < texture2D(tN, vUv).a ? cs : min(cs, c0);
    float w = smoothstep(r-1., r+0.5, cmax);
    acc += texture2D(tC, uv).rgb*w; wsum += w;
  }
  gl_FragColor = vec4(acc/wsum, 1.);
  #include <colorspace_fragment>
}`
});
const blitMat = new THREE.ShaderMaterial({
  uniforms: { tC: { value: compRT.texture } }, vertexShader: fsVert,
  fragmentShader: `uniform sampler2D tC; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(tC, vUv).rgb, 1.); \n#include <colorspace_fragment>\n}`
});

const LIGHTS = {
  day:    { top: '#4f9be6', hor: '#d6ecf6', sun: '#fff1d6', si: 2.5, az: 200, el: 46, hs: '#cfe4ff', hg: '#b89a6a', hi: 1.15, fog: '#d6ecf6', tint: '#ffffff', sat: 1.13, gain: [1.02, 1.0, 0.98], lift: [0.0, 0.0, 0.01], disc: '#fff8e0' },
  golden: { top: '#d9785e', hor: '#ffcf8a', sun: '#ffa65a', si: 2.5, az: 184, el: 12, hs: '#ffcf9f', hg: '#8a5a40', hi: 1.05, fog: '#ffc890', tint: '#ffe6cc', sat: 1.12, gain: [1.05, 0.98, 0.89], lift: [0.02, 0.0, 0.0], disc: '#fff0c0' },
  dawn:   { top: '#6a8ad8', hor: '#ffc0a0', sun: '#ffc890', si: 2.4, az: 176, el: 16, hs: '#ffd8c0', hg: '#8a6a60', hi: 1.10, fog: '#ffc8a8', tint: '#fff3e6', sat: 1.12, gain: [1.04, 1.0, 0.96], lift: [0.01, 0.01, 0.01], disc: '#fff6d8' },
};
const cA = new THREE.Color(), cB = new THREE.Color();
const mixC = (a, b, t) => '#' + cA.set(a).lerp(cB.set(b), t).getHexString();
function mixL(A, B, t) {
  if (!B || t <= 0) return A;
  const o = {};
  for (const k in A) {
    const a = A[k], b = B[k];
    if (typeof a === 'number') o[k] = a + (b - a) * t;
    else if (Array.isArray(a)) o[k] = a.map((v, i) => v + (b[i] - v) * t);
    else if (a && b) o[k] = mixC(a, b, t);
    else o[k] = t < 0.5 ? a : b;
  }
  return o;
}
function applyLight(lt, isIndoor) {
  const L = mixL(LIGHTS[lt.preset], LIGHTS[lt.to], lt.mix || 0);
  if (lt.el !== undefined) L.el = lt.el;
  const target = lt.target;
  skyU.top.value.set(L.top); skyU.hor.value.set(L.hor);
  sun.color.set(L.sun); sun.intensity = L.si;
  const az = L.az * Math.PI / 180, elL = Math.max(L.el, 12) * Math.PI / 180;
  sun.target.position.set(target[0], 0, target[2]);
  sun.position.set(target[0] + Math.cos(elL) * Math.sin(az) * 70, Math.sin(elL) * 70, target[2] + Math.cos(elL) * Math.cos(az) * 70);
  hemi.color.set(L.hs); hemi.groundColor.set(L.hg); hemi.intensity = L.hi;
  scene.fog.color.set(L.fog);
  compMat.uniforms.sat.value = L.sat;
  compMat.uniforms.gain.value.set(...L.gain);
  compMat.uniforms.lift.value.set(...L.lift);
  const showSkyDecor = !isIndoor;
  sunDisc.visible = sunHalo.visible = showSkyDecor && !!L.disc;
  if (sunDisc.visible) {
    const el = L.el * Math.PI / 180, D = 410;
    const p = new THREE.Vector3(cam.position.x + Math.cos(el) * Math.sin(az) * D, Math.sin(el) * D + 10, cam.position.z + Math.cos(el) * Math.cos(az) * D);
    sunDisc.position.copy(p); sunHalo.position.copy(p).multiplyScalar(1.002);
    sunDisc.lookAt(cam.position); sunHalo.lookAt(cam.position);
  }
  clouds.forEach((c) => { c.visible = showSkyDecor; c.material.color.set(mixC('#ffffff', L.hor, 0.45)); });
  return L.tint;
}

function applyWorld(w) {
  for (const k in ZONES) ZONES[k].visible = (k === w.zone);
  // B01
  setUniformPop(b01MapBoard,   w.b01_map);
  setUniformPop(b01BekalSign,  w.b01_bekal);
  setUniformPop(b01SepatuSign, w.b01_sepatu);
  setUniformPop(b01DalamSign,  w.b01_dalam);
  setUniformPop(b01DepanSign,  w.b01_depan);
  setUniformPop(b01EnamSign,   w.b01_enam);
  // B02
  setUniformPop(b02BriefSign, w.b02_brief);
  setUniformPop(b02St1,       w.b02_st1);
  setUniformPop(b02St2,       w.b02_st2);
  setUniformPop(b02St3,       w.b02_st3);
  setUniformPop(b02St4,       w.b02_st4);
  setUniformPop(b02St5,       w.b02_st5);
  // B03
  setUniformPop(b03SdHead,  w.b03_sdHead);
  setUniformPop(b03Sd1,     w.b03_sd1);
  setUniformPop(b03Sd2,     w.b03_sd2);
  setUniformPop(b03Sd3,     w.b03_sd3);
  setUniformPop(b03KapHead, w.b03_kapHead);
  setUniformPop(b03KapAct,  w.b03_kapAct);
  setUniformPop(b03Five,    w.b03_five);
  // B04..B06 VRIO
  setUniformPop(vrioGateV,     w.vrio_V);
  setUniformPop(vrioGateR,     w.vrio_R);
  setUniformPop(vrioGateI,     w.vrio_I);
  setUniformPop(vrioGateO,     w.vrio_O);
  setUniformPop(vrioPodium,    w.vrio_podium);
  setUniformPop(b05AgenWin,    w.b05_agenWin);
  setUniformPop(b05ParityGrp,  w.b05_parity);
  setUniformPop(b06FcrToken,   w.b06_fcrToken);
  if (b06FcrToken.visible) b06FcrToken.position.x = w.b06_fcrX;
  setUniformPop(b06GateOBar,   w.b06_gateOBar);
  setUniformPop(b06FixOrg,     w.b06_fixOrg);
  setUniformPop(b06NoHire,     w.b06_noHire);
  // B16 Boardroom
  setUniformPop(b16Easel, w.b16_easel);
  setUniformPop(b16P1,    w.b16_p1);
  setUniformPop(b16P2,    w.b16_p2);
  setUniformPop(b16P3,    w.b16_p3);
  setUniformPop(b16P4,    w.b16_p4);
  setUniformPop(b16P5,    w.b16_p5);
  setUniformPop(b16Ready, w.b16_ready);
  // B17 & B18 Bridge + Warm Outro
  setUniformPop(b17Pil1, w.b17_pil1);
  setUniformPop(b17Pil2, w.b17_pil2);
  setUniformPop(b17Goal, w.b17_goal);
  setUniformPop(b18Bye,  w.b18_bye);
}

const hidden = [];
function swapForNd(on) {
  if (on) {
    scene.traverse((o) => {
      if (!o.isMesh && !o.isInstancedMesh && !o.isPoints) return;
      if (o.userData.noNd || o.userData.fx || o.isPoints) { if (o.visible) { o.visible = false; hidden.push(o); } return; }
      o.userData.savedMat = o.material; o.material = o.userData.card ? o.userData.ndMat : ndMat;
    });
    scene.fog = null;
  } else {
    scene.traverse((o) => { if (o.userData.savedMat) { o.material = o.userData.savedMat; o.userData.savedMat = null; } });
    while (hidden.length) hidden.pop().visible = true;
    scene.fog = fogRef;
  }
}
const fogRef = scene.fog;

window.renderFrame = (f) => {
  const shot = ST.shotAt(f);
  const c = window.camOverride || ST.camAt(f);
  cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.fov = c.fov; cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  const w = ST.worldAt(f);
  const isIndoor = (w.zone === 'nusanet' || w.zone === 'inventory' || w.zone === 'boardroom');
  const tint = applyLight(ST.lightFor(f), isIndoor);
  applyWorld(w);
  drawActors([...ST.actorsAt(f), ...ST.fxAt(f)], f, tint);
  clouds.forEach((cl, i) => { if (cl.visible) { cl.position.x = -140 + i * 42 + (f % 900) * 0.015; cl.lookAt(cam.position); } });

  renderer.shadowMap.autoUpdate = true;
  renderer.setRenderTarget(colorRT); renderer.setClearColor(0x000000, 1); renderer.render(scene, cam);

  renderer.shadowMap.autoUpdate = false;
  swapForNd(true);
  renderer.setRenderTarget(ndRT); renderer.setClearColor(new THREE.Color(0.5, 0.5, 1.0), 1.0); renderer.clear(); renderer.render(scene, cam);
  swapForNd(false);
  renderer.setClearColor(0x000000, 1);

  compMat.uniforms.flash.value = ST.flashAt(f);
  quad.material = compMat; renderer.setRenderTarget(compRT); renderer.render(qScene, qCam);
  const d = ST.dofAt(f, cam);
  if (d.cInf > 0.3) { dofMat.uniforms.focus.value = d.focus; dofMat.uniforms.cInf.value = d.cInf; quad.material = dofMat; }
  else quad.material = blitMat;
  renderer.setRenderTarget(null); renderer.render(qScene, qCam);
  return shot ? shot.name : '';
};
window.SHOTS = ST.SHOTS;
window.ready = true;
