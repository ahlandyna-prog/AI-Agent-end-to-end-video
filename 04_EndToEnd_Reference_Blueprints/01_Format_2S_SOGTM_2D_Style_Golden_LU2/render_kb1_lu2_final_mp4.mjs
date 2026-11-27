import fs from 'node:fs';
import path from 'node:path';
import { spawn, execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIR = __dirname;
const ART_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const EXT_VIDEO_DIR = '/Users/macbookpro/Downloads/TC-002/Level 3/KB 1/LU 2';

const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const FFPROBE = '/opt/homebrew/bin/ffprobe';
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const FPS = 30;
const WORKERS = 12;

const FRAMES_ROOT = path.join(DIR, '_frames_kb1_lu2_1080p');
const BLOCKS_OUT_DIR = path.join(DIR, '_blocks_kb1_lu2_1080p');
const MASTER_VO_WAV = path.join(DIR, 'vo_master_unbroken.wav');
const MASTER_AUDIO_WAV = path.join(DIR, 'audio_master_kb1_lu2_14lufs.wav');
const DUCKED_SFX_QC_WAV = path.join(DIR, 'sfx_ducked_qc_kb1_lu2.wav');

const OUT_1080P_MP4 = path.join(DIR, 'Video_Final_TC002_L3_KB1_LU2_1080p.mp4');
const OUT_EXT_MP4 = path.join(
  EXT_VIDEO_DIR,
  'TC-002 - Level 3 - KB 1 - LU 2 - Menilai Daya Saing dan Tren Fungsi.mp4'
);
const ART_FINAL_MP4 = path.join(ART_DIR, 'TC002_L3_KB1_LU2_Final.mp4');

fs.mkdirSync(FRAMES_ROOT, { recursive: true });
fs.mkdirSync(BLOCKS_OUT_DIR, { recursive: true });
fs.mkdirSync(ART_DIR, { recursive: true });
fs.mkdirSync(EXT_VIDEO_DIR, { recursive: true });

const BLOCKS = JSON.parse(
  fs.readFileSync(path.join(DIR, 'timeline_tc002_kb1_lu2_manifest.json'), 'utf8')
);
const TOTAL_FRAMES = BLOCKS.reduce((acc, b) => acc + b.frames, 0); // 9390
const TOTAL_DUR_SEC = TOTAL_FRAMES / FPS; // 313.00s

/* ============================================================================
   STEP 1A: ASSEMBLE UNBROKEN CONTINUOUS MASTER VO WAV (281.000s / 8,430 FRAMES)
   - VO 1.wav (Sadaltager) starts at 0.800s (800ms) across B01..B03
   - VO 2.wav (Sadaltager) starts at 67.000s (67000ms) across B04..B10
   - VO 3.wav (Sadaltager) starts at 159.800s (159800ms) across B11..B18
   - 100% Zero Mid-Word Hot-Cut!
============================================================================ */
function buildUnbrokenMasterVoWav() {
  if (!process.argv.includes('--rebuild-vo') && fs.existsSync(MASTER_VO_WAV) && fs.statSync(MASTER_VO_WAV).size > 50_000_000) {
    console.log(`[1A/4] Using existing calibrated Sadaltager Master VO WAV (${TOTAL_DUR_SEC.toFixed(3)}s, 0 hot-cut)...`);
    return;
  }
  console.log(`[1A/4] Building paced Sadaltager Master VO WAV & 60Hz lip-sync envelope (${TOTAL_DUR_SEC.toFixed(3)}s, 0 hot-cut)...`);
  execFileSync('node', [path.join(DIR, '_build_master_vo_and_env_lu2.mjs')], { stdio: 'inherit' });
}

/* ============================================================================
   STEP 1B: LEAD SOUND DESIGNER ENGINE (`sogtm-sound-designer` + `katalog_sfx.txt`)
   - 47 Verified Catalog Assets across `00-TENET`, `H360_s`, `50 SFX pack`, `SFX Pack Mini`, & `sfx/`
   - Continuous Scene-Matched Ambience Glue (Alpine Wind, Studio Air, UKM Sunset Street, Night Observatory, Canyon Dawn)
   - 8 Multi-Frequency (Low + Mid + High) & J-Cut Pre-Lapped (-0.63s .. -1.34s) Story Climaxes
   - Real Recorded Foley (Expedition Backpack, Rock Pole-Plant, Telescope Brass Knob, Gear Cycle, Metal Shut, Footsteps)
   - Subtle Cinematic Scene-Cut Clicks + Strictly ZERO Camera-Zoom SFX!
============================================================================ */
function buildMasterAudio14Lufs() {
  buildUnbrokenMasterVoWav();
  console.log('[1B/4] Synthesizing Lead Sound Designer Mix (47 Verified katalog_sfx.txt Assets) + Vocal-Pocket EQ + -14.0 LUFS Master...');

  const sampleRate = 48000;
  const totalSamples = Math.ceil((TOTAL_DUR_SEC + 0.5) * sampleRate);
  const sfxL = new Float32Array(totalSamples);
  const sfxR = new Float32Array(totalSamples);

  const dbToAmp = (db) => Math.pow(10, db / 20);

  // Velvet -42.0 dB room floor
  let ambLP = 0;
  const ambAirAmp = dbToAmp(-42.0);
  for (let i = 0; i < totalSamples; i++) {
    const white = ((Math.sin(i * 12.9898) * 43758.5453) % 1) - 0.5;
    ambLP = ambLP * 0.990 + white * 0.010;
    const v = ambLP * ambAirAmp;
    sfxL[i] += v;
    sfxR[i] += v;
  }

  function panGains(pan = 0.0) {
    const p = Math.max(-0.30, Math.min(0.30, pan));
    const angle = ((p + 1) * Math.PI) / 4;
    return [Math.cos(angle), Math.sin(angle)];
  }

  const CATALOG_ROOT_DIR = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/SFX_OneShots_Studio_SOGTM';

  function loadCatalogSample(relPath, trimStartMs, trimDurMs, fadeOutMs = 24, extraAf = null) {
    const full = path.join(CATALOG_ROOT_DIR, relPath);
    const ffArgs = [
      '-v', 'error',
      '-ss', (trimStartMs / 1000).toFixed(4),
      '-t', (trimDurMs / 1000).toFixed(4),
      '-i', full
    ];
    if (extraAf) ffArgs.push('-af', extraAf);
    ffArgs.push('-ac', '1', '-ar', String(sampleRate), '-f', 'f32le', '-');
    const raw = execFileSync(FFMPEG, ffArgs, { maxBuffer: 64 * 1024 * 1024 });
    const src = new Float32Array(raw.buffer, raw.byteOffset, Math.floor(raw.byteLength / 4));
    const out = new Float32Array(src.length);
    let maxAbs = 0;
    for (let i = 0; i < src.length; i++) {
      const a = Math.abs(src[i]);
      if (a > maxAbs) maxAbs = a;
    }
    const norm = maxAbs > 1e-6 ? (1.0 / maxAbs) : 1.0;
    const fadeInSamples = Math.min(Math.floor(0.004 * sampleRate), Math.floor(src.length * 0.2));
    const fadeOutSamples = Math.min(Math.floor((fadeOutMs / 1000) * sampleRate), Math.floor(src.length * 0.45));
    for (let i = 0; i < src.length; i++) {
      let env = 1.0;
      if (i < fadeInSamples && fadeInSamples > 0) {
        env *= 0.5 - 0.5 * Math.cos((Math.PI * i) / fadeInSamples);
      }
      const rem = src.length - 1 - i;
      if (rem < fadeOutSamples && fadeOutSamples > 0) {
        env *= 0.5 - 0.5 * Math.cos((Math.PI * rem) / fadeOutSamples);
      }
      out[i] = src[i] * norm * env;
    }
    return out;
  }

  const PACK = {
    // 1. Ambience / Atmos Glue Beds
    ambStudio:   loadCatalogSample('00-TENET Inspired Free Giveaway/BG noise loop.wav',                         200.0, 10000, 120, 'lowpass=f=780,highpass=f=65'),
    ambWindMid:  loadCatalogSample('H360_s Sound Collection/Ambience/BOTW/RemainWindEnv/FieldWind_MidPitch.wav',  0.0,  4050, 120),
    ambWindLow:  loadCatalogSample('H360_s Sound Collection/Ambience/BOTW/RemainWindEnv/FieldWind_LowPitch.wav',  0.0,  3980, 120),
    ambStreet:   loadCatalogSample('H360_s Sound Collection/Ambience/06 High Street IN A Small Town With.mp3', 1650.0,  9500, 160, 'lowpass=f=3600'),

    // 2. Risers, Swells, & Multi-Layer Low/Mid/High Components
    swell1:      loadCatalogSample('00-TENET Inspired Free Giveaway/Swell 1.wav',                                94.9,  2100, 180),
    riserBuild:  loadCatalogSample('SFX Pack Mini/Buildup [3] @adobebasics.wav',                                 53.2,  1620, 120),
    lowBoom:     loadCatalogSample('00-TENET Inspired Free Giveaway/Low Boom.wav',                                7.0,  1450, 180),
    distantHit:  loadCatalogSample('00-TENET Inspired Free Giveaway/Distant Hit.wav',                           261.5,  1250, 160),
    focusAir:    loadCatalogSample('00-TENET Inspired Free Giveaway/Short Whoosh.wav',                          223.9,   820,  95),
    closeChime:  loadCatalogSample('sfx/closing_chime.wav',                                                       1.2,  1650, 180),
    chimeTeal:   loadCatalogSample('sfx/chime_teal.wav',                                                          0.0,   640,  90),
    liquidSweep: loadCatalogSample('sfx/liquid_sweep.wav',                                                       41.8,   680,  85),
    mutedThud:   loadCatalogSample('sfx/muted_thud.wav',                                                          0.0,   250,  40),
    alertRadar:  loadCatalogSample('sfx/alert_radar_soft.wav',                                                    0.0,   460,  55),

    // 3. Dedicated 6-Note Ascending Stepping-Stone Motif (`sfx/node_chime_1..6.wav`, C5 -> C6)
    nodeChime1:  loadCatalogSample('sfx/node_chime_1.wav',                                                        0.0,   440,  60),
    nodeChime2:  loadCatalogSample('sfx/node_chime_2.wav',                                                        0.0,   440,  60),
    nodeChime3:  loadCatalogSample('sfx/node_chime_3.wav',                                                        0.0,   440,  60),
    nodeChime4:  loadCatalogSample('sfx/node_chime_4.wav',                                                        0.0,   440,  60),
    nodeChime5:  loadCatalogSample('sfx/node_chime_5.wav',                                                        0.0,   440,  60),
    nodeChime6:  loadCatalogSample('sfx/node_chime_6.wav',                                                        0.0,   440,  60),

    // 4. Real Recorded Human, Mountain, Observatory, & Workbench Foley
    stepA:       loadCatalogSample('H360_s Sound Collection/Foley/Steps/Absolver/Footsteps/Footstep_11.wav',      0.0,   260,  35),
    stepB:       loadCatalogSample('H360_s Sound Collection/Foley/Steps/Absolver/Footsteps/Footstep_15.wav',      0.0,   310,  40),
    stepC:       loadCatalogSample('H360_s Sound Collection/Foley/Steps/Absolver/Footsteps/Footstep_18.wav',      0.0,   290,  38),
    clothMove:   loadCatalogSample('H360_s Sound Collection/Foley/Cloth Wooshes/Absolver/ClothWoosh_10.wav',     53.9,   460,  55),
    bagOpen:     loadCatalogSample('H360_s Sound Collection/Foley/H360_s Foley/Bag/bag 2.wav',                   56.2,   580,  70),
    bagCheck:    loadCatalogSample('H360_s Sound Collection/Foley/H360_s Foley/Bag/bag 3.wav',                   82.9,   560,  70),
    knobTurn:    loadCatalogSample('H360_s Sound Collection/Foley/H360_s Foley/Knob Turning/knob 1.wav',        193.1,   310,  45),
    metalShut:   loadCatalogSample('H360_s Sound Collection/Foley/H360_s Foley/Metal Shutting/metal shut 1.wav',322.8,   240,  35),
    mechLock:    loadCatalogSample('H360_s Sound Collection/Misc/Locks/lock 1.wav',                             215.8,   580,  60),
    stoneCrunch: loadCatalogSample('H360_s Sound Collection/Combat/Debris/Broken_Stone_1.wav',                   25.6,   290,  55),
    gearCycle:   loadCatalogSample('50 SFX pack☠️/Gear cycle.wav',                                              131.1,   430,  45),
    conveyorSld: loadCatalogSample('50 SFX pack☠️/Slide Woosh.wav',                                             107.0,   580,  60),
    cutClickMain:loadCatalogSample('50 SFX pack☠️/Click 02.wav',                                                 34.6,   115,  22),
    cutClickSnap:loadCatalogSample('SFX Pack Mini/Klick @adobebasics.wav',                                        0.0,    12,   3),

    // 5. Crisp Digital / Education UI Accents (`SFX Pack Mini`)
    popMain:     loadCatalogSample('SFX Pack Mini/Pop @adobebasics.mp3',                                        582.0,   195,  28),
    popSub:      loadCatalogSample('SFX Pack Mini/This One @adobebasics.wav',                                     4.7,    68,  14),
    popIcon:     loadCatalogSample('SFX Pack Mini/Icons @adobebasics.wav',                                       33.5,   380,  45),
    uiSnap:      loadCatalogSample('SFX Pack Mini/Enter & Back @adobebasics.wav',                                11.1,    54,  12),
    mouseClick:  loadCatalogSample('SFX Pack Mini/Mouse Click Sound @adobebasics.mp3',                         1025.5,   120,  20),
    checkBing:   loadCatalogSample('SFX Pack Mini/Bing @adobebasics.wav',                                         7.0,   380,  48),
    chatReceive: loadCatalogSample('SFX Pack Mini/Iphone Receive @adobebasics.wav',                             213.4,   430,  45),
    crossReject: loadCatalogSample('SFX Pack Mini/Discord_Leave @adobebasics.mp3',                              980.0,   470,  55),
    thumpProp:   loadCatalogSample('SFX Pack Mini/Thump Sound Effect @adobebasics.mp3',                         825.6,   290,  40),
    paperFlip:   loadCatalogSample('SFX Pack Mini/Paper Flip 1 @adobebasics.wav',                               124.7,   410,  45),
    paperMulti:  loadCatalogSample('SFX Pack Mini/Multiple Paper Turn @adobebasics.wav',                        242.9,   640,  65),
    dustPuff:    loadCatalogSample('SFX Pack Mini/impact_swoosh_Dust_Swoosh @adobebasics.mp3',                  624.1,   390,  65),
    swooshPan:   loadCatalogSample('SFX Pack Mini/Main Swoosh @adobebasics.wav',                                218.5,   720,  75)
  };

  function placePackSample(buf, atSec, peakDb = -14.5, pan = 0.0, rate = 1.0, leadOffsetSec = 0.0) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor((atSec - leadOffsetSec) * sampleRate);
    const outLen = Math.max(1, Math.floor(buf.length / Math.max(0.5, rate)));
    const [gL, gR] = panGains(pan);
    for (let i = 0; i < outLen; i++) {
      const dst = start + i;
      if (dst < 0 || dst >= totalSamples) continue;
      const srcPos = i * rate;
      const idx0 = Math.floor(srcPos);
      if (idx0 >= buf.length) break;
      const frac = srcPos - idx0;
      const s0 = buf[idx0];
      const s1 = idx0 + 1 < buf.length ? buf[idx0 + 1] : s0;
      const s = (s0 + (s1 - s0) * frac) * amp;
      sfxL[dst] += s * gL;
      sfxR[dst] += s * gR;
    }
  }

  function placeDynamicPanSample(buf, atSec, peakDb = -16.2, pan0 = -0.22, pan1 = 0.22, leadOffsetSec = 0.20, rate = 1.0) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor((atSec - leadOffsetSec) * sampleRate);
    const outLen = Math.max(1, Math.floor(buf.length / Math.max(0.5, rate)));
    for (let i = 0; i < outLen; i++) {
      const dst = start + i;
      if (dst < 0 || dst >= totalSamples) continue;
      const srcPos = i * rate;
      const idx0 = Math.floor(srcPos);
      if (idx0 >= buf.length) break;
      const frac = srcPos - idx0;
      const s0 = buf[idx0];
      const s1 = idx0 + 1 < buf.length ? buf[idx0 + 1] : s0;
      const p = i / outLen;
      const [gL, gR] = panGains(pan0 + (pan1 - pan0) * p);
      const s = (s0 + (s1 - s0) * frac) * amp;
      sfxL[dst] += s * gL;
      sfxR[dst] += s * gR;
    }
  }

  function placeSliceWindow(buf, atSec, durSec, srcOffsetSec = 0.0, peakDb = -28.0, pan = 0.0, fadeSec = 0.40) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const outLen = Math.max(1, Math.floor(durSec * sampleRate));
    const srcStart = Math.floor(srcOffsetSec * sampleRate) % Math.max(1, buf.length);
    const fadeLen = Math.min(Math.floor(fadeSec * sampleRate), Math.floor(outLen * 0.35));
    const [gL, gR] = panGains(pan);
    for (let i = 0; i < outLen; i++) {
      const dst = start + i;
      if (dst < 0 || dst >= totalSamples) continue;
      let env = 1.0;
      if (i < fadeLen && fadeLen > 0) env *= 0.5 - 0.5 * Math.cos((Math.PI * i) / fadeLen);
      const rem = outLen - 1 - i;
      if (rem < fadeLen && fadeLen > 0) env *= 0.5 - 0.5 * Math.cos((Math.PI * rem) / fadeLen);
      const s = buf[(srcStart + i) % buf.length] * amp * env;
      sfxL[dst] += s * gL;
      sfxR[dst] += s * gR;
    }
  }

  // =========================================================================
  // TRACK A3: CONTINUOUS SCENE-MATCHED AMBIENCE / ATMOS GLUE (0% Dead Air!)
  // =========================================================================
  let ambZones = 0;
  // 1) Continuous warm studio room glue across entire 312.53s timeline (-37.2 dBFS)
  for (let t0 = 0; t0 < TOTAL_DUR_SEC; t0 += 8.5) {
    placeSliceWindow(PACK.ambStudio, t0, Math.min(9.2, TOTAL_DUR_SEC - t0), 0.0, -37.2, 0.0, 0.45);
    ambZones++;
  }
  // 2) B01 Alpine Dawn Mountain Climb (00:00.0–00:28.5: richer -25.5 dBFS during 3.5s silent climb hook -> -30.5 dBFS during VO!)
  placeSliceWindow(PACK.ambWindMid, 0.00, 3.85, 0.0, -25.5, 0.0, 0.35); ambZones++;
  for (let t0 = 3.55; t0 < 28.50; t0 += 3.6) {
    placeSliceWindow(PACK.ambWindMid, t0, Math.min(4.0, 28.60 - t0), 0.0, -30.5, 0.0, 0.42);
    ambZones++;
  }
  // 3) B09 Zone 2 Portal into Sunset UKM Street (02:44.5–02:53.0 = 164.50..173.00s)
  placeSliceWindow(PACK.ambStreet, 164.40, 8.70, 0.0, -29.2, 0.0, 0.48); ambZones++;
  // 4) B10 Night Observatory Dome & Open Starry Sky (02:58.1–03:16.6 = 178.10..196.60s, J-cut -0.25s!)
  for (let t0 = 177.85; t0 < 196.50; t0 += 3.5) {
    placeSliceWindow(PACK.ambWindLow, t0, Math.min(3.9, 196.65 - t0), 0.0, -29.0, 0.0, 0.42);
    ambZones++;
  }
  // 5) B16 Canyon Suspension Bridge + B17 Golden-Hour Rooftop Terrace (04:51.9–05:12.53 = 291.90..312.53s)
  for (let t0 = 291.65; t0 < 305.90; t0 += 3.6) {
    placeSliceWindow(PACK.ambWindMid, t0, Math.min(4.0, 306.10 - t0), 0.0, -28.2, 0.0, 0.42);
    ambZones++;
  }
  for (let t0 = 305.75; t0 < TOTAL_DUR_SEC - 0.2; t0 += 3.4) {
    const segDur = Math.min(3.7, TOTAL_DUR_SEC - t0);
    placeSliceWindow(PACK.ambWindMid, t0, segDur, 0.0, -30.0, 0.0, 0.60);
    ambZones++;
  }

  const NODE_CHIMES = [PACK.nodeChime1, PACK.nodeChime2, PACK.nodeChime3, PACK.nodeChime4, PACK.nodeChime5, PACK.nodeChime6];
  const FOOTSTEP_POOL = [PACK.stepA, PACK.stepB, PACK.stepC];

  // =========================================================================
  // TRACK A2: LEAD SOUND DESIGNER CUE SHEET (`B01..B17`, 0% Camera Zoom SFX!)
  // =========================================================================
  const SCENE_SFX_MAP = {
    B01: {
      // 3.5s Alpine Climb Hook (real pole-on-rock + footsteps + map/jacket) -> Backpack rations (`bag 2/3`) -> Crampon 3-Layer Lock -> Summit 6 Stones!
      flips:     [[0.32, -0.14]],
      cloths:    [[0.42, -0.10], [6.28, -0.06], [16.15, 0.08]],
      bags:      [[6.34, -0.06, 0], [9.14, 0.10, 1], [12.56, 0.10, 0]],
      poles:     [[0.36, -0.08, 0.96], [1.98, 0.04, 1.04]],
      clicks:    [[6.96, 0.04, 1.06], [16.35, 0.12, 1.08]],
      footsteps: [[0.82, -0.12, 0.96], [1.40, -0.08, 1.02], [2.44, -0.02, 0.98], [3.04, 0.02, 1.04], [7.26, 0.02, 1.00], [16.12, 0.08, 1.02], [16.48, 0.14, 1.06]],
      bounces:   [[7.68, 0.08]],
      poofs:     [[0.38, -0.08], [2.00, 0.04], [14.55, 0.06]],
      focusAirs: [[14.52, 0.06]],
      locks:     [[14.56, 0.06]],
      swooshes:  [[16.55, -0.24, 0.24]],
      swells:    [[24.83, 0.00]],
      distHits:  [[25.55, 0.04]],
      pops:      [[10.15, 0.16], [14.60, 0.16], [19.05, -0.08], [22.65, 0.16], [25.55, 0.04]],
      subPops:   [[9.65, 0.08], [10.12, 0.10], [10.62, 0.12], [17.25, -0.06], [22.20, 0.16]],
      morphs:    [[14.58, 0.06], [19.15, -0.08], [22.58, 0.16], [26.65, -0.18]],
      steppers:  [[24.83, 1, -0.06], [24.94, 2, -0.03], [25.05, 3, -0.01], [25.16, 4, 0.02], [25.27, 5, 0.05], [25.38, 6, 0.08]],
      checks:    [[10.35, 0.16, 1.00], [14.80, 0.16, 1.06], [19.25, -0.08, 1.00], [22.85, 0.16, 1.06], [25.75, 0.04, 1.12]]
    },
    B02: {
      // OTS Briefing Folder Handover (`Multiple Paper Turn`) -> NOC Hall 4 Stable Metrics -> Overloaded 18% Chat Desk (`Iphone Receive` + Radar Alert)!
      multis:   [[0.46, -0.10]],
      clicks:   [[0.72, -0.08, 0.96]],
      pops:     [[1.75, -0.10], [5.90, -0.10], [13.76, -0.22], [15.36, -0.11], [17.34, 0.00], [19.43, 0.11], [22.85, 0.22]],
      bounces:  [[13.76, -0.22], [15.36, -0.11], [17.34, 0.00], [19.43, 0.11], [22.85, 0.22]],
      chats:    [[23.35, 0.12], [23.72, 0.14], [24.10, 0.12]],
      swooshes: [[11.35, -0.22, 0.22]],
      checks:   [[13.94, -0.22, 1.00]],
      crosses:  [[23.05, 0.20]],
      radars:   [[23.08, 0.20]]
    },
    B03: {
      swooshes:  [[10.80, -0.18, 0.18]],
      steppers:  [[1.30, 1, -0.24]],
      pops:      [[5.42, -0.16], [11.30, 0.04], [16.50, 0.16]],
      bounces:   [[8.13, -0.22], [8.87, -0.12], [9.93, -0.02], [16.50, 0.16]],
      subPops:   [[8.15, -0.22], [8.89, -0.12], [9.95, -0.02], [16.95, 0.16], [17.45, 0.16], [17.95, 0.16]],
      footsteps: [[10.35, -0.16, 0.98], [10.85, -0.10, 1.03], [11.35, -0.04, 0.97], [11.85, 0.02, 1.04], [12.35, 0.08, 1.00]],
      morphs:    [[11.48, 0.04]],
      checks:    [[11.65, 0.04, 1.00], [18.45, 0.16, 1.12]]
    },
    B04: {
      // Climax #2 (lt=13.75s): 4 Ascending VRIO Gate Hops -> Pre-Lap Swell (-0.63s) + 3-Layer Golden Crown Reveal!
      steppers: [[1.21, 2, -0.24]],
      subPops:  [[0.28, -0.16], [0.46, -0.05], [0.64, 0.06], [0.82, 0.16], [6.10, -0.18], [6.86, -0.06], [8.74, 0.06], [10.17, 0.18]],
      springs:  [[6.18, 1, -0.18], [7.20, 2, -0.06], [9.15, 3, 0.06], [10.75, 4, 0.18]],
      swells:   [[13.75, 0.16]],
      distHits: [[13.75, 0.16]],
      morphs:   [[13.75, 0.20]],
      pops:     [[13.95, 0.00]],
      tealChimes:[[14.08, 0.20]]
    },
    B05: {
      swooshes:  [[0.30, -0.20, 0.20]],
      pops:      [[2.95, 0.18], [3.05, 0.00], [6.05, 0.00], [6.45, 0.00]],
      footsteps: [[4.20, -0.14, 0.98], [4.65, 0.14, 1.04], [5.10, -0.08, 1.00], [5.55, 0.08, 0.96]],
      bounces:   [[5.95, 0.00]],
      poofs:     [[5.96, 0.00]],
      checks:    [[3.22, 0.18, 1.00]],
      crosses:   [[6.62, 0.00]]
    },
    B06: {
      // Climax #3 (lt=9.85s): Jammed Tower [O] (`Gear cycle` + `Dust_Swoosh` + `Discord_Leave`) -> Pre-Lap Swell + 3-Layer Emerald Module Lock!
      checks:    [[2.89, -0.18, 1.00], [3.58, -0.10, 1.08], [4.57, -0.02, 1.16]],
      gears:     [[5.72, 0.04]],
      poofs:     [[5.80, 0.04]],
      crosses:   [[5.96, 0.04]],
      swells:    [[9.85, 0.04]],
      distHits:  [[9.85, 0.04]],
      bounces:   [[9.85, 0.04]],
      locks:     [[9.86, 0.04]],
      morphs:    [[9.95, 0.04]],
      pops:      [[9.85, 0.04]],
      subPops:   [[10.45, 0.18]],
      tealChimes:[[10.12, 0.04]]
    },
    B07: {
      // ZERO camera pullback SFX!
      steppers: [[1.28, 3, -0.24]],
      pops:     [[4.25, 0.00], [6.25, -0.20], [7.25, 0.20], [9.05, 0.00]],
      subPops:  [[9.12, -0.20], [9.30, 0.00], [9.48, 0.20]],
      checks:   [[6.45, -0.20, 1.00]],
      crosses:  [[7.45, 0.20]],
      morphs:   [[9.72, 0.00]]
    },
    B08: {
      swooshes:  [[11.05, -0.18, 0.18]],
      bounces:   [[2.55, -0.14], [4.05, -0.14], [7.05, 0.12]],
      pops:      [[2.55, -0.14], [4.05, -0.14], [7.05, 0.12], [11.25, 0.00]],
      subPops:   [[7.55, 0.12], [7.75, 0.12], [7.95, 0.12], [11.85, -0.18], [12.35, -0.06], [12.85, 0.06], [13.35, 0.18]],
      footsteps: [[10.45, -0.14, 0.98], [10.90, -0.06, 1.03], [11.35, 0.02, 0.97], [11.80, 0.10, 1.02]],
      crosses:   [[2.72, -0.14], [7.22, 0.12]],
      radars:    [[7.25, 0.12]],
      checks:    [[4.22, -0.14, 1.00], [13.65, 0.18, 1.12]]
    },
    B09: {
      // ZERO camera portal-zoom/pullback SFX! Real paper folder + UKM smartphone chats + kiosk tap!
      steppers:  [[1.36, 4, -0.24]],
      flips:     [[9.32, -0.14]],
      bounces:   [[9.32, -0.14], [10.68, -0.14], [28.05, 0.08]],
      poofs:     [[11.60, -0.14]],
      footsteps: [[19.30, -0.06, 0.98], [19.80, 0.00, 1.03], [20.30, 0.06, 0.97], [26.00, 0.04, 1.00], [26.55, 0.08, 1.04]],
      chats:     [[20.55, 0.08], [22.30, -0.08]],
      clicks:    [[23.95, 0.14, 1.05]],
      pops:      [[1.38, 0.04], [4.32, -0.08], [6.55, 0.10], [12.45, -0.06], [16.05, -0.06], [24.40, 0.14], [28.25, 0.08], [29.25, 0.08]],
      subPops:   [[21.30, -0.08], [21.85, -0.08], [23.90, 0.14]],
      morphs:    [[29.30, 0.08]],
      checks:    [[9.52, -0.14, 1.00], [12.65, -0.06, 1.06], [22.48, -0.08, 1.10], [29.45, 0.08, 1.14]],
      crosses:   [[16.25, -0.06], [24.58, 0.14]]
    },
    B10: {
      // Climax #4 (lt=8.85s): Brass Telescope Knob (`knob 1.wav`) -> ZERO ocular zoom SFX -> Pre-Lap Swell + Comet Alignment -> 4 Optical Wheel Detents!
      steppers:  [[1.19, 5, -0.24]],
      knobs:     [[1.28, 0.04, 1.00], [1.92, 0.04, 1.08], [12.70, 0.00, 0.94], [14.15, 0.00, 1.00], [15.28, 0.00, 1.06], [16.70, 0.00, 1.12]],
      swells:    [[8.85, 0.12]],
      morphs:    [[4.60, -0.14], [8.85, 0.12]],
      pops:      [[5.05, -0.14], [8.95, 0.12], [12.80, -0.12], [14.25, 0.12], [15.38, -0.12], [16.28, 0.12]],
      subPops:   [[7.58, 0.04], [7.70, 0.08], [7.82, 0.12]],
      tealChimes:[[9.15, 0.12]],
      checks:    [[16.48, 0.12, 1.14]]
    },
    B11: {
      // Climax #5 (lt=8.55s -> 10.44s): Heavy GLOBAL Boulder 3-Layer Impact (`Low Boom` + `Broken_Stone_1` + `Dust_Swoosh`) -> FUNGSI Gem Re-Balance!
      swooshes:  [[7.55, -0.16, 0.16]],
      pops:      [[1.25, -0.16], [3.00, -0.16], [4.55, -0.16], [6.35, -0.16], [10.50, 0.14]],
      subPops:   [[1.55, -0.20], [1.70, -0.16], [1.85, -0.12], [4.75, -0.16]],
      morphs:    [[2.95, -0.16], [10.46, 0.14]],
      footsteps: [[6.40, -0.16, 0.98], [6.90, -0.08, 1.04], [7.40, 0.00, 0.97], [7.90, 0.08, 1.02]],
      lowBooms:  [[8.55, 0.06]],
      poles:     [[8.55, 0.06, 0.85]],
      bounces:   [[8.55, 0.06]],
      poofs:     [[8.62, 0.06]],
      swells:    [[10.44, 0.14]],
      locks:     [[10.44, 0.14]],
      crosses:   [[8.72, 0.06]],
      checks:    [[3.18, -0.16, 1.00], [6.52, -0.16, 1.08]],
      tealChimes:[[10.68, 0.14]]
    },
    B12: {
      steppers:  [[1.53, 6, -0.24]],
      subPops:   [[2.60, 0.00]],
      morphs:    [[7.60, 0.12], [13.68, -0.12]],
      pops:      [[7.70, 0.12], [9.25, 0.12], [13.78, -0.12], [14.95, -0.12]],
      swooshes:  [[11.35, 0.12, -0.12]],
      footsteps: [[11.55, 0.06, 1.00], [12.05, -0.06, 1.04]],
      checks:    [[7.88, 0.12, 1.08]]
    },
    B13: {
      // Climax #6 (lt=8.40s): Gear Cycle on Pekerjaan Rutin -> Pre-Lap Focus Air + 3-Layer Golden "ALASAN" Stamp!
      gears:     [[1.40, 0.12]],
      bounces:   [[1.40, 0.12], [5.05, -0.12], [8.40, 0.00]],
      focusAirs: [[8.38, 0.00]],
      distHits:  [[8.40, 0.00]],
      locks:     [[8.41, 0.00]],
      pops:      [[3.45, 0.12], [6.15, -0.12]],
      subPops:   [[9.55, -0.18], [9.70, 0.00], [9.85, 0.18], [10.00, 0.00]],
      swooshes:  [[4.95, 0.10, -0.10]],
      morphs:    [[9.68, 0.00]],
      checks:    [[3.62, 0.12, 1.00], [8.58, 0.00, 1.12]]
    },
    B14: {
      // 5 Progressive QC Conveyor Cycles: Conveyor Slide -> Bila Reject -> Maka Morph + Stepped Bing -> Slot Dock (`metal shut 1` on 5/5)!
      slides:    [[4.65, -0.14], [9.42, -0.14], [14.62, -0.14], [19.86, -0.14], [24.90, -0.14]],
      pops:      [[4.81, -0.06], [7.44, 0.06], [9.58, -0.06], [11.94, 0.06], [14.78, -0.06], [16.56, 0.06], [20.02, -0.06], [21.96, 0.06], [25.06, -0.06], [27.74, 0.06]],
      crosses:   [[5.05, -0.10], [9.82, -0.10], [15.02, -0.10], [20.26, -0.10], [25.30, -0.10]],
      morphs:    [[7.50, 0.08], [12.00, 0.08], [16.62, 0.08], [22.02, 0.08], [27.80, 0.08]],
      checks:    [[7.64, 0.08, 1.000], [12.14, 0.08, 1.055], [16.76, 0.08, 1.115], [22.16, 0.08, 1.178], [27.94, 0.08, 1.245]],
      snaps:     [[9.63, 0.24], [14.80, 0.24], [20.06, 0.24], [25.20, 0.24]],
      shuts:     [[30.78, 0.24]]
    },
    B15: {
      // Climax #7 (lt=18.52..19.48s): 5-Row 1-Page Summary -> Executive Report Folder Handover (`Multiple Paper Turn` + `Cloth` + `Swell 1` + `chime_teal`)!
      swooshes:  [[17.90, -0.14, 0.16]],
      bounces:   [[0.30, -0.04]],
      steppers:  [[1.26, 6, -0.22]],
      pops:      [[4.28, -0.04], [7.08, -0.04], [8.70, -0.04], [11.81, -0.04], [14.76, -0.04], [19.30, 0.12]],
      subPops:   [[16.85, -0.10], [17.02, 0.06]],
      footsteps: [[17.55, 0.02, 0.98], [17.95, 0.06, 1.03], [18.35, 0.10, 1.00]],
      multis:    [[18.52, 0.12]],
      cloths:    [[18.58, 0.12]],
      swells:    [[18.82, 0.12]],
      locks:     [[18.82, 0.12]],
      checks:    [[14.95, -0.04, 1.06]],
      tealChimes:[[19.48, 0.12]]
    },
    B16: {
      // Climax #8 Grand Finale (lt=12.05s): 6 Stepping-Stone Piers -> 3 Bridge Spans -> Pre-Lap Riser (-1.34s) & Swell -> 3-Layer Golden Portal!
      steppers:  [[0.18, 1, -0.16], [0.27, 2, -0.10], [0.36, 3, -0.03], [0.45, 4, 0.03], [0.54, 5, 0.10], [0.63, 6, 0.16]],
      bounces:   [[0.45, -0.12], [4.95, 0.00], [8.72, 0.12]],
      locks:     [[0.46, -0.12], [4.96, 0.00], [8.73, 0.12]],
      pops:      [[1.60, -0.12], [5.10, 0.00], [8.87, 0.12], [12.05, 0.18]],
      footsteps: [[9.05, -0.14, 1.02], [9.65, -0.06, 1.06], [10.25, 0.02, 1.00], [10.85, 0.10, 1.05], [11.45, 0.16, 1.02]],
      risers:    [[12.05, 0.16]],
      swells:    [[12.05, 0.16]],
      lowBooms:  [[12.05, 0.16]],
      morphs:    [[11.95, 0.20]],
      closings:  [[12.12, 0.18]]
    },
    B17: {
      // Strictly ZERO SFX on 3.50s sunset camera pull-back; warm Pop + Teal Chime on "Sampai Jumpa!"
      pops:      [[1.02, 0.16]],
      tealChimes:[[1.18, 0.16]]
    }
  };

  let totalEvents = ambZones;
  let rrIdx = 0;
  for (const blk of BLOCKS) {
    const cues = SCENE_SFX_MAP[blk.code];
    if (!cues) continue;
    const within = (dt) => dt >= -0.45 && dt < blk.dur - 0.04;

    for (const [dt, pan] of (cues.pops || [])) {
      if (within(dt)) { placePackSample(PACK.popMain, blk.vStart + dt, -13.8, pan, 0.97 + ((rrIdx++ % 5) * 0.015), 0.006); totalEvents++; }
    }
    for (const [dt, pan] of (cues.subPops || [])) {
      if (within(dt)) { placePackSample(PACK.popSub, blk.vStart + dt, -15.4, pan, 0.98 + ((rrIdx++ % 4) * 0.02), 0.003); totalEvents++; }
    }
    for (const [dt, stepIdx, pan] of (cues.steppers || [])) {
      if (within(dt)) {
        const chBuf = NODE_CHIMES[Math.max(0, Math.min(5, stepIdx - 1))];
        placePackSample(chBuf, blk.vStart + dt, -15.0, pan, 1.0, 0.004);
        totalEvents++;
      }
    }
    for (const [dt, hopIdx, pan] of (cues.springs || [])) {
      if (within(dt)) {
        const rate = [0.96, 1.06, 1.17, 1.29][Math.max(0, Math.min(3, hopIdx - 1))];
        placePackSample(PACK.popIcon, blk.vStart + dt, -14.6, pan, rate, 0.018);
        placePackSample(PACK.mutedThud, blk.vStart + dt, -17.4, pan, rate, 0.006);
        totalEvents += 2;
      }
    }
    for (const [dt, pan] of (cues.bounces || [])) {
      if (within(dt)) { placePackSample(PACK.thumpProp, blk.vStart + dt, -15.0, pan, 0.96 + ((rrIdx++ % 4) * 0.025), 0.004); totalEvents++; }
    }
    for (const [dt, pan] of (cues.morphs || [])) {
      if (within(dt)) { placePackSample(PACK.liquidSweep, blk.vStart + dt, -16.2, pan, 1.02, 0.12); totalEvents++; }
    }
    for (const [dt, pan] of (cues.poofs || [])) {
      if (within(dt)) { placePackSample(PACK.dustPuff, blk.vStart + dt, -16.4, pan, 1.04, 0.035); totalEvents++; }
    }
    for (const [dt, p0, p1] of (cues.swooshes || [])) {
      if (within(dt)) { placeDynamicPanSample(PACK.swooshPan, blk.vStart + dt, -16.4, p0, p1, 0.21, 1.05); totalEvents++; }
    }
    for (const [dt, pan, pm] of (cues.checks || [])) {
      if (within(dt)) { placePackSample(PACK.checkBing, blk.vStart + dt, -15.2, pan, pm || 1.0, 0.015); totalEvents++; }
    }
    for (const [dt, pan] of (cues.tealChimes || [])) {
      if (within(dt)) { placePackSample(PACK.chimeTeal, blk.vStart + dt, -15.0, pan, 1.0, 0.020); totalEvents++; }
    }
    for (const [dt, pan] of (cues.crosses || [])) {
      if (within(dt)) { placePackSample(PACK.crossReject, blk.vStart + dt, -15.4, pan, 1.0, 0.012); totalEvents++; }
    }
    for (const [dt, pan] of (cues.radars || [])) {
      if (within(dt)) { placePackSample(PACK.alertRadar, blk.vStart + dt, -16.8, pan, 1.0, 0.020); totalEvents++; }
    }
    for (const [dt, pan] of (cues.chats || [])) {
      if (within(dt)) { placePackSample(PACK.chatReceive, blk.vStart + dt, -15.0, pan, 1.0, 0.020); totalEvents++; }
    }
    for (const [dt, pan, ps] of (cues.footsteps || [])) {
      if (within(dt)) {
        const footBuf = FOOTSTEP_POOL[rrIdx++ % FOOTSTEP_POOL.length];
        placePackSample(footBuf, blk.vStart + dt, -17.8, pan, ps || 1.0, 0.012);
        totalEvents++;
      }
    }
    for (const [dt, pan, pm] of (cues.clicks || [])) {
      if (within(dt)) { placePackSample(PACK.mouseClick, blk.vStart + dt, -16.0, pan, pm || 1.0, 0.004); totalEvents++; }
    }
    for (const [dt, pan, pm] of (cues.poles || [])) {
      if (within(dt)) {
        placePackSample(PACK.stoneCrunch, blk.vStart + dt, -15.8, pan, pm || 1.0, 0.025);
        placePackSample(PACK.cutClickMain, blk.vStart + dt, -16.8, pan, pm || 1.0, 0.051);
        totalEvents += 2;
      }
    }
    for (const [dt, pan, bagIdx] of (cues.bags || [])) {
      if (within(dt)) {
        placePackSample(bagIdx ? PACK.bagCheck : PACK.bagOpen, blk.vStart + dt, -16.4, pan, 1.0, 0.08);
        totalEvents++;
      }
    }
    for (const [dt, pan, pm] of (cues.knobs || [])) {
      if (within(dt)) { placePackSample(PACK.knobTurn, blk.vStart + dt, -15.8, pan, pm || 1.0, 0.004); totalEvents++; }
    }
    for (const [dt, pan] of (cues.cloths || [])) {
      if (within(dt)) { placePackSample(PACK.clothMove, blk.vStart + dt, -18.4, pan, 1.0 + ((rrIdx++ % 3) * 0.04), 0.12); totalEvents++; }
    }
    for (const [dt, pan] of (cues.flips || [])) {
      if (within(dt)) { placePackSample(PACK.paperFlip, blk.vStart + dt, -16.0, pan, 1.0, 0.035); totalEvents++; }
    }
    for (const [dt, pan] of (cues.multis || [])) {
      if (within(dt)) { placePackSample(PACK.paperMulti, blk.vStart + dt, -15.8, pan, 1.0, 0.055); totalEvents++; }
    }
    for (const [dt, pan] of (cues.locks || [])) {
      if (within(dt)) { placePackSample(PACK.mechLock, blk.vStart + dt, -15.6, pan, 1.04, 0.28); totalEvents++; }
    }
    for (const [dt, pan] of (cues.shuts || [])) {
      if (within(dt)) { placePackSample(PACK.metalShut, blk.vStart + dt, -15.4, pan, 1.0, 0.012); totalEvents++; }
    }
    for (const [dt, pan] of (cues.snaps || [])) {
      if (within(dt)) { placePackSample(PACK.uiSnap, blk.vStart + dt, -15.8, pan, 1.0, 0.003); totalEvents++; }
    }
    for (const [dt, pan] of (cues.gears || [])) {
      if (within(dt)) { placePackSample(PACK.gearCycle, blk.vStart + dt, -16.2, pan, 1.0, 0.08); totalEvents++; }
    }
    for (const [dt, pan] of (cues.slides || [])) {
      if (within(dt)) { placePackSample(PACK.conveyorSld, blk.vStart + dt, -16.6, pan, 1.04, 0.18); totalEvents++; }
    }
    for (const [dt, pan] of (cues.swells || [])) {
      if (within(dt)) { placePackSample(PACK.swell1, blk.vStart + dt, -20.5, pan, 1.0, 0.63); totalEvents++; }
    }
    for (const [dt, pan] of (cues.risers || [])) {
      if (within(dt)) { placePackSample(PACK.riserBuild, blk.vStart + dt, -19.8, pan, 1.0, 1.34); totalEvents++; }
    }
    for (const [dt, pan] of (cues.focusAirs || [])) {
      if (within(dt)) { placePackSample(PACK.focusAir, blk.vStart + dt, -18.8, pan, 1.0, 0.18); totalEvents++; }
    }
    for (const [dt, pan] of (cues.distHits || [])) {
      if (within(dt)) { placePackSample(PACK.distantHit, blk.vStart + dt, -19.2, pan, 1.0, 0.075); totalEvents++; }
    }
    for (const [dt, pan] of (cues.lowBooms || [])) {
      if (within(dt)) { placePackSample(PACK.lowBoom, blk.vStart + dt, -18.4, pan, 1.0, 0.070); totalEvents++; }
    }
    for (const [dt, pan] of (cues.closings || [])) {
      if (within(dt)) {
        placePackSample(PACK.nodeChime6, blk.vStart + dt, -15.0, pan, 1.0, 0.005);
        placePackSample(PACK.closeChime, blk.vStart + dt + 0.02, -15.2, pan, 1.0, 0.025);
        totalEvents += 2;
      }
    }
  }

  // Subtle Cinematic Scene-Transition Click on major world cuts (skipping B12 -> B13 same-matrix continuity)
  let cutClicks = 0;
  for (let i = 1; i < BLOCKS.length; i++) {
    if (BLOCKS[i - 1].code === 'B12' && BLOCKS[i].code === 'B13') continue;
    const tCut = BLOCKS[i].vStart;
    const rate = 0.98 + ((cutClicks % 3) * 0.02);
    placePackSample(PACK.cutClickMain, tCut, -15.4, 0.0, rate, 0.051);
    placePackSample(PACK.cutClickSnap, tCut, -17.0, 0.0, 1.0, 0.001);
    cutClicks++;
    totalEvents += 2;
  }
  console.log(`  Mixed ${totalEvents} Lead Sound Designer events across B01..B17 (47 verified katalog_sfx.txt assets + ${cutClicks} Cinematic Scene-Cut Clicks, 0 camera-zoom SFX)!`);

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

  const sfxWavPath = path.join(DIR, '_sfx_stereo_raw_kb1_lu2.wav');
  writeStereoWav(sfxWavPath, sfxL, sfxR);

  const preMasterWav = path.join(DIR, '_pre_master_mix_kb1_lu2.wav');
  const duckedRawWav = path.join(DIR, '_sfx_ducked_raw_kb1_lu2.wav');

  // Sadaltager VO upfront; SFX+Ambience gets Vocal-Pocket EQ Carve (-2.5 dB @ 640 Hz, -1.2 dB @ 1850 Hz) + Musical Sidechain Ducking!
  const filterComplex = [
    '[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[vo_main][vo_sc_sfx]',
    '[1:a]aformat=sample_rates=48000:channel_layouts=stereo,equalizer=f=640:width_type=q:width=1.2:g=-2.5,equalizer=f=1850:width_type=q:width=1.4:g=-1.2[sfx_eq]',
    '[sfx_eq][vo_sc_sfx]sidechaincompress=threshold=0.075:ratio=2.25:attack=16:release=185:makeup=1.0,asplit=2[sfx_ducked][sfx_qc]',
    '[vo_main][sfx_ducked]amix=inputs=2:duration=first:dropout_transition=0:normalize=0:weights=1.0 1.0[pre_master]'
  ].join(';');

  execFileSync(FFMPEG, [
    '-y',
    '-i', MASTER_VO_WAV,
    '-i', sfxWavPath,
    '-filter_complex', filterComplex,
    '-map', '[pre_master]',
    '-ar', '48000',
    '-ac', '2',
    '-c:a', 'pcm_s16le',
    preMasterWav,
    '-map', '[sfx_qc]',
    '-ar', '48000',
    '-ac', '2',
    '-c:a', 'pcm_s16le',
    duckedRawWav
  ], { stdio: 'ignore' });

  const pass1 = spawnSync(FFMPEG, [
    '-hide_banner',
    '-i', preMasterWav,
    '-af', 'loudnorm=I=-14.0:TP=-1.5:LRA=11:print_format=json',
    '-f', 'null',
    '-'
  ], { encoding: 'utf8' });

  const stderrStr = pass1.stderr || '';
  const jsonMatch = stderrStr.match(/\{[\s\S]*"input_i"[\s\S]*\}/);
  let loudStats = null;
  if (jsonMatch) {
    try { loudStats = JSON.parse(jsonMatch[0]); } catch {}
  }

  const loudFilter = loudStats
    ? `loudnorm=I=-14.0:TP=-1.6:LRA=11:measured_I=${loudStats.input_i}:measured_TP=${loudStats.input_tp}:measured_LRA=${loudStats.input_lra}:measured_thresh=${loudStats.input_thresh}:offset=${loudStats.target_offset}:linear=true:print_format=summary,alimiter=limit=0.81:attack=2:release=40:level=false,aresample=48000`
    : 'loudnorm=I=-14.0:TP=-1.6:LRA=11,alimiter=limit=0.81:attack=2:release=40:level=false,aresample=48000';

  execFileSync(FFMPEG, [
    '-y',
    '-i', preMasterWav,
    '-af', loudFilter,
    '-ar', '48000',
    '-ac', '2',
    '-c:a', 'pcm_s16le',
    MASTER_AUDIO_WAV
  ], { stdio: 'ignore' });

  const linearGainDb = loudStats ? (-14.0 - parseFloat(loudStats.input_i)) : 0.0;
  execFileSync(FFMPEG, [
    '-y',
    '-i', duckedRawWav,
    '-af', `volume=${linearGainDb.toFixed(3)}dB`,
    '-c:a', 'pcm_s16le',
    DUCKED_SFX_QC_WAV
  ], { stdio: 'ignore' });

  const vd = spawnSync(FFMPEG, [
    '-hide_banner',
    '-ss', '3.60',
    '-to', '308.80',
    '-i', DUCKED_SFX_QC_WAV,
    '-af', 'volumedetect',
    '-f', 'null',
    '-'
  ], { encoding: 'utf8' });
  const vdLines = (vd.stderr || '').split('\n').filter((l) => l.includes('max_volume') || l.includes('mean_volume')).join('\n');
  console.log('Ducked SFX Bus Peak During Active VO (`volumedetect` 3.60..308.80s, linearGain=' + linearGainDb.toFixed(2) + ' dB):\n' + vdLines);

  const ebu = spawnSync(FFMPEG, [
    '-hide_banner',
    '-i', MASTER_AUDIO_WAV,
    '-af', 'ebur128=peak=true',
    '-f', 'null',
    '-'
  ], { encoding: 'utf8' });
  const ebuTail = (ebu.stderr || '').split('\n').slice(-24).join('\n');
  console.log('Master Audio EBU R128 Verification:\n' + ebuTail);

  for (const tmpWav of [sfxWavPath, preMasterWav, duckedRawWav, DUCKED_SFX_QC_WAV]) {
    try { fs.unlinkSync(tmpWav); } catch {}
  }
}

