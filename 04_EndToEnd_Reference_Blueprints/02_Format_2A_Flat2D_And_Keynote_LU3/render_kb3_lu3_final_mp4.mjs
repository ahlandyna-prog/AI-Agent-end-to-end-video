import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIR = __dirname;
const ART_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const ART_DIR_LEGACY = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const EXT_VIDEO_DIR = '/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 3';
const EXT_PREVIEW_DIR = path.join(EXT_VIDEO_DIR, 'Storyboard_Preview');
const SFX_ROOT = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/SFX_OneShots_Studio_SOGTM';

const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const FPS = 30;
const SLOT_STRIDE = 45.0;
const WORKERS = 8;

const FRAMES_ROOT = path.join(DIR, '_frames_kb3_lu3_1080p');
const BLOCKS_OUT_DIR = path.join(DIR, '_blocks_kb3_lu3_1080p');
const MASTER_VO_WAV = path.join(DIR, 'vo_master_unbroken.wav');
const MASTER_AUDIO_WAV = path.join(DIR, 'audio_master_kb3_lu3_14lufs.wav');

const OUT_1080P_MP4 = path.join(DIR, 'Video_Final_TC002_L3_KB3_LU3_1080p.mp4');
const OUT_EXT_MP4 = path.join(
  EXT_VIDEO_DIR,
  'TC-002 - Level 3 - KB 3 - LU 3 - Merancang Kebutuhan Perbaikan yang Terukur.mp4'
);
const OUT_EXT_SHORT_MP4 = path.join(EXT_VIDEO_DIR, 'TC002_L3_KB3_LU3_Final.mp4');
const ART_FINAL_MP4 = path.join(ART_DIR, 'TC002_L3_KB3_LU3_Final.mp4');

fs.mkdirSync(FRAMES_ROOT, { recursive: true });
fs.mkdirSync(BLOCKS_OUT_DIR, { recursive: true });
fs.mkdirSync(ART_DIR, { recursive: true });
fs.mkdirSync(EXT_VIDEO_DIR, { recursive: true });
fs.mkdirSync(EXT_PREVIEW_DIR, { recursive: true });

let BLOCKS = [];
let TOTAL_FRAMES = 0;
let TOTAL_DUR_SEC = 0;

function reloadBlocksManifest() {
  BLOCKS = JSON.parse(
    fs.readFileSync(path.join(DIR, 'timeline_tc002_kb3_lu3_manifest.json'), 'utf8')
  );
  TOTAL_FRAMES = BLOCKS.reduce((acc, b) => acc + b.frames, 0);
  TOTAL_DUR_SEC = TOTAL_FRAMES / FPS;
}

function buildEngineAndReload() {
  console.log('[1A/5] Assembling 12-Block / 26-Scene 2D Animation SOGTM Style HTML for TC002_L3_KB3_LU3...');
  if (!fs.existsSync(MASTER_VO_WAV)) {
    execFileSync('python3', [path.join(DIR, '_build_master_vo_and_env_kb3_lu3.py')], { stdio: 'inherit' });
  }
  execFileSync('node', [path.join(DIR, '_build_director_scenes_kb3_lu3.mjs')], { stdio: 'inherit' });
  execFileSync('node', [path.join(DIR, '_gen_broll_html_kb3_lu3.mjs')], { stdio: 'inherit' });
  reloadBlocksManifest();
  console.log(`  Loaded KB3_LU3 manifest: ${BLOCKS.length} blocks, TOTAL_DUR_SEC=${TOTAL_DUR_SEC.toFixed(3)}s (${TOTAL_FRAMES} frames)`);
}

