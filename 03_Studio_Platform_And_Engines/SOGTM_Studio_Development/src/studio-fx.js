// Official Telkom CorpU Brand Templates (Watermark + Bumper In + Bumper Out)
// + Multi-Engine Backsound (Instant Local V8 Composer, Google AI / Lyria, ElevenLabs AI, & Manual Upload) + Auto-dB
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { STATE_DIR } from './ld.js';

const execFileAsync = promisify(execFile);

export const STUDIO_MEDIA_DIR = join(STATE_DIR, 'studio-media');
export const ENGINE_BRAND_DIR = fileURLToPath(new URL('../assets/brand', import.meta.url));

export const OFFICIAL_BRAND = {
  watermarkPng: join(ENGINE_BRAND_DIR, 'watermark_telkom_corpu_1080p.png'),
  bumperInMp4: join(ENGINE_BRAND_DIR, 'bumper_in_telkom_corpu_1080p.mp4'),
  bumperOutMp4: join(ENGINE_BRAND_DIR, 'bumper_out_telkom_corpu_1080p.mp4'),
  bumperInM4a: join(ENGINE_BRAND_DIR, 'bumper_in_telkom_corpu.m4a'),
  bumperOutM4a: join(ENGINE_BRAND_DIR, 'bumper_out_telkom_corpu.m4a'),
  bumperInThumb: join(ENGINE_BRAND_DIR, 'bumper_in_thumb.jpg'),
  bumperOutThumb: join(ENGINE_BRAND_DIR, 'bumper_out_thumb.jpg'),
  bumperInHold4k: join(ENGINE_BRAND_DIR, 'bumper_in_hold_4k.jpg'),
  stingerInMov: join(ENGINE_BRAND_DIR, 'stinger_in_sogtm_1080p.mov'),
  stingerOutMov: join(ENGINE_BRAND_DIR, 'stinger_out_sogtm_1080p.mov'),
  bumperInDuration: 13.033333,
  bumperOutDuration: 14.100000,
  stingerInPre: 0.90,
  stingerInDur: 0.90,
  stingerOutPre: 0.55,
  stingerOutDur: 1.10,
};

export function studioSlugDir(slug) {
  const safe = String(slug || 'default').replace(/[^a-z0-9._-]+/gi, '-');
  const dir = join(STUDIO_MEDIA_DIR, safe);
  mkdirSync(dir, { recursive: true });
  return dir;
}

export function defaultStudioConfig() {
  return {
    captions: true,
    watermark: true,
    bumperIn: true,
    bumperOut: true,
    backsound: {
      enabled: false,
      source: 'none', // 'none' | 'manual' | 'local' | 'google' | 'google-local' | 'elevenlabs'
      fileUrl: '',
      label: '',
      mood: 'auto',
      prompt: '',
      autoDb: true,
      levelDb: -21, // Optimal dBFS under Voice Over (-32 to -10)
      measuredLufs: -18,
    },
  };
}

export function loadStudioConfig(slug) {
  const def = defaultStudioConfig();
  const f = join(studioSlugDir(slug), 'config.json');
  if (!existsSync(f)) return def;
  try {
    const raw = JSON.parse(readFileSync(f, 'utf8'));
    const toBool = (v, fallback) =>
      typeof v === 'boolean' ? v : (typeof v === 'object' && v !== null && 'enabled' in v ? !!v.enabled : fallback);
    const rawCap = raw.captions !== undefined ? raw.captions : raw.cc;
    return {
      captions: toBool(rawCap, def.captions),
      watermark: toBool(raw.watermark, def.watermark),
      bumperIn: toBool(raw.bumperIn, def.bumperIn),
      bumperOut: toBool(raw.bumperOut, def.bumperOut),
      backsound: { ...def.backsound, ...(raw.backsound || {}) },
    };
  } catch {
    return def;
  }
}