/* ============================================================================
   STEP 2: PARALLEL 12-WORKER HEADLESS CHROME GPU FRAME RENDERING
============================================================================ */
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
        close() {
          try { ws.close(); } catch {}
        }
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
    const userDataDir = path.join(DIR, `.chrome_kb1_lu2_w${workerIdx}`);
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    fs.mkdirSync(userDataDir, { recursive: true });

    let chrome = null;
    try {
      chrome = spawn(CHROME_PATH, [
        '--headless=new',
        '--no-sandbox',
        '--disable-dev-shm-usage',
        '--disable-background-timer-throttling',
        '--disable-backgrounding-occluded-windows',
        '--disable-renderer-backgrounding',
        '--disable-ipc-flooding-protection',
        '--enable-gpu-rasterization',
        '--enable-zero-copy',
        '--ignore-gpu-blocklist',
        '--hide-scrollbars',
        '--mute-audio',
        '--allow-file-access-from-files',
        '--window-size=1920,1080',
        `--user-data-dir=${userDataDir}`,
        '--remote-debugging-port=0',
        url
      ], { stdio: ['ignore', 'pipe', 'pipe'] });

      const browserWsUrl = await new Promise((resolve, reject) => {
        let stderr = '';
        const timer = setTimeout(() => reject(new Error('Timeout waiting for Chrome WS')), 30000);
        chrome.stderr.on('data', (chunk) => {
          stderr += chunk.toString();
          const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
          if (match) {
            clearTimeout(timer);
            resolve(match[1]);
          }
        });
        chrome.on('exit', (code) => {
          clearTimeout(timer);
          reject(new Error(`Chrome exited early with code ${code}`));
        });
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
      await client.send('Emulation.setDeviceMetricsOverride', {
        width: 1920,
        height: 1080,
        deviceScaleFactor: 1,
        mobile: false
      });
      await new Promise((r) => setTimeout(r, 650));
      await client.send('Runtime.evaluate', {
        expression: `document.fonts.ready.then(() => true)`,
        awaitPromise: true
      });

      return {
        chrome,
        client,
        cleanup() {
          client.close();
          try { chrome.kill('SIGKILL'); } catch {}
          try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
        }
      };
    } catch (err) {
      if (chrome) {
        try { chrome.kill('SIGKILL'); } catch {}
      }
      if (retry === 4) throw err;
      await new Promise((r) => setTimeout(r, 600 * (retry + 1)));
    }
  }
}

