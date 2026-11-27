// Background Studio Viewer daemon for SOGTM Studio Development (port 4173).
import { spawn, spawnSync } from 'node:child_process';
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';
import { projectPaths } from './project.js';

export const FIRST_PORT = 4173, LAST_PORT = 4190;
const BIN = fileURLToPath(new URL('../bin/sogtm-studio.js', import.meta.url));
const DEFAULT_WORKSPACE = resolve(fileURLToPath(new URL('../..', import.meta.url)));
export const LOG = join(homedir(), '.sogtm-studio', 'viewer.log');
const PLIST_LABEL = 'com.sogtm.studio.viewer';
const PLIST_PATH = join(homedir(), 'Library', 'LaunchAgents', `${PLIST_LABEL}.plist`);

function ensureMacLaunchAgent(workDir) {
  if (process.platform !== 'darwin') return false;
  try {
    mkdirSync(join(homedir(), 'Library', 'LaunchAgents'), { recursive: true });
    mkdirSync(join(homedir(), '.sogtm-studio'), { recursive: true });
    const xmlEsc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const plist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>${PLIST_LABEL}</string>
  <key>ProgramArguments</key>
  <array>
    <string>${xmlEsc(process.execPath)}</string>
    <string>${xmlEsc(BIN)}</string>
    <string>start</string>
    <string>--foreground</string>
  </array>
  <key>WorkingDirectory</key>
  <string>${xmlEsc(workDir)}</string>
  <key>EnvironmentVariables</key>
  <dict>
    <key>PATH</key>
    <string>/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin</string>
  </dict>
  <key>RunAtLoad</key>
  <true/>
  <key>KeepAlive</key>
  <true/>
  <key>StandardOutPath</key>
  <string>${xmlEsc(LOG)}</string>
  <key>StandardErrorPath</key>
  <string>${xmlEsc(LOG)}</string>
</dict>
</plist>
`;
    writeFileSync(PLIST_PATH, plist, 'utf8');
    const uid = typeof process.getuid === 'function' ? process.getuid() : 501;
    spawnSync('launchctl', ['bootout', `gui/${uid}/${PLIST_LABEL}`], { stdio: 'ignore' });
    const b = spawnSync('launchctl', ['bootstrap', `gui/${uid}`, PLIST_PATH], { stdio: 'ignore' });
    if (b.status !== 0) {
      spawnSync('launchctl', ['load', '-w', PLIST_PATH], { stdio: 'ignore' });
    }
    spawnSync('launchctl', ['kickstart', '-k', `gui/${uid}/${PLIST_LABEL}`], { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

const isOurStudio = r => (r?.sogtmStudio === 'editor' || r?.sogtmFrame === 'editor')
  && (!r.brand || r.brand === 'SOGTM Studio Development')
  && (!r.workspace || String(r.workspace).startsWith(homedir()));

export async function findViewer() {
  for (let port = FIRST_PORT; port <= LAST_PORT; port++) {
    const r = await fetch(`http://127.0.0.1:${port}/__sogtm/editor`, { signal: AbortSignal.timeout(3500) }).then(r => r.json()).catch(() => null);
    if (isOurStudio(r)) return { port, url: `http://127.0.0.1:${port}`, pid: r.pid, workspace: r.workspace };
  }
  return null;
}

export async function findAllOurViewers() {
  const out = [];
  for (let port = FIRST_PORT; port <= LAST_PORT; port++) {
    const r = await fetch(`http://127.0.0.1:${port}/__sogtm/editor`, { signal: AbortSignal.timeout(2500) }).then(r => r.json()).catch(() => null);
    if (isOurStudio(r)) out.push({ port, url: `http://127.0.0.1:${port}`, pid: r.pid, workspace: r.workspace });
  }
  return out;
}

const logTail = () => { try { return readFileSync(LOG, 'utf8').trim().split('\n').slice(-15).join('\n'); } catch { return ''; } };