export function saveStudioConfig(slug, patch = {}) {
  const cur = loadStudioConfig(slug);
  const patchCaptions = typeof patch.captions === 'boolean'
    ? patch.captions
    : (typeof patch.cc === 'boolean' ? patch.cc : cur.captions);
  const next = {
    captions: patchCaptions,
    watermark: typeof patch.watermark === 'boolean' ? patch.watermark : cur.watermark,
    bumperIn: typeof patch.bumperIn === 'boolean' ? patch.bumperIn : cur.bumperIn,
    bumperOut: typeof patch.bumperOut === 'boolean' ? patch.bumperOut : cur.bumperOut,
    backsound: { ...cur.backsound, ...(patch.backsound || {}) },
  };
  const lvl = Number(next.backsound.levelDb);
  next.backsound.levelDb = Math.max(-34, Math.min(-8, Number.isFinite(lvl) ? lvl : -21));
  writeFileSync(join(studioSlugDir(slug), 'config.json'), JSON.stringify(next, null, 2) + '\n');
  return next;
}

export function getElevenLabsApiKey() {
  if (process.env.ELEVENLABS_API_KEY && process.env.ELEVENLABS_API_KEY.trim().length > 10) {
    return process.env.ELEVENLABS_API_KEY.trim();
  }
  const p = join(homedir(), '.config', 'elevenlabs', 'key');
  if (existsSync(p)) {
    const k = readFileSync(p, 'utf8').trim().split(/\r?\n/)[0].trim();
    if (k.length > 10) return k;
  }
  return null;
}

export function getGoogleApiKey() {
  const readKeyFile = (p) => {
    try {
      if (!existsSync(p)) return '';
      return readFileSync(p, 'utf8').trim().split(/\r?\n/)[0].trim();
    } catch {
      return '';
    }
  };
  const orKey = (process.env.OPENROUTER_API_KEY || '').trim() || readKeyFile(join(homedir(), '.config', 'openrouter', 'key'));
  if (orKey.length > 10) return { provider: 'openrouter', key: orKey };
  const gemKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim() || readKeyFile(join(homedir(), '.config', 'gemini', 'key'));
  if (gemKey.length > 10) return { provider: 'gemini', key: gemKey };
  return null;
}

const MOOD_PRESETS = {
  auto: 'warm minimalist corporate learning instrumental bed, gentle marimba plucks, soft Rhodes pad, light steady pulse 96 BPM, clear vocal pocket, uplifting and focused',
  corporate: 'clean modern corporate educational background music, warm acoustic piano and subtle synth pad, steady 100 BPM groove, professional and engaging',
  tech: 'modern digital analytics and technology explainer background music, clean soft glass plucks, warm ambient sub pad, precise 108 BPM pulse, futuristic yet calm',
  story: 'warm storytelling acoustic background music, gentle nylon guitar harmonics, soft felt piano and airy pad, 84 BPM, empathetic and clear',
  inspiring: 'uplifting leadership and growth background music, warm strings pad, gentle piano motif and subtle rhythmic pulse 104 BPM, motivating without overpowering speech',
};

export function buildContextualBgmPrompt({ unit = {}, name = '', scenes = [], mood = 'auto', customPrompt = '' }) {
  if (customPrompt && customPrompt.trim().length > 3) {
    const styleDesc = MOOD_PRESETS[mood] || MOOD_PRESETS.auto;
    return `${customPrompt.trim()}. ${styleDesc}. Instrumental background music bed for learning video, no vocals, smooth loopable dynamics under voiceover.`;
  }
  const styleDesc = MOOD_PRESETS[mood] || MOOD_PRESETS.auto;
  const topic = [unit.title || name, unit.lo].filter(Boolean).join(' — ').slice(0, 140);
  const scHints = (scenes || []).slice(0, 4).map(s => s.label || '').filter(Boolean).join(', ').slice(0, 100);
  return `Instrumental background music for corporate learning video about "${topic || name}"${scHints ? ` (${scHints})` : ''}: ${styleDesc}, no vocals, smooth loopable texture.`;
}