async function renderAllBrollFrames() {
  const brollOpaqueUrl = `file://${encodeURI(path.join(DIR, 'broll_engine.html'))}?clean=1`;
  const opaqueJobs = [];

  for (const blk of BLOCKS) {
    const numFrames = blk.frames;
    const outSeg = path.join(BLOCKS_OUT_DIR, `seg_${String(blk.idx).padStart(2, '0')}_${blk.code}.mp4`);
    blk.numFrames = numFrames;
    if (!process.argv.includes('--force-blocks') && fs.existsSync(outSeg) && fs.statSync(outSeg).size > 5000) {
      continue;
    }
    const blkDir = path.join(FRAMES_ROOT, `blk_${String(blk.idx).padStart(2, '0')}_${blk.code}`);
    fs.mkdirSync(blkDir, { recursive: true });
    blk.blkDir = blkDir;

    for (let f = 0; f < numFrames; f++) {
      const outFile = path.join(blkDir, `f_${String(f).padStart(5, '0')}.jpg`);
      if (fs.existsSync(outFile) && fs.statSync(outFile).size > 2000) continue;
      const localT = f / FPS;
      const engineT = (blk.slotIdx * 15.0 + localT).toFixed(4);
      opaqueJobs.push({ engineT, slotIdx: blk.slotIdx, outFile });
    }
  }

  if (opaqueJobs.length === 0) return;
  console.log(`[2/4] Rendering ${opaqueJobs.length} JPEG frames across ${WORKERS} Chrome GPU workers...`);
  let qIdx = 0;
  let done = 0;
  const t0 = Date.now();
  const workers = Array.from({ length: Math.min(WORKERS, opaqueJobs.length) }, (_, w) => (async () => {
    let sess = await launchWorkerChrome(w, brollOpaqueUrl);
    while (qIdx < opaqueJobs.length) {
      const job = opaqueJobs[qIdx++];
      try {
        await sess.client.send('Runtime.evaluate', {
          expression: `window.OPENER.seekFrame(${job.engineT}, ${job.slotIdx})`,
          awaitPromise: true
        });
        const shot = await sess.client.send('Page.captureScreenshot', {
          format: 'jpeg',
          quality: 92,
          omitBackground: false,
          optimizeForSpeed: true
        });
        fs.writeFileSync(job.outFile, Buffer.from(shot.data, 'base64'));
        done++;
        if (done % 400 === 0 || done === opaqueJobs.length) {
          const sec = ((Date.now() - t0) / 1000).toFixed(1);
          console.log(`  [LU2 JPEG] ${done}/${opaqueJobs.length} frames (${((done / opaqueJobs.length) * 100).toFixed(1)}%) in ${sec}s`);
        }
      } catch (e) {
        sess.cleanup();
        sess = await launchWorkerChrome(w, brollOpaqueUrl);
        await sess.client.send('Runtime.evaluate', {
          expression: `window.OPENER.seekFrame(${job.engineT}, ${job.slotIdx})`,
          awaitPromise: true
        });
        const shot = await sess.client.send('Page.captureScreenshot', {
          format: 'jpeg',
          quality: 92,
          omitBackground: false,
          optimizeForSpeed: true
        });
        fs.writeFileSync(job.outFile, Buffer.from(shot.data, 'base64'));
        done++;
      }
    }
    sess.cleanup();
  })());
  await Promise.all(workers);
}

