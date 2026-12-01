#!/usr/bin/env node
/**
 * SOGTM End-to-End Learning Video Studio — Universal Cross-Platform Installer
 * Supports: macOS, Linux, Windows (Node.js >= 20, recommended >= 22/24 LTS)
 *
 * Usage:
 *   node setup_sogtm_dev.mjs                        # Full setup + creates ./SOGTM_Active_Workspace
 *   node setup_sogtm_dev.mjs --workspace ../MyProj  # Provision into a custom workspace folder
 *   node setup_sogtm_dev.mjs --check-only           # Only audit system prerequisites
 *   node setup_sogtm_dev.mjs --start                # Full setup + start Studio (:4173) immediately
 */

import { execFileSync, spawnSync } from 'node:child_process';
import {
  chmodSync,
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  symlinkSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { homedir, platform } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PACK_ROOT = dirname(fileURLToPath(import.meta.url));
const IS_WIN = platform() === 'win32';

const args = process.argv.slice(2);
const checkOnly = args.includes('--check-only');
const autoStart = args.includes('--start');
const wsIdx = args.indexOf('--workspace');
const targetWorkspace = resolve(
  wsIdx !== -1 && args[wsIdx + 1] ? args[wsIdx + 1] : join(PACK_ROOT, 'SOGTM_Active_Workspace')
);

const STUDIO_DIR = join(PACK_ROOT, '03_Studio_Platform_And_Engines', 'SOGTM_Studio_Development');
const MCP_DIR = join(PACK_ROOT, '03_Studio_Platform_And_Engines', 'plugins_and_mcp_servers');
const RULES_ROOT = join(PACK_ROOT, '01_Orchestrator_And_Core_Rules');
const BRAND_ROOT = join(PACK_ROOT, '02_Brand_Kits_Characters_And_SFX');

function logStep(step, title) {
  console.log(`\n\x1b[36m[${step}]\x1b[0m \x1b[1m${title}\x1b[0m`);
}
function ok(msg) {
  console.log(`  \x1b[32m✓\x1b[0m ${msg}`);
}
function warn(msg) {
  console.log(`  \x1b[33m!\x1b[0m ${msg}`);
}

function hasCmd(cmd, verArgs = ['--version']) {
  const res = spawnSync(cmd, verArgs, { encoding: 'utf8', shell: IS_WIN });
  if (res.status === 0) {
    const firstLine = ((res.stdout || res.stderr || '').trim().split(/\r?\n/)[0] || '').slice(0, 80);
    return firstLine || 'detected';
  }
  return null;
}

function safeLinkOrCopy(src, dest) {
  if (!existsSync(src)) return;
  if (existsSync(dest)) return;
  mkdirSync(dirname(dest), { recursive: true });
  try {
    symlinkSync(src, dest, IS_WIN ? 'junction' : 'dir');
  } catch {
    cpSync(src, dest, { recursive: true });
  }
}

console.log('\x1b[1m======================================================================\x1b[0m');
console.log('\x1b[1m  SOGTM End-to-End Learning Video Studio — Developer Setup Wizard\x1b[0m');
console.log('\x1b[1m======================================================================\x1b[0m');
console.log(`  Repository Root : ${PACK_ROOT}`);
console.log(`  Target Workspace: ${targetWorkspace}`);

// ---------------------------------------------------------------------------
// Step 1: Audit System Prerequisites
// ---------------------------------------------------------------------------
logStep('1/6', 'Checking System Prerequisites');

const nodeMajor = Number(process.versions.node.split('.')[0]);
if (nodeMajor >= 20) {
  ok(`Node.js v${process.versions.node} ${nodeMajor < 22 ? '(>= 22/24 LTS recommended)' : '(Optimal)'}`);
} else {
  warn(`Node.js v${process.versions.node} detected — please upgrade to Node.js >= 22 LTS`);
}

const npmVer = hasCmd('npm', ['--version']);
npmVer ? ok(`npm v${npmVer}`) : warn('npm not found in PATH');

const pyCmd = hasCmd('python3') ? 'python3' : hasCmd('python') ? 'python' : null;
if (pyCmd) {
  ok(`Python (${hasCmd(pyCmd)})`);
  const pyCheck = spawnSync(pyCmd, ['-c', 'import numpy, scipy, soundfile; print("DSP_OK")'], { encoding: 'utf8' });
  if ((pyCheck.stdout || '').includes('DSP_OK')) {
    ok('Python Audio DSP packages installed (numpy, scipy, soundfile)');
  } else {
    warn(`Optional Python DSP packages missing. Run: ${pyCmd} -m pip install numpy scipy soundfile pillow`);
  }
} else {
  warn('Python 3.10+ not found. Install Python for organic audio DSP (-14.0 LUFS & Woven_SFX mixing).');
}

const ffmpegVer = hasCmd('ffmpeg', ['-version']);
ffmpegVer ? ok(`FFmpeg (${ffmpegVer})`) : warn('FFmpeg not found. Install via brew install ffmpeg / winget / apt.');

const whisperVer = hasCmd('whisper-cli', ['--help']) || hasCmd('whisper-cpp', ['--help']);
whisperVer
  ? ok('whisper-cli detected (local word-level VO timestamp alignment ready)')
  : warn('whisper-cli (optional) not found. On macOS: brew install whisper-cpp');

if (checkOnly) {
  console.log('\n\x1b[32mPrerequisite check completed (--check-only).\x1b[0m');
  process.exit(0);
}

// ---------------------------------------------------------------------------
// Step 2: Install Node Dependencies for Studio (:4173) & Flow MCP
// ---------------------------------------------------------------------------
logStep('2/6', 'Installing Node.js Dependencies for SOGTM Studio (:4173)');

if (existsSync(join(STUDIO_DIR, 'package.json'))) {
  const res = spawnSync('npm', ['install', '--no-audit', '--no-fund'], {
    cwd: STUDIO_DIR,
    stdio: 'inherit',
    shell: IS_WIN,
  });
  if (res.status === 0) ok('SOGTM_Studio_Development dependencies installed');
  else warn('npm install in SOGTM_Studio_Development exited with warnings');
}

const flowPkg = join(MCP_DIR, 'flow-mcp', 'package.json');
if (existsSync(flowPkg) && !existsSync(join(MCP_DIR, 'flow-mcp', 'node_modules'))) {
  const res = spawnSync('npm', ['install', '--omit=dev', '--no-audit', '--no-fund'], {
    cwd: join(MCP_DIR, 'flow-mcp'),
    stdio: 'inherit',
    shell: IS_WIN,
  });
  if (res.status === 0) ok('flow-mcp dependencies installed');
}

// ---------------------------------------------------------------------------
// Step 3: Register `sogtm-studio` CLI Wrapper
// ---------------------------------------------------------------------------
logStep('3/6', 'Configuring Local `sogtm-studio` CLI Binary');

const localBinDir = join(homedir(), '.local', 'bin');
mkdirSync(localBinDir, { recursive: true });
const cliEntry = join(STUDIO_DIR, 'bin', 'sogtm-studio.js');

if (!IS_WIN) {
  const binTarget = join(localBinDir, 'sogtm-studio');
  try {
    if (!existsSync(binTarget)) {
      symlinkSync(cliEntry, binTarget);
      chmodSync(cliEntry, 0o755);
      ok(`Linked CLI -> ${binTarget}`);
    } else {
      ok(`CLI already present at ${binTarget} (preserved existing installation)`);
    }
  } catch (e) {
    warn(`Could not link ${binTarget}: ${e.message}`);
  }
} else {
  const cmdTarget = join(localBinDir, 'sogtm-studio.cmd');
  if (!existsSync(cmdTarget)) {
    writeFileSync(cmdTarget, `@echo off\r\nnode "${cliEntry}" %*\r\n`, 'utf8');
    ok(`Created Windows CLI launcher -> ${cmdTarget}`);
  }
}

// ---------------------------------------------------------------------------
// Step 4: Provision Agent Workspace (.agents/skills, .agents/rules, kits, SFX)
// ---------------------------------------------------------------------------
logStep('4/6', 'Provisioning Ready-to-Use AI Agent Workspace');

mkdirSync(join(targetWorkspace, '.agents', 'skills'), { recursive: true });
mkdirSync(join(targetWorkspace, '.agents', 'rules'), { recursive: true });
mkdirSync(join(targetWorkspace, '.agents', 'memory'), { recursive: true });
mkdirSync(join(targetWorkspace, 'kits'), { recursive: true });
mkdirSync(join(targetWorkspace, 'Projects'), { recursive: true });

const agentsMdDest = join(targetWorkspace, 'AGENTS.md');
if (!existsSync(agentsMdDest) && existsSync(join(RULES_ROOT, 'AGENTS.md'))) {
  copyFileSync(join(RULES_ROOT, 'AGENTS.md'), agentsMdDest);
  ok('Installed AGENTS.md (10 Standar Emas Studio & 4-Gate Pipeline)');
}

if (existsSync(join(RULES_ROOT, 'rules'))) {
  for (const f of readdirSync(join(RULES_ROOT, 'rules'))) {
    const dest = join(targetWorkspace, '.agents', 'rules', f);
    if (!existsSync(dest)) copyFileSync(join(RULES_ROOT, 'rules', f), dest);
  }
  ok('Installed .agents/rules/ (17 Pillars Animator Motion Engine Memory)');
}

if (existsSync(join(RULES_ROOT, 'engineering_memory'))) {
  for (const f of readdirSync(join(RULES_ROOT, 'engineering_memory'))) {
    const dest = join(targetWorkspace, '.agents', 'memory', f);
    if (!existsSync(dest)) cpSync(join(RULES_ROOT, 'engineering_memory', f), dest, { recursive: true });
  }
  ok('Installed .agents/memory/ (sogtm_brain.py + MEM-001..083 + Obsidian Graph)');
}

let skillCount = 0;
for (const bucket of ['core_51_sogtm_skills', 'supporting_107_framework_skills']) {
  const srcBucket = join(RULES_ROOT, bucket);
  if (!existsSync(srcBucket)) continue;
  for (const sk of readdirSync(srcBucket)) {
    const srcSk = join(srcBucket, sk);
    const dstSk = join(targetWorkspace, '.agents', 'skills', sk);
    safeLinkOrCopy(srcSk, dstSk);
    skillCount++;
  }
}
ok(`Linked ${skillCount} SOGTM, Taste/Anti-Slop, 2D SOGTM Style & Motion Framework skills into .agents/skills/`);

safeLinkOrCopy(join(BRAND_ROOT, 'sogtm-brand'), join(targetWorkspace, 'kits', 'sogtm-brand'));
safeLinkOrCopy(join(BRAND_ROOT, 'character_master_vectors'), join(targetWorkspace, 'character_master_vectors'));
safeLinkOrCopy(join(BRAND_ROOT, 'sfx_library'), join(targetWorkspace, 'SFX_OneShots_Studio_SOGTM'));
safeLinkOrCopy(
  join(PACK_ROOT, '03_Studio_Platform_And_Engines', 'Narrative_2D_Engine_Kit_Latest'),
  join(targetWorkspace, 'Narrative_2D_Engine_Kit_Latest')
);
ok('Linked Brand Kit, 60fps Character Rigs, Organic Woven_SFX Library, & 2D Narrative Engine');

// ---------------------------------------------------------------------------
// Step 5: Generate Local MCP Config & .env.example (Zero Hardcoded Keys)
// ---------------------------------------------------------------------------
logStep('5/6', 'Generating Local MCP Config & Environment Template');

const mcpGenerated = {
  mcpServers: {
    flow: {
      command: 'node',
      args: [join(MCP_DIR, 'flow-mcp', 'dist', 'index.js')],
    },
    'woven-sfx': {
      command: 'node',
      args: [join(MCP_DIR, 'woven-sfx-mcp', 'bundled_server', 'dist', 'bundle.js')],
      env: {
        WOVEN_SFX_LIBRARY: join(BRAND_ROOT, 'sfx_library', 'Woven_SFX'),
      },
    },
    illustrator: {
      command: 'npx',
      args: ['-y', 'illustrator-mcp-server@latest'],
    },
  },
};

const mcpOutPath = join(targetWorkspace, 'mcp_config.generated.json');
writeFileSync(mcpOutPath, JSON.stringify(mcpGenerated, null, 2) + '\n', 'utf8');
ok(`Generated ready-to-paste MCP config -> ${mcpOutPath}`);

const envExamplePath = join(targetWorkspace, '.env.example');
if (!existsSync(envExamplePath)) {
  writeFileSync(
    envExamplePath,
    [
      '# SOGTM Learning Video Studio — Optional API Keys',
      '# Copy this file to .env ONLY locally (never commit .env to Git).',
      '# Note: Free Rp0 Mode (Edge Neural TTS + Local Backsound + WebGL/Canvas 60fps) works WITHOUT any API keys.',
      '',
      'GEMINI_API_KEY=',
      'ELEVENLABS_API_KEY=',
      'SOGTM_STUDIO_PORT=4173',
      '',
    ].join('\n'),
    'utf8'
  );
  ok(`Created clean environment template -> ${envExamplePath}`);
}

// ---------------------------------------------------------------------------
// Step 6: Run Studio Doctor & Print Next Steps
// ---------------------------------------------------------------------------
logStep('6/6', 'Running SOGTM Studio Health Check (`doctor`)');

spawnSync('node', [cliEntry, 'doctor'], { cwd: STUDIO_DIR, stdio: 'inherit', shell: IS_WIN });

if (autoStart) {
  console.log('\nStarting SOGTM Studio Development server on http://127.0.0.1:4173 ...');
  spawnSync('node', [cliEntry, 'start'], { cwd: STUDIO_DIR, stdio: 'inherit', shell: IS_WIN });
}

console.log('\n\x1b[32m\x1b[1mSetup Complete!\x1b[0m Next steps for your team:');
console.log(`  1. Open workspace in your AI IDE (Antigravity / Cursor / Claude Code):`);
console.log(`     \x1b[36m${targetWorkspace}\x1b[0m`);
console.log(`  2. Copy MCP server entries from:`);
console.log(`     \x1b[36m${mcpOutPath}\x1b[0m`);
console.log(`  3. Start SOGTM Studio Live Editor (:4173):`);
console.log(`     \x1b[36mnode "${cliEntry}" start\x1b[0m  (then open http://127.0.0.1:4173)`);
console.log(`  4. Trigger your first end-to-end learning video in chat:`);
console.log(`     \x1b[36m/sogtm-orchestrator-learning-video\x1b[0m\n`);
