import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIR = __dirname;
const ART_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const EXT_VIDEO_DIR = '/Users/macbookpro/Downloads/01_SOGTM_dan_Telkom_CorpU/Proyek_Video_HPL/TC-002/Level 2/KB 1';
const EXT_PREVIEW_DIR = path.join(EXT_VIDEO_DIR, 'Storyboard_Preview_LU1');
const SFX_ROOT = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/SFX_OneShots_Studio_SOGTM';

const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const FPS = 30;
const SLOT_STRIDE = 45.0;
const WORKERS = 8;

const FRAMES_ROOT = path.join(DIR, '_frames_kb1_lu1_1080p');
const BLOCKS_OUT_DIR = path.join(DIR, '_blocks_kb1_lu1_1080p');
const MASTER_VO_WAV = path.join(DIR, 'vo_master_unbroken.wav');
const MASTER_AUDIO_WAV = path.join(DIR, 'audio_master_kb1_lu1_14lufs.wav');
const MASTER_AUDIO_ALIAS_WAV = path.join(DIR, 'audio_master_KB1V1.wav');

const OUT_1080P_MP4 = path.join(DIR, 'Video_Final_TC002_L2_KB1_LU1_1080p.mp4');
const OUT_SHORT_MP4 = path.join(DIR, 'Video_Final_KB1_LU1_1080p.mp4');
const OUT_EXT_MP4 = path.join(
  EXT_VIDEO_DIR,
  'TC-002 - Level 2 - KB 1 - Video 1 - Merumuskan Kebutuhan Spesifik Suatu Fungsi.mp4'
);
const ART_FINAL_MP4 = path.join(ART_DIR, 'Video_Final_TC002_L2_KB1_LU1_1080p.mp4');
const ART_SHORT_MP4 = path.join(ART_DIR, 'Video_Final_KB1_LU1_1080p.mp4');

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
    fs.readFileSync(path.join(DIR, 'timeline_tc002_l2_kb1_lu1_manifest.json'), 'utf8')
  );
  TOTAL_FRAMES = BLOCKS.reduce((acc, b) => acc + b.frames, 0);
  TOTAL_DUR_SEC = TOTAL_FRAMES / FPS;
}

function buildEngineAndReload() {
  console.log('[1A/5] Assembling 10-Block / 20-Scene Authentic TC-002 Level 3 Style HTML for TC002_L2_KB1_LU1...');
  if (!fs.existsSync(MASTER_VO_WAV)) {
    execFileSync('python3', [path.join(DIR, '_build_master_vo_and_env_kb1_lu1.py')], { stdio: 'inherit' });
  }
  execFileSync('node', [path.join(DIR, '_build_director_scenes_kb1_lu1.mjs')], { stdio: 'inherit' });
  execFileSync('node', [path.join(DIR, '_gen_broll_html_kb1_lu1.mjs')], { stdio: 'inherit' });
  reloadBlocksManifest();
  console.log(`  Loaded KB1_LU1 manifest: ${BLOCKS.length} blocks, TOTAL_DUR_SEC=${TOTAL_DUR_SEC.toFixed(3)}s (${TOTAL_FRAMES} frames)`);
}