function buildMasterAudio14Lufs() {
  buildEngineAndReload();
  console.log('[1B/5] Mixing Real Studio Foley (SFX_OneShots_Studio_SOGTM) + Outdoor Courtyard Ambience ONLY -> -14.0 LUFS...');

  const sampleRate = 48000;
  const totalSamples = Math.ceil((TOTAL_DUR_SEC + 0.5) * sampleRate);
  const sfxL = new Float32Array(totalSamples);
  const sfxR = new Float32Array(totalSamples);
  const ambL = new Float32Array(totalSamples);
  const ambR = new Float32Array(totalSamples);

  const dbToAmp = (db) => Math.pow(10, db / 20);
  const sampleCache = new Map();

  function loadStudioSample(relPath, opts = {}) {
    const semitones = opts.semitones || 0;
    const cacheKey = `${relPath}|${opts.ss || 0}|${opts.maxDur || 0}|${opts.hp || 75}|${opts.lp || 15500}|st${semitones}`;
    if (sampleCache.has(cacheKey)) return sampleCache.get(cacheKey);

    const fullPath = path.join(SFX_ROOT, relPath);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`Missing real SFX file in SFX_OneShots_Studio_SOGTM: ${fullPath}`);
    }

    const ratio = Math.pow(2, semitones / 12);
    const pitchFilter = semitones !== 0
      ? `asetrate=${Math.round(48000 * ratio)},aresample=48000:filter_size=64:phase_shift=10:cutoff=0.98,`
      : 'aresample=48000:filter_size=64:phase_shift=10:cutoff=0.98,';
    const args = ['-v', 'error'];
    if (opts.ss) args.push('-ss', String(opts.ss));
    if (opts.maxDur) args.push('-t', String(opts.maxDur));
    args.push(
      '-i', fullPath,
      '-af', `${pitchFilter}highpass=f=${opts.hp || 75},lowpass=f=${opts.lp || 15500}`,
      '-f', 'f32le', '-ac', '2', '-ar', String(sampleRate), '-'
    );

    const raw = execFileSync(FFMPEG, args, { maxBuffer: 64 * 1024 * 1024 });
    const nFrames = Math.floor(raw.length / 8);
    const L = new Float32Array(nFrames);
    const R = new Float32Array(nFrames);
    let maxAbs = 0;
    for (let i = 0; i < nFrames; i++) {
      const vl = raw.readFloatLE(i * 8);
      const vr = raw.readFloatLE(i * 8 + 4);
      L[i] = vl;
      R[i] = vr;
      const a = Math.max(Math.abs(vl), Math.abs(vr));
      if (a > maxAbs) maxAbs = a;
    }
    const norm = maxAbs > 1e-6 ? 1.0 / maxAbs : 1.0;
    const fadeIn = Math.min(Math.floor((opts.fadeInSec ?? 0.004) * sampleRate), Math.floor(nFrames / 6));
    const fadeOut = Math.min(Math.floor((opts.fadeOutSec ?? 0.018) * sampleRate), Math.floor(nFrames / 4));
    for (let i = 0; i < nFrames; i++) {
      let env = norm;
      if (fadeIn > 2 && i < fadeIn) env *= 0.5 - 0.5 * Math.cos((Math.PI * i) / fadeIn);
      if (fadeOut > 2 && nFrames - 1 - i < fadeOut) env *= 0.5 - 0.5 * Math.cos((Math.PI * (nFrames - 1 - i)) / fadeOut);
      L[i] *= env;
      R[i] *= env;
    }
    const obj = { L, R, nFrames };
    sampleCache.set(cacheKey, obj);
    return obj;
  }

  // 1. Contextual Outdoor Ambience ONLY on Outdoor Architectural Site/Courtyard Scenes (B01 1c, B11, B12 12b; ZERO indoor drone!)
  function placeSceneAmbience(blkCode, relPath, opts = {}) {
    const blk = BLOCKS.find((b) => b.code === blkCode);
    if (!blk) return;
    const localStart = opts.localStart ?? 0.0;
    const localDur = opts.localDur ?? blk.dur;
    const smp = loadStudioSample(relPath, {
      ss: opts.ss ?? 25,
      maxDur: Math.ceil(localDur + 2.0),
      hp: opts.hp ?? 120,
      lp: opts.lp ?? 4200,
      fadeInSec: 0.05,
      fadeOutSec: 0.05
    });
    const amp = dbToAmp(opts.peakDb ?? -29.5);
    const startIdx = Math.max(0, Math.floor((blk.vStart + localStart) * sampleRate));
    const lenSamples = Math.min(smp.nFrames, Math.floor(localDur * sampleRate));
    const fadeInSamples = Math.min(Math.floor((opts.fadeInSec ?? 0.90) * sampleRate), Math.floor(lenSamples / 3));
    const fadeOutSamples = Math.min(Math.floor((opts.fadeOutSec ?? 1.10) * sampleRate), Math.floor(lenSamples / 3));

    for (let i = 0; i < lenSamples && startIdx + i < totalSamples; i++) {
      let env = 1.0;
      if (fadeInSamples > 2 && i < fadeInSamples) env *= 0.5 - 0.5 * Math.cos((Math.PI * i) / fadeInSamples);
      if (fadeOutSamples > 2 && lenSamples - 1 - i < fadeOutSamples) env *= 0.5 - 0.5 * Math.cos((Math.PI * (lenSamples - 1 - i)) / fadeOutSamples);
      ambL[startIdx + i] += smp.L[i] * amp * env;
      ambR[startIdx + i] += smp.R[i] * amp * env;
    }
  }

  // 1. Continuous Room-Tone Glue (-34.5 dBFS indoor studio air + -29.5 dBFS outdoor courtyard ambience)
  for (const blkCode of ['B01', 'B02', 'B03', 'B04', 'B05', 'B06', 'B07', 'B08', 'B09', 'B10']) {
    placeSceneAmbience(blkCode, '00-TENET Inspired Free Giveaway/BG noise loop.wav', {
      ss: 0.5, localStart: 0.0, hp: 135, lp: 3400, peakDb: -34.5, fadeInSec: 0.70, fadeOutSec: 0.85
    });
  }
  placeSceneAmbience('B01', 'H360_s Sound Collection/Ambience/15 Welsh Hillside With Occasional Cr.mp3', { ss: 25, localStart: 8.7, localDur: 8.3, peakDb: -29.5 });
  placeSceneAmbience('B11', 'H360_s Sound Collection/Ambience/15 Welsh Hillside With Occasional Cr.mp3', { ss: 55, localStart: 0.0, localDur: 23.8, peakDb: -30.5 });
  placeSceneAmbience('B12', 'H360_s Sound Collection/Ambience/12 Woodland Atmosphere (Mixed Decidu.mp3', { ss: 195, localStart: 8.15, localDur: 8.4, peakDb: -29.0, fadeOutSec: 1.40 });

  // 2. Woven_SFX 6-Family Editorial (v3.1.0) & Physical Character Foley (ZERO pitch-shifted chimes, ZERO camera-zoom SFX!)
  const STUDIO_BANK = {
    // 6-Family Editorial Woven_SFX (Click, Tick, Swoosh, Camera Shutter, Flash, Typewriting)
    click_1:       () => loadStudioSample('Woven_SFX/mouse-click-1.wav',             { maxDur: 0.24, hp: 110 }),
    click_2:       () => loadStudioSample('Woven_SFX/mouse-click-2.wav',             { maxDur: 0.20, hp: 110 }),
    tick_1:        () => loadStudioSample('Woven_SFX/tick-sound.wav',                { maxDur: 0.22, hp: 120 }),
    tick_2:        () => loadStudioSample('50 SFX pack☠️/clock ticking.wav',         { ss: 0.05, maxDur: 0.22, hp: 120 }),
    swoosh_fast:   () => loadStudioSample('Woven_SFX/fast-whoosh.wav',               { maxDur: 0.34, hp: 115 }),
    swoosh_large:  () => loadStudioSample('Woven_SFX/swish-whoosh-large.wav',        { maxDur: 0.38, hp: 110 }),
    swoosh_deep:   () => loadStudioSample('Woven_SFX/deep-whoosh.wav',               { ss: 0.04, maxDur: 0.42, hp: 95 }),
    swoosh_wipe:   () => loadStudioSample('08_SFX_Split_Screen_Wipe.wav',            { maxDur: 0.28, hp: 140 }),
    shutter_1:     () => loadStudioSample('Woven_SFX/camera-shutter-1-shot.wav',     { maxDur: 0.26, hp: 115 }),
    shutter_rel:   () => loadStudioSample('Woven_SFX/camera-shutter-release.wav',    { maxDur: 0.30, hp: 115 }),
    shutter_ana:   () => loadStudioSample('Woven_SFX/camera-analog.wav',             { maxDur: 0.34, hp: 110 }),
    flash_bloom:   () => loadStudioSample('Woven_SFX/camera-flash.wav',              { ss: 0.235, maxDur: 0.42, hp: 105 }),
    typing_real_a: () => loadStudioSample('Woven_SFX/keyboard-typing-realistic.wav', { ss: 0.08, maxDur: 1.05, hp: 110 }),
    typing_real_b: () => loadStudioSample('Woven_SFX/keyboard-typing-realistic.wav', { ss: 1.35, maxDur: 1.10, hp: 110 }),
    typing_desk:   () => loadStudioSample('Woven_SFX/keyboard-typing.wav',           { ss: 0.15, maxDur: 0.95, hp: 110 }),

    // Physical Character & Architectural Prop Foley (Round-Robin >= 3 samples)
    pencil_draw_a: () => loadStudioSample('SFX Pack Mini/Paper Sketchbook Page Flip @adobebasics.wav', { ss: 0.04, maxDur: 0.48, hp: 120 }),
    pencil_draw_b: () => loadStudioSample('H360_s Sound Collection/Foley/H360_s Foley/Paper/paper 14.wav', { ss: 0.05, maxDur: 0.46, hp: 115 }),
    paper:         () => loadStudioSample('H360_s Sound Collection/Foley/H360_s Foley/Paper/paper 12.wav', { ss: 0.056, maxDur: 0.50, hp: 100 }),
    paper_b:       () => loadStudioSample('H360_s Sound Collection/Foley/H360_s Foley/Paper/paper 19.wav', { ss: 0.04, maxDur: 0.48, hp: 100 }),
    walk_a:        () => loadStudioSample('sfx/footsteps_walk.wav',                  { ss: 0.036, maxDur: 0.85, hp: 95 }),
    walk_b:        () => loadStudioSample('H360_s Sound Collection/Misc/Games/Among Us/Player/Footsteps/Wood/FootstepWood01.wav', { maxDur: 0.28, hp: 100 }),
    walk_c:        () => loadStudioSample('H360_s Sound Collection/Misc/Games/Among Us/Player/Footsteps/Wood/FootstepWood04.wav', { maxDur: 0.28, hp: 100 }),
    coins_weight:  () => loadStudioSample('Woven_SFX/several-coins.wav',             { maxDur: 0.42, hp: 120 }),
    lever_pull:    () => loadStudioSample('H360_s Sound Collection/Misc/Games/Among Us/Task Panels/panel_cafeteria_leverletgo.wav', { maxDur: 0.42, hp: 100 }),
    van_pass:      () => loadStudioSample('H360_s Sound Collection/Misc/Car/car passing 2.wav', { ss: 0.35, maxDur: 1.75, hp: 90, lp: 6400 }),
    pop_main:      () => loadStudioSample('01_SFX_Pop_Main_Card.wav',                { ss: 0.036, maxDur: 0.26 }),
    pop:           () => loadStudioSample('sfx/ui_pop_soft.wav',                     { maxDur: 0.16 }),
    sub_pop:       () => loadStudioSample('02_SFX_Pop_Sub_Item.wav',                 { ss: 0.036, maxDur: 0.22 }),
    thud:          () => loadStudioSample('sfx/muted_thud.wav',                      { maxDur: 0.28 }),
    step_1:        () => loadStudioSample('sfx/node_chime_1.wav',                    { maxDur: 0.42 }),
    step_2:        () => loadStudioSample('sfx/node_chime_2.wav',                    { maxDur: 0.42 }),
    step_3:        () => loadStudioSample('sfx/node_chime_3.wav',                    { maxDur: 0.42 }),
    step_4:        () => loadStudioSample('sfx/node_chime_4.wav',                    { maxDur: 0.42 }),
    step_5:        () => loadStudioSample('sfx/node_chime_5.wav',                    { maxDur: 0.42 }),
    step_6:        () => loadStudioSample('sfx/node_chime_6.wav',                    { maxDur: 0.42 }),
    lock:          () => loadStudioSample('H360_s Sound Collection/Misc/Locks/lock 1.wav', { ss: 0.212, maxDur: 0.38, hp: 110 }),
    stamp:         () => loadStudioSample('sfx/stamp_slam.wav',                      { maxDur: 0.26 }),
    close_ch:      () => loadStudioSample('sfx/closing_chime.wav',                   { maxDur: 1.70 })
  };

  function panGains(pan = 0.0) {
    const p = Math.max(-0.28, Math.min(0.28, pan));
    const angle = ((p + 1) * Math.PI) / 4;
    return [Math.cos(angle), Math.sin(angle)];
  }

  let placedEvents = 0;
  function placeSfx(key, atSec, peakDb = -16.2, pan = 0.0) {
    const loader = STUDIO_BANK[key];
    if (!loader) throw new Error(`Unknown STUDIO_BANK key: ${key}`);
    const smp = loader();
    const amp = dbToAmp(peakDb);
    const [gL, gR] = panGains(pan);
    const start = Math.floor(atSec * sampleRate);
    for (let i = 0; i < smp.nFrames && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const mono = 0.5 * (smp.L[i] + smp.R[i]);
      sfxL[start + i] += mono * amp * gL;
      sfxR[start + i] += mono * amp * gR;
    }
    placedEvents++;
  }

  // Exact 1:1 timestamp cues synced to B01..B12 visual reveals + Pre-Lap J-Cut (-0.16s) Round-Robin Swooshes!
  // Zero multi-step running loops (walk_a removed where characters only take 1 step)!
  const SCENE_SFX_EVENTS = {
    B01: [
      ['pencil_draw_a', 0.14, -17.0, -0.18], // Shot 1a: Raka finishing brush stroke on house canvas
      ['click_1',       1.02, -16.8, -0.06], // Shot 1a: "Desain Visual Selesai ✓" badge pops on canvas
      ['walk_b',        1.46, -18.8, -0.14], // Shot 1a: Left foot lands 1 single step backward (not running!)
      ['walk_c',        2.08, -20.0, -0.14], // Shot 1a: Right foot closes softly beside left foot (merapat)
      ['swoosh_wipe',   3.38, -17.8,  0.00], // Transition 1a -> 1b (90° Top-Down Walnut Drafting Table)
      ['paper',         3.78, -16.2, -0.16], // Shot 1b: Panel 1 (1. Desain Final Rumah) pops onto parchment
      ['pencil_draw_b', 6.38, -16.4,  0.04], // Shot 1b: Architect hand sketching blueprint floorplan grid
      ['click_1',       6.68, -16.2, -0.14], // Shot 1b: 1. Denah Ruang Detail ✓ pill + room dimensions
      ['lock',          7.25, -16.2,  0.00], // Shot 1b: 2. Ukuran 12m × 8m ✓ pill + dimension calipers
      ['paper_b',       7.42, -16.4,  0.16], // Shot 1b: Panel 3 (3. Rincian Anggaran / RAB) pops
      ['stamp',         7.72, -15.8,  0.16], // Shot 1b: TOTAL RAB Rp 385 Juta ✓ + Siap Dibangun Nyata ✓
      ['swoosh_fast',   8.92, -17.8,  0.00], // Transition 1b -> 1c (6 Langkah Roadmap Board)
      ['walk_b',        9.62, -19.2, -0.12], // Shot 1c: Single calm step-in by Raka & Nadia
      ['step_1',       10.53, -16.8, -0.18], // Step 01: Pernyataan 5 Unsur
      ['step_2',       10.95, -16.8, -0.11], // Step 02: Target Bersama
      ['step_3',       11.40, -16.8, -0.04], // Step 03: Timbang 5 Hal
      ['step_4',       11.85, -16.8,  0.04], // Step 04: Rencana Uji Coba
      ['step_5',       12.35, -16.8,  0.11], // Step 05: Rangkum 1 Halaman
      ['step_6',       12.86, -16.6,  0.18], // Step 06: Tinjau Berkala
      ['paper_b',      14.30, -16.4,  0.00], // Shot 1c: 6 Langkah Board morphs into 1-Page Master Charter
      ['shutter_1',    15.10, -16.0,  0.00]  // Shot 1c: "Dirangkum Utuh dalam Satu Halaman ✓" seal locks
    ],
    B02: [
      ['swoosh_large', -0.16, -17.6,  0.00], // Slide Tilt-Up transition into Act 2_Ext (Gedung Kantor Pusat NusaNet)
      ['swoosh_fast',   1.82, -17.6,  0.00], // Camera track-in through front glass window into Lobby Kantor NusaNet
      ['walk_b',        2.28, -19.0, -0.10], // Act 2a: Raka & Teknisi single calm step conversing in NusaNet Lobby
      ['click_1',       4.95, -16.2, -0.14], // Act 2a: Prioritas #1 (Alur Aktivasi) kiosk pops in lobby
      ['click_2',       5.25, -16.2,  0.14], // Act 2a: Prioritas #2 (Pelatihan Petugas) kiosk pops in lobby
      ['shutter_1',     5.63, -16.0, -0.14], // Act 2a: URUTAN PRIORITAS #1 ✓ badge
      ['shutter_rel',   6.80, -16.0,  0.14], // Act 2a: URUTAN PRIORITAS #2 ✓ badge
      ['lock',          8.37, -15.8,  0.00], // Act 2a: MENEMPATI URUTAN TERATAS ✓ banner
      ['swoosh_wipe',   9.48, -17.6, -0.12], // Transition Act 2a Lobby -> Act 2b Cross-Functional Boardroom
      ['click_1',      11.40, -16.0, -0.16], // Act 2b: 1. PENJUALAN ✓ card + track-in & rack focus on Sales
      ['tick_1',       12.18, -16.2,  0.00], // Act 2b: 2. OPERASI ✓ card + glide & rack focus on Operations
      ['click_2',      13.05, -16.0,  0.16], // Act 2b: 3. KEUANGAN ✓ card + glide & rack focus on Finance
      ['flash_bloom',  14.18, -16.0,  0.00]  // Act 2b: TIGA FUNGSI SELARAS • SIAP AJUKAN ANGGARAN ✓
    ],
    B03: [
      ['swoosh_deep',  -0.16, -17.8,  0.22], // Pre-Lap J-Cut transition (cameraTiltDownDesk)
      ['paper',         0.42, -16.4,  0.00], // Act 3a: 90° Top-down 5-Unsur worksheet pops onto table
      ['pencil_draw_a', 1.45, -16.6, -0.10], // Act 3a: Top-down architect hand pointing at worksheet
      ['step_1',        4.75, -16.4, -0.18], // Pillar 01: 1. Pihak (Pelanggan baru)
      ['step_2',        5.41, -16.4, -0.09], // Pillar 02: 2. Kebutuhan (Aktivasi cepat)
      ['step_3',        6.46, -16.4,  0.00], // Pillar 03: 3. Tujuan (Cegah batal)
      ['step_4',        7.41, -16.4,  0.09], // Pillar 04: 4. Waktu (2 Kuartal)
      ['step_5',        8.33, -16.2,  0.18], // Pillar 05: 5. Indikator (6 hari -> 3 hari)
      ['click_1',       9.37, -16.4, -0.12], // Act 3a: "Garis Dasar Saat Ini: 6 Hari Kerja" pill
      ['lock',         10.50, -16.2,  0.12], // Act 3a: "Target Perbaikan: 3 Hari Kerja ✓" pill
      ['swoosh_fast',  11.72, -17.6,  0.00], // Transition Act 3a -> Act 3b (6 Hari vs 3 Hari)
      ['thud',         12.15, -16.2, -0.14], // Act 3b: GARIS DASAR SAAT INI card pops
      ['tick_2',       12.52, -16.4, -0.14], // Act 3b: H1..H6 6 wait days + clock ticking
      ['click_2',      13.68, -16.4,  0.00], // Act 3b: DALAM WAKTU 2 KUARTAL -> bridge badge
      ['shutter_1',    14.22, -15.8,  0.14], // Act 3b: TARGET HASIL PERBAIKAN: 3 HARI KERJA ✓
      ['swoosh_wipe',  16.65, -17.6,  0.00], // Transition Act 3b -> Act 3c (Hindari Solusi Terselubung)
      ['thud',         17.09, -16.0, -0.14], // Act 3c: ✗ SOLUSI TERSELUBUNG (Beli Alat)
      ['flash_bloom',  18.61, -16.0,  0.14]  // Act 3c: ✓ TULIS SEBAGAI HASIL KINERJA
    ],
    B04: [
      ['swoosh_wipe',  -0.16, -17.8, -0.22], // Pre-Lap J-Cut transition (diagonalGlassSashWipe)
      ['step_1',        3.97, -16.2, -0.18], // Act 4a: Terrace 1 (1. Usulan Awal)
      ['step_2',        6.93, -16.2, -0.06], // Act 4a: Terrace 2 (2. Bahas Pelaksana)
      ['step_3',        8.24, -16.2,  0.06], // Act 4a: Terrace 3 (3. Fungsi Lain)
      ['step_4',       10.50, -16.0,  0.18], // Act 4a: Terrace 4 (4. Tinjau Atasan • Disepakati bersama ✓)
      ['paper_b',      12.22, -16.2,  0.00], // Act 4b: Catat Alasan & Bukti board pops
      ['click_1',      12.58, -16.2,  0.00], // Act 4b: Row 1 (Garis Dasar Saat Ini: 6 hari kerja)
      ['click_2',      13.16, -16.2,  0.00], // Act 4b: Row 2 (Bukti Uji Petugas Terlatih: -50% waktu tunggu)
      ['stamp',        13.79, -15.8,  0.00]  // Act 4b: Row 3 (Alasan Target 3 Hari: Realistis 2 kuartal ✓)
    ],
    B05: [
      ['swoosh_fast',  -0.16, -17.8,  0.22], // Pre-Lap J-Cut transition (cameraCraneUpAtrium)
      ['coins_weight',  3.59, -16.2, -0.18], // Act 5a: Weight 1 (1. Manfaat) drops onto left, tilting beam down-left
      ['tick_1',        4.29, -16.2, -0.09], // Act 5a: Weight 2 (2. Biaya & SDM) drops onto left-mid, dipping further left
      ['coins_weight',  6.72, -16.2,  0.00], // Act 5a: Weight 3 (3. Risiko) drops onto center
      ['tick_2',        6.95, -16.2,  0.09], // Act 5a: Weight 4 (4. Jangka & Etika) drops onto right-mid
      ['coins_weight',  9.79, -16.0,  0.18], // Act 5a: Weight 5 (5. Batas Wewenang) balances scale to 0.0°
      ['click_1',      11.46, -16.2,  0.00], // Act 5a: Evidence Lock Console Card pops at top of scale
      ['typing_desk',  11.58, -16.8, -0.04], // Act 5a: Typewriting motion text "MANFAAT DIKUNCI ANGKA TERUJI"
      ['lock',         12.28, -15.8,  0.10], // Act 5a: "SESUAI BUKTI ✓" badge locks
      ['swoosh_wipe',  15.66, -17.6,  0.00], // Transition Act 5a -> Act 5b (Survei Global 39% AI)
      ['thud',         16.00, -16.2, -0.14], // Act 5b: KLAIM EFORIA AI TINGGI box pops
      ['click_1',      16.35, -16.2,  0.14], // Act 5b: DAMPAK NYATA LABA OPERASIONAL tank pops
      ['typing_real_a',17.59, -16.8,  0.14], // Act 5b: 0% -> 39% telemetry counter roll
      ['shutter_ana',  19.04, -16.0,  0.14], // Act 5b: 39% level locks
      ['swoosh_fast',  23.20, -17.6,  0.00], // Transition Act 5b -> Act 5c (Biaya Tersembunyi)
      ['click_2',      23.76, -16.2, -0.14], // Act 5c: BIAYA TERLIHAT LANGSUNG card pops
      ['thud',         24.33, -15.8,  0.12]  // Act 5c: BIAYA TERSEMBUNYI (Waktu Pimpinan Membimbing) pops
    ],
    B06: [
      ['swoosh_large', -0.16, -17.8, -0.22], // Pre-Lap J-Cut transition (signalConduitWipeRight)
      ['paper',         1.05, -16.4,  0.00], // Act 6a: 2-City Trial Map Table pops
      ['step_1',        3.57, -16.6, -0.16], // Chip 1: 1. Cakupan: 2 Kota
      ['step_2',        4.43, -16.6, -0.06], // Chip 2: 2. Pembanding: 6 Mgg
      ['step_3',        5.14, -16.6,  0.06], // Chip 3: 3. Ukuran: Waktu & Skor
      ['step_4',        5.95, -16.6,  0.16], // Chip 4: 4. Syarat: ≤ 4 Hari
      ['click_1',       8.20, -16.2, -0.14], // Act 6a: KOTA UJI A • PUSAT NIAGA pin pops
      ['click_2',       8.45, -16.2,  0.14], // Act 6a: KOTA UJI B • AREA HUNIAN pin pops
      ['tick_1',        8.88, -16.2,  0.00], // Act 6a: Uji Coba: 6 Minggu pill + fiber link trace
      ['shutter_1',    10.18, -16.0, -0.14], // Act 6a: Pembanding 6 Minggu Lalu: 6 Hari Kerja (Kota A & B)
      ['shutter_rel',  12.88, -16.0, -0.14], // Act 6a: Aktivasi: 3,4 Hari ✓ & 3,7 Hari ✓
      ['click_1',      13.98, -16.2,  0.14], // Act 6a: Kepuasan: 83 ✓ & 81 ✓
      ['lock',         15.42, -15.8,  0.00], // Act 6a: SYARAT LANJUT UJI COBA: Aktivasi ≤ 4 Hari Kerja ✓
      ['stamp',        18.88, -16.2,  0.00], // Act 6a: AMBANG DIKUNCI SEBELUM UJI COBA DIMULAI 🔒
      ['swoosh_wipe',  21.56, -17.6,  0.00], // Transition Act 6a -> Act 6b (Gedung 2 Lantai 4 Pemangku Kepentingan)
      ['click_1',      23.45, -16.4,  0.00], // Act 6b: PENGARUH × MINAT center matrix hub
      ['click_2',      25.48, -16.2, -0.14], // Act 6b: Room 1 (Atasan Langsung • Sejak Awal)
      ['tick_2',       27.02, -16.2,  0.14], // Act 6b: Room 2 (Pengadaan & Operasi • Berkala)
      ['shutter_1',    29.45, -16.2, -0.14], // Act 6b: Room 3 (Petugas Lapangan • Didengar Masukan)
      ['flash_bloom',  31.76, -16.0,  0.14]  // Act 6b: Room 4 (Fungsi Keuangan • Ringkasan Padat)
    ],
    B07: [
      ['swoosh_deep',  -0.16, -17.8,  0.22], // Pre-Lap J-Cut transition (compassIrisExpand)
      ['paper',         0.38, -16.2,  0.00], // Top-Down Architect Desk 1-Page Master Blueprint unrolls
      ['step_1',        2.15, -16.6, -0.18], // Section 01: Tren & Alasan
      ['step_2',        3.85, -16.6, -0.06], // Section 02: Kesenjangan
      ['step_3',        5.45, -16.6,  0.06], // Section 03: Kebutuhan
      ['step_4',        7.10, -16.6,  0.18], // Section 04: Indikator & Target
      ['step_5',        8.75, -16.6, -0.18], // Section 05: Uji Coba
      ['step_6',       10.40, -16.6, -0.06], // Section 06: Risiko & Pihak
      ['shutter_1',    12.05, -16.2,  0.06], // Section 07: Keputusan Sendiri
      ['flash_bloom',  13.65, -16.0,  0.18]  // Section 08: Persetujuan Atasan
    ],
    B08: [
      ['swoosh_wipe',  -0.16, -17.8, -0.22], // Pre-Lap J-Cut transition (harborLockGateWipeLeft)
      ['click_1',       0.72, -16.6, -0.16], // Act 8a: RUANG TIM • PUTUSKAN SENDIRI ✓ header
      ['click_2',       1.31, -16.2, -0.16], // Act 8a: 1. Urutan Materi Pelatihan ✓
      ['shutter_rel',   2.55, -16.2, -0.16], // Act 8a: 2. Jadwal Pelaksanaan Uji Coba ✓
      ['stamp',         3.74, -16.0, -0.16], // Act 8a: WEWENANG PENUH TIM ✓ stamp
      ['tick_1',        4.95, -16.4,  0.16], // Act 8a: RUANG PIMPINAN • PERLU PERSETUJUAN header
      ['paper_b',       5.56, -16.2,  0.16], // Act 8a: 1. Anggaran Asisten Virtual
      ['click_1',       7.45, -16.2,  0.16], // Act 8a: 2. Tambahan Jam Pelatihan
      ['lock',          7.75, -16.0,  0.16], // Act 8a: AJUKAN PERSETUJUAN ATASAN ✓ stamp
      ['paper',        10.22, -16.4,  0.00], // Act 8b: Close-Up Vellum Document & Opening Decision Box
      ['click_2',      10.55, -16.4,  0.00], // Act 8b: BARIS PEMBUKA HALAMAN box & brass loupe
      ['typing_real_a',10.85, -16.0, -0.04], // Act 8b: Typewriting Line 1 ("Mohon persetujuan 7 jam pelatihan...")
      ['typing_desk',  11.68, -16.2,  0.04], // Act 8b: Typewriting Line 2 ("2 kota (6 minggu) guna memangkas...")
      ['shutter_ana',  12.50, -15.8,  0.00], // Act 8b: "Kalimat Lengkap • Siap Diputuskan ✓" + INTI AWAL seal
      ['thud',         12.82, -16.4,  0.00]  // Act 8b: "✗ Hindari potongan kata kabur" note
    ],
    B09: [
      ['swoosh_fast',  -0.16, -17.8,  0.22], // Pre-Lap J-Cut transition (authorityGoldSplit)
      ['tick_1',        0.85, -16.4,  0.00], // Act 9a: Center stopwatch coreDial pops
      ['click_1',       2.88, -16.0, -0.16], // Act 9a: MINGGUAN / 2 MINGGUAN card + camera focus
      ['tick_2',        6.30, -16.0,  0.16], // Act 9a: KUARTALAN card + camera focus
      ['click_2',      10.18, -15.8,  0.00], // Act 9a: TAHUNAN • EVALUASI PENUH card + camera focus
      ['paper',        12.35, -16.4,  0.00], // Act 9a: Unified RANGKAIAN KEPUTUSAN console chassis pops
      ['step_1',       12.68, -16.4, -0.14], // Act 9a: 1. LANJUTKAN ↗
      ['step_2',       13.30, -16.4,  0.00], // Act 9a: 2. UBAH HALUAN ⇄
      ['step_3',       14.00, -16.2,  0.14], // Act 9a: 3. HENTIKAN ■
      ['swoosh_wipe',  15.05, -17.6,  0.00], // Transition Act 9a -> Act 9b (3-Period Drop Monitor & Override Lever)
      ['click_1',      15.45, -16.4, -0.08], // Act 9b: 3-Period Drop Monitor & TUAS PEMICU pedestal pop
      ['tick_2',       17.45, -16.4, -0.14], // Act 9b: Node 0 (Awal)
      ['click_1',      18.00, -16.4, -0.06], // Act 9b: Node 1 (Turun 1 ↘)
      ['thud',         18.50, -16.4,  0.04], // Act 9b: Node 2 (Turun 2 ↘)
      ['click_2',      18.95, -16.2,  0.12], // Act 9b: Node 3 (Turun 3 !)
      ['walk_b',       19.05, -18.8,  0.16], // Act 9b: Raka takes 1 step to grip the lever handle
      ['lever_pull',   19.42, -15.4,  0.16], // Act 9b: Raka's hand physically pulls the lever knob (+30° -> -14°)
      ['flash_bloom',  20.15, -15.8,  0.00]  // Act 9b: PEMICU AKTIF • KOREKSI SAAT ITU JUGA ✓ banner + recovery curve
    ],
    B10: [
      ['swoosh_large', -0.16, -17.8, -0.22], // Pre-Lap J-Cut transition (cameraWhipTrackRight)
      ['van_pass',      0.20, -16.6, -0.18], // Act 10a: NusaNet fiber service van drives up to GARIS MULAI
      ['click_1',       0.85, -16.4,  0.16], // Act 10a: KONSOL GERBANG (KUNCI AMBANG ≤ 4 HARI 🔒) pops
      ['click_2',       1.25, -16.2,  0.04], // Act 10a: PAPAN GERBANG UJI COBA gantry board pops
      ['lock',          2.65, -15.6,  0.00], // Act 10a: Barrier gate boom arm locks + TAHAN: KUNCI SYARAT + shield seal
      ['stamp',         3.95, -16.0,  0.04], // Act 10a: SYARAT TERKUNCI • GERBANG SIAP DIBUKA ✓
      ['swoosh_wipe',   5.35, -17.6,  0.00], // Transition Act 10a -> Act 10b (3 Disiplin Lakukan)
      ['shutter_1',     5.85, -16.0, -0.16], // Act 10b: Disiplin #01 (1. Kebutuhan = Hasil • Router Wi-Fi 6H->3H)
      ['typing_real_b', 6.55, -16.8, -0.16], // Act 10b: Raka typing/recording KPI 6H -> 3H at workstation
      ['shutter_rel',   8.85, -16.0,  0.00], // Act 10b: Disiplin #02 (2. Target Bersama Pelaksana • Rembuk Tim Teknis)
      ['lock',         11.10, -16.0,  0.16], // Act 10b: Disiplin #03 (3. Pisahkan Keputusan • 2 Jalur Wewenang)
      ['swoosh_fast',  14.35, -17.6,  0.00], // Transition Act 10b -> Act 10c (3 Jebakan Hindari)
      ['thud',         14.85, -16.2, -0.16], // Act 10c: Jebakan #01 (Target Dipatok Sepihak ✗)
      ['click_1',      16.62, -16.2,  0.00], // Act 10c: Jebakan #02 (Manfaat Melampaui Bukti ✗)
      ['thud',         19.10, -16.2,  0.16]  // Act 10c: Jebakan #03 (Ubah Standar Usai Hasil ✗)
    ],
    B11: [
      ['swoosh_deep',  -0.16, -17.8,  0.22], // Pre-Lap J-Cut transition (cameraCraneDownCommand)
      ['paper',         0.65, -16.4,  0.00], // Page 1 (Kendala #01..#03) problem vignettes reveal
      ['thud',          1.78, -16.6, -0.16], ['click_1',      4.19, -16.0, -0.16], // #01: Proposal Beli Alat -> Hasil Kinerja ✓
      ['tick_1',        5.88, -16.4,  0.00], ['shutter_1',    6.55, -16.0,  0.00], // #02: Instruksi Tanpa Dialog -> Rembuk Tim ✓
      ['thud',          8.32, -16.6,  0.16], ['shutter_rel',  9.94, -16.0,  0.16], // #03: Tarik-Menarik Divisi -> Meja 3 Fungsi ✓
      ['swoosh_wipe',  10.90, -17.4,  0.00], // Smooth slide transition Page 1 -> Page 2 (Kendala #04..#06)
      ['thud',         11.90, -16.6, -0.16], ['click_2',     13.31, -16.0, -0.16], // #04: Klaim Tanpa Bukti -> Data Teruji Pilot ✓
      ['tick_2',       15.41, -16.4,  0.00], ['shutter_ana', 17.28, -16.0,  0.00], // #05: 1 Area Mudah -> 2 Area Uji Beragam ✓
      ['paper_b',      19.46, -16.4,  0.16], ['flash_bloom', 20.79, -15.8,  0.16]  // #06: Laporan 25 Hal -> 1 Hal Inti + Lampiran ✓
    ],
    B12: [
      ['swoosh_fast',  -0.16, -17.8, -0.22], // Pre-Lap J-Cut transition (parchmentChartDive)
      ['step_1',        0.64, -16.8, -0.16], // Layer 1: 1. Tulis Sebagai Hasil (Pondasi Sasaran)
      ['step_2',        1.95, -16.8,  0.16], // Layer 2: 2. Sepakati Target (Tiang & Lantai)
      ['step_3',        2.86, -16.8, -0.16], // Layer 3: 3. Timbang dengan Jujur (Dinding & Jendela)
      ['step_4',        4.32, -16.8,  0.16], // Layer 4: 4. Uji Terkendali (Pintu & Teras)
      ['step_5',        5.03, -16.8, -0.16], // Layer 5: 5. Rangkum 1 Halaman (Lantai Atas)
      ['step_6',        5.88, -16.6,  0.16], // Layer 6: 6. Tinjau Berkala (Atap Pelindung)
      ['flash_bloom',   6.08, -16.0,  0.00], // Act 12a: RUMAH KINERJA TERBANGUN UTUH ✓ crown badge
      ['paper',         8.14, -17.8, -0.10], // Act 12b: Gentle cross-dissolve into Medium Shot Tukang Bakso
      ['click_1',       8.65, -18.0, -0.08], // Act 12b: Tukang Bakso places warm bowl on counter for customer
      ['walk_b',       10.25, -19.8, -0.06], // Act 12b: Subtle slow promenade step as waving team strolls forward
      ['walk_c',       11.05, -20.2,  0.06], // Act 12b: Second subtle slow promenade step
      ['swoosh_fast',  11.38, -17.4,  0.00], // Act 12b: "Sampai Jumpa!" capsule rises from behind house roofs (slide-wipe)
      ['close_ch',     11.58, -15.8,  0.00]  // Act 12b: Warm closing chime synced 1:1 with "Sampai jumpa!" VO & text reveal!
    ]
  };

  for (const blk of BLOCKS) {
    const evs = SCENE_SFX_EVENTS[blk.code] || [];
    for (const [key, lt, db, pan] of evs) {
      if (lt < blk.dur - 0.06) {
        placeSfx(key, blk.vStart + lt, db, pan);
      }
    }
  }
  console.log(`  Placed ${placedEvents} tactile Studio SOGTM foley & musical stepper cues across 12 blocks.`);

  function writeStereoWav(filePath, chL, chR) {
    const dataBytes = totalSamples * 4;
    const wavBuf = Buffer.alloc(44 + dataBytes);
    wavBuf.write('RIFF', 0);
    wavBuf.writeUInt32LE(36 + dataBytes, 4);
    wavBuf.write('WAVEfmt ', 8);
    wavBuf.writeUInt32LE(16, 16);
    wavBuf.writeUInt16LE(1, 20);
    wavBuf.writeUInt16LE(2, 22);
    wavBuf.writeUInt32LE(sampleRate, 24);
    wavBuf.writeUInt32LE(sampleRate * 4, 28);
    wavBuf.writeUInt16LE(4, 32);
    wavBuf.writeUInt16LE(16, 34);
    wavBuf.write('data', 36);
    wavBuf.writeUInt32LE(dataBytes, 40);
    for (let i = 0; i < totalSamples; i++) {
      const l = Math.max(-0.98, Math.min(0.98, chL[i]));
      const r = Math.max(-0.98, Math.min(0.98, chR[i]));
      wavBuf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
      wavBuf.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
    }
    fs.writeFileSync(filePath, wavBuf);
  }

  const sfxWavPath = path.join(DIR, '_sfx_stereo_raw_kb3_lu3.wav');
  const ambWavPath = path.join(DIR, '_amb_stereo_raw_kb3_lu3.wav');
  writeStereoWav(sfxWavPath, sfxL, sfxR);
  writeStereoWav(ambWavPath, ambL, ambR);

  const preMasterWav = path.join(DIR, '_pre_master_mix_kb3_lu3.wav');
  const filterComplex = [
    '[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=3[vo_main][vo_sc_sfx][vo_sc_amb]',
    '[1:a]aformat=sample_rates=48000:channel_layouts=stereo,equalizer=f=620:width_type=q:width=1.15:g=-3.2,equalizer=f=2150:width_type=q:width=1.35:g=-2.0,highshelf=f=6500:g=1.2[sfx_eq]',
    '[sfx_eq][vo_sc_sfx]sidechaincompress=threshold=0.072:ratio=2.20:attack=12:release=170:makeup=1.15[sfx_ducked]',
    '[2:a]aformat=sample_rates=48000:channel_layouts=stereo[amb_in]',
    '[amb_in][vo_sc_amb]sidechaincompress=threshold=0.055:ratio=2.8:attack=24:release=320:makeup=1.0[amb_ducked]',
    '[vo_main][sfx_ducked][amb_ducked]amix=inputs=3:duration=first:dropout_transition=0:normalize=0:weights=1.0 1.0 1.0[pre_master]'
  ].join(';');

  execFileSync(FFMPEG, [
    '-y',
    '-i', MASTER_VO_WAV,
    '-i', sfxWavPath,
    '-i', ambWavPath,
    '-filter_complex', filterComplex,
    '-map', '[pre_master]',
    '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le',
    preMasterWav
  ], { stdio: 'ignore' });

  const pass1 = spawnSync(FFMPEG, [
    '-hide_banner', '-i', preMasterWav,
    '-af', 'loudnorm=I=-14.0:TP=-1.0:LRA=11:print_format=json',
    '-f', 'null', '-'
  ], { encoding: 'utf8' });

  const jsonMatch = (pass1.stderr || '').match(/\{[\s\S]*"input_i"[\s\S]*\}/);
  let loudStats = null;
  if (jsonMatch) {
    try { loudStats = JSON.parse(jsonMatch[0]); } catch {}
  }

  const loudFilter = loudStats
    ? `loudnorm=I=-14.0:TP=-1.0:LRA=11:measured_I=${loudStats.input_i}:measured_TP=${loudStats.input_tp}:measured_LRA=${loudStats.input_lra}:measured_thresh=${loudStats.input_thresh}:offset=${loudStats.target_offset}:linear=true:print_format=summary,aresample=48000:filter_size=64:phase_shift=10:cutoff=0.98`
    : 'loudnorm=I=-14.0:TP=-1.0:LRA=11,aresample=48000:filter_size=64:phase_shift=10:cutoff=0.98';

  execFileSync(FFMPEG, [
    '-y', '-i', preMasterWav, '-af', loudFilter,
    '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', MASTER_AUDIO_WAV
  ], { stdio: 'ignore' });

  const ebu = spawnSync(FFMPEG, [
    '-hide_banner', '-i', MASTER_AUDIO_WAV, '-af', 'ebur128=peak=true', '-f', 'null', '-'
  ], { encoding: 'utf8' });
  console.log('Master Audio EBU R128 Verification:\n' + (ebu.stderr || '').split('\n').slice(-20).join('\n'));

  for (const tmpWav of [sfxWavPath, ambWavPath, preMasterWav]) {
    try { fs.unlinkSync(tmpWav); } catch {}
  }
}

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
            const timer = setTimeout(() => {
              pending.delete(id);
              rej(new Error(`CDP timeout on ${method}`));
            }, timeoutMs);
            pending.set(id, {
              res: (v) => { clearTimeout(timer); res(v); },
              rej: (e) => { clearTimeout(timer); rej(e); }
            });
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