// Non-blocking async FFmpeg vocal-pocket EQ + -18 LUFS stem optimizer (< 0.4s on loopable stems!)
export async function optimizeBacksoundAudio({ inputAbs, outputAbs, maxStemSec = 48, isSeamlessLoop = false }) {
  const capDur = Math.max(4, Math.min(180, Number(maxStemSec) || 48));
  const filters = [
    'highpass=f=45',
    'lowpass=f=13500',
    'equalizer=f=640:t=q:w=1.2:g=-2.8',
    'loudnorm=I=-18:TP=-2.0:LRA=8',
  ];
  if (isSeamlessLoop) {
    filters.push('afade=t=in:st=0:d=0.03');
  } else {
    filters.push('afade=t=in:st=0:d=0.65');
  }
  const af = filters.join(',');
  const encoders = process.platform === 'darwin' ? ['aac_at', 'aac'] : ['aac'];

  let ok = false;
  let lastErr = '';
  for (const enc of encoders) {
    try {
      await execFileAsync('ffmpeg', [
        '-y', '-v', 'error',
        '-i', inputAbs,
        '-t', capDur.toFixed(3),
        '-vn', '-af', af,
        '-ar', '48000', '-ac', '2',
        '-c:a', enc, '-b:a', '160k',
        outputAbs,
      ], { timeout: 30000 });
      if (existsSync(outputAbs) && statSync(outputAbs).size > 512) {
        ok = true;
        break;
      }
    } catch (e) {
      lastErr = e.stderr || e.message || '';
    }
  }
  if (!ok) {
    throw new Error(`Gagal mengoptimalkan audio backsound: ${String(lastErr).slice(0, 160)}`);
  }

  let meanDb = -18.0;
  try {
    const vd = await execFileAsync('ffmpeg', [
      '-v', 'info', '-i', outputAbs, '-t', '12', '-af', 'volumedetect', '-f', 'null', '-',
    ], { timeout: 8000 });
    const m = /mean_volume:\s*([-\d.]+)\s*dB/.exec(`${vd.stderr || ''}\n${vd.stdout || ''}`);
    if (m) meanDb = Number(m[1]);
  } catch (e) {
    const m = /mean_volume:\s*([-\d.]+)\s*dB/.exec(String(e?.stderr || ''));
    if (m) meanDb = Number(m[1]);
  }
  return { meanDb };
}

