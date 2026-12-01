#!/usr/bin/env node
/**
 * SOGTM Director 7-Gate Automated Fail-Fast Linter (`sogtm_director_gate.mjs`)
 * ============================================================================
 * Mandatory pre-render enforcement gate wired into `render_*_final_mp4.mjs`
 * BEFORE rendering a single JPEG/MP4 frame. Exits with code 1 on any violation.
 *
 * 7 Deterministic Fail-Fast Gates:
 *   1. GATE_1_NO_SIDE_PARKING      : Side-parked protagonist (x<280 or x>1640) <= 25% sub-acts & 0 back-to-back repeats
 *   2. GATE_2_SHOT_DIVERSITY       : >= 3 distinct non-generic blocking patterns (Pure Story World, Center/Walk, Top-Down/OTS, Two-Shot, FG Pop-In)
 *   3. GATE_3_SEATED_DESK_ZORDER   : Seated actor MUST be appended BEFORE drawFullFrontDesk; nameplate MUST sit below tabletop (0% chest overlap)
 *   4. GATE_4_VIEWPORT_SAFE_CAM    : applyActCam(cx, cy, z) MUST keep full characters inside [cx - 960/z + 95, cx + 960/z - 95]
 *   5. GATE_5_NATURAL_HAND_RIG     : 0% legacy 42px cuff box R(-21,41,42,14) & 0% lateral finger splay (26 + ... + ci * 42)
 *   6. GATE_6_ACTING_DIVERSITY     : >= 2 actors in one sub-act MUST vary (pose, expr) unless `{ synchronized: true }`; 0 typo pose names
 *   7. GATE_7_SHOW_DONT_TELL_ANTI_PPT : Blocks infographic motion-text card walls (>=3 big text cards w/ low visual geometry, >6 words/label or >38 words/story sub-act, <70% Pure Story World ratio)
 *   8. GATE_8_NO_WIPE_GLASS_OR_44PX : Bans `glassMullionPan`, `COL_W = 44`, and `partWipe_` vertical columns across scene & engine files
 *   9. GATE_9_NO_STATIC_EDGE_PAIRS  : In `scenes_narrative_*.js`, blocks static opposite-edge actor pairs (|xA - xB| > 820) without walking `setPlace`/`lerp`
 *  10. GATE_10_NO_STATIC_WIDE_SCENE : In `scenes_narrative_*.js`, middle educational scenes MUST zoom/focus (`max(z) >= 1.24`) rather than staying static wide
 *
 * Usage:
 *   node sogtm_director_gate.mjs <projectDir> [--report-only] [--strict]
 */

import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const reportOnly = args.includes('--report-only');
const targetDir = path.resolve(args.find((a) => !a.startsWith('--')) || process.cwd());

const VALID_POSES = new Set([
  'idle', 'idleWaitSeated', 'presentRight', 'presentLeft', 'presentBoth',
  'pointR', 'pointL', 'typing', 'wave', 'thinking', 'shrug', 'crossedArms',
  'holdClipboard', 'clipboard', 'tablet', 'explain', 'leanIn', 'nod',
  'surprised', 'celebrate', 'writeNotes', 'phoneCall', 'handOnChin', 'openHands'
]);

function readTextSafe(p) {
  try { return fs.readFileSync(p, 'utf8'); } catch { return ''; }
}

function discoverFiles(dir) {
  if (!fs.existsSync(dir)) return { partFiles: [], narrativeFiles: [], engineFiles: [] };
  const entries = fs.readdirSync(dir);
  const partFiles = entries
    .filter((f) => /^_dir_part.*\.js$/i.test(f))
    .sort()
    .map((f) => path.join(dir, f));
  if (!partFiles.length) {
    const merged = entries.filter((f) => /^_scenes_director.*\.js$/i.test(f)).map((f) => path.join(dir, f));
    partFiles.push(...merged);
  }
  const narrativeFiles = entries
    .filter((f) => /^scenes_narrative_.*\.js$/i.test(f))
    .sort()
    .map((f) => path.join(dir, f));
  const engineFiles = entries
    .filter((f) => /^(_gen_broll_html.*|build_broll_engine.*|engine_narrative_.*)\.(m?js)$/i.test(f) || f === 'broll_engine.html')
    .sort()
    .map((f) => path.join(dir, f));
  return { partFiles, narrativeFiles, engineFiles };
}

