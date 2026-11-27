import { spawn, execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIR = __dirname;
const ART_DIR = '/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9';
const EXT_VIDEO_DIR = '/Volumes/Crayon_2/CORPU_SOGTM/Bahan Edit_HPL/Prioritas 3/TC-271/Level 3/KB 3/LU 3/Video';
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const FFPROBE = '/opt/homebrew/bin/ffprobe';

const FPS = 30;
const TOTAL_FRAMES = 4458;                // 4458 / 30 = 148.6000s (02:28.60)
const TOTAL_DUR_SEC = TOTAL_FRAMES / FPS; // 148.6000s
const WORKERS = 3;

const FRAMES_DIR = path.join(DIR, '.frames_kb3_lu3_1080p');
const RAW_VO_WAV = path.join(DIR, 'vo', 'VO_Full_Sadaltager_TC271_L3_KB3_LU3.wav');
const MASTER_AUDIO_WAV = path.join(DIR, 'vo', 'audio_master_kb3_lu3_14lufs.wav');
const DUCKED_SFX_QC_WAV = path.join(DIR, 'vo', '_sfx_ducked_postgain_kb3_lu3.wav');
const OUT_1080P_MP4 = path.join(DIR, 'Video_Final_TC271_L3_KB3_LU3_1080p.mp4');
const ART_FINAL_MP4 = path.join(ART_DIR, 'TC271_L3_KB3_LU3_Final.mp4');

// Exact 1:1 Real-Time 18-Block Timeline (Zero Time-Stretching; unbroken continuous Sadaltager VO = 148.605s)
const BLOCKS = [
  { idx: 1,  code: 'TH01', slot: 0,  vStart: 0.00,   vEnd: 7.83   },
  { idx: 2,  code: 'B01',  slot: 1,  vStart: 7.83,   vEnd: 13.52  },
  { idx: 3,  code: 'TH02', slot: 2,  vStart: 13.52,  vEnd: 19.14  },
  { idx: 4,  code: 'B02',  slot: 3,  vStart: 19.14,  vEnd: 24.87  },
  { idx: 5,  code: 'B03',  slot: 4,  vStart: 24.87,  vEnd: 34.01  },
  { idx: 6,  code: 'B04',  slot: 5,  vStart: 34.01,  vEnd: 39.00  },
  { idx: 7,  code: 'B05',  slot: 6,  vStart: 39.00,  vEnd: 44.76  },
  { idx: 8,  code: 'B06',  slot: 7,  vStart: 44.76,  vEnd: 56.81  },
  { idx: 9,  code: 'TH03', slot: 8,  vStart: 56.81,  vEnd: 63.14  },
  { idx: 10, code: 'B07',  slot: 9,  vStart: 63.14,  vEnd: 75.41  },
  { idx: 11, code: 'TH04', slot: 10, vStart: 75.41,  vEnd: 87.54  },
  { idx: 12, code: 'B08',  slot: 11, vStart: 87.54,  vEnd: 97.68  },
  { idx: 13, code: 'B09',  slot: 12, vStart: 97.68,  vEnd: 107.52 },
  { idx: 14, code: 'B10',  slot: 13, vStart: 107.52, vEnd: 118.55 },
  { idx: 15, code: 'TH05', slot: 14, vStart: 118.55, vEnd: 123.51 },
  { idx: 16, code: 'B11',  slot: 15, vStart: 123.51, vEnd: 130.27 },
  { idx: 17, code: 'TH06', slot: 16, vStart: 130.27, vEnd: 143.50 },
  { idx: 18, code: 'TH07', slot: 17, vStart: 143.50, vEnd: 148.60 }
];

function videoTimeToEngineTime(videoT) {
  let blk = BLOCKS[BLOCKS.length - 1];
  for (let i = 0; i < BLOCKS.length; i++) {
    if (videoT < BLOCKS[i].vEnd) {
      blk = BLOCKS[i];
      break;
    }
  }
  const localT = Math.max(0, Math.min(14.98, videoT - blk.vStart));
  return blk.slot * 15.0 + localT;
}

/* ============================================================================
   STEP 1: SYNTHESIZE & MASTER BROADCAST AUDIO (`-14.0 LUFS`, `-1.0 dBTP`)
   - Unbroken Continuous Voice Over (`VO_Full_Sadaltager_TC271_L3_KB3_LU3.wav` — 0 Hot-Cuts!)
   - 100% Zero Zoom SFX (All camera zoom-ins, zoom-outs & dollies are completely silent!)
   - 1:1 Frame-Accurate Normalized Bubble-Marimba UI Pop-Up SFX (-18..-15 dB FS ducked)
   - Vocal-Pocket EQ Carve (-2.5 dB @ 640 Hz) + Musical 4.0-5.5 dB Sidechain Ducking
   - Two-Pass EBU R128 `loudnorm=I=-14:TP=-1.0:LRA=11`
============================================================================ */
function buildMasterAudio14Lufs() {
  console.log('[1/3] Building 48kHz True-Stereo Broadcast Master Audio (Zero Zoom SFX + 1:1 Calibrated Pop-Up SFX + -14.0 LUFS)...');
  const sampleRate = 48000;
  const totalSamples = Math.ceil((TOTAL_DUR_SEC + 0.5) * sampleRate);
  const sfxL = new Float32Array(totalSamples);
  const sfxR = new Float32Array(totalSamples);
  const dbToAmp = (db) => Math.pow(10, db / 20);

  function mixStereo(idx, sig, pan = 0.0) {
    if (idx < 0 || idx >= totalSamples) return;
    const p = Math.max(-1, Math.min(1, pan));
    const ang = (p + 1) * 0.25 * Math.PI;
    sfxL[idx] += sig * Math.cos(ang);
    sfxR[idx] += sig * Math.sin(ang);
  }

  // 0) 100% ZERO BACKSOUND / ZERO BACKGROUND MUSIC / ZERO ROOM DRONE
  // Audio consists solely of Unbroken Voice Over + Focused Functional Sound Effects (SFX)
  // that reinforce visual animations without disturbing main VO narration.

  // `/video-sound` Procedural Character Footstep (`kit/audio/sfx.py` -> `footstep`: 110Hz stone thud + 820Hz heel tap)
  function addFootstep(atSec, peakDb = -24.2, pan = 0.0, pitchShift = 1.0) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(0.085 * sampleRate);
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.003) * Math.exp(-t * 36.0);
      const thud = Math.sin(2 * Math.PI * 112 * pitchShift * t) * env * 0.68;
      const tap  = Math.sin(2 * Math.PI * 820 * pitchShift * t) * Math.exp(-t * 95.0) * 0.32;
      mixStereo(start + i, (thud + tap) * amp, pan);
    }
  }

  // `/video-sound` Procedural Time-Stop Freeze Shimmer (`kit/audio/sfx.py` -> `freeze`: 620->180Hz drop + crystalline triad)
  function addFreezeShimmer(atSec, peakDb = -21.8, pan = 0.15) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(0.42 * sampleRate);
    let ph = 0;
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const t = i / sampleRate;
      const u = i / len;
      const dropFreq = 620 * Math.pow(180 / 620, u);
      ph += (2 * Math.PI * dropFreq) / sampleRate;
      const dropEnv = Math.min(1, t / 0.008) * Math.exp(-t * 6.5);
      const shimEnv = Math.min(1, t / 0.015) * Math.exp(-t * 5.2);
      const shim = (Math.sin(2 * Math.PI * 1320 * t) + 0.7 * Math.sin(2 * Math.PI * 1760 * t) + 0.5 * Math.sin(2 * Math.PI * 2640 * t)) * 0.22 * shimEnv;
      mixStereo(start + i, (Math.sin(ph) * 0.42 * dropEnv + shim) * amp, pan);
    }
  }

  // `/video-sound` Procedural Mechanism Lock & Seal Stamp (`kit/audio/sfx.py` -> `hit` + harmonic lock)
  function addMechanismLock(atSec, peakDb = -21.2, pan = 0.0) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(0.24 * sampleRate);
    let ph = 0;
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const t = i / sampleRate;
      const u = i / len;
      const f = 145 * Math.pow(52 / 145, u);
      ph += (2 * Math.PI * f) / sampleRate;
      const env = Math.min(1, t / 0.004) * Math.exp(-t * 14.0);
      const click = Math.sin(2 * Math.PI * 960 * t) * Math.exp(-t * 65.0) * 0.35;
      mixStereo(start + i, (Math.sin(ph) * 0.65 * env + click) * amp, pan);
    }
  }

  // 1) STRUCTURAL SPLIT-SCREEN WIPE SFX (`B06` & `B08` only — camera cuts & zooms are 100% silent!)
  function addSplitTransition(atSec, dur = 0.50, peakDb = -20.8) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.max(1, Math.floor(dur * sampleRate));
    let bpL1 = 0, bpL2 = 0, bpR1 = 0, bpR2 = 0;
    const rawL = new Float32Array(len);
    const rawR = new Float32Array(len);
    const rawC = new Float32Array(len);
    let maxAbs = 0.0001;

    for (let i = 0; i < len; i++) {
      const t = i / sampleRate;
      const u = i / len;
      const glideEnv = Math.pow(Math.sin(Math.PI * u), 1.35);

      const wL = ((Math.sin((i + start) * 39.173) * 43758.5453) % 1) * 2 - 1;
      const wR = ((Math.sin((i + start + 709) * 51.419) * 31749.3173) % 1) * 2 - 1;
      const cCoeff = 2 * Math.sin((Math.PI * (640 + 420 * glideEnv)) / sampleRate);
      bpL1 += cCoeff * (wL - bpL1 - 0.36 * bpL2); bpL2 += cCoeff * bpL1;
      bpR1 += cCoeff * (wR - bpR1 - 0.36 * bpR2); bpR2 += cCoeff * bpR1;

      const clickRelease = 0.22 * Math.sin(2 * Math.PI * 1240 * t) * Math.exp(-Math.abs(t - 0.02) * 110);
      const clickLock    = 0.20 * Math.sin(2 * Math.PI * 820 * t)  * Math.exp(-Math.abs(t - 0.42) * 75);

      rawL[i] = bpL2 * 0.72 * glideEnv;
      rawR[i] = bpR2 * 0.72 * glideEnv;
      rawC[i] = clickRelease + clickLock;
      const peakHere = Math.abs(rawL[i]) + Math.abs(rawR[i]) + Math.abs(rawC[i]);
      if (peakHere > maxAbs) maxAbs = peakHere;
    }
    const normGain = amp / maxAbs;
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const u = i / len;
      const splitU = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      mixStereo(start + i, rawL[i] * normGain, -0.70 * splitU);
      mixStereo(start + i, rawR[i] * normGain, +0.70 * splitU);
      mixStereo(start + i, rawC[i] * normGain, +0.22);
    }
  }

  // 2) GRAPHIC POP-UP SFX (`addPop` — True Peak-Normalized 1.000, 68 ms, 470 -> 940 Hz + 2050 Hz Marimba Tap!)
  function addPop(atSec, freqStart = 470, freqEnd = 940, dur = 0.068, peakDb = -14.8, pan = 0.0) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.max(1, Math.floor(dur * sampleRate));
    let phase = 0;
    const attackSec = 0.0022;
    const decayRate = 45.0 * (0.068 / Math.max(0.035, dur));

    const raw = new Float32Array(len);
    let maxAbs = 0.0001;
    for (let i = 0; i < len; i++) {
      const t = i / sampleRate;
      const attack = t < attackSec ? 0.5 * (1 - Math.cos((Math.PI * t) / attackSec)) : 1.0;
      const bodyEnv = attack * Math.exp(-Math.max(0, t - attackSec) * decayRate);
      const harmEnv = attack * Math.exp(-Math.max(0, t - attackSec) * (decayRate * 1.65));
      const tapEnv  = attack * Math.exp(-Math.max(0, t - attackSec) * 310.0);

      const pitchCurve = 1 - Math.exp(-t * 82.0);
      const freq = freqStart + (freqEnd - freqStart) * pitchCurve;
      phase += (2 * Math.PI * freq) / sampleRate;

      const s = Math.sin(phase) * bodyEnv * 0.78 + Math.sin(phase * 2.0) * harmEnv * 0.16 + Math.sin(2 * Math.PI * 2050 * t) * tapEnv * 0.14;
      raw[i] = s;
      const a = Math.abs(s);
      if (a > maxAbs) maxAbs = a;
    }

    const normGain = amp / maxAbs;
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      mixStereo(start + i, raw[i] * normGain, pan);
    }
  }

  function addCheckChime(atSec, peakDb = -20.2, pan = 0.12) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(0.18 * sampleRate);
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const t = i / sampleRate;
      const n1Env = Math.min(1, t / 0.003) * Math.exp(-t * 24.0);
      const t2 = Math.max(0, t - 0.032);
      const n2Env = (t >= 0.032 ? Math.min(1, t2 / 0.003) : 0) * Math.exp(-t2 * 18.0);
      const sig = (Math.sin(2 * Math.PI * 880 * t) * n1Env * 0.54 + Math.sin(2 * Math.PI * 1318.5 * t) * n2Env * 0.56) * amp;
      mixStereo(start + i, sig, pan);
    }
  }

  function addCrossAlert(atSec, peakDb = -20.4, pan = -0.06) {
    const amp = dbToAmp(peakDb);
    const start = Math.floor(atSec * sampleRate);
    const len = Math.floor(0.16 * sampleRate);
    for (let i = 0; i < len && start + i < totalSamples; i++) {
      if (start + i < 0) continue;
      const t = i / sampleRate;
      const n1Env = Math.min(1, t / 0.003) * Math.exp(-t * 26.0);
      const t2 = Math.max(0, t - 0.038);
      const n2Env = (t >= 0.038 ? Math.min(1, t2 / 0.003) : 0) * Math.exp(-t2 * 22.0);
      const sig = (Math.sin(2 * Math.PI * 310 * t) * n1Env * 0.58 + Math.sin(2 * Math.PI * 232 * t) * n2Env * 0.54) * amp;
      mixStereo(start + i, sig, pan);
    }
  }

  // 3) ZERO Outro Pad (100% no backsound / music pad)

  // COMPLETE 1:1 FRAME-ACCURATE GRAPHIC POP-UP SFX SCHEDULE across ALL 18 Blocks (`[localSec, stereoPan]`)
  // Synchronized to the exact millisecond (`B + offset`) of every `REV`, pedestal, orbital, gauge, ribbon, check, and cross!
  // Boosted decibels (`+2.8 dB`) so every animation pop/chime is crisp and clearly audible under the VO!
  const POP_RAW_DB = -14.2;
  const SUBPOP_RAW_DB = -16.2;

  const ACTION_CUES = {
    TH01: {
      pops:      [[0.22, 0.00], [2.03, -0.16], [3.36, 0.00], [5.42, +0.20]],
      subPops:   [[1.95, -0.16], [2.15, -0.16], [3.28, 0.00], [3.48, 0.00], [5.58, +0.20]],
      footsteps: [[0.45, -0.25], [1.05, -0.18], [1.65, -0.12]],
      checks:    [2.58, 3.91],
      crosses:   [6.15]
    },
    B01: {
      pops:    [[0.30, -0.18], [0.55, -0.16], [1.65, +0.12], [2.95, 0.00]],
      subPops: [[0.44, -0.18], [0.58, -0.18], [1.77, +0.12]],
      checks:  [1.00],
      crosses: [2.35]
    },
    TH02: {
      pops:    [[0.08, 0.00], [1.45, +0.04], [1.85, -0.14], [2.15, +0.14]],
      subPops: [[1.57, +0.04], [2.00, -0.10], [2.30, +0.16]],
      checks:  [2.65]
    },
    B02: {
      pops:    [[0.12, 0.00], [0.55, -0.20], [2.15, +0.18], [2.65, +0.18], [3.15, +0.18]],
      subPops: [[0.47, -0.20], [0.67, -0.20]],
      checks:  [2.60, 3.10, 3.60]
    },
    B03: {
      pops:    [[0.12, 0.00], [0.55, -0.20], [0.65, -0.20], [4.95, +0.12], [5.30, +0.16], [5.65, +0.20], [6.05, +0.16]],
      subPops: [[0.77, -0.20], [6.17, +0.16]],
      checks:  [2.35, 7.05]
    },
    B04: {
      pops:    [[0.20, -0.14], [1.45, +0.04], [2.55, -0.06]],
      subPops: [[0.32, -0.14], [1.57, +0.04]],
      checks:  [1.15, 2.30, 3.00]
    },
    B05: {
      pops:    [[0.12, 0.00], [0.55, -0.20], [1.85, 0.00], [2.85, +0.20], [3.45, +0.20]],
      subPops: [[0.67, -0.20], [1.97, 0.00]],
      crosses: [3.25, 3.30, 3.90]
    },
    B06: {
      pops:         [[0.12, 0.00], [0.65, -0.18], [0.85, -0.18], [1.10, -0.18], [1.35, -0.18], [2.65, -0.16], [4.95, 0.00], [5.25, +0.18], [6.25, +0.20], [7.15, +0.20]],
      subPops:      [[2.77, -0.16], [5.43, +0.18], [5.67, +0.18], [5.91, +0.18]],
      splitScreens: [4.95],
      checks:       [1.15, 1.43, 1.71, 3.85],
      crosses:      [6.70, 7.60]
    },
    TH03: {
      pops:    [[0.08, 0.00], [0.35, -0.12], [1.72, -0.12], [2.35, -0.12], [3.45, -0.12]],
      subPops: [[0.50, -0.12]],
      checks:  [3.90]
    },
    B07: {
      pops:    [[0.12, 0.00], [2.49, -0.20], [6.45, 0.00], [9.81, +0.20], [10.85, 0.00]],
      subPops: [[2.61, -0.20], [6.57, 0.00], [9.93, +0.20]],
      checks:  [3.45, 7.40, 10.65, 11.30]
    },
    TH04: {
      pops:      [[0.08, 0.00], [2.65, -0.18], [2.85, -0.18], [6.45, +0.18], [7.55, +0.18]],
      subPops:   [[6.37, +0.18], [6.57, +0.18]],
      footsteps: [[4.85, -0.08], [5.45, 0.00], [6.05, +0.08]],
      crosses:   [4.35],
      checks:    [7.00, 8.00]
    },
    B08: {
      pops:    [[0.12, 0.00], [0.75, -0.18], [2.05, +0.16], [2.65, +0.16], [3.25, +0.16]],
      subPops: [[0.87, -0.18]],
      checks:  [2.50, 3.10, 3.70]
    },
    B09: {
      pops:    [[0.35, -0.22], [1.85, -0.06], [3.25, +0.10]],
      subPops: [[0.27, -0.22], [0.47, -0.22], [1.77, -0.06], [1.97, -0.06], [3.17, +0.10], [3.37, +0.10]],
      checks:  [0.90, 2.40, 3.80]
    },
    B10: {
      pops:    [[0.12, 0.00], [1.45, 0.00], [3.58, -0.16], [5.82, +0.16], [6.94, -0.16], [8.89, +0.16]],
      subPops: [[1.57, 0.00]],
      checks:  [2.20, 4.03, 6.27, 7.39, 9.34]
    },
    TH05: {
      footsteps: [[0.30, -0.18], [0.75, -0.14], [1.20, -0.10]],
      pops:      [[0.35, 0.00], [1.25, 0.00]],
      subPops:   [[1.37, 0.00]],
      checks:    [0.80, 1.85]
    },
    B11: {
      pops:    [[0.25, -0.06], [1.50, +0.16], [1.85, +0.16]],
      subPops: [[0.37, -0.06]],
      checks:  [1.05, 1.95, 2.30]
    },
    TH06: {
      pops:    [[0.12, 0.00], [2.37, -0.20], [5.39, 0.00], [10.02, +0.20], [10.80, 0.00]],
      subPops: [[2.29, -0.20], [2.49, -0.20], [5.31, 0.00], [5.51, 0.00], [9.94, +0.20], [10.14, +0.20]],
      checks:  [2.92, 5.94, 10.57, 11.25]
    },
    TH07: {
      pops:    [[0.35, 0.00]],
      subPops: []
    }
  };

  for (const blk of BLOCKS) {
    const bStart = blk.vStart;
    const bDur = blk.vEnd - blk.vStart;

    const cues = ACTION_CUES[blk.code];
    if (cues) {
      (cues.splitScreens || []).forEach((lt) => { if (lt < bDur) addSplitTransition(bStart + lt, 0.50, -19.2); });
      (cues.pops || []).forEach((item) => {
        const [lt, pan] = Array.isArray(item) ? item : [item, 0.0];
        if (lt < bDur - 0.03) addPop(bStart + lt, 470, 940, 0.068, POP_RAW_DB, pan);
      });
      (cues.subPops || []).forEach((item) => {
        const [lt, pan] = Array.isArray(item) ? item : [item, 0.0];
        if (lt < bDur - 0.03) addPop(bStart + lt, 520, 1010, 0.058, SUBPOP_RAW_DB, pan);
      });
      (cues.checks || []).forEach((lt) => { if (lt < bDur - 0.03) addCheckChime(bStart + lt, -18.4); });
      (cues.crosses || []).forEach((lt) => { if (lt < bDur - 0.03) addCrossAlert(bStart + lt, -18.6); });
      (cues.freezes || []).forEach((item) => {
        const [lt, pan] = Array.isArray(item) ? item : [item, 0.15];
        if (lt < bDur - 0.05) addFreezeShimmer(bStart + lt, -19.6, pan);
      });
      (cues.locks || []).forEach((item) => {
        const [lt, pan] = Array.isArray(item) ? item : [item, 0.0];
        if (lt < bDur - 0.05) addMechanismLock(bStart + lt, -19.2, pan);
      });
      (cues.footsteps || []).forEach((item, idx) => {
        const [lt, pan] = Array.isArray(item) ? item : [item, 0.0];
        if (lt < bDur - 0.04) addFootstep(bStart + lt, -21.8, pan, idx % 2 === 0 ? 0.96 : 1.05);
      });
    }
  }

  // Write raw SFX & Ambience TRUE 2-CHANNEL STEREO 48kHz 16-bit PCM WAV
  const sfxWavPath = path.join(DIR, 'vo', '_sfx_bed_kb3_lu3.wav');
  const numChannels = 2;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataBytes = totalSamples * blockAlign;
  const wavBuf = Buffer.alloc(44 + dataBytes);
  wavBuf.write('RIFF', 0);
  wavBuf.writeUInt32LE(36 + dataBytes, 4);
  wavBuf.write('WAVEfmt ', 8);
  wavBuf.writeUInt32LE(16, 16);
  wavBuf.writeUInt16LE(1, 20);
  wavBuf.writeUInt16LE(numChannels, 22);
  wavBuf.writeUInt32LE(sampleRate, 24);
  wavBuf.writeUInt32LE(sampleRate * blockAlign, 28);
  wavBuf.writeUInt16LE(blockAlign, 32);
  wavBuf.writeUInt16LE(16, 34);
  wavBuf.write('data', 36);
  wavBuf.writeUInt32LE(dataBytes, 40);
  for (let i = 0; i < totalSamples; i++) {
    const sLeft  = Math.max(-0.98, Math.min(0.98, sfxL[i]));
    const sRight = Math.max(-0.98, Math.min(0.98, sfxR[i]));
    const off = 44 + i * 4;
    wavBuf.writeInt16LE(Math.round(sLeft * 32767), off);
    wavBuf.writeInt16LE(Math.round(sRight * 32767), off + 2);
  }
  fs.writeFileSync(sfxWavPath, wavBuf);

  // Calibrated Broadcast Mix:
  // 1) Vocal-Pocket EQ Carve (-2.5 dB @ 640 Hz, Q = 1.2) on SFX bus
  // 2) Musical 4.0–5.5 dB Sidechain Ducking (`threshold=0.075:ratio=2.3:attack=16:release=185`)
  const preMasterWav = path.join(DIR, 'vo', '_premaster_kb3_lu3.wav');
  const duckedRawWav = path.join(DIR, 'vo', '_sfx_ducked_raw_kb3_lu3.wav');
  const fadeOutStart = (TOTAL_DUR_SEC - 0.65).toFixed(3);
  const preFilter = [
    `[0:a]aformat=sample_rates=48000:channel_layouts=stereo,highpass=f=75,apad=whole_dur=${TOTAL_DUR_SEC.toFixed(3)},atrim=0:${TOTAL_DUR_SEC.toFixed(3)},asetpts=PTS-STARTPTS,asplit=2[vo_main][vo_sc]`,
    `[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=+0.5dB,equalizer=f=640:t=q:w=1.2:g=-3.0,afade=t=in:st=0:d=0.25,afade=t=out:st=${fadeOutStart}:d=0.65,atrim=0:${TOTAL_DUR_SEC.toFixed(3)},asetpts=PTS-STARTPTS[sfx_raw]`,
    `[sfx_raw][vo_sc]sidechaincompress=threshold=0.085:ratio=1.90:attack=16:release=175:makeup=1.0,asplit=2[sfx_ducked][sfx_qc]`,
    `[vo_main][sfx_ducked]amix=inputs=2:duration=first:dropout_transition=0:weights=1.0 1.0:normalize=0[amixed]`
  ].join(';');

  execFileSync(FFMPEG, [
    '-y',
    '-i', RAW_VO_WAV,
    '-i', sfxWavPath,
    '-filter_complex', preFilter,
    '-map', '[amixed]', '-c:a', 'pcm_s16le', preMasterWav,
    '-map', '[sfx_qc]', '-c:a', 'pcm_s16le', duckedRawWav
  ], { stdio: 'ignore' });

  // Pass 1 of Two-Pass EBU R128 Loudnorm (-14.0 LUFS, <= -1.0 dBTP post-AAC, LRA=11)
  let loudStats = null;
  const p1 = spawnSync(FFMPEG, [
    '-hide_banner',
    '-i', preMasterWav,
    '-af', 'loudnorm=I=-13.98:TP=-1.25:LRA=11:print_format=json',
    '-f', 'null',
    '-'
  ], { encoding: 'utf8' });
  const jsonMatch = (p1.stderr || '').match(/\{[\s\S]*?"input_i"[\s\S]*?\}/);
  if (jsonMatch) {
    loudStats = JSON.parse(jsonMatch[0]);
  }

  // Pass 2 linear loudnorm (exact -14.0 LUFS without dynamic pumping!)
  const loudFilter = loudStats
    ? `loudnorm=I=-13.98:TP=-1.25:LRA=11:measured_I=${loudStats.input_i}:measured_TP=${loudStats.input_tp}:measured_LRA=${loudStats.input_lra}:measured_thresh=${loudStats.input_thresh}:offset=${loudStats.target_offset}:linear=true:print_format=summary,aresample=48000`
    : 'loudnorm=I=-13.98:TP=-1.25:LRA=11,aresample=48000';

  execFileSync(FFMPEG, [
    '-y',
    '-i', preMasterWav,
    '-af', loudFilter,
    '-ar', '48000',
    '-ac', '2',
    '-c:a', 'pcm_s16le',
    MASTER_AUDIO_WAV
  ], { stdio: 'ignore' });

  // Apply the exact same linear gain shift (-13.98 - measured_I) to the isolated ducked SFX track for Standard #9/#10 QC!
  const linearGainDb = loudStats ? (-13.98 - parseFloat(loudStats.input_i)) : 0.0;
  execFileSync(FFMPEG, [
    '-y',
    '-i', duckedRawWav,
    '-af', `volume=${linearGainDb.toFixed(3)}dB`,
    '-c:a', 'pcm_s16le',
    DUCKED_SFX_QC_WAV
  ], { stdio: 'ignore' });

  // Measure Ducked SFX Pop-Up Peak during Active VO speech (2.05s .. 140.20s) via `volumedetect`!
  const vd = spawnSync(FFMPEG, [
    '-hide_banner',
    '-ss', '2.05',
    '-to', '140.20',
    '-i', DUCKED_SFX_QC_WAV,
    '-af', 'volumedetect',
    '-f', 'null',
    '-'
  ], { encoding: 'utf8' });
  const vdLines = (vd.stderr || '').split('\n').filter((l) => l.includes('max_volume') || l.includes('mean_volume')).join('\n');
  console.log('Ducked SFX Bus Peak During Active VO (`volumedetect` 2.05..140.20s, linearGain=' + linearGainDb.toFixed(2) + ' dB):\n' + vdLines);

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
   STEP 2: PARALLEL 10-WORKER HEADLESS CHROME GPU FRAME RENDERING (4,301 FRAMES)