export async function startViewer({ cwd = DEFAULT_WORKSPACE, say = true } = {}) {
  const workDir = existsSync(join(DEFAULT_WORKSPACE, 'AGENTS.md')) ? DEFAULT_WORKSPACE : cwd;
  const running = await findViewer();
  if (running) { if (say) console.log(`SOGTM Studio Development: ${running.url}  (already running)`); return running; }
  mkdirSync(join(homedir(), '.sogtm-studio'), { recursive: true });
  const launchedViaLaunchd = ensureMacLaunchAgent(workDir);
  let exited = null;
  if (!launchedViaLaunchd) {
    const log = openSync(LOG, 'w');
    const child = spawn(process.execPath, [BIN, 'start', '--foreground'], { cwd: workDir, detached: true, stdio: ['ignore', log, log], windowsHide: true });
    closeSync(log);
    child.once('exit', code => { exited = code; });
    child.unref();
  }
  for (const until = Date.now() + 20000; Date.now() < until;) {
    const v = await findViewer();
    if (v) { if (say) console.log(`SOGTM Studio Development: ${v.url}  (in background; log in ${LOG})`); return v; }
    if (!launchedViaLaunchd && exited !== null) break;
    await sleep(250);
  }
  // Fallback direct spawn if launchd hasn't booted it yet
  if (launchedViaLaunchd) {
    const log = openSync(LOG, 'a');
    const child = spawn(process.execPath, [BIN, 'start', '--foreground'], { cwd: workDir, detached: true, stdio: ['ignore', log, log], windowsHide: true });
    closeSync(log);
    child.unref();
    for (const until = Date.now() + 8000; Date.now() < until;) {
      const v = await findViewer();
      if (v) { if (say) console.log(`SOGTM Studio Development: ${v.url}  (in background; log in ${LOG})`); return v; }
      await sleep(250);
    }
  }
  throw new Error(`SOGTM Studio Development did not start${exited !== null ? ` (exited with code ${exited})` : ' within 20 s'}. ${LOG}:\n${logTail()}`);
}

export async function stopViewer({ say = true } = {}) {
  if (process.platform === 'darwin' && existsSync(PLIST_PATH)) {
    try {
      const uid = typeof process.getuid === 'function' ? process.getuid() : 501;
      spawnSync('launchctl', ['bootout', `gui/${uid}/${PLIST_LABEL}`], { stdio: 'ignore' });
      spawnSync('launchctl', ['unload', PLIST_PATH], { stdio: 'ignore' });
    } catch {}
  }
  const all = await findAllOurViewers();
  if (!all.length) { if (say) console.log('No SOGTM Studio Development viewer is running.'); return null; }
  for (const v of all) {
    await fetch(`${v.url}/__sogtm/stop`, { method: 'POST', signal: AbortSignal.timeout(3000) }).catch(() => {});
  }
  for (const until = Date.now() + 10000; Date.now() < until; await sleep(200)) {
    const still = await findAllOurViewers();
    if (!still.length) {
      if (say) console.log(`Stopped SOGTM Studio Development on ${all.map(x => x.url).join(', ')}.`);
      return all[0];
    }
    if (Date.now() > until - 5000) {
      for (const s of still) { if (s.pid) try { process.kill(s.pid); } catch {} }
    }
  }
  throw new Error(`viewer on ${all[0].url} (process ${all[0].pid}) did not stop within 10 s`);
}

export async function restartViewer() {
  const old = await stopViewer({ say: false });
  if (old) console.log(`Stopped SOGTM Studio Development on ${old.url}.`);
  return startViewer({ cwd: old?.workspace || process.cwd() });
}

export async function openInViewer(target) {
  let file = null;
  if (target) {
    try { file = projectPaths(target).file; }
    catch { if (existsSync(resolve(target))) file = resolve(target); else throw new Error(`no project or Learning Unit folder at ${target}`); }
  }
  const v = await findViewer() || await startViewer({ say: false });
  if (!file) { console.log(`SOGTM Studio Development: ${v.url}`); return; }
  const r = await fetch(`${v.url}/open`, { method: 'POST', body: JSON.stringify({ file }) });
  if (!r.ok) throw new Error(await r.text());
  console.log(`SOGTM Studio Development: ${v.url}${(await r.json()).url}  (${file})`);
}