async function launchWorkerChrome(workerIdx, url) {
  for (let retry = 0; retry < 5; retry++) {
    const userDataDir = path.join(DIR, `.chrome_kb3_lu3_w${workerIdx}`);
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    fs.mkdirSync(userDataDir, { recursive: true });

    let chrome = null;
    try {
      chrome = spawn(CHROME_PATH, [
        '--headless=new', '--no-sandbox', '--disable-dev-shm-usage',
        '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows',
        '--disable-renderer-backgrounding', '--disable-ipc-flooding-protection',
        '--enable-gpu-rasterization', '--enable-zero-copy', '--ignore-gpu-blocklist',
        '--hide-scrollbars', '--mute-audio', '--allow-file-access-from-files',
        '--window-size=1920,1080', `--user-data-dir=${userDataDir}`, '--remote-debugging-port=0', url
      ], { stdio: ['ignore', 'pipe', 'pipe'] });

      const browserWsUrl = await new Promise((resolve, reject) => {
        let stderr = '';
        const timer = setTimeout(() => reject(new Error('Timeout waiting for Chrome WS')), 30000);
        chrome.stderr.on('data', (chunk) => {
          stderr += chunk.toString();
          const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
          if (match) { clearTimeout(timer); resolve(match[1]); }
        });
        chrome.on('exit', (code) => { clearTimeout(timer); reject(new Error(`Chrome exited early ${code}`)); });
      });

      const httpBase = browserWsUrl.replace(/^ws:\/\//, 'http://').split('/devtools/')[0];
      let pageTarget = null;
      for (let attempt = 0; attempt < 35; attempt++) {
        const targets = await fetch(`${httpBase}/json/list`).then((r) => r.json()).catch(() => []);
        pageTarget = targets.find((t) => t.type === 'page');
        if (pageTarget) break;
        await new Promise((r) => setTimeout(r, 150));
      }
      if (!pageTarget) throw new Error('No page target found');

      const client = await createCdpClient(pageTarget.webSocketDebuggerUrl);
      await client.send('Page.enable');
      await client.send('Runtime.enable');
      await client.send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
      await new Promise((r) => setTimeout(r, 650));
      await client.send('Runtime.evaluate', { expression: `document.fonts.ready.then(() => true)`, awaitPromise: true });

      return {
        chrome, client,
        cleanup() {
          client.close();
          try { chrome.kill('SIGKILL'); } catch {}
          try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
        }
      };
    } catch (err) {
      if (chrome) { try { chrome.kill('SIGKILL'); } catch {} }
      if (retry === 4) throw err;
      await new Promise((r) => setTimeout(r, 600 * (retry + 1)));
    }
  }
}

const onlyBlocksArg = process.argv.find((a) => a.startsWith('--only-blocks='));
const ONLY_BLOCKS_SET = onlyBlocksArg
  ? new Set(onlyBlocksArg.split('=')[1].split(',').map((s) => s.trim()).filter(Boolean))
  : null;

async function renderAllBrollFrames() {
  const brollOpaqueUrl = `file://${encodeURI(path.join(DIR, 'broll_engine.html'))}?clean=1`;
  const opaqueJobs = [];
  const forceAll = process.argv.includes('--force-frames');

  for (const blk of BLOCKS) {
    const numFrames = blk.frames;
    const blkDir = path.join(FRAMES_ROOT, `blk_${String(blk.idx).padStart(2, '0')}_${blk.code}`);
    const forceThisBlock = forceAll || (ONLY_BLOCKS_SET && ONLY_BLOCKS_SET.has(blk.code));
    if (forceThisBlock) {
      try { fs.rmSync(blkDir, { recursive: true, force: true }); } catch {}
    }
    fs.mkdirSync(blkDir, { recursive: true });
    blk.blkDir = blkDir;
    blk.numFrames = numFrames;

    for (let f = 0; f < numFrames; f++) {
      const outFile = path.join(blkDir, `f_${String(f).padStart(5, '0')}.jpg`);
      if (!forceThisBlock && fs.existsSync(outFile) && fs.statSync(outFile).size > 2000) continue;
      const localT = f / FPS;
      const engineT = (blk.slotIdx * SLOT_STRIDE + localT).toFixed(4);
      opaqueJobs.push({ engineT, slotIdx: blk.slotIdx, outFile });
    }
  }

  if (opaqueJobs.length === 0) return;
  console.log(`[2/5] Rendering ${opaqueJobs.length} 1080p 2D Animation SOGTM Style JPEG frames across ${WORKERS} Chrome GPU workers...`);
  let qIdx = 0;
  let done = 0;
  const t0 = Date.now();
  const workers = Array.from({ length: Math.min(WORKERS, opaqueJobs.length) }, (_, w) => (async () => {
    let sess = await launchWorkerChrome(w, brollOpaqueUrl);
    while (qIdx < opaqueJobs.length) {
      const job = opaqueJobs[qIdx++];
      for (let att = 0; att < 4; att++) {
        try {
          await sess.client.send('Runtime.evaluate', {
            expression: `window.OPENER.seekFrame(${job.engineT}, ${job.slotIdx})`,
            awaitPromise: true
          });
          const shot = await sess.client.send('Page.captureScreenshot', {
            format: 'jpeg', quality: 92, omitBackground: false, optimizeForSpeed: true
          });
          fs.writeFileSync(job.outFile, Buffer.from(shot.data, 'base64'));
          done++;
          if (done % 500 === 0 || done === opaqueJobs.length) {
            const sec = ((Date.now() - t0) / 1000).toFixed(1);
            console.log(`  [KB3_LU3 Render] ${done}/${opaqueJobs.length} frames (${((done / opaqueJobs.length) * 100).toFixed(1)}%) in ${sec}s`);
          }
          break;
        } catch (e) {
          sess.cleanup();
          if (att === 3) throw e;
          await new Promise((r) => setTimeout(r, 400 * (att + 1)));
          sess = await launchWorkerChrome(w, brollOpaqueUrl);
        }
      }
    }
    sess.cleanup();
  })());
  await Promise.all(workers);
}

function encodeAllBlockSegments() {
  console.log('[3/5] Encoding 12 block segments at 30 FPS (1920x1080)...');
  const segmentFiles = [];

  for (const blk of BLOCKS) {
    const outSeg = path.join(BLOCKS_OUT_DIR, `seg_${String(blk.idx).padStart(2, '0')}_${blk.code}.mp4`);
    const forceThisSeg = process.argv.includes('--force-blocks') || (ONLY_BLOCKS_SET && ONLY_BLOCKS_SET.has(blk.code));
    if (!forceThisSeg && fs.existsSync(outSeg) && fs.statSync(outSeg).size > 5000) {
      segmentFiles.push(outSeg);
      continue;
    }

    execFileSync(FFMPEG, [
      '-y', '-framerate', String(FPS),
      '-i', path.join(blk.blkDir, 'f_%05d.jpg'),
      '-frames:v', String(blk.numFrames),
      '-c:v', 'libx264', '-preset', 'fast', '-crf', '16', '-pix_fmt', 'yuv420p', '-an',
      outSeg
    ], { stdio: 'ignore' });
    segmentFiles.push(outSeg);
    console.log(`  Encoded Block ${String(blk.idx).padStart(2, '0')}/12 (${blk.code} · ${blk.numFrames}f / ${blk.dur.toFixed(2)}s)`);
  }

  return segmentFiles;
}

function stitchAndVerifyFinalVideo(segFiles) {
  const concatListPath = path.join(DIR, 'concat_kb3_lu3_12blocks.txt');
  fs.writeFileSync(
    concatListPath,
    segFiles.map((f) => `file '${f.replace(/'/g, "'\\''")}'`).join('\n'),
    'utf8'
  );

  console.log('[4/5] Stitching 12 blocks + Master Audio (-14.0 LUFS) into 1080p Full Animasi MP4...');
  execFileSync(FFMPEG, [
    '-y', '-f', 'concat', '-safe', '0',
    '-i', concatListPath, '-i', MASTER_AUDIO_WAV,
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '18',
    '-x264-params', 'aq-mode=3:aq-strength=1.05',
    '-pix_fmt', 'yuv420p',
    '-af', 'alimiter=limit=0.84:attack=3:release=40:level=false',
    '-c:a', 'aac', '-b:a', '192k',
    '-shortest', '-movflags', '+faststart',
    OUT_1080P_MP4
  ], { stdio: 'inherit' });

  fs.copyFileSync(OUT_1080P_MP4, path.join(DIR, 'TC-002 - Level 3 - KB 3 - LU 3 - Merancang Kebutuhan Perbaikan yang Terukur.mp4'));
  fs.copyFileSync(OUT_1080P_MP4, path.join(DIR, 'TC002_L3_KB3_LU3_Final.mp4'));
  fs.copyFileSync(OUT_1080P_MP4, path.join(DIR, '..', 'Video_Final_TC002_L3_KB3_LU3_1080p.mp4'));
  fs.copyFileSync(OUT_1080P_MP4, OUT_EXT_MP4);
  fs.copyFileSync(OUT_1080P_MP4, OUT_EXT_SHORT_MP4);
  fs.copyFileSync(OUT_1080P_MP4, ART_FINAL_MP4);
  try {
    if (fs.existsSync(ART_DIR_LEGACY)) {
      fs.copyFileSync(OUT_1080P_MP4, path.join(ART_DIR_LEGACY, 'TC002_L3_KB3_LU3_Final.mp4'));
    }
  } catch {}

  const ebuFinal = spawnSync(FFMPEG, [
    '-hide_banner', '-i', OUT_1080P_MP4, '-af', 'ebur128=peak=true', '-f', 'null', '-'
  ], { encoding: 'utf8' });
  console.log('FINAL KB3_LU3 MP4 EBU R128 LOUDNESS SUMMARY:\n' + (ebuFinal.stderr || '').split('\n').slice(-20).join('\n'));

  const blkDet = spawnSync(FFMPEG, [
    '-hide_banner', '-i', OUT_1080P_MP4, '-vf', 'blackdetect=d=0.05:pix_th=0.08', '-an', '-f', 'null', '-'
  ], { encoding: 'utf8' });
  const blkLines = (blkDet.stderr || '').split('\n').filter((l) => l.includes('black_start'));
  console.log(`FINAL KB3_LU3 BLACKDETECT COUNT: ${blkLines.length}`);
}

function exportStoryboardSheetAndPreviews() {
  console.log('[5/5] Exporting Storyboard Master Sheet & 12 Block Previews for KB3_LU3...');
  const localPrevDir = path.join(DIR, 'Storyboard_Preview');
  fs.mkdirSync(localPrevDir, { recursive: true });

  // Explicit post-reveal timestamps so every Storyboard Preview shows all cards/tiles/rooms 100% illuminated & resolved!
  const PREVIEW_LT_OVERRIDES = {
    B01: 8.25,
    B02: 14.80,
    B03: 15.85,
    B04: 14.20,
    B05: 20.60,
    B06: 33.00,
    B07: 14.80,
    B08: 13.60,
    B09: 21.15,
    B10: 12.80,
    B11: 21.80,
    B12: 14.80
  };

  // Also export dedicated highlight stills to ART_DIR & localPrevDir for Walkthrough Section 3
  const HIGHLIGHT_EXPORTS = [
    { code: 'B01', lt: 0.60,  name: 'KB3_LU3_v10_B01_Act1a_DrawingCanvas.jpg' },
    { code: 'B01', lt: 2.80,  name: 'KB3_LU3_v10_B01_Act1a_StudioBackView.jpg' },
    { code: 'B01', lt: 8.25,  name: 'KB3_LU3_v10_B01_Act1b_TopDownDrafting.jpg' },
    { code: 'B01', lt: 13.60, name: 'KB3_LU3_v10_B01_Act1c_SixStepsBoard.jpg' },
    { code: 'B01', lt: 15.80, name: 'KB3_LU3_v10_B01_Act1c_OnePageMorph.jpg' },
    { code: 'B05', lt: 12.80, name: 'KB3_LU3_v10_B05_Act5a_FiveWeightsScale.jpg' },
    { code: 'B06', lt: 17.50, name: 'KB3_LU3_v10_B06_Act6a_TwoCityMap.jpg' },
    { code: 'B12', lt: 6.65,  name: 'KB3_LU3_v10_B12_Act12a_PerformanceHome.jpg' },
    { code: 'B12', lt: 9.20,  name: 'KB3_LU3_v10_B12_Act12b_BaksoMediumShot.jpg' },
    { code: 'B12', lt: 11.65, name: 'KB3_LU3_v10_B12_Act12b_SampaiJumpaSlideWipe.jpg' }
  ];
  for (const h of HIGHLIGHT_EXPORTS) {
    const blk = BLOCKS.find((b) => b.code === h.code);
    if (!blk) continue;
    const fIdx = Math.min(blk.frames - 1, Math.max(0, Math.round(h.lt * FPS)));
    const srcFrame = path.join(FRAMES_ROOT, `blk_${String(blk.idx).padStart(2, '0')}_${blk.code}`, `f_${String(fIdx).padStart(5, '0')}.jpg`);
    if (fs.existsSync(srcFrame)) {
      fs.copyFileSync(srcFrame, path.join(ART_DIR, h.name));
      fs.copyFileSync(srcFrame, path.join(localPrevDir, h.name));
      fs.copyFileSync(srcFrame, path.join(DIR, h.name));
    }
  }

  const chosenBlockStills = [];
  for (const blk of BLOCKS) {
    const subs = blk.sub_scenes || [];
    const midSub = subs[Math.floor(subs.length / 2)] || { tStart: 0, tEnd: blk.dur };
    const pickLt = PREVIEW_LT_OVERRIDES[blk.code] !== undefined
      ? PREVIEW_LT_OVERRIDES[blk.code]
      : (midSub.tStart + (midSub.tEnd - midSub.tStart) * 0.75);
    const fIdx = Math.min(blk.frames - 1, Math.max(0, Math.round(pickLt * FPS)));
    const srcFrame = path.join(FRAMES_ROOT, `blk_${String(blk.idx).padStart(2, '0')}_${blk.code}`, `f_${String(fIdx).padStart(5, '0')}.jpg`);
    const dstName = `KB3_LU3_${blk.code}.jpg`;
    const dstArt = path.join(ART_DIR, dstName);
    const dstDirNamed = path.join(DIR, dstName);
    const dstLocal = path.join(localPrevDir, `${blk.code}.jpg`);
    const dstLocalLower = path.join(localPrevDir, `${blk.code.toLowerCase()}.jpg`);
    const dstLocalNamed = path.join(localPrevDir, dstName);
    const dstExt = path.join(EXT_PREVIEW_DIR, `${blk.code}.jpg`);
    if (fs.existsSync(srcFrame)) {
      fs.copyFileSync(srcFrame, dstArt);
      fs.copyFileSync(srcFrame, dstDirNamed);
      fs.copyFileSync(srcFrame, dstLocal);
      fs.copyFileSync(srcFrame, dstLocalLower);
      fs.copyFileSync(srcFrame, dstLocalNamed);
      fs.copyFileSync(srcFrame, dstExt);
      chosenBlockStills.push(dstLocal);
    }
  }

  if (chosenBlockStills.length === 12) {
    const sheetLocal = path.join(DIR, 'Storyboard_Master_Sheet.jpg');
    const sheetLocalNamed = path.join(DIR, 'Storyboard_Master_Sheet_TC002_KB3_LU3.jpg');
    const sheetPrevNamed = path.join(localPrevDir, 'Storyboard_Master_Sheet_TC002_KB3_LU3.jpg');
    const sheetExt = path.join(EXT_VIDEO_DIR, 'Storyboard_Master_Sheet_TC002_KB3_LU3.jpg');
    const sheetArt = path.join(ART_DIR, 'Storyboard_Master_Sheet_TC002_KB3_LU3.jpg');
    const inputs = chosenBlockStills.flatMap((p) => ['-i', p]);
    const scalePads = chosenBlockStills.map((_, i) => `[${i}:v]scale=460:259,pad=472:271:6:6:#0C1836[v${i}]`).join(';');
    const stackIn = chosenBlockStills.map((_, i) => `[v${i}]`).join('');
    const layout = Array.from({ length: 12 }, (_, i) => {
      const col = i % 4, row = Math.floor(i / 4);
      return `${col * 472}_${row * 271}`;
    }).join('|');
    const fc = `${scalePads};${stackIn}xstack=inputs=12:layout=${layout}:fill=#081126,pad=1920:900:16:44:#081126[out]`;
    execFileSync(FFMPEG, ['-y', ...inputs, '-filter_complex', fc, '-map', '[out]', '-q:v', '2', sheetLocal], { stdio: 'ignore' });
    fs.copyFileSync(sheetLocal, sheetLocalNamed);
    fs.copyFileSync(sheetLocal, sheetPrevNamed);
    fs.copyFileSync(sheetLocal, sheetExt);
    fs.copyFileSync(sheetLocal, sheetArt);
    console.log('  Exported Storyboard_Master_Sheet_TC002_KB3_LU3.jpg + 12 Block Previews!');
  }
}

async function main() {
  const tStart = Date.now();
  buildMasterAudio14Lufs();
  await renderAllBrollFrames();
  const segFiles = encodeAllBlockSegments();
  stitchAndVerifyFinalVideo(segFiles);
  exportStoryboardSheetAndPreviews();
  console.log(`ALL DONE KB3_LU3 (12 Blocks / 26 Sub-Scenes 2D Animation SOGTM Style) in ${((Date.now() - tStart) / 1000).toFixed(1)}s!`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