============================================================================ */
function createCdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let msgId = 0;
    const pending = new Map();

    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}, timeoutMs = 12000) {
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

async function launchWorkerChrome(workerIdx, htmlUrl) {
  const userDataDir = path.join(DIR, `.chrome_kb3_lu3_w${workerIdx}`);
  try { fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 4, retryDelay: 100 }); } catch {}
  fs.mkdirSync(userDataDir, { recursive: true });

  const chrome = spawn(CHROME_PATH, [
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
    '--disk-cache-size=1',
    '--media-cache-size=1',
    '--allow-file-access-from-files',
    '--window-size=1920,1080',
    `--user-data-dir=${userDataDir}`,
    '--remote-debugging-port=0',
    htmlUrl
  ], { stdio: ['ignore', 'pipe', 'pipe'] });

  const browserWsUrl = await new Promise((resolve, reject) => {
    let stderr = '';
    const timer = setTimeout(() => reject(new Error('Timeout waiting for Chrome WS: ' + stderr)), 15000);
    chrome.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
      const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
    chrome.on('exit', (code) => reject(new Error(`Chrome exited early (${code}): ${stderr}`)));
  });

  const httpBase = browserWsUrl.replace(/^ws:\/\//, 'http://').split('/devtools/')[0];
  let pageTarget = null;
  for (let attempt = 0; attempt < 25; attempt++) {
    const targets = await fetch(`${httpBase}/json/list`).then((r) => r.json());
    pageTarget = targets.find((t) => t.type === 'page');
    if (pageTarget) break;
    await new Promise((r) => setTimeout(r, 150));
  }

  const client = await createCdpClient(pageTarget.webSocketDebuggerUrl);
  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 1920,
    height: 1080,
    deviceScaleFactor: 1,
    mobile: false
  });
  await new Promise((r) => setTimeout(r, 950));
  await client.send('Runtime.evaluate', {
    expression: `document.fonts.ready.then(() => true)`,
    awaitPromise: true
  });

  const errRes = await client.send('Runtime.evaluate', {
    expression: `JSON.stringify(window.__errs || [])`,
    returnByValue: true
  });
  const errs = JSON.parse(errRes?.result?.value || '[]');
  if (errs.length > 0) {
    throw new Error(`Runtime JS errors in master_engine.html: ${JSON.stringify(errs)}`);
  }

  return {
    chrome,
    client,
    cleanup() {
      client.close();
      try { chrome.kill('SIGKILL'); } catch {}
      try { fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 4, retryDelay: 100 }); } catch {}
    }
  };
}

