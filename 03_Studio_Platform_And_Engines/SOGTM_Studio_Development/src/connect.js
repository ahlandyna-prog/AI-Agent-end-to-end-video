// Interactive & CLI Connection Manager (`sogtm-studio connect`)
// Safely stores user's own API keys (0600 permissions) and creator preferences locally without sharing across machines.
import { spawn } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { STATE_DIR } from './ld.js';

const HOME = homedir();
const CONN_FILE = join(STATE_DIR, 'connections.json');
const GEMINI_KEY_FILE = join(HOME, '.config', 'gemini', 'key');
const ELEVEN_KEY_FILE = join(HOME, '.config', 'elevenlabs', 'key');
const OPENROUTER_KEY_FILE = join(HOME, '.config', 'openrouter', 'key');

function readTrim(p) {
  try {
    if (!existsSync(p)) return '';
    return readFileSync(p, 'utf8').trim().split(/\r?\n/)[0].trim();
  } catch {
    return '';
  }
}

function maskKey(k) {
  if (!k || k.length < 10) return 'not connected';
  return `connected (${k.slice(0, 4)}...${k.slice(-4)})`;
}

function writeSecretKey(filePath, value) {
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, String(value).trim() + '\n', { encoding: 'utf8', mode: 0o600 });
  if (process.platform !== 'win32') {
    try { chmodSync(filePath, 0o600); } catch {}
  }
}

export function loadConnections() {
  let meta = {
    voiceMode: 'free-local',
    defaultAspect: '16:9',
    brandName: '',
    flowProjectUrl: '',
    onboardedAt: '',
  };
  if (existsSync(CONN_FILE)) {
    try { meta = { ...meta, ...JSON.parse(readFileSync(CONN_FILE, 'utf8')) }; } catch {}
  }
  const geminiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '').trim() || readTrim(GEMINI_KEY_FILE);
  const elevenKey = (process.env.ELEVENLABS_API_KEY || '').trim() || readTrim(ELEVEN_KEY_FILE);
  const openrouterKey = (process.env.OPENROUTER_API_KEY || '').trim() || readTrim(OPENROUTER_KEY_FILE);
  const flowMcpInstalled = existsSync(join(HOME, 'flow-mcp', 'dist', 'index.js'));
  return {
    ...meta,
    hasGemini: geminiKey.length > 10,
    geminiMasked: maskKey(geminiKey),
    hasElevenLabs: elevenKey.length > 10,
    elevenMasked: maskKey(elevenKey),
    hasOpenRouter: openrouterKey.length > 10,
    openrouterMasked: maskKey(openrouterKey),
    flowMcpInstalled,
  };
}

export function saveConnections(patch = {}, workspaceDir = process.cwd()) {
  mkdirSync(STATE_DIR, { recursive: true });
  const cur = loadConnections();
  if (patch.gemini) writeSecretKey(GEMINI_KEY_FILE, patch.gemini);
  if (patch.elevenlabs) writeSecretKey(ELEVEN_KEY_FILE, patch.elevenlabs);
  if (patch.openrouter) writeSecretKey(OPENROUTER_KEY_FILE, patch.openrouter);

  const next = {
    voiceMode: patch.voiceMode || (patch.elevenlabs ? 'elevenlabs' : patch.gemini ? 'gemini' : cur.voiceMode || 'free-local'),
    defaultAspect: patch.aspect || cur.defaultAspect || '16:9',
    brandName: patch.brand !== undefined ? patch.brand : cur.brandName,
    flowProjectUrl: patch.flowUrl !== undefined ? patch.flowUrl : cur.flowProjectUrl,
    onboardedAt: new Date().toISOString(),
  };
  writeFileSync(CONN_FILE, JSON.stringify(next, null, 2) + '\n', 'utf8');

  // Update local USER_PROFILE.md inside user's own workspace if `.agents/memory` exists
  const memDir = join(resolve(workspaceDir), '.agents', 'memory');
  if (existsSync(memDir) && (patch.brand || patch.aspect || patch.flowUrl || patch.freeMode)) {
    const profPath = join(memDir, 'USER_PROFILE.md');
    const lines = [
      '# User & Creator Studio Profile (Local Only)',
      '',
      `- **Brand / Channel**: ${next.brandName || 'Default Studio'}`,
      `- **Default Video Aspect Ratio**: \`${next.defaultAspect}\``,
      `- **Preferred Audio Mode**: \`${next.voiceMode}\``,
      ...(next.flowProjectUrl ? [`- **Active Google Flow Project URL**: \`${next.flowProjectUrl}\``] : []),
      `- **Updated At**: \`${next.onboardedAt}\``,
      '',
    ];
    writeFileSync(profPath, lines.join('\n'), 'utf8');
  }
  return loadConnections();
}