// Cross-platform (macOS/Windows/Linux) zero-dependency 48kHz Stereo Polyphonic Seamless Loop Synthesizer (~35ms in V8)
function midiToHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function synthesizeSeamlessBgmWav({ outWavAbs, mood = 'auto', customPrompt = '', engineStyle = 'studio', seed = 17 }) {
  const sr = 48000;
  const cp = String(customPrompt || '').toLowerCase();
  const isGoogle = engineStyle === 'google-harmonic';

  let presetKey = ['auto', 'corporate', 'tech', 'story', 'inspiring'].includes(mood) ? mood : 'auto';
  if (/tegang|cyber|risiko|investig|data|analit/.test(cp)) presetKey = 'tech';
  else if (/cerita|story|akustik|gitar|tenang|calm|lembut/.test(cp)) presetKey = 'story';
  else if (/epik|megah|semangat|inspir|motiv|ceria/.test(cp)) presetKey = 'inspiring';
  else if (/korporat|bisnis|profesional|piano/.test(cp)) presetKey = 'corporate';

  const PRESETS = {
    auto: {
      bpm: 96,
      transpose: isGoogle ? 2 : 0,
      chords: [
        [48, 55, 59, 62, 64], // Cmaj9
        [45, 52, 57, 59, 64], // Am9
        [41, 48, 57, 60, 64], // Fmaj7
        [43, 50, 55, 59, 64], // G6
      ],
      arpPattern: [0, 2, 3, 4, 3, 2, 1, 3],
      pluckBright: isGoogle ? 0.55 : 0.38,
      padWarmth: isGoogle ? 0.68 : 0.50,
      pulseLevel: 0.24,
    },
    corporate: {
      bpm: 100,
      transpose: isGoogle ? 3 : 0,
      chords: [
        [50, 57, 61, 64, 66], // Dmaj9
        [47, 54, 57, 62, 66], // Bm7
        [43, 50, 59, 62, 66], // Gmaj7
        [45, 52, 57, 62, 64], // A6sus4
      ],
      arpPattern: [0, 1, 3, 4, 2, 3, 1, 4],
      pluckBright: isGoogle ? 0.62 : 0.45,
      padWarmth: 0.48,
      pulseLevel: 0.28,
    },
    tech: {
      bpm: 108,
      transpose: isGoogle ? 2 : 0,
      chords: [
        [40, 52, 59, 62, 66], // Em9
        [48, 55, 59, 64, 67], // Cmaj7#11/9
        [43, 50, 57, 59, 64], // G6/9
        [50, 57, 62, 64, 69], // Dadd9
      ],
      arpPattern: [0, 3, 2, 4, 1, 4, 2, 3],
      pluckBright: 0.72,
      padWarmth: 0.54,
      pulseLevel: 0.32,
    },
    story: {
      bpm: 84,
      transpose: isGoogle ? 2 : 0,
      chords: [
        [41, 48, 57, 60, 64], // Fmaj7
        [50, 57, 60, 64, 69], // Dm9
        [46, 53, 58, 62, 65], // Bbmaj7
        [48, 55, 60, 64, 67], // C6
      ],
      arpPattern: [0, 2, 4, 3, 1, 2, 3, 2],
      pluckBright: isGoogle ? 0.48 : 0.30,
      padWarmth: 0.62,
      pulseLevel: 0.14,
    },
    inspiring: {
      bpm: 104,
      transpose: isGoogle ? 2 : 0,
      chords: [
        [43, 50, 59, 62, 66], // Gmaj9
        [42, 50, 57, 62, 66], // D/F#
        [40, 52, 59, 62, 67], // Em7
        [48, 55, 60, 62, 67], // Cadd9
      ],
      arpPattern: [0, 1, 2, 4, 3, 4, 2, 4],
      pluckBright: 0.60,
      padWarmth: 0.65,
      pulseLevel: 0.30,
    },
  };

  const cfg = PRESETS[presetKey] || PRESETS.auto;
  const shift = cfg.transpose + (seed % 3 === 1 ? 1 : 0);
  const beatSec = 60 / cfg.bpm;
  const barSec = beatSec * 4;
  const loopBars = 8; // 8 bars (~18–23s) exact bar-aligned loop
  const loopSec = barSec * loopBars;
  const tailSec = barSec; // 1 extra bar rendered for seamless tail-into-head wrap
  const totalRenderSamp = Math.round((loopSec + tailSec) * sr);
  const loopSamp = Math.round(loopSec * sr);

  const bufL = new Float32Array(totalRenderSamp);
  const bufR = new Float32Array(totalRenderSamp);

  const addNote = (startSec, durSec, midi, amp, pan = 0, timbre = 'pad') => {
    const i0 = Math.max(0, Math.round(startSec * sr));
    const n = Math.min(totalRenderSamp - i0, Math.round(durSec * sr));
    if (n <= 0) return;
    const f = midiToHz(midi + shift);
    const w1 = (2 * Math.PI * f) / sr;
    const w2 = w1 * 2.0;
    const w3 = w1 * (isGoogle ? 3.0 : 2.997);
    const gL = amp * Math.cos(((pan + 1) * Math.PI) / 4);
    const gR = amp * Math.sin(((pan + 1) * Math.PI) / 4);

    if (timbre === 'pad') {
      const atk = Math.max(1, Math.round(0.32 * sr));
      const rel = Math.max(1, Math.round(0.55 * sr));
      const detune = isGoogle ? 1.0028 : 1.0018;
      for (let k = 0; k < n; k++) {
        let env = 1;
        if (k < atk) env = 0.5 * (1 - Math.cos((Math.PI * k) / atk));
        else if (k > n - rel) env = 0.5 * (1 + Math.cos((Math.PI * (k - (n - rel))) / rel));
        const sL = Math.sin(w1 * k) * 0.72 + Math.sin(w2 * k * detune) * 0.20 + (isGoogle ? Math.sin(w3 * k) * 0.08 : 0);
        const sR = Math.sin(w1 * k * detune) * 0.72 + Math.sin(w2 * k) * 0.20 + (isGoogle ? Math.sin(w3 * k * 0.998) * 0.08 : 0);
        bufL[i0 + k] += sL * env * gL;
        bufR[i0 + k] += sR * env * gR;
      }
    } else if (timbre === 'pluck') {
      const atk = Math.max(1, Math.round(0.008 * sr));
      const decayRate = (isGoogle ? 3.1 : 4.2) / sr;
      for (let k = 0; k < n; k++) {
        const env = (k < atk ? k / atk : 1) * Math.exp(-k * decayRate);
        const harmEnv = Math.exp(-k * decayRate * 2.4);
        const sig = Math.sin(w1 * k) * 0.76 + Math.sin(w2 * k) * cfg.pluckBright * harmEnv + (isGoogle ? Math.sin(w3 * k) * 0.16 * harmEnv : 0);
        bufL[i0 + k] += sig * env * gL;
        bufR[i0 + k] += sig * env * gR;
      }
    } else if (timbre === 'sub') {
      const atk = Math.max(1, Math.round(0.04 * sr));
      const rel = Math.max(1, Math.round(0.22 * sr));
      for (let k = 0; k < n; k++) {
        let env = 1;
        if (k < atk) env = k / atk;
        else if (k > n - rel) env = (n - k) / rel;
        const sig = Math.sin(w1 * k) * 0.85 + Math.sin(w2 * k) * 0.15;
        bufL[i0 + k] += sig * env * amp * 0.707;
        bufR[i0 + k] += sig * env * amp * 0.707;
      }
    } else if (timbre === 'pulse') {
      const atk = Math.max(1, Math.round(0.004 * sr));
      const dec = 16.0 / sr;
      for (let k = 0; k < n; k++) {
        const env = (k < atk ? k / atk : 1) * Math.exp(-k * dec);
        const sweep = f * (1 + 1.4 * Math.exp(-k * (48 / sr)));
        const sig = Math.sin((2 * Math.PI * sweep * k) / sr);
        bufL[i0 + k] += sig * env * amp * 0.707;
        bufR[i0 + k] += sig * env * amp * 0.707;
      }
    }
  };

  for (let bar = 0; bar < loopBars; bar++) {
    const chord = cfg.chords[bar % cfg.chords.length];
    const barStart = bar * barSec;

    // 1. Warm Sub Bass (root)
    addNote(barStart, barSec * 0.96, chord[0] - 12, 0.19, 0, 'sub');
    if (cfg.pulseLevel > 0.2) {
      addNote(barStart + beatSec * 2.5, beatSec * 1.3, chord[0] - 12, 0.11, 0, 'sub');
    }

    // 2. Lush Stereo Pad Voicing (notes 1..4)
    for (let j = 1; j < chord.length; j++) {
      const pan = ((j - 2.5) / 2.2) * 0.55;
      addNote(barStart, barSec + 0.65, chord[j], 0.085 * cfg.padWarmth * 1.6, pan, 'pad');
    }

    // 3. Rhythmic Melodic Marimba / Rhodes / Glass Pluck (8th notes)
    const eighth = beatSec * 0.5;
    for (let step = 0; step < 8; step++) {
      const idx = cfg.arpPattern[(step + (bar >= 4 ? 1 : 0)) % cfg.arpPattern.length] % chord.length;
      const noteMidi = chord[idx] + (step % 4 === 3 && isGoogle ? 12 : 0);
      const vel = step % 2 === 0 ? 0.135 : 0.092;
      const pan = (step % 2 === 0 ? -1 : 1) * 0.34;
      addNote(barStart + step * eighth, eighth * 2.6, noteMidi + 12, vel, pan, 'pluck');
    }

    // 4. Gentle Soft Pulse on Quarter Beats
    if (cfg.pulseLevel > 0) {
      for (let b = 0; b < 4; b++) {
        const acc = b === 0 ? 1.0 : (b === 2 ? 0.82 : 0.52);
        addNote(barStart + b * beatSec, 0.22, 36, cfg.pulseLevel * 0.28 * acc, 0, 'pulse');
      }
    }
  }

  // Wrap tail [loopSamp .. totalRenderSamp) additively into head [0 .. tailSamp) for 100% seamless loop!
  const tailSamp = totalRenderSamp - loopSamp;
  for (let i = 0; i < tailSamp; i++) {
    const fade = 0.5 * (1 + Math.cos((Math.PI * i) / tailSamp));
    bufL[i] += bufL[loopSamp + i] * fade;
    bufR[i] += bufR[loopSamp + i] * fade;
  }

  // Normalize peak to -3.0 dBFS (0.707) before FFmpeg -18 LUFS pass
  let peak = 0.001;
  for (let i = 0; i < loopSamp; i++) {
    const aL = Math.abs(bufL[i]);
    const aR = Math.abs(bufR[i]);
    if (aL > peak) peak = aL;
    if (aR > peak) peak = aR;
  }
  const scale = 0.707 / peak;

  // Encode 16-bit PCM Stereo WAV
  const dataBytes = loopSamp * 4;
  const wav = Buffer.allocUnsafe(44 + dataBytes);
  wav.write('RIFF', 0);
  wav.writeUInt32LE(36 + dataBytes, 4);
  wav.write('WAVE', 8);
  wav.write('fmt ', 12);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20); // PCM
  wav.writeUInt16LE(2, 22); // Stereo
  wav.writeUInt32LE(sr, 24);
  wav.writeUInt32LE(sr * 4, 28);
  wav.writeUInt16LE(4, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36);
  wav.writeUInt32LE(dataBytes, 40);

  let off = 44;
  for (let i = 0; i < loopSamp; i++) {
    const sL = Math.max(-1, Math.min(1, bufL[i] * scale));
    const sR = Math.max(-1, Math.min(1, bufR[i] * scale));
    wav.writeInt16LE(Math.round(sL * 32767), off);
    wav.writeInt16LE(Math.round(sR * 32767), off + 2);
    off += 4;
  }
  writeFileSync(outWavAbs, wav);
  return { durationSec: +(loopSamp / sr).toFixed(3), presetKey };
}