async function run() {
  const t0 = Date.now();
  const audioCheckOnly = process.argv.includes('--audio-check');

  buildMasterAudio14Lufs();

  if (audioCheckOnly) {
    console.log('Audio check complete (--audio-check).');
    process.exit(0);
  }

  if (!process.argv.includes('--resume')) {
    try { fs.rmSync(FRAMES_DIR, { recursive: true, force: true }); } catch {}
  }
  fs.mkdirSync(FRAMES_DIR, { recursive: true });

  const missingFrames = [];
  let alreadyDone = 0;
  for (let f = 0; f < TOTAL_FRAMES; f++) {
    const frameFile = path.join(FRAMES_DIR, `frame_${String(f).padStart(5, '0')}.jpg`);
    if (fs.existsSync(frameFile) && fs.statSync(frameFile).size > 5000) {
      alreadyDone++;
    } else {
      missingFrames.push(f);
    }
  }

  const htmlUrl = `file://${encodeURI(path.join(DIR, 'master_engine.html'))}?clean=1`;
  console.log(`[2/3] Rendering ${TOTAL_FRAMES} frames (1920x1080 @ 30fps, ${TOTAL_DUR_SEC.toFixed(2)}s) across ${WORKERS} parallel Chrome GPU workers (${missingFrames.length} to render)...`);

  let completedFrames = alreadyDone;
  let queueIdx = 0;

  async function workerLoop(workerIdx) {
    let session = await launchWorkerChrome(workerIdx, htmlUrl);
    while (queueIdx < missingFrames.length) {
      const f = missingFrames[queueIdx++];
      const videoT = f / FPS;
      const engineT = videoTimeToEngineTime(videoT).toFixed(5);
      const frameFile = path.join(FRAMES_DIR, `frame_${String(f).padStart(5, '0')}.jpg`);
      try {
        await session.client.send('Runtime.evaluate', {
          expression: `window.OPENER.seekFrame(${engineT})`,
          awaitPromise: true
        });
        const shot = await session.client.send('Page.captureScreenshot', {
          format: 'jpeg',
          quality: 90,
          optimizeForSpeed: true
        });
        fs.writeFileSync(frameFile, Buffer.from(shot.data, 'base64'));
        completedFrames++;
        if (completedFrames % 300 === 0 || completedFrames === TOTAL_FRAMES) {
          const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
          const pct = ((completedFrames / TOTAL_FRAMES) * 100).toFixed(1);
          console.log(`[Render Progress] ${completedFrames}/${TOTAL_FRAMES} frames (${pct}%) — ${elapsed}s elapsed`);
        }
      } catch (err) {
        console.warn(`Worker ${workerIdx} restarting on frame ${f}: ${err.message}`);
        session.cleanup();
        session = await launchWorkerChrome(workerIdx, htmlUrl);
        await session.client.send('Runtime.evaluate', {
          expression: `window.OPENER.seekFrame(${engineT})`,
          awaitPromise: true
        });
        const shot = await session.client.send('Page.captureScreenshot', {
          format: 'jpeg',
          quality: 90,
          optimizeForSpeed: true
        });
        fs.writeFileSync(frameFile, Buffer.from(shot.data, 'base64'));
        completedFrames++;
      }
    }
    session.cleanup();
  }

  const workers = [];
  for (let w = 0; w < WORKERS; w++) {
    workers.push(workerLoop(w));
  }
  await Promise.all(workers);

  console.log(`[3/3] All ${TOTAL_FRAMES} frames rendered! Encoding 1080p Master MP4 & Artifact MP4...`);
  execFileSync(FFMPEG, [
    '-y',
    '-framerate', String(FPS),
    '-i', path.join(FRAMES_DIR, 'frame_%05d.jpg'),
    '-i', MASTER_AUDIO_WAV,
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-crf', '20',
    '-x264-params', 'aq-mode=3:aq-strength=1.05',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    '-movflags', '+faststart',
    OUT_1080P_MP4
  ], { stdio: 'inherit' });

  fs.copyFileSync(OUT_1080P_MP4, ART_FINAL_MP4);
  try {
    fs.copyFileSync(OUT_1080P_MP4, path.join(DIR, 'Video_Opsi2_Storytelling_Metafora_NonCorporate_TC271_L3_KB3_LU3_1080p.mp4'));
    fs.copyFileSync(OUT_1080P_MP4, path.join(ART_DIR, 'Video_Final_TC271_L3_KB3_LU3_1080p.mp4'));
    fs.copyFileSync(OUT_1080P_MP4, path.join(ART_DIR, 'Video_Opsi2_Storytelling_Metafora_NonCorporate_TC271_L3_KB3_LU3_1080p.mp4'));
  } catch {}
  // Keep FRAMES_DIR cached on disk for instant surgical --resume re-renders!

  try {
    if (fs.existsSync(path.dirname(EXT_VIDEO_DIR))) {
      fs.mkdirSync(EXT_VIDEO_DIR, { recursive: true });
      fs.copyFileSync(OUT_1080P_MP4, path.join(EXT_VIDEO_DIR, path.basename(OUT_1080P_MP4)));
      console.log('Mirrored 1080p Master MP4 to:', path.join(EXT_VIDEO_DIR, path.basename(OUT_1080P_MP4)));
    }
  } catch (e) {
    console.warn('External mirror warning:', e.message);
  }

  const ebuFinal = spawnSync(FFMPEG, [
    '-hide_banner',
    '-i', OUT_1080P_MP4,
    '-af', 'ebur128=peak=true',
    '-f', 'null',
    '-'
  ], { encoding: 'utf8' });
  const ebuSummary = (ebuFinal.stderr || '').split('\n').slice(-24).join('\n');
  console.log('FINAL MP4 EBU R128 LOUDNESS SUMMARY:\n' + ebuSummary);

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
  const totalSec = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`SUCCESS in ${totalSec}s!
  Master 1080p: ${OUT_1080P_MP4}
  Artifact MP4: ${ART_FINAL_MP4}
  Video Stream: ${vStream.width}x${vStream.height} @ ${vStream.r_frame_rate} fps, ${probe.format.duration}s (${(Number(probe.format.size) / 1048576).toFixed(2)} MB)
  Audio Stream: ${aStream.codec_name} ${aStream.sample_rate}Hz (${aStream.channels}ch)`);
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
