#!/usr/bin/env node
import { homedir } from 'node:os';
import { delimiter, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Automatically enrich PATH with all bundled SOGTM Studio tools across macOS, Windows, & Linux
const HOME = homedir();
const BIN_SELF = dirname(fileURLToPath(import.meta.url));
const extraPaths = [
  join(HOME, '.local', 'bin'),
  join(HOME, '.sogtm-studio', 'bin'),
  join(HOME, '.sogtm-studio', 'runtime', 'node', process.platform === 'win32' ? '' : 'bin'),
  join(HOME, '.sogtm-studio', 'venv', process.platform === 'win32' ? 'Scripts' : 'bin'),
  join(BIN_SELF, '..', 'node_modules', '.bin'),
  ...(process.platform === 'darwin'
    ? [join(HOME, 'Library', 'Application Support', 'Tesseract', 'bin'), '/opt/homebrew/bin', '/usr/local/bin']
    : process.platform === 'win32'
      ? [join(process.env.LOCALAPPDATA || join(HOME, 'AppData', 'Local'), 'Tesseract', 'bin')]
      : [join(process.env.XDG_DATA_HOME || join(HOME, '.local', 'share'), 'Tesseract', 'bin')]),
];
const curPath = process.env.PATH || process.env.Path || '';
const curSet = new Set(curPath.split(delimiter));
const toPrepend = extraPaths.filter((p) => p && !curSet.has(p));
if (toPrepend.length) {
  const merged = [...toPrepend, curPath].filter(Boolean).join(delimiter);
  process.env.PATH = merged;
  if (process.platform === 'win32' && 'Path' in process.env) process.env.Path = merged;
}

const { main } = await import('../src/cli.js');
main(process.argv.slice(2)).then(code => process.exit(code), e => { console.error(`FAILED: ${e.message}`); process.exit(1); });
