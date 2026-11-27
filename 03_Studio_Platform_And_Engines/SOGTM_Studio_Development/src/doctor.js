// `sogtm-studio doctor`: verifies Node, Chrome, FFmpeg, FFprobe, Mirage Tesseract (tsrct), Tesseract OCR, HyperFrames, Mediabunny, uv, and Python packages.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { findChrome } from './chrome.js';

const IS_WIN = process.platform === 'win32';
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { encoding: 'utf8', shell: IS_WIN });
  return r.status === 0 ? (r.stdout || r.stderr).trim() : null;
};
const firstLine = s => s && s.split(/\r?\n/)[0].trim();

const HINTS = {
  win32: { ffmpeg: 'run Install_SOGTM_Agent_Windows.bat', chrome: 'winget install Google.Chrome', python: 'run Install_SOGTM_Agent_Windows.bat' },
  darwin: { ffmpeg: 'run Install_SOGTM_Agent_Mac_Linux.command', chrome: 'brew install --cask google-chrome', python: 'run Install_SOGTM_Agent_Mac_Linux.command' },
  linux: { ffmpeg: 'run Install_SOGTM_Agent_Mac_Linux.command', chrome: 'install Google Chrome or Chromium', python: 'run Install_SOGTM_Agent_Mac_Linux.command' },
};

export function checks() {
  const hint = HINTS[process.platform] || HINTS.linux, out = [], HOME = homedir();
  const major = Number(process.versions.node.split('.')[0]);
  out.push({ name: 'Node.js 22+ Runtime', ok: major >= 22, detail: process.version, fix: 'install Node 24 LTS or run SOGTM Full Setup' });

  let chrome = null; try { chrome = findChrome(); } catch {}
  out.push({ name: 'Google Chrome or Chromium', ok: !!chrome, detail: chrome || 'not found', fix: `${hint.chrome}, or set CHROME=/path/to/chrome` });

  for (const tool of ['ffmpeg', 'ffprobe']) {
    const v = firstLine(run(tool, ['-version']));
    out.push({ name: tool, ok: !!v, detail: v ? v.replace(/ Copyright.*/, '') : 'not on PATH', fix: hint.ffmpeg });
  }

  // Mirage Tesseract Video & Motion Engine (`tsrct`)
  const tsrctPaths = [
    'tsrct',
    join(HOME, 'Library', 'Application Support', 'Tesseract', 'bin', 'tsrct'),
    join(process.env.LOCALAPPDATA || join(HOME, 'AppData', 'Local'), 'Tesseract', 'bin', 'tsrct.cmd'),
    join(process.env.XDG_DATA_HOME || join(HOME, '.local', 'share'), 'Tesseract', 'bin', 'tsrct'),
  ];
  const tsrctHit = tsrctPaths.map(p => ({ p, v: firstLine(run(p, ['--version'])) })).find(x => x.v);
  out.push({
    name: 'Tesseract Video/Motion CLI (tsrct)',
    ok: !!tsrctHit,
    detail: tsrctHit ? tsrctHit.v : 'not found',
    fix: 'run SOGTM Full Setup installer (pre-bundled v0.2.0)',
  });

  // Tesseract OCR (`tesseract` / `sogtm-ocr`)
  const ocrHit = ['tesseract', 'sogtm-ocr'].map(p => ({ p, v: firstLine(run(p, ['--version'])) })).find(x => x.v);
  out.push({
    name: 'Tesseract OCR CLI (eng+ind)',
    ok: !!ocrHit,
    detail: ocrHit ? ocrHit.v : 'not found',
    fix: 'run SOGTM Full Setup installer (pre-bundled WASM OCR)',
  });

  // HyperFrames & Mediabunny
  const hfOk = existsSync(new URL('../node_modules/hyperframes/package.json', import.meta.url));
  const mbOk = existsSync(new URL('../node_modules/mediabunny/package.json', import.meta.url));
  out.push({ name: 'npm packages (mediabunny + hyperframes)', ok: mbOk && hfOk, detail: `mediabunny=${mbOk ? 'ok' : 'missing'}, hyperframes=${hfOk ? 'ok' : 'missing'}`, fix: 'run SOGTM Full Setup installer' });

  // uv + Python 3 + Animation/Audio packages
  const uvVer = firstLine(run('uv', ['--version']));
  out.push({ name: 'uv Python Toolchain', ok: !!uvVer, optional: true, detail: uvVer || 'not found', fix: hint.python });

  const venvPy = join(HOME, '.sogtm-studio', 'venv', IS_WIN ? 'Scripts/python.exe' : 'bin/python3');
  const pyCandidates = [ ...(existsSync(venvPy) ? [venvPy] : []), 'sogtm-python', 'python3', 'python' ];
  const py = pyCandidates.map(p => ({ p, v: firstLine(run(p, ['--version'])) })).find(x => x.v && /Python 3/.test(x.v));
  out.push({ name: 'Python 3 (audio/TTS/Whisper scripts)', ok: !!py, optional: true, detail: py ? `${py.v} (${py.p})` : 'not found', fix: hint.python });
  if (py) {
    const pkgs = ['numpy', 'scipy', 'PIL', 'edge_tts', 'faster_whisper'];
    const missing = pkgs.filter(m => run(py.p, ['-c', `import ${m}`]) === null);
    out.push({
      name: 'Python packages (numpy, scipy, Pillow, edge-tts, faster-whisper)',
      ok: !missing.length,
      optional: true,
      detail: missing.length ? `missing: ${missing.join(', ')}` : 'all 5 installed',
      fix: 'run SOGTM Full Setup installer (auto-installs via uv)',
    });
  }

  // Viral 3D Engine (Offline Three.js WebGL + optional Google Flow MCP — No Blender required!)
  const threeOk = existsSync(new URL('./page/three.module.min.js', import.meta.url));
  const flowOk = existsSync(join(HOME, 'flow-mcp', 'dist', 'index.js'));
  out.push({
    name: 'Viral 3D Engine (Three.js WebGL + flow-mcp)',
    ok: threeOk,
    optional: true,
    detail: `threejs-webgl=${threeOk ? 'ok' : 'missing'}, flow-mcp=${flowOk ? 'ready' : 'optional'}`,
    fix: 'run SOGTM Full Setup installer',
  });
  return out;
}

export function doctor(log = console.log) {
  const list = checks();
  for (const c of list) {
    log(`${c.ok ? 'ok  ' : c.optional ? 'warn' : 'FAIL'}  ${c.name}${c.detail ? `  (${c.detail})` : ''}`);
    if (!c.ok) log(`      fix: ${c.fix}`);
  }
  const failed = list.filter(c => !c.ok && !c.optional);
  log(failed.length ? `\n${failed.length} required check(s) failed.` : '\nSOGTM Full Studio & All Tools Ready (100% Verified).');
  return failed.length ? 1 : 0;
}