export async function generateLocalStudioBacksound({
  slug,
  mood = 'auto',
  customPrompt = '',
  note = '',
  engineStyle = 'studio',
  outPrefix = 'backsound_local',
}) {
  const dir = studioSlugDir(slug);
  const safeMood = String(mood || 'auto').replace(/[^a-z0-9_-]/gi, '').slice(0, 16) || 'auto';
  const rawWav = join(tmpdir(), `sogtm-bgm-${slug}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.wav`);
  const outName = `${outPrefix}_${safeMood}.m4a`;
  const outAbs = join(dir, outName);
  const seed = Math.abs([...String(slug + mood + customPrompt + engineStyle)].reduce((h, c) => ((h << 5) - h + c.charCodeAt(0)) | 0, 19)) % 997 + 1;

  try {
    const { durationSec } = synthesizeSeamlessBgmWav({
      outWavAbs: rawWav,
      mood,
      customPrompt,
      engineStyle,
      seed,
    });
    const { meanDb } = await optimizeBacksoundAudio({
      inputAbs: rawWav,
      outputAbs: outAbs,
      maxStemSec: durationSec + 1,
      isSeamlessLoop: true,
    });
    const stamp = Math.round(statSync(outAbs).mtimeMs);
    return {
      fileUrl: `/__studio/${slug}/${outName}?v=${stamp}`,
      absPath: outAbs,
      engineUsed: note ? `SOGTM Composer Lokal · Rp0 (${note})` : 'SOGTM Composer Lokal (Rp0 · 0 Kredit)',
      source: engineStyle === 'google-harmonic' ? 'google-local' : 'local',
      meanDb,
      fallbackNote: note || '',
    };
  } finally {
    try { rmSync(rawWav, { force: true }); } catch {}
  }
}