/* ============================================================================
   STEP 3: ENCODE ALL 18 BLOCKS INTO 1080p 30FPS MP4 SEGMENTS
============================================================================ */
function encodeAllBlockSegments() {
  console.log('[3/4] Encoding 18 block segments at 30 FPS (1920x1080)...');
  const segmentFiles = [];

  for (const blk of BLOCKS) {
    const outSeg = path.join(BLOCKS_OUT_DIR, `seg_${String(blk.idx).padStart(2, '0')}_${blk.code}.mp4`);
    if (!process.argv.includes('--force-blocks') && fs.existsSync(outSeg) && fs.statSync(outSeg).size > 5000) {
      segmentFiles.push(outSeg);
      continue;
    }

    execFileSync(FFMPEG, [
      '-y',
      '-framerate', String(FPS),
      '-i', path.join(blk.blkDir, 'f_%05d.jpg'),
      '-frames:v', String(blk.numFrames),
      '-c:v', 'libx264',
      '-preset', 'fast',
      '-crf', '16',
      '-pix_fmt', 'yuv420p',
      '-an',
      outSeg
    ], { stdio: 'ignore' });
    segmentFiles.push(outSeg);
    console.log(`  Encoded Block ${String(blk.idx).padStart(2, '0')}/18 (${blk.code} · ${blk.numFrames}f / ${blk.dur.toFixed(2)}s)`);
  }

  return segmentFiles;
}

