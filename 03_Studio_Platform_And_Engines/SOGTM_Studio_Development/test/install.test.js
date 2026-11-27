import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

// `sogtm-studio update` runs `install.js --update`, which finds every folder the skills went to: the ones in
// ~/.sogtm-studio/install.json and agent folders that already hold the skill.
test('install.js --update puts the skills back where they were', () => {
  const home = mkdtempSync(join(tmpdir(), 'sogtm-studio-home-'));
  try {
    mkdirSync(join(home, '.agents', 'skills', 'sogtm-studio'), { recursive: true });
    writeFileSync(join(home, '.agents', 'skills', 'sogtm-studio', 'SKILL.md'), 'old');
    mkdirSync(join(home, '.sogtm-studio'));
    writeFileSync(join(home, '.sogtm-studio', 'install.json'), JSON.stringify({ skillDirs: [join(home, 'custom')], link: false }));
    const r = spawnSync(process.execPath, ['install.js', '--update', '--dry-run'], { encoding: 'utf8', env: { ...process.env, HOME: home, USERPROFILE: home } });
    assert.equal(r.status, 0, r.stderr);
    assert.ok(r.stdout.includes(`replace ${join(home, '.agents', 'skills', 'sogtm-studio')}`), r.stdout);
    assert.ok(r.stdout.includes(`-> ${join(home, 'custom', 'sogtm-studio-assets')}`), r.stdout);
    assert.ok(!r.stdout.includes(join(home, '.claude')), 'an agent folder without the skill stays untouched');
  } finally { rmSync(home, { recursive: true, force: true }); }
});

// `sogtm-studio uninstall` removes only what install.js wrote: launchers that run sogtm-studio.js, skill folders that hold a
// SKILL.md, ~/.sogtm-studio and the encoder cache, and asks first. Without a terminal and without --yes it removes nothing.
test('sogtm-studio uninstall removes what the installer wrote and nothing else', () => {
  const home = mkdtempSync(join(tmpdir(), 'sogtm-studio-home-'));
  const put = (f, text = 'x') => { mkdirSync(join(f, '..'), { recursive: true }); writeFileSync(f, text); };
  try {
    put(join(home, 'bin', 'sogtm-studio.cmd'), '@node "C:/clone/bin/sogtm-studio.js" %*');
    put(join(home, 'bin', 'other.cmd'), 'echo other');
    put(join(home, 'custom', 'sogtm-studio', 'SKILL.md'));
    put(join(home, '.claude', 'skills', 'sogtm-studio-assets', 'SKILL.md'));
    put(join(home, '.claude', 'skills', 'someone-else', 'SKILL.md'));
    put(join(home, '.sogtm-studio', 'install.json'), JSON.stringify({ skillDirs: [join(home, 'custom')], bin: join(home, 'bin') }));
    const cache = process.platform === 'win32' ? join(home, 'local', 'sogtm-studio') : join(home, '.cache', 'sogtm-studio');
    put(join(cache, 'encoder-probe.json'), '{}');
    const env = { ...process.env, HOME: home, USERPROFILE: home, LOCALAPPDATA: join(home, 'local'), SOGTM_KEEP_VIEWER: '1', SOGTM_STUDIO_CACHE_DIR: '' };
    delete env.SOGTM_STUDIO_CACHE_DIR;
    const run = (...args) => spawnSync(process.execPath, ['bin/sogtm-studio.js', 'uninstall', ...args], { encoding: 'utf8', env, input: '' });
    const gone = [join(home, 'bin', 'sogtm-studio.cmd'), join(home, 'custom', 'sogtm-studio'), join(home, '.claude', 'skills', 'sogtm-studio-assets'), join(home, '.sogtm-studio'), cache];
    const asked = run();
    assert.equal(asked.status, 1, asked.stdout);
    for (const f of gone) { assert.ok(asked.stdout.includes(f), `${f} is listed`); assert.ok(existsSync(f), `${f} is kept without --yes`); }
    const r = run('--yes');
    assert.equal(r.status, 0, r.stdout + r.stderr);
    for (const f of gone) assert.ok(!existsSync(f), `${f} is removed`);
    assert.ok(existsSync(join(home, 'bin', 'other.cmd')) && existsSync(join(home, '.claude', 'skills', 'someone-else')), 'other files stay');
  } finally { rmSync(home, { recursive: true, force: true }); }
});