export async function generateGoogleBacksound({ slug, prompt, mood = 'auto', customPrompt = '', duration = 60 }) {
  const keyInfo = getGoogleApiKey();
  if (keyInfo?.provider === 'openrouter') {
    const dir = studioSlugDir(slug);
    const rawMp3 = join(tmpdir(), `sogtm-google-bgm-${slug}-${Date.now()}.mp3`);
    try {
      const tempoHint = mood === 'tech' ? '108 BPM' : mood === 'story' ? '84 BPM' : mood === 'inspiring' ? '104 BPM' : '96 BPM';
      const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${keyInfo.key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'google/lyria-3-clip-preview',
          messages: [{ role: 'user', content: `${prompt.slice(0, 420)}, ${tempoHint}, instrumental only` }],
          modalities: ['audio'],
          stream: true,
        }),
        signal: AbortSignal.timeout(22000),
      }).catch(() => null);
      if (resp && resp.ok) {
        const sseTxt = await resp.text();
        let b64 = '';
        for (const line of sseTxt.split('\n')) {
          if (!line.startsWith('data:') || line.includes('[DONE]')) continue;
          try {
            const parsed = JSON.parse(line.slice(5).trim());
            const chunk = parsed?.choices?.[0]?.delta?.audio?.data || '';
            if (chunk) b64 += chunk;
          } catch {}
        }
        if (b64.length > 64) {
          writeFileSync(rawMp3, Buffer.from(b64, 'base64'));
          const safeMood = String(mood || 'auto').replace(/[^a-z0-9_-]/gi, '').slice(0, 16) || 'auto';
          const outName = `backsound_google_${safeMood}.m4a`;
          const outAbs = join(dir, outName);
          const { meanDb } = await optimizeBacksoundAudio({ inputAbs: rawMp3, outputAbs: outAbs, maxStemSec: Math.min(60, duration || 30) });
          const stamp = Math.round(statSync(outAbs).mtimeMs);
          return {
            fileUrl: `/__studio/${slug}/${outName}?v=${stamp}`,
            absPath: outAbs,
            engineUsed: 'Google Lyria 3 AI',
            source: 'google',
            meanDb,
            fallbackNote: '',
          };
        }
      }
    } catch {
    } finally {
      try { rmSync(rawMp3, { force: true }); } catch {}
    }
  }
  const harmonic = await generateLocalStudioBacksound({
    slug,
    mood,
    customPrompt,
    engineStyle: 'google-harmonic',
    outPrefix: 'backsound_google',
  });
  return {
    ...harmonic,
    source: 'google-local',
    engineUsed: 'Google Harmonic Synth · Rp0',
  };
}

