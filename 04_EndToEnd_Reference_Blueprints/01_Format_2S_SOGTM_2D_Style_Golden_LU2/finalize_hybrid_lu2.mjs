import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from '/Users/macbookpro/Downloads/Programatic Video - SOGTM/growkaz-stickman-studio/node_modules/playwright/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIR = __dirname;
const ART_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const EXT_VIDEO_DIR = '/Users/macbookpro/Downloads/TC-002/Level 3/KB 1/LU 2';
const EXT_PREVIEW_DIR = path.join(EXT_VIDEO_DIR, 'Storyboard_Preview');
const MODERN_SILENT_MP4 = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/growkaz-stickman-studio/projects/tc002-kb1-lu2-modern/build/video_silent.mp4';

const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const FFPROBE = '/opt/homebrew/bin/ffprobe';
const FPS = 30;

const BLOCKS_OUT_DIR = path.join(DIR, '_blocks_kb1_lu2_1080p');
const MASTER_VO_WAV = path.join(DIR, 'vo_master_313s_unbroken.wav');
const MASTER_AUDIO_WAV = path.join(DIR, 'audio_master_kb1_lu2_14lufs.wav');
const DUCKED_SFX_QC_WAV = path.join(DIR, 'sfx_ducked_qc_kb1_lu2.wav');

const OUT_1080P_MP4 = path.join(DIR, 'Video_Final_TC002_L3_KB1_LU2_1080p.mp4');
const OUT_EXT_MP4 = path.join(
  EXT_VIDEO_DIR,
  'TC-002 - Level 3 - KB 1 - LU 2 - Menilai Daya Saing dan Tren Fungsi.mp4'
);
const ART_FINAL_MP4 = path.join(ART_DIR, 'TC002_L3_KB1_LU2_Final.mp4');
const ART_VO_WAV = path.join(ART_DIR, 'VO_Full_Sadaltager_TC002_L3_KB1_LU2.wav');

fs.mkdirSync(BLOCKS_OUT_DIR, { recursive: true });
fs.mkdirSync(ART_DIR, { recursive: true });
fs.mkdirSync(EXT_VIDEO_DIR, { recursive: true });
fs.mkdirSync(EXT_PREVIEW_DIR, { recursive: true });

const BLOCKS = JSON.parse(
  fs.readFileSync(path.join(DIR, 'timeline_tc002_kb1_lu2_manifest.json'), 'utf8')
);
const TOTAL_FRAMES = BLOCKS.reduce((acc, b) => acc + b.frames, 0); // 9390
const TOTAL_DUR_SEC = TOTAL_FRAMES / FPS; // 313.000s

/* ============================================================================
   STEP 1: SLICE MODERN VIDEO (B07..B15 = 4,772 FRAMES) INTO EXACT SEGMENTS
============================================================================ */
function sliceModernBlocks() {
  if (!fs.existsSync(MODERN_SILENT_MP4)) {
    throw new Error(`Modern silent video missing: ${MODERN_SILENT_MP4}`);
  }
  console.log('[1/5] Slicing Modern 2.5D video into exact frame segments B07..B15...');
  let modFrameCursor = 0;
  for (const blk of BLOCKS) {
    if (blk.engine !== 'modern') continue;
    const fStart = modFrameCursor;
    const fEnd = modFrameCursor + blk.frames; // exclusive in trim filter
    modFrameCursor = fEnd;
    const outSeg = path.join(BLOCKS_OUT_DIR, `seg_${String(blk.idx).padStart(2, '0')}_${blk.code}.mp4`);

    execFileSync(FFMPEG, [
      '-y',
      '-i', MODERN_SILENT_MP4,
      '-vf', `trim=start_frame=${fStart}:end_frame=${fEnd},setpts=PTS-STARTPTS`,
      '-frames:v', String(blk.frames),
      '-r', String(FPS),
      '-c:v', 'libx264',
      '-preset', 'fast',
      '-crf', '16',
      '-pix_fmt', 'yuv420p',
      '-an',
      outSeg,
    ], { stdio: 'ignore' });
    console.log(`  Sliced ${blk.code} -> frames [${fStart}..${fEnd - 1}] (${blk.frames}f = ${blk.dur.toFixed(2)}s)`);
  }
  console.log(`  Total Modern frames sliced: ${modFrameCursor} (expected 4772).`);
}

