#!/usr/bin/env node
// Installs SOGTM Studio Development from this folder: npm packages, `sogtm-studio` command on PATH, and agent skills (sogtm-studio, sogtm-studio-assets).
import { spawnSync } from 'node:child_process';
import { chmodSync, cpSync, existsSync, lstatSync, mkdirSync, readFileSync, readlinkSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { delimiter, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const HERE = dirname(fileURLToPath(import.meta.url)), WIN = process.platform === 'win32', HOME = homedir();
const AGENTS = join(HOME, '.agents', 'skills');
const SKILL_DIRS = {
  claude: join(HOME, '.claude', 'skills'),
  agents: AGENTS,
  codex: AGENTS,
  antigravity: join(HOME, '.gemini', 'config', 'skills'),
  opencode: join(HOME, '.config', 'opencode', 'skills'),
  cursor: join(HOME, '.cursor', 'skills'),
  copilot: join(HOME, '.copilot', 'skills'),
};
const SKILL_NAMES = ['sogtm-studio', 'sogtm-studio-assets'];

const { values: o } = parseArgs({ options: {
  skill: { type: 'string' }, 'skill-dir': { type: 'string', multiple: true }, link: { type: 'boolean' }, bin: { type: 'string' },
  update: { type: 'boolean' }, 'dry-run': { type: 'boolean' }, force: { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
} });
if (o.help) { console.log(`usage: node install.js [--skill ${Object.keys(SKILL_DIRS).join('|')}|none[,...]] [--skill-dir <dir>] [--link] [--bin <dir>] [--update] [--force] [--dry-run]`); process.exit(0); }

const RECORD = join(HOME, '.sogtm-studio', 'install.json');
let last = {}; if (o.update) try { last = JSON.parse(readFileSync(RECORD, 'utf8')); } catch {}
const found = o.update ? Object.values(SKILL_DIRS).filter(d => existsSync(join(d, 'sogtm-studio', 'SKILL.md'))) : [];
const targets = (o.skill ?? (o.update ? 'none' : 'antigravity')).split(',').map(t => t.trim()).filter(t => t && t !== 'none');
const bad = targets.filter(t => !SKILL_DIRS[t]);
if (bad.length) { console.error(`unknown --skill ${bad.join(', ')}; use ${Object.keys(SKILL_DIRS).join(', ')}, none, or --skill-dir <dir>`); process.exit(1); }
const skillDirs = [...new Set([...targets.map(t => SKILL_DIRS[t]),
  ...(o['skill-dir'] || []).map(d => resolve(d.replace(/^~(?=$|[\\/])/, HOME))), ...(last.skillDirs || []), ...found])];
const link = o.link ?? !!last.link;
const dry = o['dry-run'], say = s => console.log(dry ? `[dry run] ${s}` : s);

if (Number(process.versions.node.split('.')[0]) < 24) { console.error(`sogtm-studio needs Node 24 or newer; this is ${process.version}.`); process.exit(1); }

say(`npm ci in ${HERE}`);
if (!dry) {
  const r = spawnSync('npm ci --no-audit --no-fund', { cwd: HERE, stdio: 'inherit', shell: true });
  if (r.status !== 0) { console.error('npm ci failed. Fix the error above and run the installer again.'); process.exit(1); }
}

const bin = resolve(o.bin || last.bin || join(HOME, '.local', 'bin')), entry = join(HERE, 'bin', 'sogtm-studio.js');
const launchers = WIN
  ? [['sogtm-studio.cmd', `@node "${entry}" %*\r\n`], ['sogtm-studio', `#!/bin/sh\nexec node "${entry.replaceAll('\\', '/')}" "$@"\n`]]
  : [['sogtm-studio', `#!/bin/sh\nexec node "${entry}" "$@"\n`]];
for (const [name, body] of launchers) {
  say(`write ${join(bin, name)}`);
  if (!dry) { mkdirSync(bin, { recursive: true }); writeFileSync(join(bin, name), body); if (!WIN) chmodSync(join(bin, name), 0o755); }
}
const onPath = (process.env.PATH || '').split(delimiter).some(p => p && resolve(p).toLowerCase() === bin.toLowerCase());
if (!onPath) console.log(`\n${bin} is not on PATH yet. Add it, then open a new terminal:\n  echo 'export PATH="${bin}:$PATH"' >> ~/.profile\n`);

if (o.update && !skillDirs.length) say('no skill folders from an earlier install; pass --skill to add the skills');
for (const dir of skillDirs) for (const name of SKILL_NAMES) {
  const src = join(HERE, 'skills', name), dest = join(dir, name);
  let stat = null; try { stat = lstatSync(dest); } catch {}
  const isLink = stat?.isSymbolicLink();
  if (isLink && realpathSync(dest) === realpathSync(src)) say(`skill already linked to this folder: ${dest}`);
  else {
    if (stat) {
      if (isLink) say(`remove the old link ${dest} -> ${readlinkSync(dest)}`);
      else if (!existsSync(join(dest, 'SKILL.md')) && !o.force) { console.error(`${dest} exists and is not a skill. Move it away or pass --force.`); process.exit(1); }
      else say(`replace ${dest}`);
      if (!dry) rmSync(dest, isLink ? {} : { recursive: true, force: true });
    }
    say(link ? `link ${dest} -> ${src}` : `copy ${src} -> ${dest}`);
    if (!dry) { mkdirSync(dirname(dest), { recursive: true }); link ? symlinkSync(src, dest, WIN ? 'junction' : 'dir') : cpSync(src, dest, { recursive: true }); }
  }
}

if (!dry) { mkdirSync(dirname(RECORD), { recursive: true }); writeFileSync(RECORD, JSON.stringify({ skillDirs, link, bin }, null, 2) + '\n'); }

if (!dry) {
  console.log('\nChecking SOGTM Studio Development environment:');
  const { doctor } = await import('./src/doctor.js');
  const code = doctor();
  console.log(code ? '\nInstall what is marked FAIL, then run `sogtm-studio doctor` again.' : `\nDone. Try: sogtm-studio edit "${join(HERE, 'sogtm-demo')}"`);
}