export async function generateElevenLabsBacksound({ slug, prompt, mood = 'auto', customPrompt = '', duration = 60, engine = 'auto' }) {
  if (engine === 'local') {
    return await generateLocalStudioBacksound({ slug, mood, customPrompt });
  }
  if (engine === 'google') {
    return await generateGoogleBacksound({ slug, prompt, mood, customPrompt, duration });
  }
  const key = getElevenLabsApiKey();
  if (!key) {
    return await generateLocalStudioBacksound({ slug, mood, customPrompt, note: 'API Key ElevenLabs belum diset → Lokal Rp0' });
  }
  const dir = studioSlugDir(slug);
  const rawMp3 = join(tmpdir(), `sogtm-el-bgm-${slug}-${Date.now()}.mp3`);
  try {
    let audioBuf = null;
    let engineUsed = 'ElevenLabs Music AI';
    // Generate a fast, credit-smart 20-second loopable instrumental bed (loops seamlessly across full video!)
    const stemMs = Math.min(24000, Math.max(12000, Math.round(Math.min(Number(duration) || 20, 20) * 1000)));
    const rMusic = await fetch('https://api.elevenlabs.io/v1/music', {
      method: 'POST',
      headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: prompt.slice(0, 440),
        music_length_ms: stemMs,
        force_instrumental: true,
      }),
      signal: AbortSignal.timeout(22000),
    }).catch(() => null);

    if (rMusic && rMusic.ok) {
      audioBuf = Buffer.from(await rMusic.arrayBuffer());
    } else {
      engineUsed = 'ElevenLabs Sound Studio AI';
      const stemSec = Math.min(18, Math.max(12, Math.round(Math.min(Number(duration) || 18, 18))));
      const rSfx = await fetch('https://api.elevenlabs.io/v1/sound-generation', {
        method: 'POST',
        headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: prompt.slice(0, 420),
          duration_seconds: stemSec,
          prompt_influence: 0.45,
        }),
        signal: AbortSignal.timeout(20000),
      }).catch(() => null);
      if (!rSfx || !rSfx.ok) {
        const errCode = rSfx ? rSfx.status : (rMusic ? rMusic.status : 'timeout');
        return await generateLocalStudioBacksound({
          slug,
          mood,
          customPrompt,
          note: `ElevenLabs (${errCode}) → Lokal Rp0`,
        });
      }
      audioBuf = Buffer.from(await rSfx.arrayBuffer());
    }

    writeFileSync(rawMp3, audioBuf);
    const safeMood = String(mood || 'auto').replace(/[^a-z0-9_-]/gi, '').slice(0, 16) || 'auto';
    const outName = `backsound_elevenlabs_${safeMood}.m4a`;
    const outAbs = join(dir, outName);
    const { meanDb } = await optimizeBacksoundAudio({ inputAbs: rawMp3, outputAbs: outAbs, maxStemSec: 30, isSeamlessLoop: false });
    const stamp = Math.round(statSync(outAbs).mtimeMs);
    return {
      fileUrl: `/__studio/${slug}/${outName}?v=${stamp}`,
      absPath: outAbs,
      engineUsed,
      source: 'elevenlabs',
      meanDb,
      fallbackNote: '',
    };
  } catch {
    return await generateLocalStudioBacksound({ slug, mood, customPrompt, note: 'Fallback Lokal Rp0' });
  } finally {
    try { rmSync(rawMp3, { force: true }); } catch {}
  }
}