export async function runInteractiveOnboarding(workspaceDir = process.cwd()) {
  if (!process.stdin.isTTY) return runConnectCli('status');
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    console.log('\n========================================================================');
    console.log('  PANDUAN INTERAKTIF SETUP KONEKSI & PREFERENSI — SOGTM AI STUDIO');
    console.log('========================================================================');
    console.log('Pilih mode koneksi awal Anda (semua API Key disimpan 100% lokal & aman chmod 600):');
    console.log('');
    console.log('  [1] Opsi 1 — Mode 100% Gratis Tanpa API Key (Rp0 — Recommended untuk pemula)');
    console.log('      Langsung jalan memakai Edge-TTS Neural Bahasa Indonesia/Inggris +');
    console.log('      Synthesizer Backsound Lokal Rp0 + Engine Three.js WebGL 3D GPU.');
    console.log('');
    console.log('  [2] Opsi 2A — Hubungkan Google Gemini API Key');
    console.log('      Aktifkan Gemini 2.5/3.1 Preview TTS (30 suara & profile) + Google AI Music.');
    console.log('      Link Key: https://aistudio.google.com/apikey');
    console.log('');
    console.log('  [3] Opsi 2B — Hubungkan ElevenLabs API Key');
    console.log('      Aktifkan Suara Presenter Multilingual v2 / Flash + AI Backsound ElevenLabs.');
    console.log('      Link Key: https://elevenlabs.io/app/settings/api-keys');
    console.log('');
    console.log('  [4] Opsi 2C — Hubungkan Keduanya (Google Gemini + ElevenLabs)');
    console.log('');
    console.log('  [5] Opsi 3  — Login Akun Google Flow Pribadi (https://flow.google.com)');
    console.log('      Membuka jendela Chrome khusus agar Anda login sendiri secara aman.');
    console.log('');
    const choice = (await rl.question('Ketik pilihan Anda [1/2/3/4/5] (tekan Enter untuk [1] Mode Gratis Rp0): ')).trim() || '1';

    const patch = {};
    if (choice === '1') {
      patch.freeMode = true;
      patch.voiceMode = 'free-local';
    }
    if (choice === '2' || choice === '4') {
      const gKey = (await rl.question('  -> Tempel Google Gemini API Key (AIza...) [kosongkan jika nanti]: ')).trim();
      if (gKey.length > 10) patch.gemini = gKey;
    }
    if (choice === '3' || choice === '4') {
      const eKey = (await rl.question('  -> Tempel ElevenLabs API Key (sk_...) [kosongkan jika nanti]: ')).trim();
      if (eKey.length > 10) patch.elevenlabs = eKey;
    }
    if (choice === '5') {
      const flowUrl = (await rl.question('  -> Opsional: tempel URL Project Google Flow Anda (atau tekan Enter untuk buka login Chrome): ')).trim();
      if (flowUrl) patch.flowUrl = flowUrl;
    }

    const aspectAns = (await rl.question('Pilih rasio video utama [1] 16:9 Landscape YouTube/LMS  [2] 9:16 Vertical Reels/TikTok (Enter=16:9): ')).trim();
    patch.aspect = aspectAns === '2' ? '9:16' : '16:9';
    const brandAns = (await rl.question('Nama Channel / Divisi Anda (opsional, tekan Enter untuk lewati): ')).trim();
    if (brandAns) patch.brand = brandAns;

    saveConnections(patch, workspaceDir);
    console.log('\n[✓] Pengaturan awal berhasil disimpan! Anda dapat mengubahnya kapan saja di chat dengan mengetik `/sogtm-setup-koneksi`.');
    if (choice === '5') {
      rl.close();
      return runConnectCli('flow-login');
    }
  } finally {
    try { rl.close(); } catch {}
  }
  return runConnectCli('status');
}

export async function runConnectCli(submode = 'status', opts = {}) {
  if (submode === 'interactive' || submode === 'wizard') {
    return runInteractiveOnboarding(opts.workspace || process.cwd());
  }
  if (submode === 'flow-login') {
    const loginJs = join(HOME, 'flow-mcp', 'dist', 'login.js');
    if (!existsSync(loginJs)) {
      console.error('flow-mcp belum ditemukan di ~/flow-mcp/dist/login.js');
      return 1;
    }
    console.log('Membuka jendela Chrome khusus Google Flow — silakan login ke akun Google Anda lalu tutup jendela setelah masuk...');
    return new Promise((ok) => {
      const p = spawn(process.execPath, [loginJs], { stdio: 'inherit' });
      p.on('close', (code) => ok(code || 0));
    });
  }

  if (submode === 'set' || opts.gemini || opts.elevenlabs || opts.openrouter || opts.flowUrl || opts.brand || opts.aspect || opts.freeMode) {
    saveConnections(opts);
    console.log('[✓] Konfigurasi koneksi & preferensi lokal berhasil disimpan dengan aman (0600).');
  }

  const st = loadConnections();
  console.log('=== STATUS KONEKSI LOKAL SOGTM STUDIO ===');
  console.log(`1. Mode Gratis Tanpa API Key : ACTIVE (Edge-TTS Neural + Backsound Lokal Rp0 + WebGL 3D)`);
  console.log(`2. Google Gemini API Key     : ${st.geminiMasked}`);
  console.log(`3. ElevenLabs API Key        : ${st.elevenMasked}`);
  console.log(`4. OpenRouter API Key (Ops.) : ${st.openrouterMasked}`);
  console.log(`5. Google Flow 3D/Veo URL    : ${st.flowProjectUrl || '(opsional — belum diset)'} [flow-mcp: ${st.flowMcpInstalled ? 'ready' : 'not installed'}]`);
  console.log(`6. Profil Kreator Lokal      : Brand="${st.brandName || 'Default'}" | Rasio="${st.defaultAspect}" | Onboarded=${st.onboardedAt ? 'Yes' : 'No'}`);
  return 0;
}
