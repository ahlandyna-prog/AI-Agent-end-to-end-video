// Unified Voice Over Catalog, Profile Presets, & -14.0 LUFS TTS Generator
// Supports: Google Gemini TTS (30 voices + 4 delivery profiles), ElevenLabs AI (Live /v1/voices + 4 profiles), & Free Edge-TTS.
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { getElevenLabsApiKey, getGoogleApiKey } from './studio-fx.js';

const execFileAsync = promisify(execFile);

export const GEMINI_VOICES = [
  { id: 'Kore', gender: 'Wanita', label: 'Kore — Wanita Tegas, Jernih & Profesional (Learning / Explainer Korporat)', recommended: true },
  { id: 'Aoede', gender: 'Wanita', label: 'Aoede — Wanita Hangat, Mengalir & Ramah (Storytelling & Onboarding)' },
  { id: 'Leda', gender: 'Wanita', label: 'Leda — Wanita Muda, Segar & Energetik (Konten Kreator / Edu-Shorts)' },
  { id: 'Sulafat', gender: 'Wanita', label: 'Sulafat — Wanita Lembut, Empatik & Tenang (Soft-Skill / Reflektif)' },
  { id: 'Charon', gender: 'Pria', label: 'Charon — Pria Informatif, Jelas & Berwibawa (Teknis / Analitik / Dokumenter)' },
  { id: 'Puck', gender: 'Pria', label: 'Puck — Pria Ceria, Cepat & Dinamis (Video Viral / Zack D. Style)' },
  { id: 'Orus', gender: 'Pria', label: 'Orus — Pria Dewasa, Tegas & Meyakinkan (Executive / Leadership)' },
  { id: 'Fenrir', gender: 'Pria', label: 'Fenrir — Pria Dalam, Sinematik & Dramatis (Dark Documentary / Fern Style)' },
  { id: 'Zephyr', gender: 'Wanita', label: 'Zephyr — Wanita Cerah & Komunikatif' },
  { id: 'Callirrhoe', gender: 'Wanita', label: 'Callirrhoe — Wanita Santai & Natural' },
  { id: 'Autonoe', gender: 'Wanita', label: 'Autonoe — Wanita Terang & Artikulasi Tajam' },
  { id: 'Enceladus', gender: 'Pria', label: 'Enceladus — Pria Lembut & Airy' },
  { id: 'Iapetus', gender: 'Pria', label: 'Iapetus — Pria Jernih & Netral' },
  { id: 'Algieba', gender: 'Pria', label: 'Algieba — Pria Halus & Modern' },
  { id: 'Despina', gender: 'Wanita', label: 'Despina — Wanita Halus & Bersahabat' },
  { id: 'Achird', gender: 'Pria', label: 'Achird — Pria Ramah & Akrab' },
  { id: 'Gacrux', gender: 'Wanita', label: 'Gacrux — Wanita Dewasa & Matang' },
  { id: 'Schedar', gender: 'Pria', label: 'Schedar — Pria Stabil & Konsisten' },
];