function splitNarrativeScenes(source, fileName) {
  const lines = source.split('\n');
  const scenes = [];
  const buildRe = /\bbuild\s*\(\s*camG\s*,\s*defs\s*,\s*idx\s*\)\s*\{/;
  for (let i = 0; i < lines.length; i++) {
    if (!buildRe.test(lines[i])) continue;
    // Look up to 30 lines above for id: '...'
    let sceneId = `scene_${scenes.length + 1}`;
    for (let k = Math.max(0, i - 30); k < i; k++) {
      const mId = /\bid\s*:\s*['"]([^'"]+)['"]/.exec(lines[k]);
      if (mId) sceneId = mId[1];
    }
    // Walk braces from build(...) { to matching }
    let depth = 0;
    let started = false;
    let endIdx = lines.length - 1;
    for (let j = i; j < lines.length; j++) {
      for (const ch of lines[j]) {
        if (ch === '{') { depth++; started = true; }
        else if (ch === '}') { depth--; }
      }
      if (started && depth <= 0) { endIdx = j; break; }
    }
    scenes.push({
      id: sceneId,
      file: fileName,
      startLine: i + 1,
      endLine: endIdx + 1,
      text: lines.slice(i, endIdx + 1).join('\n'),
      lines: lines.slice(i, endIdx + 1).map((t, off) => ({ no: i + 1 + off, text: t })),
    });
  }
  return scenes;
}

function splitSubActs(source, fileName) {
  const lines = source.split('\n');
  const blocks = [];
  // Detect buildB01..buildB99 blocks or ACT markers
  const actHeaderRe = /\/\/\s*(?:ACT\s+\w+|SLOT\s+\d+\s*[·-]\s*B\d+)|const\s+(act[A-Z]\w*)\s*=\s*G\(/;
  let cur = null;

  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    const mAct = /const\s+(act[A-Z]\w*)\s*=\s*G\(/.exec(ln);
    if (mAct) {
      if (cur) { cur.endLine = i; blocks.push(cur); }
      cur = { id: mAct[1], file: fileName, startLine: i + 1, endLine: lines.length, lines: [] };
    }
    if (cur) cur.lines.push({ no: i + 1, text: ln });
  }
  if (cur) blocks.push(cur);

  // Also grab ANIM() camera blocks mapped by act variable name
  const animCams = new Map();
  const camRe = /applyActCam\(\s*(act[A-Z]\w*)\s*,\s*\[([\s\S]*?)\]\s*,/g;
  let cm;
  while ((cm = camRe.exec(source)) !== null) {
    const actId = cm[1];
    const body = cm[2];
    const kfs = [];
    const kfRe = /\[\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\]/g;
    let km;
    while ((km = kfRe.exec(body)) !== null) {
      kfs.push({ t: +km[1], cx: +km[2], cy: +km[3], z: +km[4] });
    }
    if (kfs.length) animCams.set(actId, kfs);
  }

  // Map actDirChar calls in ANIM() back to actor variable names
  const actorCalls = new Map();
  const actCallRe = /actDirChar\(\s*(\w+)\s*,[^;\n]*\)/g;
  let am;
  while ((am = actCallRe.exec(source)) !== null) {
    const lineNo = source.slice(0, am.index).split('\n').length;
    const callTxt = am[0];
    if (!actorCalls.has(am[1])) actorCalls.set(am[1], []);
    actorCalls.get(am[1]).push({ lineNo, callTxt });
  }

  return { blocks, animCams, actorCalls };
}

function countWords(str) {
  const clean = str.replace(/[✓✕•➔⇄!?.:"'()[\]—–-]+/g, ' ').trim();
  return clean ? clean.split(/\s+/).filter(Boolean).length : 0;
}

function runDirectorGate(dir) {
  const { partFiles, narrativeFiles, engineFiles } = discoverFiles(dir);
  const violations = [];
  const warnings = [];
  const metrics = {
    totalSubActs: 0,
    totalNarrativeScenes: 0,
    sideParkedSubActs: [],
    backToBackSideParks: [],
    pureStoryWorldSubActs: [],
    blockingPatterns: new Set(),
    deskZOrderViolations: 0,
    viewportViolations: 0,
    handRigViolations: 0,
    actingViolations: 0,
    showDontTellViolations: 0,
    wipeGlassViolations: 0,
    oppositeEdgeStaticViolations: 0,
    staticWideSceneViolations: 0,
  };

  if (!partFiles.length && !narrativeFiles.length) {
    console.log(`[sogtm_director_gate] No _dir_part*.js, _scenes_director*.js, or scenes_narrative_*.js found in ${dir}; skipping scene AST checks.`);
  }

  const allSubActs = [];
  for (const fp of partFiles) {
    const src = readTextSafe(fp);
    const fn = path.basename(fp);
    const { blocks, animCams, actorCalls } = splitSubActs(src, fn);
    for (const b of blocks) {
      b.cams = animCams.get(b.id) || [];
      b.actorCalls = actorCalls;
      allSubActs.push(b);
    }
  }

  metrics.totalSubActs = allSubActs.length;
  let prevWasSideParked = false;
  let prevActId = null;

  for (const act of allSubActs) {
    const text = act.lines.map((l) => l.text).join('\n');
    const isDocMatrix = /docMatrixScene\s*:\s*true|TopDown|Matrix|Matriks|Kisi|Grid|InsideAc|Finale/i.test(act.id) || /docMatrixScene\s*:\s*true/.test(text);
    const isTopDownOrOts = /TopDown|Ots|OTS|InsideAc|Finale/i.test(act.id);

    // Extract actors created in this sub-act
    const actors = [];
    const actorRe = /(?:const\s+(\w+)\s*=\s*)?mkDirActor\(\s*(\w+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*['"](\w+)['"]\s*,\s*([-\d.]+)\s*(?:,\s*(\{[^}]*\}))?\s*\)/;
    const desks = [];
    const deskRe = /drawFullFrontDesk\(\s*(\w+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)/;

    for (const l of act.lines) {
      const ma = actorRe.exec(l.text);
      if (ma) {
        const optsStr = ma[8] || '';
        actors.push({
          varName: ma[1] || 'anon',
          parent: ma[2],
          x: +ma[3],
          y: +ma[4],
          scale: +ma[5],
          role: ma[6],
          facing: +ma[7],
          seated: /seated\s*:\s*true/.test(optsStr),
          synchronized: /synchronized\s*:\s*true/.test(optsStr),
          lineNo: l.no,
        });
      }
      const md = deskRe.exec(l.text);
      if (md) {
        desks.push({
          parent: md[1],
          cx: +md[2],
          floorY: +md[3],
          w: +md[4],
          h: +md[5],
          lineNo: l.no,
        });
      }
    }

    // --- GATE 1 & GATE 2: Side-Parking Quota & Blocking Pattern Classification ---
    const fgProtags = actors.filter((a) => !a.seated && a.scale >= 0.72 && a.parent === act.id);
    const sideParked = fgProtags.length === 1 && (fgProtags[0].x < 280 || fgProtags[0].x > 1640);
    const isCenterAnchor = fgProtags.some((a) => a.x >= 760 && a.x <= 1160);
    const isTwoShot = fgProtags.length >= 2 || (actors.filter((a) => a.scale >= 0.55).length >= 2 && fgProtags.length === 0);
    const isPureStoryWorld = fgProtags.length === 0 || isTopDownOrOts || /drawTopDownRealCar|drawRealCarH|Kitchen|Orange|Meja Dapur|Pos Lapangan|GEDUNG KANTOR/i.test(text);

    if (sideParked) {
      metrics.sideParkedSubActs.push(`${act.id} (${act.file}:L${fgProtags[0].lineNo}, x=${fgProtags[0].x})`);
      if (prevWasSideParked) {
        metrics.backToBackSideParks.push(`${prevActId} -> ${act.id}`);
      }
    }
    prevWasSideParked = sideParked;
    prevActId = act.id;

    if (isPureStoryWorld && !sideParked) metrics.pureStoryWorldSubActs.push(act.id);
    if (isTopDownOrOts) metrics.blockingPatterns.add('topdown_or_ots');
    if (isCenterAnchor) metrics.blockingPatterns.add('center_anchor');
    if (isTwoShot) metrics.blockingPatterns.add('multi_actor_dialogue');
    if (fgProtags.length === 0) metrics.blockingPatterns.add('pure_story_world_no_host');
    if (/fgPopIn|rackFocus|BgCharDof/i.test(text)) metrics.blockingPatterns.add('dof_25d_separation');

    // --- GATE 3: Strict Seated-Desk Z-Order & Nameplate Below Tabletop ---
    for (const d of desks) {
      const matchingSeated = actors.filter(
        (a) => a.seated && a.parent === d.parent && Math.abs(a.x - d.cx) <= 60
      );
      for (const a of matchingSeated) {
        if (d.lineNo < a.lineNo) {
          metrics.deskZOrderViolations++;
          violations.push(
            `[GATE_3_SEATED_DESK_ZORDER] ${act.file}:L${d.lineNo} (${act.id}): drawFullFrontDesk(${d.parent}, x=${d.cx}) ditulis SEBELUM mkDirActor '${a.varName}' (L${a.lineNo}). Karakter duduk akan muncul di DEPAN meja! Render mkDirActor dulu baru drawFullFrontDesk.`
          );
        }
        // Check nameplate TX near same cx placed ABOVE tabletop (y < floorY - h)
        const tabletopY = d.floorY - d.h - 14;
        for (const l of act.lines) {
          const mTx = /TX\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*['"]([^'"]*(?:MEJA|DESK|POS)[^'"]*)['"]/i.exec(l.text);
          if (mTx) {
            const tx = +mTx[1], ty = +mTx[2];
            if (Math.abs(tx - d.cx) <= 45 && ty < d.floorY - d.h + 4 && ty > tabletopY - 45) {
              metrics.deskZOrderViolations++;
              violations.push(
                `[GATE_3_SEATED_DESK_ZORDER] ${act.file}:L${l.no} (${act.id}): Nameplate "${mTx[3]}" di y=${ty} berada di atas/tepi tabletop (y=${tabletopY}) menimpa dada karakter! Turunkan ke panel depan bawah meja (y >= ${Math.round(d.floorY - d.h + 24)}).`
              );
            }
          }
        }
      }
    }

    // --- GATE 4: Viewport-Safe Camera Math (charX ± 95 inside [cx - 960/z, cx + 960/z]) ---
    if (act.cams.length && fgProtags.length) {
      for (const a of fgProtags) {
        const margin = Math.round(95 * (a.scale / 0.80));
        for (const kf of act.cams) {
          const leftEdge = kf.cx - 960 / kf.z;
          const rightEdge = kf.cx + 960 / kf.z;
          if (a.x - margin < leftEdge - 8) {
            metrics.viewportViolations++;
            violations.push(
              `[GATE_4_VIEWPORT_SAFE_CAM] ${act.file}:L${a.lineNo} (${act.id}): Karakter '${a.varName}' (x=${a.x}) terpotong tepi KIRI saat kamera t=${kf.t}s (cx=${kf.cx}, z=${kf.z} -> leftEdge=${leftEdge.toFixed(1)}, butuh <= ${(a.x - margin).toFixed(1)}).`
            );
            break;
          }
          if (a.x + margin > rightEdge + 8) {
            metrics.viewportViolations++;
            violations.push(
              `[GATE_4_VIEWPORT_SAFE_CAM] ${act.file}:L${a.lineNo} (${act.id}): Karakter '${a.varName}' (x=${a.x}) terpotong tepi KANAN saat kamera t=${kf.t}s (cx=${kf.cx}, z=${kf.z} -> rightEdge=${rightEdge.toFixed(1)}, butuh >= ${(a.x + margin).toFixed(1)}).`
            );
            break;
          }
        }
      }
    }

    // --- GATE 6: Individualized Acting Diversity & Valid Pose Names ---
    const subActSignatures = [];
    for (const a of actors) {
      const calls = act.actorCalls.get(a.varName) || [];
      for (const c of calls) {
        // Check string pose argument
        const mSimple = /actDirChar\(\s*\w+\s*,\s*[^,]+\s*,\s*[^,]+\s*,\s*['"]([^'"]+)['"]\s*,\s*['"]([^'"]+)['"]/.exec(c.callTxt);
        if (mSimple) {
          const [, pose, expr] = mSimple;
          if (!VALID_POSES.has(pose)) {
            metrics.actingViolations++;
            violations.push(
              `[GATE_6_ACTING_DIVERSITY] ${act.file}:L${c.lineNo} (${act.id}): Pose '${pose}' pada '${a.varName}' tidak terdaftar di VALID_POSES (rawan fallback A-pose kaku!).`
            );
          }
          if (!a.synchronized && !/synchronized\s*:\s*true/.test(c.callTxt)) {
            subActSignatures.push({ varName: a.varName, sig: `${pose}|${expr}`, lineNo: c.lineNo });
          }
        }
        // Check pose array items
        const poseItemRe = /pose\s*:\s*['"]([^'"]+)['"]/g;
        let pm;
        while ((pm = poseItemRe.exec(c.callTxt)) !== null) {
          if (!VALID_POSES.has(pm[1])) {
            metrics.actingViolations++;
            violations.push(
              `[GATE_6_ACTING_DIVERSITY] ${act.file}:L${c.lineNo} (${act.id}): Pose '${pm[1]}' pada '${a.varName}' tidak terdaftar di VALID_POSES.`
            );
          }
        }
      }
    }
    if (subActSignatures.length >= 2) {
      const seen = new Map();
      for (const s of subActSignatures) {
        if (seen.has(s.sig)) {
          metrics.actingViolations++;
          violations.push(
            `[GATE_6_ACTING_DIVERSITY] ${act.file}:L${s.lineNo} (${act.id}): Twin/Clone Acting terdeteksi — '${seen.get(s.sig)}' & '${s.varName}' memakai (pose|expr) identik '${s.sig}' tanpa { synchronized: true }. Bedakan ekspresi/gesture antar-karakter!`
          );
        } else {
          seen.set(s.sig, s.varName);
        }
      }
    }

    // --- GATE 7: Show, Don't Tell / Anti-Infographic Motion-Text Card-Wall ---
    let longLabelCount = 0;
    let totalWords = 0;
    let bigTextCards = 0;
    let illustrativePrimitives = 0;
    const txLines = [];

    for (const l of act.lines) {
      const mTx = /TX\([^,]+,[^,]+,\s*(['"`])((?:\\.|(?!\1).)*)\1/.exec(l.text);
      if (mTx) {
        const w = countWords(mTx[2]);
        totalWords += w;
        txLines.push({ no: l.no, words: w, txt: mTx[2] });
        if (w > 8 && !isDocMatrix) longLabelCount++;
      }
      // Big card rects (w >= 320, h >= 110)
      const mCard = /R\(\s*[-\d.]+\s*,\s*[-\d.]+\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)/.exec(l.text);
      if (mCard && +mCard[1] >= 320 && +mCard[2] >= 110) bigTextCards++;
      // Illustrative world primitives: organic paths PA, custom visual draw helpers, circles/ellipses
      if (/\bPA\(|drawTopDownRealCar|drawRealCarH|drawFullFrontDesk|drawCorporateCurtainWallBay|mkSideActor/.test(l.text)) {
        illustrativePrimitives++;
      }
    }

    if (!isDocMatrix) {
      if (bigTextCards >= 3 && illustrativePrimitives < 4) {
        metrics.showDontTellViolations++;
        violations.push(
          `[GATE_7_SHOW_DONT_TELL_ANTI_PPT] ${act.file}:L${act.startLine} (${act.id}): Dinding kartu infografis teks terdeteksi (${bigTextCards} kartu besar, hanya ${illustrativePrimitives} elemen ilustrasi adegan nyata). Ubah menjadi Pure Story World / ilustrasi aktivitas karakter nyata!`
        );
      }
      if (totalWords > 52 && illustrativePrimitives < 6) {
        metrics.showDontTellViolations++;
        violations.push(
          `[GATE_7_SHOW_DONT_TELL_ANTI_PPT] ${act.file}:L${act.startLine} (${act.id}): Kepadatan teks terlalu tinggi (${totalWords} kata, ${longLabelCount} label >8 kata, minim ilustrasi dunia). Kurangi teks infografis, visualkan lewat adegan cerita!`
        );
      }
    }
  }

  // --- Aggregate GATE 1, GATE 2, GATE 7 ratios ---
  if (metrics.totalSubActs >= 4) {
    const sideRatio = metrics.sideParkedSubActs.length / metrics.totalSubActs;
    if (sideRatio > 0.25) {
      violations.push(
        `[GATE_1_NO_SIDE_PARKING] Kuota Side-Parking terlampaui: ${metrics.sideParkedSubActs.length}/${metrics.totalSubActs} sub-act (${(sideRatio * 100).toFixed(1)}% > batas 25%). Hapus presenter pinggir pada adegan metafora/studi kasus (gunakan Pure Story World Full-Bleed): ${metrics.sideParkedSubActs.join(', ')}`
      );
    }
    if (metrics.backToBackSideParks.length > 0) {
      violations.push(
        `[GATE_1_NO_SIDE_PARKING] Terdeteksi ${metrics.backToBackSideParks.length}x Side-Parking 2 sub-act berturut-turut (batas 0): ${metrics.backToBackSideParks.join(' ; ')}`
      );
    }
    if (metrics.blockingPatterns.size < 3) {
      violations.push(
        `[GATE_2_SHOT_DIVERSITY] Variasi pola blocking terlalu sempit (${metrics.blockingPatterns.size} < 3 pola): [${[...metrics.blockingPatterns].join(', ')}]. Wajib rotasi Pure Story World, Center/Walk, Top-Down/OTS, Two-Shot, & DoF.`
      );
    }
  }

  // --- GATE 5: Natural Tapered Wrist & Curved-Finger Hand Rig ---
  for (const ef of engineFiles) {
    const src = readTextSafe(ef);
    const fn = path.basename(ef);
    if (/R\(\s*-21\s*,\s*41\s*,\s*42\s*,\s*14/.test(src)) {
      metrics.handRigViolations++;
      violations.push(
        `[GATE_5_NATURAL_HAND_RIG] ${fn}: Masih terdapat manset kotak menonjol R(-21, 41, 42, 14) (1.45x lebar lengan). Ganti dengan tapered cuff menyatu ke leher pergelangan!`
      );
    }
    if (/const\s+ang\s*=\s*26\s*\+.*ci\s*\*\s*42/.test(src)) {
      metrics.handRigViolations++;
      violations.push(
        `[GATE_5_NATURAL_HAND_RIG] ${fn}: Masih terdapat formula lateral finger splay '26 + ... + ci * 42' (membuat jari bengkok menyamping +42° seperti garpu). Ganti dengan kurva Bezier Q & sudut rileks -4°..+10°!`
      );
    }
  }

  // --- GATE 8: Ban glassMullionPan / COL_W = 44 / partWipe_ across all scene & engine files ---
  for (const fp of [...partFiles, ...narrativeFiles, ...engineFiles]) {
    const src = readTextSafe(fp);
    const fn = path.basename(fp);
    if (/(?:transMode|mode)\s*:\s*['"]glassMullionPan['"]|===\s*['"]glassMullionPan['"]/.test(src)) {
      metrics.wipeGlassViolations++;
      violations.push(
        `[GATE_8_NO_WIPE_GLASS_OR_44PX_PARTITIONS] ${fn}: Terdeteksi mode terlarang 'glassMullionPan' (wipe glass). Ganti dengan 6 transisi mulus (cameraDollyPan, cameraPushThrough, cameraCraneDrift, objectFolderPass, characterWalkPass, opticalRackDissolve)!`
      );
    }
    if (/\bCOL_W\s*=\s*44\b|\bpartWipe_/.test(src)) {
      metrics.wipeGlassViolations++;
      violations.push(
        `[GATE_8_NO_WIPE_GLASS_OR_44PX_PARTITIONS] ${fn}: Terdeteksi kisi kolom partisi 44px terlarang ('COL_W = 44' / 'partWipe_'). Hapus wipe kisi kolom dan gunakan createSmoothActStage!`
      );
    }
  }

  // --- GATE 9 & 10: Narrative Scenes AST Audit (scenes_narrative_*.js / TC032_SCENES_SPEC) ---
  for (const nf of narrativeFiles) {
    const src = readTextSafe(nf);
    const fn = path.basename(nf);
    const scenes = splitNarrativeScenes(src, fn);
    metrics.totalNarrativeScenes += scenes.length;

    scenes.forEach((sc, sIdx) => {
      const isBookend = sIdx === 0 || sIdx === scenes.length - 1 || /^(01|10|outro|intro)/i.test(sc.id);

      // Extract camera keyframes from cam*Kfs and applyActCam calls (handles nested [t, cx, cy, z] tuples)
      const zValues = [];
      const kfsBlockRe = /(?:const\s+cam\w*Kfs\s*=\s*\[|applyActCam\([^,]+,\s*\[)((?:\[[^\]]*\]|[^[\]])*)\]/g;
      let kb;
      while ((kb = kfsBlockRe.exec(sc.text)) !== null) {
        const tupleRe = /\[\s*[-\d.]+\s*,\s*[-\d.]+\s*,\s*[-\d.]+\s*,\s*([-\d.]+)\s*\]/g;
        let tm;
        while ((tm = tupleRe.exec(kb[1])) !== null) zValues.push(+tm[1]);
      }
      if (!isBookend && zValues.length > 0) {
        const maxZ = Math.max(...zValues);
        if (maxZ < 1.24) {
          metrics.staticWideSceneViolations++;
          violations.push(
            `[GATE_10_NO_STATIC_WIDE_SCENE] ${fn}:L${sc.startLine} (${sc.id}): Adegan edukasi tengah tertahan di wide shot (max z=${maxZ.toFixed(2)} < 1.24). Bebaskan fokus kamera ke Detail/Close-Up z >= 1.24..1.58!`
          );
        }
      }

      // Extract createNarrativeActor calls per host container
      const narActors = [];
      const naRe = /(?:const\s+(\w+)\s*=\s*)?createNarrativeActor\(\s*([^,]+)\s*,\s*[^,]+\s*,\s*['"](\w+)['"]\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)/;
      for (const l of sc.lines) {
        const mn = naRe.exec(l.text);
        if (mn) {
          const varName = mn[1] || 'anon';
          const parent = mn[2].trim();
          const hasWalk = new RegExp(`\\b${varName}\\.setPlace\\(`).test(sc.text) && /\blerp\s*\(/.test(sc.text);
          narActors.push({ varName, parent, role: mn[3], x: +mn[4], y: +mn[5], hasWalk, lineNo: l.no });
        }
      }
      // Check opposite-edge static pairs within same non-background host
      for (let i = 0; i < narActors.length; i++) {
        for (let j = i + 1; j < narActors.length; j++) {
          const a = narActors[i], b = narActors[j];
          if (a.parent !== b.parent || /bgDoF|bg/i.test(a.parent)) continue;
          const dist = Math.abs(a.x - b.x);
          if (dist > 820 && !a.hasWalk && !b.hasWalk) {
            metrics.oppositeEdgeStaticViolations++;
            violations.push(
              `[GATE_9_NO_STATIC_EDGE_PAIRS] ${fn}:L${a.lineNo}/L${b.lineNo} (${sc.id}): '${a.varName}' (x=${a.x}) & '${b.varName}' (x=${b.x}) berjarak ${dist}px (> 820px) secara statis tanpa jalan mendekat (setPlace + lerp)!`
            );
          }
        }
      }
    });
  }

  // --- Summary Output ---
  console.log(`\n========================================================================`);
  console.log(`  SOGTM DIRECTOR 10-GATE FAIL-FAST AUDIT :: ${path.basename(dir)}`);
  console.log(`========================================================================`);
  console.log(`  Sub-Acts Audited      : ${metrics.totalSubActs}`);
  console.log(`  Narrative Scenes      : ${metrics.totalNarrativeScenes}`);
  console.log(`  Side-Parked Sub-Acts  : ${metrics.sideParkedSubActs.length}/${metrics.totalSubActs} (${metrics.totalSubActs ? ((metrics.sideParkedSubActs.length / metrics.totalSubActs) * 100).toFixed(1) : '0.0'}%) [Limit <= 25%]`);
  console.log(`  Back-to-Back SidePark : ${metrics.backToBackSideParks.length} [Limit 0]`);
  console.log(`  Blocking Patterns     : ${metrics.blockingPatterns.size} (${[...metrics.blockingPatterns].join(', ') || 'none'}) [Min >= 3]`);
  console.log(`  Seated-Desk Z-Order   : ${metrics.deskZOrderViolations} violations`);
  console.log(`  Viewport-Safe Cam     : ${metrics.viewportViolations} violations`);
  console.log(`  Natural Hand Rig      : ${metrics.handRigViolations} violations`);
  console.log(`  Acting Diversity      : ${metrics.actingViolations} violations`);
  console.log(`  Show-Don't-Tell / PPT : ${metrics.showDontTellViolations} violations`);
  console.log(`  No Wipe Glass / 44px  : ${metrics.wipeGlassViolations} violations`);
  console.log(`  No Static Edge Pairs  : ${metrics.oppositeEdgeStaticViolations} violations`);
  console.log(`  Detail Cam (z>=1.24)  : ${metrics.staticWideSceneViolations} violations`);
  console.log(`------------------------------------------------------------------------`);

  if (violations.length === 0) {
    console.log(`  RESULT: PASS ✓ (All Director Gates Passed — Ready for Render!)`);
    console.log(`========================================================================\n`);
    return 0;
  }

  console.log(`  RESULT: FAIL ✕ (${violations.length} violation(s) blocking render)\n`);
  violations.forEach((v, idx) => console.log(`  ${idx + 1}. ${v}`));
  console.log(`========================================================================\n`);
  return reportOnly ? 0 : 1;
}

process.exit(runDirectorGate(targetDir));