/* ============================================================================
   STEP 2: UNBROKEN MASTER VO + 1:1 POP-UP & SWOOSH SFX + -14.0 LUFS MASTERING
============================================================================ */
function buildMasterAudio14Lufs() {
  console.log('[2/5] Building unbroken 313.000s Master VO + 1:1 Pop-Up & Slide Swoosh SFX (-14.0 LUFS)...');
  const vo1Path = path.join(DIR, 'vo', 'VO 1.wav');
  const vo2Path = path.join(DIR, 'vo', 'VO 2.wav');
  const vo3Path = path.join(DIR, 'vo', 'VO 3.wav');

  const voFilter = [
    `aevalsrc=0:c=stereo:s=48000:d=${TOTAL_DUR_SEC.toFixed(3)}[sil]`,
    `[0:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=800|800[v1]`,
    `[1:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=73400|73400[v2]`,
    `[2:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=176900|176900[v3]`,
    `[sil][v1][v2][v3]amix=inputs=4:duration=first:dropout_transition=0:normalize=0,highpass=f=75,loudnorm=I=-14.0:TP=-1.5:LRA=11[vo_out]`,
  ].join(';');

  execFileSync(FFMPEG, [
    '-y',
    '-i', vo1Path,
    '-i', vo2Path,
    '-i', vo3Path,
    '-filter_complex', voFilter,
    '-map', '[vo_out]',
    '-ar', '48000',
    '-ac', '2',
    '-c:a', 'pcm_s16le',
    MASTER_VO_WAV,
  ], { stdio: 'ignore' });
  fs.copyFileSync(MASTER_VO_WAV, ART_VO_WAV);

  const sampleRate = 48000;
  const totalSamples = Math.ceil((TOTAL_DUR_SEC + 0.5) * sampleRate);
  const sfxL = new Float32Array(totalSamples);
  const sfxR = new Float32Array(totalSamples);
  const dbToAmp = (db) => Math.pow(10, db / 20);

  // Subtle warm studio room tone (-31.5 dB FS)
  let ambLP1 = 0, ambLP2 = 0;
  const ambAmp = dbToAmp(-31.5);
  for (let i = 0; i < totalSamples; i++) {
    const white = ((Math.sin(i * 12.9898) * 43758.5453) % 1);
    ambLP1 = ambLP1 * 0.992 + (white - 0.5) * 0.008;
    ambLP2 = ambLP2 * 0.985 + ambLP1 * 0.015;
    const v = ambLP2 * ambAmp;
    sfxL[i] += v;
    sfxR[i] += v;
  }

  function panGains(pan = 0.0) {
    const p = Math.max(-0.35, Math.min(0.35, pan));
    const angle = ((p + 1) * Math.PI) / 4;
    return [Math.cos(angle), Math.sin(angle)];
  }

  function addPop(atSec, freqStart = 470, freqEnd = 940, dur = 0.068, peakDb = -13.6, pan = 0.0) {
    const amp = dbToAmp(peakDb);
    const [gL, gR] = panGains(pan);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(dur * sampleRate);
    const temp = new Float32Array(len);
    let maxAbs = 0, phase = 0, clickPhase = 0;
    for (let i = 0; i < len; i++) {
      const p = i / len;
      const t = i / sampleRate;
      const bodyEnv = Math.sin(Math.PI * Math.pow(p, 0.72)) * Math.exp(-p * 2.35);
      const freq = freqStart + (freqEnd - freqStart) * Math.pow(p, 0.62);
      phase += (2 * Math.PI * freq) / sampleRate;
      const body = Math.sin(phase) * 0.78 + Math.sin(phase * 2.0) * 0.22;
      const clickEnv = Math.min(1, t / 0.0005) * Math.exp(-t * 360);
      clickPhase += (2 * Math.PI * 2050) / sampleRate;
      const val = body * bodyEnv + Math.sin(clickPhase) * clickEnv * 0.42;
      temp[i] = val;
      if (Math.abs(val) > maxAbs) maxAbs = Math.abs(val);
    }
    const norm = maxAbs > 1e-6 ? 1.0 / maxAbs : 1.0;
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const s = temp[i] * norm * amp;
      sfxL[start + i] += s * gL;
      sfxR[start + i] += s * gR;
    }
  }

  function addCheckChime(atSec, peakDb = -16.4, pan = 0.14) {
    const amp = dbToAmp(peakDb);
    const [gL, gR] = panGains(pan);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(0.135 * sampleRate);
    const temp = new Float32Array(len);
    let maxAbs = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.003) * Math.exp(-t * 24.0);
      const sig = (Math.sin(2 * Math.PI * 880 * t) * 0.68 + Math.sin(2 * Math.PI * 1318.5 * t) * 0.32) * env;
      temp[i] = sig;
      if (Math.abs(sig) > maxAbs) maxAbs = Math.abs(sig);
    }
    const norm = maxAbs > 1e-6 ? 1.0 / maxAbs : 1.0;
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const s = temp[i] * norm * amp;
      sfxL[start + i] += s * gL;
      sfxR[start + i] += s * gR;
    }
  }

  function addCrossAlert(atSec, peakDb = -16.8, pan = -0.14) {
    const amp = dbToAmp(peakDb);
    const [gL, gR] = panGains(pan);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(0.120 * sampleRate);
    const temp = new Float32Array(len);
    let maxAbs = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 22.0);
      const sig = (Math.sin(2 * Math.PI * 235 * t) * 0.68 + Math.sin(2 * Math.PI * 175 * t) * 0.32) * env;
      temp[i] = sig;
      if (Math.abs(sig) > maxAbs) maxAbs = Math.abs(sig);
    }
    const norm = maxAbs > 1e-6 ? 1.0 / maxAbs : 1.0;
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const s = temp[i] * norm * amp;
      sfxL[start + i] += s * gL;
      sfxR[start + i] += s * gR;
    }
  }

  // Filtered airy horizontal Swoosh SFX (strictly for lateral camera tracks & slide transitions — NEVER camera zoom!)
  function addSwoosh(atSec, dur = 0.22, peakDb = -15.4, dir = 1) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(dur * sampleRate);
    const temp = new Float32Array(len);
    let maxAbs = 0, bp1 = 0, bp2 = 0, swPhase = 0;
    for (let i = 0; i < len; i++) {
      const p = i / len;
      const env = Math.sin(Math.PI * p) * Math.sin(Math.PI * Math.pow(p, 0.85));
      const n = (((Math.sin((i + 17) * 78.233) * 43758.5453) % 1) - 0.5) * 2;
      const fc = 320 + 980 * Math.sin(Math.PI * p);
      const alphaF = Math.min(0.45, (2 * Math.PI * fc) / sampleRate);
      bp1 += alphaF * (n - bp1);
      bp2 += alphaF * 0.42 * (bp1 - bp2);
      const band = bp1 - bp2;
      swPhase += (2 * Math.PI * (190 + 220 * p)) / sampleRate;
      const val = (band * 0.82 + Math.sin(swPhase) * 0.18) * env;
      temp[i] = val;
      if (Math.abs(val) > maxAbs) maxAbs = Math.abs(val);
    }
    const norm = maxAbs > 1e-6 ? 1.0 / maxAbs : 1.0;
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const p = i / len;
      const pan = dir * (-0.28 + 0.56 * p);
      const [gL, gR] = panGains(pan);
      const s = temp[i] * norm * amp;
      sfxL[start + i] += s * gL;
      sfxR[start + i] += s * gR;
    }
  }

  // Exact 1:1 cues synchronized to spoken word timestamps & horizontal slide transitions
  const SCENE_SFX_MAP = {
    B01: {
      pops: [[0.85, 0.0], [1.80, -0.18], [4.80, 0.18], [10.90, -0.18], [15.20, 0.18]],
      checks: [[6.20, -0.18], [13.80, -0.18], [18.50, 0.18]],
      swooshes: [[9.40, 1]],
    },
    B02: {
      pops: [[0.60, 0.0], [12.80, -0.22], [15.30, 0.0], [17.70, 0.22], [20.00, -0.16], [24.10, 0.16]],
      checks: [[13.80, -0.22]],
      crosses: [[25.50, 0.16]],
      swooshes: [[11.60, 1]],
    },
    B03: {
      pops: [[0.30, 0.0], [1.60, -0.20], [5.80, 0.20], [10.80, 0.0], [14.50, 0.0]],
      checks: [[2.40, -0.20], [6.60, 0.20], [18.20, 0.0]],
      swooshes: [[10.20, 1]],
    },
    B04: {
      pops: [[0.30, 0.0], [2.40, -0.24], [4.50, -0.08], [6.50, 0.08], [8.80, 0.24], [11.60, 0.0]],
      checks: [[3.20, -0.24], [5.20, -0.08], [7.20, 0.08], [9.60, 0.24], [13.20, 0.0]],
      swooshes: [[2.10, 1]],
    },
    B05: {
      pops: [[0.30, 0.0], [0.60, -0.18], [4.20, 0.18]],
      checks: [[2.80, -0.18]],
      crosses: [[6.80, 0.18]],
      swooshes: [[3.25, -1]],
    },
    B06: {
      pops: [[0.30, 0.0], [1.20, -0.18], [4.50, 0.18], [9.20, 0.0]],
      checks: [[2.50, -0.18], [10.60, 0.0]],
      crosses: [[6.20, 0.18]],
      swooshes: [[5.30, 1]],
    },
    // Modern Segment B07..B15 (exact offsets from mt = globalT - 112.3667)
    B07: {
      pops: [[0.15, 0.0], [1.45, -0.22], [3.20, 0.0], [4.10, 0.22], [5.75, 0.0], [6.72, 0.0], [9.25, 0.0], [11.05, 0.0]],
      checks: [[5.90, 0.0], [11.20, 0.0]],
      crosses: [[6.90, 0.0]],
      swooshes: [[0.05, 1]],
    },
    B08: {
      pops: [[0.12, 0.0], [1.27, -0.20], [4.27, -0.20], [7.97, 0.20], [9.77, 0.20], [12.62, -0.24], [13.52, -0.08], [14.42, 0.08], [15.22, 0.24], [16.22, 0.0]],
      checks: [[4.47, -0.20], [16.57, 0.0]],
      crosses: [[10.97, 0.20]],
      swooshes: [[6.20, 1], [12.25, 1]],
    },
    B09: {
      pops: [[0.17, 0.0], [2.62, -0.18], [5.52, 0.18], [8.02, -0.18], [10.22, 0.18], [11.77, -0.20], [14.92, 0.20]],
      checks: [[8.37, -0.18], [13.27, -0.20]],
      crosses: [[10.47, 0.18]],
      swooshes: [[11.60, 1]],
    },
    B10: {
      pops: [[0.08, 0.0], [0.18, -0.20], [4.12, 0.20], [7.52, -0.18], [9.97, 0.18]],
      checks: [[2.77, -0.20], [9.17, -0.18]],
      crosses: [[5.97, 0.20], [10.77, 0.18]],
      swooshes: [[7.35, 1]],
    },
    B11: {
      pops: [[0.12, 0.0], [4.07, -0.20], [7.67, 0.20], [12.32, -0.24], [14.17, -0.08], [15.67, 0.08], [17.42, 0.24]],
      checks: [[10.27, 0.20], [17.65, 0.24]],
      swooshes: [[11.55, 1]],
    },
    B12: {
      pops: [[0.08, 0.0], [0.35, -0.22], [2.13, 0.20], [4.38, -0.22], [6.83, 0.20], [9.28, -0.18], [11.33, 0.18]],
      checks: [[2.83, 0.20], [7.63, 0.20], [12.03, 0.18]],
      crosses: [[10.43, -0.18]],
      swooshes: [[9.05, 1]],
    },
    B13: {
      pops: [[0.17, 0.0], [2.10, -0.15], [5.27, 0.20], [9.47, 0.20], [11.77, -0.20]],
      checks: [[7.47, 0.20]],
      swooshes: [[0.05, 1]],
    },
    B14: {
      pops: [[0.08, 0.0], [0.18, 0.20], [5.37, -0.20], [8.52, -0.18], [10.31, 0.18]],
      checks: [[8.87, -0.18], [10.87, 0.18]],
    },
    B15: {
      pops: [[0.12, 0.0], [4.02, -0.20], [6.77, 0.20], [9.27, -0.20], [11.37, 0.20], [14.32, -0.20], [16.32, 0.20], [20.27, -0.20], [22.02, 0.20], [26.37, -0.20], [28.52, 0.20]],
      checks: [[7.12, 0.20], [11.72, 0.20], [16.67, 0.20], [22.37, 0.20], [28.87, 0.20]],
      crosses: [[4.37, -0.20], [9.62, -0.20], [14.67, -0.20], [20.62, -0.20], [26.72, -0.20]],
      swooshes: [[9.10, 1], [14.25, 1], [20.10, 1], [26.20, 1]],
    },
    B16: {
      pops: [[0.40, -0.16], [5.80, -0.16], [11.20, -0.16], [14.20, 0.18]],
      checks: [[3.20, -0.16], [8.80, -0.16], [13.50, -0.16], [18.50, 0.18]],
      swooshes: [[0.06, -1], [16.80, 1]],
    },
    B17: {
      pops: [[0.25, 0.0], [0.60, -0.22], [3.40, 0.0], [7.50, 0.22]],
      checks: [[1.15, -0.22], [3.95, 0.0], [8.05, 0.22]],
      swooshes: [[3.10, 1]],
    },
    B18: {
      pops: [[0.20, 0.0]],
      // Pure gentle camera dolly-out on B18 -> 0 camera zoom SFX (Rule 9)
    },
  };

  let popCnt = 0, swooshCnt = 0;
  for (const blk of BLOCKS) {
    const cues = SCENE_SFX_MAP[blk.code];
    if (!cues) continue;
    for (const [dt, pan] of (cues.pops || [])) {
      if (dt < blk.dur - 0.05) { addPop(blk.vStart + dt, 470, 940, 0.068, -13.6, pan); popCnt++; }
    }
    for (const [dt, pan] of (cues.checks || [])) {
      if (dt < blk.dur - 0.05) addCheckChime(blk.vStart + dt, -16.4, pan);
    }
    for (const [dt, pan] of (cues.crosses || [])) {
      if (dt < blk.dur - 0.05) addCrossAlert(blk.vStart + dt, -16.8, pan);
    }
    for (const [dt, dir] of (cues.swooshes || [])) {
      if (dt < blk.dur - 0.1) { addSwoosh(blk.vStart + dt, 0.22, -15.4, dir); swooshCnt++; }
    }
  }
  console.log(`  Synthesized ${popCnt} 1:1 Pop-Up SFX + ${swooshCnt} horizontal Swoosh SFX (0 camera-zoom SFX).`);

  const sfxWavPath = path.join(DIR, '_sfx_stereo_raw_kb1_lu2.wav');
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
    const l = Math.max(-0.98, Math.min(0.98, sfxL[i]));
    const r = Math.max(-0.98, Math.min(0.98, sfxR[i]));
    wavBuf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    wavBuf.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }
  fs.writeFileSync(sfxWavPath, wavBuf);

  const preMasterWav = path.join(DIR, '_pre_master_mix_kb1_lu2.wav');
  const duckedRawWav = path.join(DIR, '_sfx_ducked_raw_kb1_lu2.wav');
  const filterComplex = [
    '[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[vo_main][vo_sc]',
    '[1:a]aformat=sample_rates=48000:channel_layouts=stereo,equalizer=f=640:width_type=q:width=1.2:g=-3.0,equalizer=f=1850:width_type=q:width=1.4:g=-1.5[sfx_eq]',
    '[sfx_eq][vo_sc]sidechaincompress=threshold=0.085:ratio=1.95:attack=16:release=175:makeup=1.0,asplit=2[sfx_ducked][sfx_qc]',
    '[vo_main][sfx_ducked]amix=inputs=2:duration=first:dropout_transition=0:normalize=0:weights=1.0 1.0[pre_master]',
  ].join(';');

  execFileSync(FFMPEG, [
    '-y',
    '-i', MASTER_VO_WAV,
    '-i', sfxWavPath,
    '-filter_complex', filterComplex,
    '-map', '[pre_master]', '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', preMasterWav,
    '-map', '[sfx_qc]', '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', duckedRawWav,
  ], { stdio: 'ignore' });

  const pass1 = spawnSync(FFMPEG, [
    '-hide_banner', '-i', preMasterWav,
    '-af', 'loudnorm=I=-14.0:TP=-1.0:LRA=11:print_format=json',
    '-f', 'null', '-',
  ], { encoding: 'utf8' });
  const jsonMatch = (pass1.stderr || '').match(/\{[\s\S]*"input_i"[\s\S]*\}/);
  let loudStats = null;
  if (jsonMatch) { try { loudStats = JSON.parse(jsonMatch[0]); } catch {} }

  const loudFilter = loudStats
    ? `loudnorm=I=-14.0:TP=-1.0:LRA=11:measured_I=${loudStats.input_i}:measured_TP=${loudStats.input_tp}:measured_LRA=${loudStats.input_lra}:measured_thresh=${loudStats.input_thresh}:offset=${loudStats.target_offset}:linear=true:print_format=summary,aresample=48000`
    : 'loudnorm=I=-14.0:TP=-1.0:LRA=11,aresample=48000';

  execFileSync(FFMPEG, [
    '-y', '-i', preMasterWav, '-af', loudFilter,
    '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', MASTER_AUDIO_WAV,
  ], { stdio: 'ignore' });

  const linearGainDb = loudStats ? (-14.0 - parseFloat(loudStats.input_i)) : 0.0;
  execFileSync(FFMPEG, [
    '-y', '-i', duckedRawWav, '-af', `volume=${linearGainDb.toFixed(3)}dB`,
    '-c:a', 'pcm_s16le', DUCKED_SFX_QC_WAV,
  ], { stdio: 'ignore' });

  const vd = spawnSync(FFMPEG, [
    '-hide_banner', '-ss', '1.00', '-to', '310.00', '-i', DUCKED_SFX_QC_WAV,
    '-af', 'volumedetect', '-f', 'null', '-',
  ], { encoding: 'utf8' });
  console.log('  Ducked SFX Bus Peak:\n' + (vd.stderr || '').split('\n').filter(l => l.includes('max_volume') || l.includes('mean_volume')).join('\n'));

  for (const tmp of [sfxWavPath, preMasterWav, duckedRawWav, DUCKED_SFX_QC_WAV]) {
    try { fs.unlinkSync(tmp); } catch {}
  }
}