export const GEMINI_PROFILES = [
  {
    id: 'corporate-warm',
    label: 'Profile Instruktur Korporat Hangat & Jelas (Gemini Flash TTS · Tempo 1.0x, Artikulasi Terstruktur)',
    model: 'gemini-2.5-flash-preview-tts',
    stylePrompt: 'Sampaikan naskah berikut dalam Bahasa Indonesia yang jernih, hangat, ramah, artikulasi profesional instruktur pembelajaran, dengan tempo stabil dan jeda alami:',
    recommended: true,
  },
  {
    id: 'storyteller',
    label: 'Profile Storyteller Ekspresif & Mengalir (Gemini Pro/Flash TTS · Intonasi Cerita Hidup & Empatik)',
    model: 'gemini-2.5-pro-preview-tts',
    fallbackModel: 'gemini-2.5-flash-preview-tts',
    stylePrompt: 'Sampaikan naskah berikut dengan gaya pencerita (storyteller) yang hidup, mengalir hangat, ekspresif namun tetap natural, dengan penekanan lembut pada poin penting:',
  },
  {
    id: 'viral-creator',
    label: 'Profile Konten Kreator Viral & Punchy (Gemini Flash TTS · Energi Tinggi, Hook Kuat & Ritme Cepat)',
    model: 'gemini-2.5-flash-preview-tts',
    stylePrompt: 'Sampaikan naskah berikut dengan gaya konten kreator edukasi viral yang antusias, lugas, energetik, dan langsung mengunci perhatian sejak kalimat pertama:',
  },
  {
    id: 'documentary-deep',
    label: 'Profile Dokumenter Sinematik Mendalam (Gemini Pro/Flash TTS · Tenang, Serius & Berwibawa ala Fern)',
    model: 'gemini-2.5-pro-preview-tts',
    fallbackModel: 'gemini-2.5-flash-preview-tts',
    stylePrompt: 'Sampaikan naskah berikut dengan nada narator dokumenter sinematik yang tenang, mendalam, fokus, dan berwibawa:',
  },
];