function buildMasterAudio14Lufs() {
  buildEngineAndReload();
  console.log('[1B/5] Mixing Real Studio Foley (SFX_OneShots_Studio_SOGTM + Woven_SFX) + Ambience -> -14.0 LUFS...');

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

  // 1. Continuous Room-Tone Glue (-34.5 dBFS indoor studio air + -29.0 dBFS outdoor courtyard ambience)
  for (const blkCode of ['B01', 'B02', 'B03', 'B04', 'B05', 'B06', 'B07', 'B08', 'B09', 'B10']) {
    placeSceneAmbience(blkCode, '00-TENET Inspired Free Giveaway/BG noise loop.wav', {
      ss: 0.5, localStart: 0.0, hp: 135, lp: 3400, peakDb: -34.5, fadeInSec: 0.70, fadeOutSec: 0.85
    });
  }
  placeSceneAmbience('B04', 'H360_s Sound Collection/Ambience/15 Welsh Hillside With Occasional Cr.mp3', { ss: 25, localStart: 0.0, localDur: 2.2, peakDb: -29.5 });
  placeSceneAmbience('B10', 'H360_s Sound Collection/Ambience/12 Woodland Atmosphere (Mixed Decidu.mp3', { ss: 195, localStart: 13.6, localDur: 8.6, peakDb: -29.0, fadeOutSec: 1.40 });

  // 2. Woven_SFX 6-Family Editorial & Physical Character Foley
  const STUDIO_BANK = {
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
    pencil_draw_a: () => loadStudioSample('SFX Pack Mini/Paper Sketchbook Page Flip @adobebasics.wav', { ss: 0.04, maxDur: 0.48, hp: 120 }),
    pencil_draw_b: () => loadStudioSample('H360_s Sound Collection/Foley/H360_s Foley/Paper/paper 14.wav', { ss: 0.05, maxDur: 0.46, hp: 115 }),
    paper:         () => loadStudioSample('H360_s Sound Collection/Foley/H360_s Foley/Paper/paper 12.wav', { ss: 0.056, maxDur: 0.50, hp: 100 }),
    paper_b:       () => loadStudioSample('H360_s Sound Collection/Foley/H360_s Foley/Paper/paper 19.wav', { ss: 0.04, maxDur: 0.48, hp: 100 }),
    walk_b:        () => loadStudioSample('H360_s Sound Collection/Misc/Games/Among Us/Player/Footsteps/Wood/FootstepWood01.wav', { maxDur: 0.28, hp: 100 }),
    walk_c:        () => loadStudioSample('H360_s Sound Collection/Misc/Games/Among Us/Player/Footsteps/Wood/FootstepWood04.wav', { maxDur: 0.28, hp: 100 }),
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

  // Exact 1:1 Triangle Lock (VO Word Timestamp lt_s == Animation Reveal t0 == SFX Trigger lt_sfx, 0.00s drift!)
  const SCENE_SFX_EVENTS = {
    B01: [
      ['click_1',       0.25, -17.0,  0.08], // Ticket #T-139 pops on complaint monitor (t0=0.25)
      ['tick_1',        0.85, -17.0,  0.10], // Ticket #T-140 pops (t0=0.85)
      ['click_2',       1.45, -16.8,  0.12], // Ticket #T-141 pops (t0=1.45)
      ['thud',          2.05, -16.6,  0.14], // Ticket #T-142 pops (t0=2.05, 142 Tiket Menumpuk!)
      ['walk_b',        2.15, -19.0, -0.16], // Nadia takes 1 calm step back observing the desk (1.85..3.10s)
      ['shutter_1',     3.65, -16.2,  0.06], // Quoted complaint banner "Antrean keluhan tidak pernah habis..." (t0=3.65 == VO "Antrean@3.65")
      ['swoosh_wipe',   7.12, -17.8,  0.00], // Transition 1a -> 1b (uTo1b=7.12)
      ['paper',         7.61, -16.2, -0.16], // Vague Request Card pops (t0=7.61 == VO "Kalimat@7.61")
      ['paper_b',       7.85, -17.0,  0.00], // Memo folder slides across glass partition pass-through (7.80..9.20s)
      ['click_1',       8.18, -16.4, -0.16], // Pill 1 "Sering Terdengar dari Suatu Fungsi" (t0=8.18 == VO "sering@8.18")
      ['pencil_draw_b',11.02, -16.4,  0.12], // Blueprint question grid draws in Right Room (t0=11.02 == VO "Namun,@11.02")
      ['click_2',      11.49, -16.2,  0.14], // 4 Unanswered Questions reveal (t0=11.49 == VO "lain@11.49")
      ['stamp',        13.57, -16.0,  0.16], // KEBUTUHAN MASIH KABUR • TINDAK LANJUT TERTUNDA ✕ (t0=13.57 == VO "karena@13.57")
      ['lock',         14.57, -16.2,  0.16], // Pill 3 "Wajib Diubah Jadi Rumusan Spesifik ✓" (t0=14.57 == VO "masih@14.57 kabur")
      ['swoosh_fast',  15.90, -17.8,  0.00], // Transition 1b -> 1c (uTo1c=15.90)
      ['walk_b',       16.08, -19.2, -0.12], // Single calm step-in by Nadia & Raka
      ['step_1',       17.80, -16.8, -0.16], // Step 01: Gali Percakapan (t0=17.80 == VO "empat@17.80")
      ['step_2',       18.11, -16.8,  0.16], // Step 02: Pilah Gejala & Isu (t0=18.11 == VO "langkah@18.11")
      ['step_3',       18.60, -16.8, -0.16], // Step 03: Tulis Kerangka Baku (t0=18.60 == VO "mengubah@18.60")
      ['step_4',       19.11, -16.6,  0.16], // Step 04: Periksa & Tinjauan (t0=19.11 == VO "keluhan@19.11")
      ['paper_b',      20.32, -16.4,  0.00], // 4 Langkah Board morphs into 1-Page Pernyataan Kebutuhan Spesifik (t0=20.32 == VO "pernyataan@20.32")
      ['shutter_1',    22.11, -16.0,  0.00]  // "Rumusan Spesifik • Siap Ditinjau Atasan ✓" seal locks (t0=22.11 == VO "siap@22.11 ditinjau")
    ],
    B02: [
      ['swoosh_large', -0.14, -17.6,  0.00], // Pre-Lap J-Cut into Act 2a (Warm Office Room with Split AC 31°C!)
      ['click_1',       0.45, -16.8,  0.00], // Wall-Mounted Split AC Unit (31°C!) pops (t0=0.45)
      ['thud',          1.48, -16.4, -0.12], // "AC rusak, tolong segera diperbaiki!" complaint bubble (t0=1.48 == VO "Mengapa@1.48")
      ['walk_b',        3.55, -19.0,  0.14], // AC Technician single step with diagnostic gauge (3.47s == VO "Tukang@3.47 servis AC")
      ['click_1',       4.93, -16.2, -0.14], // Diagnostic Question 1: 1. Sejak Kapan? (t0=4.93 == VO "sejak@4.93 kapan")
      ['tick_1',        6.51, -16.2,  0.00], // Diagnostic Question 2: 2. Bunyinya Seperti Apa? (t0=6.51 == VO "bunyinya@6.51")
      ['click_2',       7.55, -16.2,  0.14], // Diagnostic Question 3: 3. Di Ruangan Mana? (t0=7.55 == VO "di@7.55 ruangan mana")
      ['lock',          9.49, -16.0,  0.00], // FUNGSI LAIN PUN MEMBUTUHKAN KEJELASAN SERUPA ✓ seal (t0=9.49 == VO "Fungsi@9.49 lain")
      ['swoosh_wipe',  11.98, -17.6,  0.00], // Transition Act 2a -> Act 2b (uTo2b=11.98)
      ['paper',        12.18, -16.4,  0.00], // 5-Question Blueprint Worksheet unrolls (t0=12.18)
      ['click_1',      13.32, -16.4, -0.12], // Ringkas • Tidak Harus Panjang ✓ pill (t0=13.32 == VO "tidak@13.32 harus panjang")
      ['step_1',       16.71, -16.4, -0.18], // Pillar 1: 1. Siapa (t0=16.71 == VO "siapa,@16.71")
      ['step_2',       17.23, -16.4, -0.09], // Pillar 2: 2. Apa (t0=17.23 == VO "apa,@17.23")
      ['step_3',       17.64, -16.4,  0.00], // Pillar 3: 3. Untuk Apa (t0=17.64 == VO "untuk@17.64 apa")
      ['step_4',       18.45, -16.4,  0.09], // Pillar 4: 4. Kapan (t0=18.45 == VO "kapan,@18.45")
      ['step_5',       19.23, -16.2,  0.18], // Pillar 5: 5. Ukurannya (t0=19.23 == VO "bagaimana@19.23 mengukurnya")
      ['shutter_1',    19.94, -16.0,  0.12]  // Lima Pertanyaan Terjawab Jelas ✓ pill (t0=19.94 == VO "mengukurnya.@19.94")
    ],
    B03: [
      ['swoosh_deep',  -0.14, -17.8,  0.22], // Pre-Lap J-Cut transition into Act 3a (Consultation Table)
      ['click_1',       4.45, -16.4,  0.00], // 1. DENGARKAN DULU KELUHAN REKAN SAMPAI TUNTAS ✓ (t0=4.45 == VO "Dengarkan@4.45 dulu")
      ['step_1',        5.65, -16.2, -0.14], // Question 1: 1. Apa yang Sebenarnya Terjadi? (t0=5.65 == VO "apa@5.65 yang terjadi")
      ['step_2',        6.61, -16.2,  0.14], // Question 2: 2. Siapa Saja yang Terdampak? (t0=6.61 == VO "siapa@6.61 yang terdampak")
      ['step_3',        7.93, -16.2, -0.14], // Question 3: 3. Sejak Kapan Berlangsung? (t0=7.93 == VO "sejak@7.93 kapan")
      ['step_4',        8.70, -16.0,  0.14], // Question 4: 4. Hasil Apa yang Diharapkan? (t0=8.70 == VO "hasil@8.70 apa")
      ['shutter_rel',  11.48, -16.0,  0.00], // TUTUP DENGAN MERANGKUM PEMAHAMAN & MINTA KONFIRMASI ✓ (t0=11.48 == VO "Tutup@11.48")
      ['lock',         12.97, -16.2,  0.00], // Rangkum Pemahaman & Konfirmasi Bersama ✓ desk badge (t0=12.97 == VO "minta@12.97 konfirmasi")
      ['swoosh_wipe',  14.55, -17.6,  0.00], // Transition Act 3a -> Act 3b (uTo3b=14.55)
      ['paper_b',      15.28, -16.2,  0.14], // Right Card: 2. LIBATKAN ANGGOTA TIM • TAHU RINCIAN SEHARI-HARI ✓ (t0=15.28 == VO "Libatkan@15.28")
      ['stamp',        17.91, -16.0, -0.14]  // Left Card: 1. DARI ATAS • Rincian Kerja Harian Tidak Terlihat dari Atas ✕ (t0=17.91 == VO "tidak@17.91 terlihat dari atas")
    ],
    B04: [
      ['swoosh_large', -0.14, -17.8, -0.22], // Pre-Lap J-Cut into Act 4_Ext (Gedung Pusat Bantuan NusaNet)
      ['swoosh_fast',   1.72, -17.4,  0.00], // Camera track-in through glass atrium window + Nadia Foreground Pop-In (uTo4a=1.72)
      ['click_1',       3.63, -16.2, -0.14], // Left Screen: 1. LAPORAN GANGGUAN PELANGGAN (t0=3.63 == VO "laporan@3.63 gangguan")
      ['thud',          4.64, -16.2, -0.14], // +30% ↗ bar spike rises (t0=4.64 == VO "naik@4.64 sekitar 30 persen")
      ['click_2',       6.24, -16.2,  0.14], // Right Screen: 2. WAKTU PENYELESAIAN TIKET (t0=6.24 == VO "waktu@6.24 penyelesaian")
      ['tick_1',        7.69, -16.4,  0.08], // AWAL: 1 HARI badge (t0=7.69 == VO "satu@7.69 hari")
      ['lock',          8.59, -15.8,  0.16]  // MEMANJANG: 3 HARI ! badge (t0=8.59 == VO "tiga@8.59 hari")
    ],
    B05: [
      ['swoosh_wipe',  -0.14, -17.8,  0.22], // Pre-Lap J-Cut into Act 5a (3-Station Diagnostic Cross-Section)
      ['click_1',       2.65, -16.4, -0.16], // Station 1 Header: 1. GEJALA (t0=2.65 == VO "gejala,@2.65")
      ['tick_1',        3.37, -16.4,  0.00], // Station 2 Header: 2. ISU (t0=3.37 == VO "isu,@3.37")
      ['click_2',       3.92, -16.4,  0.16], // Station 3 Header: 3. KEBUTUHAN (t0=3.92 == VO "kebutuhan.@3.92")
      ['thud',          5.66, -16.2, -0.16], // Station 1 Body: Gejala adalah apa yang terlihat (t0=5.66 == VO "Gejala@5.66")
      ['paper',         7.84, -16.2,  0.00], // Station 2 Body: Isu adalah hambatan penyebab (t0=7.84 == VO "Isu@7.84")
      ['shutter_1',    10.85, -16.0,  0.16], // Station 3 Body: Kebutuhan adalah pengatasi isu (t0=10.85 == VO "Kebutuhan@10.85")
      ['swoosh_fast',  13.95, -17.6,  0.00], // Transition Act 5a -> Act 5b (uTo5b=13.95)
      ['paper_b',      14.30, -16.4,  0.00], // Root-Cause Excavation Console pops (t0=14.30)
      ['step_1',       14.71, -16.4, -0.14], // Lapis 1 • Gejala (t0=14.71 == VO "pertanyaan@14.71 mengapa")
      ['step_2',       15.37, -16.4,  0.00], // Lapis 2 • Proses (t0=15.37 == VO "berulang@15.37")
      ['step_3',       16.07, -16.2,  0.14], // Lapis 3 • Akar Isu ✓ (t0=16.07 == VO "menemukan@16.07 hambatan")
      ['lock',         17.13, -15.8,  0.08]  // Hambatan Spesifik Dapat Ditindaklanjuti ✓ seal (t0=17.13 == VO "dapat@17.13 ditindaklanjuti")
    ],
    B06: [
      ['swoosh_deep',  -0.14, -17.8, -0.22], // Pre-Lap J-Cut into Act 6a (Dual-Monitor Helpdesk Desk)
      ['click_1',       0.45, -16.4,  0.00], // Dual-Monitor Workstation (SISTEM A & SISTEM B) pops (t0=0.45)
      ['typing_real_a', 1.48, -16.6, -0.04], // Petugas typing & copying manually (1.48s == VO "Ternyata,@1.48 tiket lambat")
      ['thud',          3.63, -16.2,  0.00], // PETUGAS MENYALIN DATA MANUAL ANTAR-SISTEM (CTRL+C ⇄ CTRL+V) ! (t0=3.63 == VO "menyalin@3.63 data")
      ['click_2',       5.84, -16.2,  0.00], // BELUM TERHUBUNG ✕ badge (t0=5.84 == VO "yang@5.84 belum@6.07 terhubung")
      ['swoosh_wipe',   7.30, -17.6,  0.00], // Transition Act 6a -> Act 6b (uTo6b=7.30)
      ['thud',          8.00, -16.2, -0.14], // Left Card: ✗ MENAMBAH PETUGAS • HANYA SEMENTARA (t0=8.00 == VO "menambah@8.00 petugas")
      ['flash_bloom',  10.54, -16.0,  0.14]  // Right Card: ✓ HUBUNGKAN 2 SISTEM • LIBATKAN FUNGSI TI (t0=10.54 == VO "fungsi@10.54 yang perlu dilibatkan")
    ],
    B07: [
      ['swoosh_large', -0.14, -17.8,  0.22], // Pre-Lap J-Cut into Act 7a (90° Top-Down Architect Desk)
      ['paper',         0.38, -16.2,  0.00], // Top-Down Architect Desk 6-Tile Framework Blueprint unrolls (t0=0.38)
      ['step_1',        4.81, -16.6, -0.16], // Tile 01: Membutuhkan Apa (t0=4.81 == VO "fungsi@4.81 membutuhkan apa")
      ['step_2',        6.39, -16.6,  0.00], // Tile 02: Agar Tujuan Apa (t0=6.39 == VO "agar@6.39 tujuan apa")
      ['step_3',        7.32, -16.6,  0.16], // Tile 03: Paling Lambat Kapan (t0=7.32 == VO "paling@7.32 lambat kapan")
      ['step_4',        8.55, -16.6, -0.16], // Tile 04: Karena Isu Apa (t0=8.55 == VO "karena@8.55 isu apa")
      ['step_5',       10.67, -16.6,  0.00], // Tile 05: Ukuran Berhasil (t0=10.67 == VO "Lengkapi@10.67 dengan ukuran")
      ['step_6',       13.26, -16.4,  0.16], // Tile 06: Target ≥ 80% Tiket (t0=13.26 == VO "80@13.26 persen tiket")
      ['swoosh_wipe',  16.15, -17.6,  0.00], // Transition Act 7a -> Act 7b (uTo7b=16.15)
      ['paper_b',      16.40, -16.4,  0.00], // Close-Up Vellum Charter & Focus Frame pop (t0=16.40)
      ['typing_real_a',16.91, -16.0, -0.04], // Typewriting Line 1 (t0=16.91 == VO "Gunakan@16.91 kata yang netral")
      ['thud',         17.68, -16.4, -0.10], // ✗ Hindari kalimat menyalahkan note pops (t0=17.68 == VO "hindari@17.68 kalimat")
      ['typing_desk',  17.85, -16.2,  0.04], // Typewriting Line 2 (t0=17.85)
      ['shutter_1',    20.50, -16.0,  0.14], // Raka (Fungsi TI) pops in diagonally for clarity test (t0=20.50 == VO "Ujinya@20.50 sederhana")
      ['lock',         21.57, -16.0,  0.10]  // Lolos Uji: Fungsi Lain Langsung Paham ✓ pill (t0=21.57 == VO "bila@21.57 fungsi lain")
    ],
    B08: [
      ['swoosh_fast',  -0.14, -17.8, -0.22], // Pre-Lap J-Cut into Act 8a (Document Easel & 4-Point Verification Checklist)
      ['walk_b',        0.45, -19.0, -0.12], // Nadia camera-follow walk to Document Easel (0.10..1.25s)
      ['paper',         1.57, -16.4, -0.14], // Document Verification Easel pops (t0=1.57 == VO "Langkah@1.57 keempat")
      ['paper_b',       2.54, -16.4,  0.10], // 4-Row Checklist Board pops (t0=2.54 == VO "periksa@2.54")
      ['step_1',        7.95, -16.2, -0.14], // Check 1: 1. Pihak & Kebutuhan Jelas ✓ (t0=7.95 == VO "apakah@7.95 pihak")
      ['step_2',        9.94, -16.2,  0.14], // Check 2: 2. Tujuan & Waktu Masuk Akal ✓ (t0=9.94 == VO "tujuan@9.94 dan batas waktu")
      ['step_3',       12.51, -16.2, -0.14], // Check 3: 3. Berangkat dari Akar Isu ✓ (t0=12.51 == VO "rumusan@12.51 berasal dari isu")
      ['step_4',       13.73, -16.0,  0.14], // Check 4: 4. Fungsi Terdampak Terdata ✓ (t0=13.73 == VO "fungsi@13.73 terdampak")
      ['stamp',        14.56, -16.0, -0.14], // TERVERIFIKASI LENGKAP ✓ stamp on Document Easel (t0=14.56 == VO "sudah@14.56")
      ['flash_bloom',  14.88, -15.8,  0.10]  // KEEMPAT BUTIR CHECKLIST TERPENUHI • SIAP DITINJAU ATASAN ✓ (t0=14.88 == VO "teridentifikasi.@14.88")
    ],
    B09: [
      ['swoosh_wipe',  -0.14, -17.8,  0.22], // Pre-Lap J-Cut into Act 9a (Supervisor Review & Q2 Schedule Console)
      ['paper_b',       1.50, -16.4,  0.00], // Tinjauan Atasan Console pops (t0=1.50 == VO "atasan@1.50 menyarankan")
      ['click_1',       2.74, -16.2, -0.14], // Card 1: 1. Konfirmasi Dulu ke Fungsi TI (Q2) ✓ (t0=2.74 == VO "batas@2.74 waktu")
      ['tick_2',        6.77, -16.2,  0.14], // Card 2: 2. Hindari Janji Tenggat Sepihak ✕ (t0=6.77 == VO "tidak@6.77 menjanjikan")
      ['swoosh_fast',   9.85, -17.6,  0.00], // Transition Act 9a -> Act 9b (uTo9b=9.85)
      ['shutter_1',    10.53, -16.2, -0.16], // Left Room Header: PERAN KAMU (t0=10.53 == VO "Pembagian@10.53 perannya")
      ['step_1',       11.81, -16.4, -0.16], // 1. Menggali Lewat Percakapan ✓ (t0=11.81 == VO "kamu@11.81 menggali")
      ['step_2',       12.66, -16.4, -0.16], // 2. Memilah Gejala & Akar Isu ✓ (t0=12.66 == VO "memilah,@12.66")
      ['step_3',       13.39, -16.2, -0.16], // 3. Merumuskan Pernyataan Baku ✓ (t0=13.39 == VO "merumuskan;@13.39")
      ['lock',         13.90, -16.2, -0.16], // PERAN UTAMA KAMU (LEVEL 2) ✓ stamp (t0=13.90)
      ['shutter_rel',  14.40, -16.2,  0.16], // Right Room Header: PERAN ATASAN (t0=14.40)
      ['click_1',      14.80, -16.2,  0.16], // 1. Meninjau Kelengkapan Rumusan ✓ (t0=14.80 == VO "meninjau@14.80")
      ['click_2',      15.38, -16.2,  0.16], // 2. Memberi Pandangan Lintas Fungsi ✓ (t0=15.38 == VO "memberi@15.38 pandangan")
      ['stamp',        15.92, -15.8,  0.16]  // TINJAUAN & PANDANGAN ATASAN ✓ stamp (t0=15.92 == VO "pandangan.@15.92")
    ],
    B10: [
      ['swoosh_deep',  -0.14, -17.8, -0.22], // Pre-Lap J-Cut into Act 10a (Cross-Functional Titik Temu Hub Assembly)
      ['paper',         1.39, -16.6, -0.12], // Layer 1 Foundation Plinths rise (t0=1.39 == VO "Keluhan@1.39")
      ['paper_b',       3.08, -16.6,  0.12], // Layer 2 Diagnostic Towers rise (t0=3.08 == VO "kebutuhan@3.08")
      ['step_1',        5.72, -16.6, -0.16], // Step 1 Badge: 1. Menggali Percakapan (t0=5.72 == VO "menggali,@5.72")
      ['step_2',        6.22, -16.6,  0.16], // Step 2 Badge: 2. Memilah Gejala & Isu (t0=6.22 == VO "memilah,@6.22")
      ['step_3',        6.86, -16.6, -0.16], // Step 3 Badge & Bridge: 3. Menulis Kerangka Baku (t0=6.86 == VO "menulis,@6.86")
      ['step_4',        7.70, -16.6,  0.16], // Step 4 Badge & Arch: 4. Meminta Tinjauan (t0=7.70 == VO "meminta@7.70 tinjauan")
      ['step_5',       10.03, -16.4, -0.16], // Layer 5 & Badge: 5. Rumusan yang Matang (t0=10.03 == VO "Rumusan@10.03 yang matang")
      ['flash_bloom',  11.74, -16.0,  0.00], // Layer 6 Canopy & Crown: 6. Titik Temu Fungsi Lain ✓ (t0=11.74 == VO "titik@11.74 temu")
      ['paper',        13.69, -17.8, -0.10], // Act 10b: Cross-dissolve into High Medium Shot Tukang AC on Ladder Repairing Outdoor AC (uTo10b=13.69)
      ['tick_1',       14.15, -17.8, -0.08], // Act 10b: Tukang AC wrench ratchet turn on Outdoor AC condenser valve
      ['shutter_1',    15.44, -16.8, -0.06], // Act 10b: Camera Jimmy Jib Out -> Tukang AC notices camera & turns surprised ("!" pop at 15.44s)
      ['walk_b',       16.05, -19.8, -0.06], // Act 10b: Subtle slow promenade step as waving team strolls forward
      ['walk_c',       16.65, -20.2,  0.06], // Act 10b: Second subtle slow promenade step
      ['swoosh_fast',  17.02, -17.4,  0.00], // Act 10b: "Sampai Jumpa!" capsule rises from behind office building roofs (slide-wipe at 17.02s)
      ['close_ch',     17.28, -15.8,  0.00]  // Act 10b: Warm closing chime synced 1:1 with "Sampai@17.28 jumpa" VO!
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
  console.log(`  Placed ${placedEvents} tactile Studio SOGTM foley & musical stepper cues across 10 blocks.`);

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

  const sfxWavPath = path.join(DIR, '_sfx_stereo_raw_kb1_lu1.wav');
  const ambWavPath = path.join(DIR, '_amb_stereo_raw_kb1_lu1.wav');
  writeStereoWav(sfxWavPath, sfxL, sfxR);
  writeStereoWav(ambWavPath, ambL, ambR);

  const preMasterWav = path.join(DIR, '_pre_master_mix_kb1_lu1.wav');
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
  fs.copyFileSync(MASTER_AUDIO_WAV, MASTER_AUDIO_ALIAS_WAV);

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
    const userDataDir = path.join(DIR, `.chrome_kb1_lu1_w${workerIdx}`);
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
  console.log(`[2/5] Rendering ${opaqueJobs.length} 1080p Authentic TC-002 Level 3 Style JPEG frames across ${WORKERS} Chrome GPU workers...`);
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
            console.log(`  [KB1_LU1 Render] ${done}/${opaqueJobs.length} frames (${((done / opaqueJobs.length) * 100).toFixed(1)}%) in ${sec}s`);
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
  console.log('[3/5] Encoding 10 block segments at 30 FPS (1920x1080)...');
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
    console.log(`  Encoded Block ${String(blk.idx).padStart(2, '0')}/10 (${blk.code} · ${blk.numFrames}f / ${blk.dur.toFixed(2)}s)`);
  }

  return segmentFiles;
}

function stitchAndVerifyFinalVideo(segFiles) {
  const concatListPath = path.join(DIR, 'concat_kb1_lu1_10blocks.txt');
  fs.writeFileSync(
    concatListPath,
    segFiles.map((f) => `file '${f.replace(/'/g, "'\\''")}'`).join('\n'),
    'utf8'
  );

  console.log('[4/5] Stitching 10 blocks + Master Audio (-14.0 LUFS) into 1080p Full Animasi MP4...');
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

  fs.copyFileSync(OUT_1080P_MP4, OUT_SHORT_MP4);
  fs.copyFileSync(OUT_1080P_MP4, path.join(DIR, 'TC002_L2_KB1_LU1_Final.mp4'));
  fs.copyFileSync(OUT_1080P_MP4, path.join(DIR, '..', 'Video_Final_TC002_L2_KB1_LU1_1080p.mp4'));
  fs.copyFileSync(OUT_1080P_MP4, OUT_EXT_MP4);
  fs.copyFileSync(OUT_1080P_MP4, ART_FINAL_MP4);
  fs.copyFileSync(OUT_1080P_MP4, ART_SHORT_MP4);

  const ebuFinal = spawnSync(FFMPEG, [
    '-hide_banner', '-i', OUT_1080P_MP4, '-af', 'ebur128=peak=true', '-f', 'null', '-'
  ], { encoding: 'utf8' });
  console.log('FINAL KB1_LU1 MP4 EBU R128 LOUDNESS SUMMARY:\n' + (ebuFinal.stderr || '').split('\n').slice(-20).join('\n'));

  const blkDet = spawnSync(FFMPEG, [
    '-hide_banner', '-i', OUT_1080P_MP4, '-vf', 'blackdetect=d=0.05:pix_th=0.08', '-an', '-f', 'null', '-'
  ], { encoding: 'utf8' });
  const blkLines = (blkDet.stderr || '').split('\n').filter((l) => l.includes('black_start'));
  console.log(`FINAL KB1_LU1 BLACKDETECT COUNT: ${blkLines.length}`);
}

function exportStoryboardSheetAndPreviews() {
  console.log('[5/5] Exporting Storyboard Master Sheet & 10 Block Previews for KB1_LU1...');
  const localPrevDir = path.join(DIR, 'Storyboard_Preview');
  fs.mkdirSync(localPrevDir, { recursive: true });

  const PREVIEW_LT_OVERRIDES = {
    B01: 14.95,
    B02: 20.65,
    B03: 13.45,
    B04: 9.25,
    B05: 12.10,
    B06: 6.45,
    B07: 13.85,
    B08: 15.65,
    B09: 16.35,
    B10: 18.25
  };

  const ART_BLOCK_NAMES = {
    B01: 'TC002_L2_KB1_LU1_01A_OpeningComplaint.jpg',
    B02: 'TC002_L2_KB1_LU1_02A_ServisAC5Questions.jpg',
    B03: 'TC002_L2_KB1_LU1_03A_Step1GaliTim.jpg',
    B04: 'TC002_L2_KB1_LU1_04A_KasusPusatBantuan.jpg',
    B05: 'TC002_L2_KB1_LU1_05A_Step2PilahGejalaIsu.jpg',
    B06: 'TC002_L2_KB1_LU1_06A_SalinManual2Sistem.jpg',
    B07: 'TC002_L2_KB1_LU1_07A_Step3LaptopRumusan80.jpg',
    B08: 'TC002_L2_KB1_LU1_08A_Step4ChecklistOTS.jpg',
    B09: 'TC002_L2_KB1_LU1_09A_TinjauanAtasanPeran.jpg',
    B10: 'TC002_L2_KB1_LU1_10A_LobbyRackFocusFinale.jpg'
  };

  const HIGHLIGHT_EXPORTS = [
    { code: 'B01', lt: 4.85,  name: 'TC002_L2_KB1_LU1_B01_Act1a_StudioComplaint.jpg' },
    { code: 'B01', lt: 14.95, name: 'TC002_L2_KB1_LU1_B01_Act1b_TopDownTable.jpg' },
    { code: 'B01', lt: 22.60, name: 'TC002_L2_KB1_LU1_B01_Act1c_OnePageMorph.jpg' },
    { code: 'B02', lt: 10.10, name: 'TC002_L2_KB1_LU1_B02_Act2a_ACTechnician.jpg' },
    { code: 'B03', lt: 18.60, name: 'TC002_L2_KB1_LU1_B03_Act3b_Cutaway.jpg' },
    { code: 'B04', lt: 2.30,  name: 'TC002_L2_KB1_LU1_B04_Act4a_ForegroundRackFocus.jpg' },
    { code: 'B05', lt: 12.10, name: 'TC002_L2_KB1_LU1_B05_Act5a_RightThirdNadia.jpg' },
    { code: 'B05', lt: 17.90, name: 'TC002_L2_KB1_LU1_B05_Act5b_WhyExcavation.jpg' },
    { code: 'B06', lt: 2.20,  name: 'TC002_L2_KB1_LU1_B06_Act6a_WideEstablish.jpg' },
    { code: 'B06', lt: 12.10, name: 'TC002_L2_KB1_LU1_B06_Act6b_TIComparison.jpg' },
    { code: 'B07', lt: 23.80, name: 'TC002_L2_KB1_LU1_B07_Act7b_VellumLoupe.jpg' },
    { code: 'B09', lt: 3.45,  name: 'TC002_L2_KB1_LU1_B09_Act9a_Q2Calendar.jpg' },
    { code: 'B09', lt: 7.85,  name: 'TC002_L2_KB1_LU1_B09_Act9a_ZoomInBoard.jpg' },
    { code: 'B10', lt: 12.60, name: 'TC002_L2_KB1_LU1_B10_Act10a_NeedHome.jpg' },
    { code: 'B10', lt: 14.85, name: 'TC002_L2_KB1_LU1_B10_Act10b_BaksoMediumShot.jpg' },
    { code: 'B10', lt: 15.72, name: 'TC002_L2_KB1_LU1_B10_Act10b_ACTechSurprisedWave.jpg' },
    { code: 'B10', lt: 18.25, name: 'TC002_L2_KB1_LU1_B10_Act10b_SampaiJumpa.jpg' }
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
    const pickLt = PREVIEW_LT_OVERRIDES[blk.code] !== undefined
      ? PREVIEW_LT_OVERRIDES[blk.code]
      : (blk.dur * 0.65);
    const fIdx = Math.min(blk.frames - 1, Math.max(0, Math.round(pickLt * FPS)));
    const srcFrame = path.join(FRAMES_ROOT, `blk_${String(blk.idx).padStart(2, '0')}_${blk.code}`, `f_${String(fIdx).padStart(5, '0')}.jpg`);
    const dstName = ART_BLOCK_NAMES[blk.code] || `KB1_LU1_${blk.code}.jpg`;
    const dstArt = path.join(ART_DIR, dstName);
    const dstShortArt = path.join(ART_DIR, `KB1_LU1_${blk.code}.jpg`);
    const dstLocal = path.join(localPrevDir, `${blk.code}.jpg`);
    const dstLocalLower = path.join(localPrevDir, `${blk.code.toLowerCase()}.jpg`);
    const dstExt = path.join(EXT_PREVIEW_DIR, `${blk.code}.jpg`);
    if (fs.existsSync(srcFrame)) {
      fs.copyFileSync(srcFrame, dstArt);
      fs.copyFileSync(srcFrame, dstShortArt);
      fs.copyFileSync(srcFrame, dstLocal);
      fs.copyFileSync(srcFrame, dstLocalLower);
      fs.copyFileSync(srcFrame, dstExt);
      chosenBlockStills.push(dstLocal);
    }
  }

  if (chosenBlockStills.length === 10) {
    const sheetLocal = path.join(DIR, 'Storyboard_Master_Sheet.jpg');
    const sheetLocalNamed = path.join(DIR, 'Storyboard_Master_Sheet_TC002_L2_KB1_LU1.jpg');
    const sheetPrevNamed = path.join(localPrevDir, 'Storyboard_Master_Sheet_TC002_L2_KB1_LU1.jpg');
    const sheetExt = path.join(EXT_VIDEO_DIR, 'Storyboard_Master_Sheet_TC002_L2_KB1_LU1.jpg');
    const sheetArt = path.join(ART_DIR, 'Storyboard_Master_Sheet_TC002_L2_KB1_LU1.jpg');
    const inputs = chosenBlockStills.flatMap((p) => ['-i', p]);
    const scalePads = chosenBlockStills.map((_, i) => `[${i}:v]scale=368:207,pad=380:219:6:6:#0C1836[v${i}]`).join(';');
    const stackIn = chosenBlockStills.map((_, i) => `[v${i}]`).join('');
    const layout = Array.from({ length: 10 }, (_, i) => {
      const col = i % 5, row = Math.floor(i / 5);
      return `${col * 380}_${row * 219}`;
    }).join('|');
    const fc = `${scalePads};${stackIn}xstack=inputs=10:layout=${layout}:fill=#081126,pad=1920:500:10:31:#081126[out]`;
    execFileSync(FFMPEG, ['-y', ...inputs, '-filter_complex', fc, '-map', '[out]', '-q:v', '2', sheetLocal], { stdio: 'ignore' });
    fs.copyFileSync(sheetLocal, sheetLocalNamed);
    fs.copyFileSync(sheetLocal, sheetPrevNamed);
    fs.copyFileSync(sheetLocal, sheetExt);
    fs.copyFileSync(sheetLocal, sheetArt);
    console.log('  Exported Storyboard_Master_Sheet_TC002_L2_KB1_LU1.jpg + 10 Block Previews!');
  }
}

async function main() {
  const tStart = Date.now();
  buildMasterAudio14Lufs();
  await renderAllBrollFrames();
  const segFiles = encodeAllBlockSegments();
  stitchAndVerifyFinalVideo(segFiles);
  exportStoryboardSheetAndPreviews();
  console.log(`ALL DONE KB1_LU1 (10 Blocks / 20 Sub-Scenes Authentic TC-002 Level 3 Style) in ${((Date.now() - tStart) / 1000).toFixed(1)}s!`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