/* ============================================================================
   STEP 3: CONCAT 18 HYBRID BLOCKS + MASTER AUDIO -> FINAL 1080P MP4
============================================================================ */
function stitchMasterVideo() {
  console.log('[3/5] Stitching 18 blocks (Vintage 3D + Modern 2.5D) + -14.0 LUFS Master Audio...');
  const segFiles = BLOCKS.map((blk) => {
    const p = path.join(BLOCKS_OUT_DIR, `seg_${String(blk.idx).padStart(2, '0')}_${blk.code}.mp4`);
    if (!fs.existsSync(p)) throw new Error(`Missing block MP4: ${p}`);
    return p;
  });

  const concatListPath = path.join(DIR, 'concat_kb1_lu2_18blocks.txt');
  fs.writeFileSync(
    concatListPath,
    segFiles.map((f) => `file '${f.replace(/'/g, "'\\''")}'`).join('\n'),
    'utf8'
  );

  execFileSync(FFMPEG, [
    '-y',
    '-f', 'concat', '-safe', '0', '-i', concatListPath,
    '-i', MASTER_AUDIO_WAV,
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '18',
    '-x264-params', 'aq-mode=3:aq-strength=1.05',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k',
    '-shortest', '-movflags', '+faststart',
    OUT_1080P_MP4,
  ], { stdio: 'inherit' });

  fs.copyFileSync(OUT_1080P_MP4, OUT_EXT_MP4);
  fs.copyFileSync(OUT_1080P_MP4, ART_FINAL_MP4);

  const ebu = spawnSync(FFMPEG, ['-hide_banner', '-i', OUT_1080P_MP4, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' });
  console.log('  Final MP4 EBU R128:\n' + (ebu.stderr || '').split('\n').slice(-18).join('\n'));

  const probe = JSON.parse(execFileSync(FFPROBE, ['-v', 'quiet', '-print_format', 'json', '-show_format', '-show_streams', OUT_1080P_MP4], { encoding: 'utf8' }));
  const vs = probe.streams.find(s => s.codec_type === 'video');
  console.log(`  Verified Master MP4: ${vs.width}x${vs.height} @ ${vs.r_frame_rate} fps, duration=${probe.format.duration}s`);
}

/* ============================================================================
   STEP 4: EXPORT PER-BLOCK MUXED CLIPS & SNAPSHOTS INTO ARTIFACT DIR
============================================================================ */
function exportArtifactPreviews() {
  console.log('[4/5] Exporting 18 per-block muxed MP4 clips + _a.jpg / .jpg snapshots into Artifact Dir...');
  for (const blk of BLOCKS) {
    const codeLo = blk.code.toLowerCase();
    const segVideo = path.join(BLOCKS_OUT_DIR, `seg_${String(blk.idx).padStart(2, '0')}_${blk.code}.mp4`);
    const clipOut = path.join(ART_DIR, `tc002_kb1_lu2_${codeLo}.mp4`);
    const snapA = path.join(ART_DIR, `tc002_kb1_lu2_${codeLo}_a.jpg`);
    const snapB = path.join(ART_DIR, `tc002_kb1_lu2_${codeLo}.jpg`);

    // Mux exact audio slice with block video
    execFileSync(FFMPEG, [
      '-y',
      '-i', segVideo,
      '-ss', blk.vStart.toFixed(4),
      '-t', blk.dur.toFixed(4),
      '-i', MASTER_AUDIO_WAV,
      '-c:v', 'copy',
      '-c:a', 'aac', '-b:a', '160k',
      '-shortest', '-movflags', '+faststart',
      clipOut,
    ], { stdio: 'ignore' });

    const tA = Math.min(blk.dur - 0.15, Math.max(0.25, blk.dur * 0.30));
    const tB = Math.min(blk.dur - 0.15, Math.max(0.45, blk.dur * 0.80));
    execFileSync(FFMPEG, ['-y', '-ss', tA.toFixed(3), '-i', segVideo, '-frames:v', '1', '-q:v', '2', snapA], { stdio: 'ignore' });
    execFileSync(FFMPEG, ['-y', '-ss', tB.toFixed(3), '-i', segVideo, '-frames:v', '1', '-q:v', '2', snapB], { stdio: 'ignore' });
    fs.copyFileSync(snapB, path.join(EXT_PREVIEW_DIR, `tc002_kb1_lu2_${codeLo}.jpg`));
  }
}

/* ============================================================================
   STEP 5: RENDER HIGH-RES STORYBOARD MASTER SHEET (18 HYBRID CARDS)
============================================================================ */
function fmtMMSS(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec - m * 60).toFixed(2).padStart(5, '0');
  return `${String(m).padStart(2, '0')}:${s}`;
}

async function renderStoryboardMasterSheet() {
  console.log('[5/5] Rendering Storyboard_Master_Sheet_TC002_KB1_LU2.jpg (3x6 Hybrid Sheet)...');
  const cardsHtml = BLOCKS.map((blk) => {
    const codeLo = blk.code.toLowerCase();
    const imgPath = path.join(ART_DIR, `tc002_kb1_lu2_${codeLo}.jpg`);
    const b64 = fs.readFileSync(imgPath).toString('base64');
    const isVintage = blk.engine === 'vintage';
    const badgeBg = isVintage ? '#f5c451' : '#c6ff3d';
    const badgeTxt = isVintage ? '2D VINTAGE · 3D WORLD' : '2D MODERN · RIM-LIT 2.5D';
    return `
      <div class="card">
        <div class="thumb-wrap">
          <img src="data:image/jpeg;base64,${b64}" />
          <div class="code-pill">${String(blk.idx).padStart(2, '0')} · ${blk.code}</div>
          <div class="style-pill" style="background:${badgeBg}">${badgeTxt}</div>
          <div class="time-pill">${fmtMMSS(blk.vStart)} – ${fmtMMSS(blk.vEnd)} (${blk.dur.toFixed(1)}s)</div>
        </div>
        <div class="meta">
          <div class="env">${blk.envName}</div>
          <div class="vo">"${blk.vo.slice(0, 125)}${blk.vo.length > 125 ? '…' : ''}"</div>
        </div>
      </div>
    `;
  }).join('\n');

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 2400px;
    background: #0b1623;
    color: #f4f8fb;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    padding: 44px;
  }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #122438;
    border-radius: 22px;
    padding: 28px 36px;
    margin-bottom: 32px;
  }
  .header h1 { font-size: 34px; font-weight: 800; color: #ffffff; letter-spacing: 0.4px; }
  .header p { font-size: 19px; color: #9ec5df; margin-top: 8px; }
  .badges { display: flex; gap: 14px; }
  .hbadge { padding: 10px 20px; border-radius: 999px; font-weight: 800; font-size: 16px; color: #091820; }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 26px;
  }
  .card {
    background: #13253a;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 10px 26px rgba(0,0,0,0.32);
  }
  .thumb-wrap { position: relative; width: 100%; aspect-ratio: 16 / 9; background: #000; }
  .thumb-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .code-pill {
    position: absolute; top: 12px; left: 12px;
    background: rgba(9, 20, 34, 0.88); color: #fff;
    padding: 6px 14px; border-radius: 999px; font-weight: 800; font-size: 15px;
  }
  .style-pill {
    position: absolute; top: 12px; right: 12px;
    color: #081c15; padding: 6px 14px; border-radius: 999px; font-weight: 900; font-size: 13px; letter-spacing: 0.5px;
  }
  .time-pill {
    position: absolute; bottom: 10px; right: 12px;
    background: rgba(9, 20, 34, 0.86); color: #d6f5ff;
    padding: 5px 12px; border-radius: 999px; font-weight: 700; font-size: 14px;
  }
  .meta { padding: 16px 20px 20px; }
  .env { font-size: 17px; font-weight: 800; color: #e9f6ff; margin-bottom: 6px; line-height: 1.35; }
  .vo { font-size: 14px; color: #9ab8d1; line-height: 1.45; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <h1>TC-002 · Level 3 · KB 1 · LU 2 — Menilai Daya Saing dan Tren Fungsi</h1>
      <p>Master Storyboard Sheet (18 Blok · 05:13.00 / 313.0s · 1920×1080 @ 30fps · -14.0 LUFS) — Hybrid 2D Vintage 3D + 2D Modern Rim-Lit 2.5D</p>
    </div>
    <div class="badges">
      <div class="hbadge" style="background:#f5c451">9 Blok · 2D Vintage (3D Hand-Painted)</div>
      <div class="hbadge" style="background:#c6ff3d">9 Blok · 2D Modern (Rim-Lit 2.5D)</div>
    </div>
  </div>
  <div class="grid">${cardsHtml}</div>
</body>
</html>`;

  const sheetHtmlPath = path.join(DIR, 'Storyboard_Master_Sheet_TC002_KB1_LU2.html');
  const sheetJpgLocal = path.join(DIR, 'Storyboard_Master_Sheet_TC002_KB1_LU2.jpg');
  const sheetJpgArt = path.join(ART_DIR, 'Storyboard_Master_Sheet_TC002_KB1_LU2.jpg');
  const sheetJpgExt = path.join(EXT_PREVIEW_DIR, 'Storyboard_Master_Sheet_TC002_KB1_LU2.jpg');

  fs.writeFileSync(sheetHtmlPath, html, 'utf8');
  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  const page = await browser.newPage({ viewport: { width: 2400, height: 1600 } });
  await page.setContent(html, { waitUntil: 'load' });
  await page.screenshot({ path: sheetJpgLocal, type: 'jpeg', quality: 92, fullPage: true });
  await browser.close();

  fs.copyFileSync(sheetJpgLocal, sheetJpgArt);
  fs.copyFileSync(sheetJpgLocal, sheetJpgExt);
  console.log(`  Saved Master Sheet -> ${sheetJpgArt}`);
}

async function main() {
  const t0 = Date.now();
  sliceModernBlocks();
  buildMasterAudio14Lufs();
  stitchMasterVideo();
  exportArtifactPreviews();
  await renderStoryboardMasterSheet();
  console.log(`\nALL DONE TC002_L3_KB1_LU2 HYBRID PIPELINE in ${((Date.now() - t0) / 1000).toFixed(1)}s!`);
}

main().catch((err) => {
  console.error('FATAL:', err);
  process.exit(1);
});