/* ============================================================================
   STEP 4: CONCATENATE 18 BLOCKS + MUX -14.0 LUFS MASTER AUDIO + VERIFY
============================================================================ */
function stitchAndVerifyFinalVideo(segFiles) {
  const concatListPath = path.join(DIR, 'concat_kb1_lu2_18blocks.txt');
  fs.writeFileSync(
    concatListPath,
    segFiles.map((f) => `file '${f.replace(/'/g, "'\\''")}'`).join('\n'),
    'utf8'
  );

  console.log('[4/4] Stitching 18 blocks + Master Audio (-14.0 LUFS) into 1080p Full Animasi MP4...');
  execFileSync(FFMPEG, [
    '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', concatListPath,
    '-i', MASTER_AUDIO_WAV,
    '-c:v', 'copy',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    '-movflags', '+faststart',
    OUT_1080P_MP4
  ], { stdio: 'inherit' });

  fs.copyFileSync(OUT_1080P_MP4, path.join(DIR, '..', 'Video_Final_TC002_L3_KB1_LU2_1080p.mp4'));
  fs.copyFileSync(OUT_1080P_MP4, OUT_EXT_MP4);
  fs.copyFileSync(OUT_1080P_MP4, ART_FINAL_MP4);

  // Export 8 standalone audio-muxed highlight preview MP4s to ART_DIR for visual & audio review!
  const clipRanges = [
    ['lu2_clip_01_b01_alpine_climb_6stones.mp4',   0.00,  28.50],
    ['lu2_clip_02_b02_b03_noc_resources.mp4',     28.50,  77.30],
    ['lu2_clip_03_b04_b06_vrio_crown_gateO.mp4',  77.30, 116.70],
    ['lu2_clip_04_b07_b08_valuechain_3days.mp4', 116.70, 146.50],
    ['lu2_clip_05_b09_swot_portal_street.mp4',   146.50, 178.10],
    ['lu2_clip_06_b10_b11_observatory_scale.mp4',178.10, 209.70],
    ['lu2_clip_07_b12_b14_matrix_qc_conveyor.mp4',209.70,268.90],
    ['lu2_clip_08_b15_b17_handover_bridge_outro.mp4',268.90, 312.533]
  ];
  for (const [fn, s0, s1] of clipRanges) {
    execFileSync(FFMPEG, [
      '-y', '-ss', s0.toFixed(3), '-t', (s1 - s0).toFixed(3),
      '-i', OUT_1080P_MP4,
      '-c:v', 'libx264', '-preset', 'fast', '-crf', '18',
      '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart',
      path.join(ART_DIR, fn)
    ], { stdio: 'ignore' });
  }

  const ebuFinal = spawnSync(FFMPEG, [
    '-hide_banner',
    '-i', OUT_1080P_MP4,
    '-af', 'ebur128=peak=true',
    '-f', 'null',
    '-'
  ], { encoding: 'utf8' });
  const ebuSummary = (ebuFinal.stderr || '').split('\n').slice(-22).join('\n');
  console.log('FINAL LU2 MP4 EBU R128 LOUDNESS SUMMARY:\n' + ebuSummary);

  const probeJson = execFileSync(FFPROBE, [
    '-v', 'quiet',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    OUT_1080P_MP4
  ], { encoding: 'utf8' });
  const probe = JSON.parse(probeJson);
  const vStream = probe.streams.find((s) => s.codec_type === 'video');
  const aStream = probe.streams.find((s) => s.codec_type === 'audio');
  console.log(`SUCCESS!
  Master 1080p: ${OUT_1080P_MP4}
  Course Output: ${OUT_EXT_MP4}
  Artifact MP4: ${ART_FINAL_MP4}
  Video Stream: ${vStream.width}x${vStream.height} @ ${vStream.r_frame_rate} fps, ${probe.format.duration}s (${(Number(probe.format.size) / 1048576).toFixed(2)} MB)
  Audio Stream: ${aStream.codec_name} ${aStream.sample_rate}Hz (${aStream.channels}ch)`);
}

async function main() {
  const tStart = Date.now();
  buildMasterAudio14Lufs();
  if (process.argv.includes('--audio-check')) {
    console.log('Audio check complete (--audio-check).');
    process.exit(0);
  }
  await renderAllBrollFrames();
  const segFiles = encodeAllBlockSegments();
  stitchAndVerifyFinalVideo(segFiles);
  console.log(`ALL DONE LU2 in ${((Date.now() - tStart) / 1000).toFixed(1)}s!`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