export const ELEVENLABS_FALLBACK_VOICES = [
  { id: 'nPczCjzI2devNBz1zQrb', name: 'Brian', category: 'premade', label: 'Brian — Pria Narator Profesional, Hangat & Jelas (Multilingual v2)', recommended: true },
  { id: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel', category: 'premade', label: 'Rachel — Wanita Presenter Modern, Halus & Artikulasi Presisi (Multilingual v2)' },
  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Sarah', category: 'premade', label: 'Sarah — Wanita Ramah, Lembut & Meyakinkan (Learning & Onboarding)' },
  { id: 'onwK4e9ZLuTAKqWW03F9', name: 'Daniel', category: 'premade', label: 'Daniel — Pria Berwibawa, Tegas & Broadcast Ready (Dokumenter / Korporat)' },
  { id: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica', category: 'premade', label: 'Jessica — Wanita Energetik, Ekspresif & Komunikatif (Konten Kreator / Reels)' },
  { id: 'pNInz6obpgDQGcFmaJgB', name: 'Adam', category: 'premade', label: 'Adam — Pria Dalam, Kuat & Sinematik (Storytelling & Viral 3D)' },
  { id: 'JBFqnCBsd6RMkjVDRZzb', name: 'George', category: 'premade', label: 'George — Pria Storyteller Hangat & Klasik (Studi Kasus)' },
  { id: '9BWtsMINqrJLrRacOk9x', name: 'Aria', category: 'premade', label: 'Aria — Wanita Natural & Dinamis (Explainer Modern)' },
];

export const ELEVENLABS_PROFILES = [
  {
    id: 'ld-balanced',
    label: 'Profile L&D Studio Balanced — eleven_multilingual_v2 (Stability 0.55, Similarity 0.80, Style 0.20, Speaker Boost ON)',
    model_id: 'eleven_multilingual_v2',
    voice_settings: { stability: 0.55, similarity_boost: 0.80, style: 0.20, use_speaker_boost: true },
    recommended: true,
  },
  {
    id: 'expressive-story',
    label: 'Profile Storyteller Ekspresif & Hidup — eleven_multilingual_v2 (Stability 0.38, Similarity 0.78, Style 0.45)',
    model_id: 'eleven_multilingual_v2',
    voice_settings: { stability: 0.38, similarity_boost: 0.78, style: 0.45, use_speaker_boost: true },
  },
  {
    id: 'viral-fast',
    label: 'Profile Viral Creator Cepat & Konsisten — eleven_flash_v2_5 (Ultra-Fast, Stability 0.50, Similarity 0.82, Speed 1.06)',
    model_id: 'eleven_flash_v2_5',
    voice_settings: { stability: 0.50, similarity_boost: 0.82, style: 0.0, use_speaker_boost: true, speed: 1.06 },
  },
  {
    id: 'formal-broadcast',
    label: 'Profile Formal Broadcast & Konsistensi Tinggi — eleven_multilingual_v2 (Stability 0.75, Similarity 0.85, Style 0.05)',
    model_id: 'eleven_multilingual_v2',
    voice_settings: { stability: 0.75, similarity_boost: 0.85, style: 0.05, use_speaker_boost: true },
  },
  {
    id: 'v3-natural',
    label: 'Profile Narator Interaktif Natural — eleven_v3 (Audio Tags intonasi, Stability Natural 0.5)',
    model_id: 'eleven_v3',
    voice_settings: { stability: 0.5, similarity_boost: 0.8, use_speaker_boost: true },
  },
  {
    id: 'v3-creative',
    label: 'Profile Narator Interaktif Ekspresif — eleven_v3 (Audio Tags intonasi, Stability Creative 0.0)',
    model_id: 'eleven_v3',
    voice_settings: { stability: 0.0, similarity_boost: 0.8, use_speaker_boost: true },
  },
];

export const FREE_VOICES = [
  { id: 'id-ID-GadisNeural', label: 'Gadis Neural (Bahasa Indonesia — Wanita Jernih & Ramah · Gratis Rp0)', recommended: true },
  { id: 'id-ID-ArdiNeural', label: 'Ardi Neural (Bahasa Indonesia — Pria Tegas & Profesional · Gratis Rp0)' },
  { id: 'en-US-AvaMultilingualNeural', label: 'Ava Multilingual Neural (English/Multilingual — Wanita Modern · Gratis Rp0)' },
  { id: 'en-US-AndrewMultilingualNeural', label: 'Andrew Multilingual Neural (English/Multilingual — Pria Hangat · Gratis Rp0)' },
];

export async function fetchElevenLabsCatalog() {
  const key = getElevenLabsApiKey();
  if (!key) {
    return { connected: false, voices: ELEVENLABS_FALLBACK_VOICES, profiles: ELEVENLABS_PROFILES };
  }
  try {
    const res = await fetch('https://api.elevenlabs.io/v1/voices', {
      headers: { 'xi-api-key': key },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const rawVoices = Array.isArray(data.voices) ? data.voices : [];
    const customFirst = rawVoices.sort((a, b) => {
      const aCustom = a.category && a.category !== 'premade' ? 0 : 1;
      const bCustom = b.category && b.category !== 'premade' ? 0 : 1;
      return aCustom - bCustom;
    });
    const mapped = customFirst.slice(0, 30).map((v, idx) => {
      const tag = v.category && v.category !== 'premade' ? `[Suara Akun Anda: ${v.category}]` : '[Premade]';
      const accent = v.labels?.accent || v.labels?.gender || '';
      const desc = v.labels?.description || v.labels?.use_case || '';
      return {
        id: v.voice_id,
        name: v.name,
        category: v.category || 'premade',
        label: `${v.name} ${tag}${accent ? ` · ${accent}` : ''}${desc ? ` (${desc})` : ''}`,
        recommended: idx === 0,
      };
    });
    return { connected: true, voices: mapped.length ? mapped : ELEVENLABS_FALLBACK_VOICES, profiles: ELEVENLABS_PROFILES };
  } catch {
    return { connected: true, voices: ELEVENLABS_FALLBACK_VOICES, profiles: ELEVENLABS_PROFILES };
  }
}

export async function runVoicesCli({ provider = 'all', jsonOut = false } = {}) {
  const p = String(provider || 'all').toLowerCase();
  const result = {};
  if (p === 'all' || p === 'gemini' || p === 'google') {
    const gKey = getGoogleApiKey();
    result.gemini = {
      connected: !!(gKey && gKey.provider === 'gemini'),
      voices: GEMINI_VOICES,
      profiles: GEMINI_PROFILES,
    };
  }
  if (p === 'all' || p === 'elevenlabs' || p === 'eleven') {
    result.elevenlabs = await fetchElevenLabsCatalog();
  }
  if (p === 'all' || p === 'free' || p === 'edge') {
    result.free = { connected: true, voices: FREE_VOICES };
  }

  if (jsonOut) {
    console.log(JSON.stringify(result, null, 2));
    return 0;
  }

  if (result.gemini) {
    console.log(`\n=== GOOGLE GEMINI TTS [API Key: ${result.gemini.connected ? 'CONNECTED' : 'BELUM TERHUBUNG'}] ===`);
    console.log('Pilihan Suara Unggulan:');
    for (const v of result.gemini.voices.slice(0, 8)) console.log(`  - ${v.id.padEnd(10)} : ${v.label}`);
    console.log('Pilihan Voice Profile Gemini:');
    for (const pr of result.gemini.profiles) console.log(`  - ${pr.id.padEnd(17)} : ${pr.label}`);
  }
  if (result.elevenlabs) {
    console.log(`\n=== ELEVENLABS AI TTS [API Key: ${result.elevenlabs.connected ? 'CONNECTED' : 'BELUM TERHUBUNG'}] ===`);
    console.log('Pilihan Suara Tersedia:');
    for (const v of result.elevenlabs.voices.slice(0, 10)) console.log(`  - ${v.id} (${v.name}) : ${v.label}`);
    console.log('Pilihan Voice Profile ElevenLabs:');
    for (const pr of result.elevenlabs.profiles) console.log(`  - ${pr.id.padEnd(17)} : ${pr.label}`);
  }
  if (result.free) {
    console.log('\n=== MODE GRATIS TANPA API KEY (Edge-TTS Neural Rp0) ===');
    for (const v of result.free.voices) console.log(`  - ${v.id.padEnd(32)} : ${v.label}`);
  }
  return 0;
}

async function normalizeToBroadcastWav(rawInputArgs, outWavPath) {
  mkdirSync(dirname(resolve(outWavPath)), { recursive: true });
  await execFileAsync('ffmpeg', [
    '-y', '-v', 'error',
    ...rawInputArgs,
    '-af', 'loudnorm=I=-14:TP=-1.0:LRA=11',
    '-ar', '48000', '-ac', '2',
    resolve(outWavPath),
  ]);
}

export async function runTtsSynthesize({ provider = 'free', voice = '', profile = '', text = '', out = '' }) {
  if (!text || !out) throw new Error('tts requires --text "..." and --out <file.wav>');
  const prov = String(provider).toLowerCase();
  const tmpBase = join(tmpdir(), `sogtm_tts_${Date.now()}`);

  try {
    if (prov === 'gemini' || prov === 'google') {
      const gAuth = getGoogleApiKey();
      const apiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || (gAuth?.provider === 'gemini' ? gAuth.key : '')).trim();
      if (!apiKey) throw new Error('Google Gemini API Key belum terhubung. Jalankan `sogtm-studio connect set --gemini <KEY>` atau `/sogtm-setup-koneksi`.');
      const voiceName = voice || 'Kore';
      const prof = GEMINI_PROFILES.find((x) => x.id === profile) || GEMINI_PROFILES[0];
      const modelsToTry = [prof.model, prof.fallbackModel].filter(Boolean);
      let pcmBuf = null;
      let lastErr = '';
      for (const mdl of modelsToTry) {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${mdl}:generateContent?key=${encodeURIComponent(apiKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${prof.stylePrompt}\n\n${text}` }] }],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
            },
          }),
        });
        if (!res.ok) {
          lastErr = `HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`;
          continue;
        }
        const j = await res.json();
        const b64 = j?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData?.data;
        if (b64) {
          pcmBuf = Buffer.from(b64, 'base64');
          break;
        }
      }
      if (!pcmBuf) throw new Error(`Gemini TTS gagal menghasilkan audio (${lastErr})`);
      const rawPcm = `${tmpBase}.pcm`;
      writeFileSync(rawPcm, pcmBuf);
      await normalizeToBroadcastWav(['-f', 's16le', '-ar', '24000', '-ac', '1', '-i', rawPcm], out);
      rmSync(rawPcm, { force: true });
      console.log(`[✓] Gemini TTS berhasil dibuat (${voiceName} · ${prof.id} · 48kHz -14.0 LUFS) -> ${resolve(out)}`);
      return 0;
    }

    if (prov === 'elevenlabs' || prov === 'eleven') {
      const xiKey = getElevenLabsApiKey();
      if (!xiKey) throw new Error('ElevenLabs API Key belum terhubung. Jalankan `sogtm-studio connect set --elevenlabs <KEY>` atau `/sogtm-setup-koneksi`.');
      const catalog = await fetchElevenLabsCatalog();
      let voiceId = voice || 'nPczCjzI2devNBz1zQrb';
      const byName = catalog.voices.find((v) => v.id === voiceId || (v.name && v.name.toLowerCase() === voiceId.toLowerCase()));
      if (byName) voiceId = byName.id;
      const prof = ELEVENLABS_PROFILES.find((x) => x.id === profile) || ELEVENLABS_PROFILES[0];

      // Studio quality: try uncompressed PCM 48 kHz first, then high-bitrate MP3 fallbacks.
      const formats = (process.env.SOGTM_EL_FORMATS || 'pcm_48000,mp3_44100_192,mp3_44100_128').split(',');
      let audioBuf = null;
      let usedFmt = '';
      let lastErr = '';
      for (const fmt of formats) {
        for (let attempt = 0; attempt < 3 && !audioBuf; attempt++) {
          const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=${fmt}`, {
            method: 'POST',
            headers: { 'xi-api-key': xiKey, 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text,
              model_id: prof.model_id,
              voice_settings: prof.voice_settings,
            }),
          });
          if (res.ok) {
            audioBuf = Buffer.from(await res.arrayBuffer());
            usedFmt = fmt;
            break;
          }
          lastErr = `HTTP ${res.status}: ${(await res.text()).slice(0, 220)}`;
          if (res.status === 409 || res.status === 429) { await new Promise((r) => setTimeout(r, 2500 * (attempt + 1))); continue; }
          break; // format not allowed for this plan (or other error) -> try next format
        }
        if (audioBuf) break;
      }
      if (!audioBuf) throw new Error(`ElevenLabs ${lastErr}`);
      if (usedFmt.startsWith('pcm_')) {
        const rate = usedFmt.split('_')[1];
        const rawPcm = `${tmpBase}.pcm`;
        writeFileSync(rawPcm, audioBuf);
        await normalizeToBroadcastWav(['-f', 's16le', '-ar', rate, '-ac', '1', '-i', rawPcm], out);
        rmSync(rawPcm, { force: true });
      } else {
        const rawMp3 = `${tmpBase}.mp3`;
        writeFileSync(rawMp3, audioBuf);
        await normalizeToBroadcastWav(['-i', rawMp3], out);
        rmSync(rawMp3, { force: true });
      }
      console.log(`[✓] ElevenLabs TTS berhasil dibuat (${byName?.name || voiceId} · ${prof.id} · sumber ${usedFmt} · 48kHz -14.0 LUFS) -> ${resolve(out)}`);
      return 0;
    }

    // Free Mode (Edge-TTS Neural)
    const venvPy = join(homedir(), '.sogtm-studio', 'venv', process.platform === 'win32' ? 'Scripts\\python.exe' : 'bin/python3');
    const pyExe = existsSync(venvPy) ? venvPy : 'python3';
    const edgeVoice = voice || 'id-ID-GadisNeural';
    const rawMp3 = `${tmpBase}.mp3`;
    await execFileAsync(pyExe, ['-m', 'edge_tts', '--voice', edgeVoice, '--text', text, '--write-media', rawMp3]);
    await normalizeToBroadcastWav(['-i', rawMp3], out);
    rmSync(rawMp3, { force: true });
    console.log(`[✓] Edge-TTS Gratis berhasil dibuat (${edgeVoice} · 48kHz -14.0 LUFS) -> ${resolve(out)}`);
    return 0;
  } finally {
    rmSync(`${tmpBase}.pcm`, { force: true });
    rmSync(`${tmpBase}.mp3`, { force: true });
  }
}
