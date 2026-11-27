import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, '');

export function update({ dryRun = false } = {}) {
  console.log(`Syncing SOGTM Studio Development skills and dependencies from ${ROOT}...`);
  const r = spawnSync(process.execPath, ['install.js', '--update', ...(dryRun ? ['--dry-run'] : [])], { cwd: ROOT, stdio: 'inherit' });
  if (r.status) return r.status;
  if (!dryRun) console.log('\nRun `sogtm-studio restart` to reload the background Studio viewer.');
  return 0;
}