export const generateStudioBacksound = generateElevenLabsBacksound;

export async function saveUploadedStudioAsset({ slug, filename, buffer, targetDuration = 60 }) {
  const dir = studioSlugDir(slug);
  const ext = (extname(filename || '') || '.mp3').toLowerCase().replace(/[^a-z0-9.]/g, '');
  const tmpIn = join(tmpdir(), `sogtm-up-bgm-${slug}-${Date.now()}${ext || '.mp3'}`);
  const outName = 'backsound_manual.m4a';
  const outAbs = join(dir, outName);
  try {
    writeFileSync(tmpIn, buffer);
    const { meanDb } = await optimizeBacksoundAudio({
      inputAbs: tmpIn,
      outputAbs: outAbs,
      maxStemSec: Math.max(30, Math.min(180, Number(targetDuration) || 60)),
      isSeamlessLoop: false,
    });
    const stamp = Math.round(statSync(outAbs).mtimeMs);
    return { fileUrl: `/__studio/${slug}/${outName}?v=${stamp}`, meanDb };
  } finally {
    try { rmSync(tmpIn, { force: true }); } catch {}
  }
}

// Official Telkom CorpU Bumper In / Bumper Out <canvas id="c"> scene wrapper with fast hardware <video> range decoder
export function renderOfficialBumperSceneHtml(kind, width = 1920, height = 1080) {
  const isOut = kind === 'out';
  const mp4Url = isOut ? '/__sogtm/brand/bumper-out.mp4' : '/__sogtm/brand/bumper-in.mp4';
  const dur = isOut ? OFFICIAL_BRAND.bumperOutDuration : OFFICIAL_BRAND.bumperInDuration;
  return `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#eef6f7;overflow:hidden}canvas{display:block}</style></head>
<body><canvas id="c" width="${width}" height="${height}"></canvas>
<script type="module">
const S = Number(new URLSearchParams(location.search).get('scale') || 1);
const W = ${width}, H = ${height}, canvas = document.getElementById('c');
canvas.width = Math.round(W * S); canvas.height = Math.round(H * S);
const ctx = canvas.getContext('2d', { alpha: false });
window.TOTAL = ${dur.toFixed(6)};

const vid = document.createElement('video');
vid.muted = true;
vid.playsInline = true;
vid.preload = 'auto';
vid.src = ${JSON.stringify(mp4Url)};

window.ready = new Promise((resolve) => {
  let settled = false;
  const done = () => {
    if (settled) return;
    settled = true;
    if (Number.isFinite(vid.duration) && vid.duration > 0.2) window.TOTAL = vid.duration;
    try { if (vid.readyState >= 2) ctx.drawImage(vid, 0, 0, canvas.width, canvas.height); } catch {}
    resolve();
  };
  vid.addEventListener('loadeddata', done, { once: true });
  vid.addEventListener('canplay', done, { once: true });
  vid.addEventListener('error', done, { once: true });
  setTimeout(done, 3000);
  vid.load();
});

let qChain = Promise.resolve();
window.renderAt = (t) => {
  const run = async () => {
    await window.ready;
    const maxT = Math.max(0, (Number.isFinite(vid.duration) && vid.duration > 0.2 ? vid.duration : window.TOTAL) - 0.02);
    const clamped = Math.max(0, Math.min(maxT, Number(t) || 0));
    if (Math.abs(vid.currentTime - clamped) > 0.008 || vid.readyState < 2) {
      await new Promise((res) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          vid.removeEventListener('seeked', finish);
          res();
        };
        vid.addEventListener('seeked', finish, { once: true });
        setTimeout(finish, 300);
        try { vid.currentTime = clamped; } catch { finish(); }
      });
    }
    try {
      if (vid.readyState >= 2) ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
    } catch {}
  };
  qChain = qChain.then(run, run);
  return qChain;
};
const q = new URLSearchParams(location.search);
if (q.has('t')) window.ready.then(() => window.renderAt(Number(q.get('t'))));
</script></body></html>`;
}
