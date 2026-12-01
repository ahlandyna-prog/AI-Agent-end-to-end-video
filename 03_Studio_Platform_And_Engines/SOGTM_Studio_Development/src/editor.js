// Studio Viewer & Learning Development Division server for SOGTM Studio Development (port 4173):
// - Serves minimalist Dark Obsidian-Slate & SOGTM Teal studio interface (`editor.html`)
// - Supports both Native Canvas Scene projects (`project.json`) and Rendered Learning Unit MP4 folders (`TC002_*`, `TC271_*`, `CRM_*`)
// - Powers L&D Curriculum Metadata (`TC/Level/KB/LU/Quarter/Status/LO/PIC`), Executive Portfolio (`Q1–Q4` + CSV),
//   1-Click Storyboard Sheet (.jpg), LMS Handover Spec (.md), Tagged Frame-Box Revisions (`REVISI_SOGTM.md`), & -14.0 LUFS Export.
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  buildCapCutAss, buildHandoverMarkdown, buildPortfolioCsv, buildVirtualProjectData,
  canonicalUnitKey, countVoWords, discoverWorkspaceLearningUnits, ensureAudioProxy, EXPORTS_DIR,
  findMasterMp4s, loadPortfolioState, probeMp4Fast, readOpenNotesCount,
  resolveUnitMeta, savePortfolioState, SELECTIONS_DIR, STATE_DIR, virtualSceneHtml,
} from './ld.js';
import { projectPaths, projectScenes, renderProject } from './project.js';
import { renderStills } from './render.js';
import { pageLib, sendFile } from './server.js';
import {
  buildContextualBgmPrompt, generateElevenLabsBacksound, loadStudioConfig,
  OFFICIAL_BRAND, renderOfficialBumperSceneHtml, saveStudioConfig, saveUploadedStudioAsset, studioSlugDir,
} from './studio-fx.js';

const RECENT = join(STATE_DIR, 'recent.json');
const ENGINE_ROOT = fileURLToPath(new URL('..', import.meta.url));
const BOOT_ID = String(Date.now());
if (process.platform === 'darwin' && !String(process.env.PATH || '').includes('/opt/homebrew/bin')) {
  process.env.PATH = `/opt/homebrew/bin:/usr/local/bin:${process.env.PATH || '/usr/bin:/bin'}`;
}
const SKIP = new Set(['node_modules', 'out', 'backup', '.git', '.agents', 'SOGTM_Studio_Control_Room']);
const readRecent = () => { try { return JSON.parse(readFileSync(RECENT, 'utf8')).filter(f => typeof f === 'string'); } catch { return []; } };
function remember(file) {
  try { mkdirSync(dirname(RECENT), { recursive: true }); writeFileSync(RECENT, JSON.stringify([file, ...readRecent().filter(f => f !== file)].slice(0, 30), null, 2)); } catch {}
}

function scan(dir, depth = 3, found = [], budget = { n: 2500 }) {
  let list; try { list = readdirSync(dir, { withFileTypes: true }); } catch { return found; }
  if (list.some(e => e.isFile() && e.name === 'project.json')) { found.push(join(dir, 'project.json')); return found; }
  if (depth) for (const e of list) if (e.isDirectory() && !e.name.startsWith('.') && !SKIP.has(e.name) && budget.n-- > 0) scan(join(dir, e.name), depth - 1, found, budget);
  return found;
}

const label = file => file === 'project.json' ? 'Utama' : file.replace(/\.json$/i, '').replace(/^project-/, '');
function versions(root) {
  const out = [];
  for (const f of readdirSync(root)) {
    if (!/\.json$/i.test(f) || f === 'selection.json') continue;
    try { if (Array.isArray(JSON.parse(readFileSync(join(root, f), 'utf8')).scenes)) out.push({ file: f, label: label(f) }); } catch {}
  }
  return out.sort((a, b) => (b.file === 'project.json') - (a.file === 'project.json') || a.label.localeCompare(b.label));
}

function mp4VariantLabel(rel, i) {
  const n = basename(rel, '.mp4');
  if (i === 0) return 'Utama';
  if (/nocaption/i.test(n)) return 'Tanpa Subtitle';
  if (/withthtext/i.test(n)) return 'WithTHText';
  if (/cleanth/i.test(n)) return 'CleanTH';
  if (/720p/i.test(n)) return '720p';
  return n.slice(-22);
}

export function mergeNotes(old, { marks = [], toggled = [], deleted = [] }, v) {
  const nowMs = Date.now();
  const key = m => m.id || `#${m.n}`, sent = new Set(marks.map(key)), gone = new Set(deleted);
  const was = new Map(old.filter(m => m.project === v).map(m => [key(m), m]));
  const kept = old.filter(m => m.project !== v || (!sent.has(key(m)) && !gone.has(key(m))));
  const taken = new Set(kept.map(m => m.n)), renumbered = [];
  let next = Math.max(0, ...old.map(m => m.n), ...marks.map(m => m.n)) + 1;
  const mine = marks.map(({ done, dispatchedAt, dispatchedSeq, completedAt, createdAt, ...m }) => {
    const prev = was.get(key(m));
    const isToggled = toggled.includes(m.n);
    const d = isToggled || !prev ? Boolean(done) : Boolean(prev.done);
    if (taken.has(m.n)) { renumbered.push([m.id, m.n, next]); m = { ...m, n: next, ...(m.image ? { image: `selection/${next}.png` } : {}) }; next++; }
    taken.add(m.n);
    const cAt = createdAt || prev?.createdAt || nowMs;
    const dispAt = d ? undefined : (isToggled ? undefined : (dispatchedAt || prev?.dispatchedAt));
    const dispSeq = d ? undefined : (isToggled ? undefined : (dispatchedSeq || prev?.dispatchedSeq));
    const compAt = d ? (completedAt || prev?.completedAt || nowMs) : undefined;
    return {
      ...m,
      createdAt: cAt,
      ...(d ? { done: true, completedAt: compAt } : {}),
      ...(dispAt ? { dispatchedAt: dispAt } : {}),
      ...(dispSeq ? { dispatchedSeq: dispSeq } : {}),
      project: v,
    };
  });
  return { all: [...kept, ...mine].sort((a, b) => a.n - b.n), renumbered };
}

const json = (res, data, code = 200) => res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' }).end(JSON.stringify(data));
const readBody = req => new Promise((ok, no) => { let body = ''; req.on('data', d => body += d).on('end', () => ok(body)).on('error', no); });
const readBuffer = req => new Promise((ok, no) => { const chunks = []; req.on('data', d => chunks.push(d)).on('end', () => ok(Buffer.concat(chunks))).on('error', no); });

function joinBumpersWithSogtmStingers(coreVid, absOut, useBi, useBo) {
  const coreInfo = probeMp4Fast(coreVid) || { duration: 10 };
  const hasStIn = useBi && existsSync(OFFICIAL_BRAND.stingerInMov);
  const hasStOut = useBo && existsSync(OFFICIAL_BRAND.stingerOutMov);
  const args = ['-y', '-v', 'error'];
  let biIdx = -1, coreIdx = -1, boIdx = -1, stInIdx = -1, stOutIdx = -1, nextIdx = 0;

  if (useBi) { biIdx = nextIdx++; args.push('-i', OFFICIAL_BRAND.bumperInMp4); }
  coreIdx = nextIdx++; args.push('-i', coreVid);
  if (useBo) { boIdx = nextIdx++; args.push('-i', OFFICIAL_BRAND.bumperOutMp4); }
  if (hasStIn) { stInIdx = nextIdx++; args.push('-i', OFFICIAL_BRAND.stingerInMov); }
  if (hasStOut) { stOutIdx = nextIdx++; args.push('-i', OFFICIAL_BRAND.stingerOutMov); }

  const fc = [];
  const vSegs = [], aSegs = [];
  if (useBi) {
    if (hasStIn) {
      const biTrim = Math.max(0.1, OFFICIAL_BRAND.bumperInDuration - OFFICIAL_BRAND.stingerInDur);
      fc.push(`[${biIdx}:v:0]trim=0:${biTrim.toFixed(4)},setpts=PTS-STARTPTS[v_bi]`);
      fc.push(`[${coreIdx}:v:0]tpad=start_duration=${OFFICIAL_BRAND.stingerInDur.toFixed(4)}:start_mode=clone,setpts=PTS-STARTPTS[v_core]`);
      vSegs.push('[v_bi]', '[v_core]');
    } else {
      vSegs.push(`[${biIdx}:v:0]`, `[${coreIdx}:v:0]`);
    }
    aSegs.push(`[${biIdx}:a:0]`, `[${coreIdx}:a:0]`);
  } else {
    vSegs.push(`[${coreIdx}:v:0]`);
    aSegs.push(`[${coreIdx}:a:0]`);
  }
  if (useBo) {
    vSegs.push(`[${boIdx}:v:0]`);
    aSegs.push(`[${boIdx}:a:0]`);
  }

  fc.push(`${vSegs.join('')}concat=n=${vSegs.length}:v=1:a=0[cv0]`);
  fc.push(`${aSegs.join('')}concat=n=${aSegs.length}:v=0:a=1[ca0]`);
  let curV = '[cv0]';
  if (hasStIn) {
    const tIn = Math.max(0, OFFICIAL_BRAND.bumperInDuration - OFFICIAL_BRAND.stingerInDur);
    fc.push(`[${stInIdx}:v:0]setpts=PTS+${tIn.toFixed(4)}/TB[stin];${curV}[stin]overlay=0:0:eof_action=pass[cv1]`);
    curV = '[cv1]';
  }
  if (hasStOut) {
    const cutOut = (useBi ? OFFICIAL_BRAND.bumperInDuration : 0) + (Number(coreInfo.duration) || 0);
    const tOut = Math.max(0, cutOut - OFFICIAL_BRAND.stingerOutPre);
    fc.push(`[${stOutIdx}:v:0]setpts=PTS+${tOut.toFixed(4)}/TB[stout];${curV}[stout]overlay=0:0:eof_action=pass[cv2]`);
    curV = '[cv2]';
  }

  args.push(
    '-filter_complex', fc.join(';'),
    '-map', curV, '-map', '[ca0]',
    '-r', '30', '-c:v', 'h264_videotoolbox', '-b:v', '8M', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2',
    absOut,
  );
  let rc = spawnSync('ffmpeg', args, { timeout: 240000 });
  if (rc.status !== 0) {
    rc = spawnSync('ffmpeg', args.map(x => x === 'h264_videotoolbox' ? 'libx264' : x), { timeout: 240000 });
  }
  if (rc.status !== 0) copyFileSync(coreVid, absOut);
}

const FORENSIC_ENGINE_PATH = join(homedir(), '.gemini', 'config', 'plugins', 'sogtm-agent-office', 'sidecars', 'studio', 'forensic-engine.mjs');
let _forensicMod = null;
async function loadForensicMod() {
  if (_forensicMod) return _forensicMod;
  if (existsSync(FORENSIC_ENGINE_PATH)) {
    try { _forensicMod = await import(pathToFileURL(FORENSIC_ENGINE_PATH).href); } catch {}
  }
  return _forensicMod;
}

function applyStudioFxToProject(raw, slug, studioCfg) {
  const out = {
    ...raw,
    studioConfig: studioCfg,
    officialBrand: {
      bumperInDur: OFFICIAL_BRAND.bumperInDuration,
      bumperOutDur: OFFICIAL_BRAND.bumperOutDuration,
      stingerInPre: OFFICIAL_BRAND.stingerInPre,
      stingerInDur: OFFICIAL_BRAND.stingerInDur,
      stingerOutPre: OFFICIAL_BRAND.stingerOutPre,
      stingerOutDur: OFFICIAL_BRAND.stingerOutDur,
    },
  };
  let audio = Array.isArray(out.audio) ? out.audio.map(a => ({ ...a })) : [];
  if (studioCfg?.backsound?.enabled && studioCfg.backsound.fileUrl) {
    const bgmLabel = studioCfg.backsound.label
      || (studioCfg.backsound.source === 'elevenlabs'
        ? 'Backsound AI · ElevenLabs (Auto-dB)'
        : studioCfg.backsound.source === 'local'
          ? 'Backsound Studio · Lokal Rp0 (Auto-dB)'
          : 'Backsound Manual (Auto-dB)');
    const customTrack = {
      file: studioCfg.backsound.fileUrl,
      label: bgmLabel,
      role: 'music',
      customBgm: true,
      virtualSplit: null,
      start: 0,
      from: 0,
      volume: 1,
    };
    const mIdx = audio.findIndex(a => a.role === 'music');
    if (mIdx >= 0) audio[mIdx] = customTrack;
    else audio.splice(Math.min(1, audio.length), 0, customTrack);
  }
  out.audio = audio;
  return out;
}

export function startEditor(target, port = 4173) {
  const defaultRoot = resolve(ENGINE_ROOT, '..');
  const workspace = existsSync(join(defaultRoot, 'AGENTS.md')) ? defaultRoot : process.cwd(), projects = new Map();
  let portfolioState = loadPortfolioState(workspace);

  const show = dir => {
    const r = relative(workspace, dir), h = relative(homedir(), dir), slash = p => p.split(sep).join('/');
    return r && !r.startsWith('..') && !isAbsolute(r) ? slash(r) : h && !h.startsWith('..') && !isAbsolute(h) ? '~/' + slash(h) : slash(dir);
  };

  function makeSlug(root) {
    const base = canonicalUnitKey(root).toLowerCase().replace(/[^a-z0-9._-]+/g, '-') || 'project';
    let slug = base; for (let i = 2; projects.has(slug) && projects.get(slug).root.toLowerCase() !== root.toLowerCase(); i++) slug = `${base}-${i}`;
    return slug;
  }

  function registerCanvas(targetPath) {
    const { root, file } = projectPaths(targetPath);
    for (const [slug, p] of projects) if (p.root.toLowerCase() === root.toLowerCase()) { p.virtual = false; p.file = file; return slug; }
    const slug = makeSlug(root);
    projects.set(slug, { root, file, virtual: false });
    return slug;
  }

  function registerVirtual(rootDir, mp4s) {
    const root = resolve(rootDir);
    for (const [slug, p] of projects) if (p.root.toLowerCase() === root.toLowerCase()) { if (p.virtual) p.mp4s = mp4s; return slug; }
    const slug = makeSlug(root);
    projects.set(slug, { root, file: 'project.json', virtual: true, mp4s });
    return slug;
  }

  function registerAny(targetPath) {
    const abs = resolve(targetPath);
    if (abs.toLowerCase().endsWith('.json') || existsSync(join(abs, 'project.json'))) return registerCanvas(abs);
    const mp4s = findMasterMp4s(abs);
    if (mp4s.length) return registerVirtual(abs, mp4s);
    throw new Error(`no project.json or master MP4 found in ${abs}`);
  }

  function saveUnitMeta(p, clean) {
    portfolioState = loadPortfolioState(workspace);
    const key = canonicalUnitKey(p.root);
    portfolioState.units[key] = { ...(portfolioState.units[key] || {}), ...clean };
    savePortfolioState(portfolioState);
    if (!p.virtual && existsSync(p.file)) {
      try {
        const cur = JSON.parse(readFileSync(p.file, 'utf8'));
        cur.sogtm = { ...(cur.sogtm || {}), ...clean };
        writeFileSync(p.file, JSON.stringify(cur, null, 2) + '\n');
      } catch {}
    }
  }

  let lastDiscoveryMs = 0;
  const DISCOVERY_TTL_MS = 30000;
  function discoverProjects(force = false) {
    const now = Date.now();
    if (!force && projects.size > 0 && now - lastDiscoveryMs < DISCOVERY_TTL_MS) return false;
    lastDiscoveryMs = now;
    const demo = join(ENGINE_ROOT, 'sogtm-demo', 'project.json');
    for (const f of [...scan(workspace), ...(existsSync(demo) ? [demo] : []), ...readRecent()]) {
      try { registerAny(f); } catch {}
    }
    for (const u of discoverWorkspaceLearningUnits(workspace)) {
      try { registerVirtual(u.root, u.mp4s); } catch {}
    }
    return true;
  }

  function list(forceDiscovery = false) {
    portfolioState = loadPortfolioState(workspace);
    const ranDiscovery = discoverProjects(forceDiscovery);
    const out = [];
    for (const [slug, p] of projects) {
      if (!p.virtual && !existsSync(p.file)) continue;
      if (p.virtual) {
        if (ranDiscovery || !p.mp4s?.length || !existsSync(p.mp4s[0].abs)) {
          p.mp4s = findMasterMp4s(p.root);
        }
        if (!p.mp4s.length) continue;
      }
      const sogtm = resolveUnitMeta(p.root, p.virtual ? null : p.file, portfolioState);
      const openNotes = readOpenNotesCount(p.root, slug);
      out.push({
        slug,
        name: sogtm.title || canonicalUnitKey(p.root),
        path: show(p.root),
        kind: p.virtual ? 'mp4' : 'canvas',
        sogtm,
        openNotes,
      });
    }
    return out.sort((a, b) => a.name.localeCompare(b.name) || a.path.localeCompare(b.path));
  }

  function buildPortfolioItems() {
    const base = list();
    return base.map(item => {
      const p = projects.get(item.slug);
      let duration = 0, resolution = '1920×1080';
      if (p.virtual && p.mp4s?.[0]) {
        const info = p.mp4s.map(x => probeMp4Fast(x.abs)).find(Boolean);
        if (info) { duration = info.duration; resolution = `${info.width}×${info.height}`; }
      } else if (!p.virtual && existsSync(p.file)) {
        // Check if an exported MP4 exists in out/ for quick duration, otherwise estimate from scenes
        const mp4s = findMasterMp4s(p.root);
        if (mp4s[0]) {
          const info = probeMp4Fast(mp4s[0].abs);
          if (info) { duration = info.duration; resolution = `${info.width}×${info.height}`; }
        }
        if (!duration) {
          try {
            const pj = JSON.parse(readFileSync(p.file, 'utf8'));
            duration = (pj.scenes || []).reduce((sum, sc) => {
              const f = join(p.root, typeof sc === 'string' ? sc : sc.file);
              const txt = readFileSync(f, 'utf8');
              const m = /(?:scene\(|window\.TOTAL\s*=\s*)([\d.]+)/.exec(txt);
              return sum + (m ? Number(m[1]) : 3.5);
            }, 0);
          } catch {}
        }
      }
      const voWords = countVoWords(p.root);
      return { ...item, duration, resolution, voWords, url: `/p/${item.slug}/` };
    });
  }

  const opened = target ? registerAny(target) : null;
  let latestActiveSlug = opened;
  if (opened) remember(projects.get(opened).virtual ? projects.get(opened).root : projects.get(opened).file);

  // Direct Live Agent Dispatch Hub (Zero Copy-Paste Reactive Wakeup Bridge + SSE Live Status + Cross-Session Video Sync)
  const DISPATCH_QUEUE_FILE = join(STATE_DIR, 'dispatch_queue.json');
  const readDispatchQueue = () => {
    try { return JSON.parse(readFileSync(DISPATCH_QUEUE_FILE, 'utf8')); } catch { return { seq: 0, ackedSeq: 0, pending: null }; }
  };
  const writeDispatchQueue = q => {
    try { mkdirSync(dirname(DISPATCH_QUEUE_FILE), { recursive: true }); writeFileSync(DISPATCH_QUEUE_FILE, JSON.stringify(q, null, 2)); } catch {}
  };
  const dispatchWaiters = new Set();
  const sseClients = new Set();
  const sidecarOutbox = [];
  const pushSidecarOutbox = entry => {
    sidecarOutbox.push(entry);
    if (sidecarOutbox.length > 20) sidecarOutbox.splice(0, sidecarOutbox.length - 20);
  };
  let agentProgress = { state: 'idle', slug: '', message: '', updatedAt: 0 };

  const currentDispatchStatus = (extra = {}) => ({
    agentConnected: dispatchWaiters.size > 0,
    watchers: dispatchWaiters.size,
    state: agentProgress.state,
    slug: agentProgress.slug,
    activeSlug: latestActiveSlug || '',
    message: agentProgress.message,
    updatedAt: agentProgress.updatedAt,
    ...extra,
  });
  const broadcastDispatchStatus = (extra = {}) => {
    const payload = `data: ${JSON.stringify(currentDispatchStatus(extra))}\n\n`;
    for (const client of sseClients) {
      try { client.write(payload); } catch { sseClients.delete(client); }
    }
  };

  // Auto-mark dispatched / pre-render revision notes as `done: true` when Agent completes or renders new MP4!
  const markProjectRevisionsDone = (rawSlug, { renderMtimeMs = 0, fromDoneSignal = false } = {}) => {
    try {
      const normSlug = String(rawSlug || '').toLowerCase();
      if (!normSlug) return 0;
      if (!projects.has(normSlug)) list();
      const p = projects.get(normSlug);
      const candFiles = [];
      if (p?.root && existsSync(join(p.root, 'selection.json'))) candFiles.push(join(p.root, 'selection.json'));
      const shadowF = join(SELECTIONS_DIR, `${normSlug}.json`);
      if (existsSync(shadowF)) candFiles.push(shadowF);
      if (!candFiles.length) return 0;

      const primaryPath = candFiles[0];
      const sdata = JSON.parse(readFileSync(primaryPath, 'utf8'));
      if (!Array.isArray(sdata.marks) || !sdata.marks.length) return 0;

      const nowMs = Date.now();
      const anyDispatched = sdata.marks.some(mk => !mk.done && mk.dispatchedAt);
      let completedCount = 0;

      sdata.marks = sdata.marks.map(mk => {
        if (mk.done) return mk;
        let shouldComplete = false;
        if (mk.dispatchedAt) {
          shouldComplete = fromDoneSignal || (renderMtimeMs > 0 && renderMtimeMs >= mk.dispatchedAt - 5000);
        } else if (fromDoneSignal && !anyDispatched) {
          shouldComplete = true;
        } else if (renderMtimeMs > 0 && mk.createdAt && mk.createdAt < renderMtimeMs - 2000) {
          shouldComplete = true;
        } else if (renderMtimeMs > 0 && p?.root && mk.image) {
          try {
            const imgSt = statSync(join(p.root, mk.image));
            if (imgSt.mtimeMs < renderMtimeMs - 2000) shouldComplete = true;
          } catch {}
        }
        if (!shouldComplete) return mk;
        completedCount++;
        const { dispatchedAt, dispatchedSeq, ...rest } = mk;
        void dispatchedAt; void dispatchedSeq;
        return { ...rest, done: true, completedAt: nowMs };
      });

      if (completedCount > 0) {
        const serialized = JSON.stringify(sdata, null, 2);
        for (const cf of candFiles) {
          try { writeFileSync(cf, serialized); } catch {}
        }
        const remainingOpen = sdata.marks.filter(mk => !mk.done).length;
        if (remainingOpen === 0 && p) {
          try {
            const unit = resolveUnitMeta(p.root, p.virtual ? null : p.file, loadPortfolioState(workspace));
            if (unit.status === 'revision') saveUnitMeta(p, { ...unit, status: 'review' });
          } catch {}
        }
        broadcastDispatchStatus({ event: 'selection_updated', slug: normSlug, completedCount, remainingOpen });
      }
      return completedCount;
    } catch {
      return 0;
    }
  };

  // Live Cross-Session Workspace Video Watcher (Anti-Lag: 5s lightweight statSync on known MP4s, 30s full workspace discovery)
  const mp4MtimeMap = new Map();
  let watcherInitialized = false;
  const pollWorkspaceVideos = () => {
    try {
      const ranDiscovery = discoverProjects(!watcherInitialized);
      for (const [slug, p] of projects) {
        let mp4s = p.mp4s || [];
        if (p.virtual && (ranDiscovery || !mp4s.length)) {
          mp4s = findMasterMp4s(p.root);
          if (mp4s.length) p.mp4s = mp4s;
        }
        let maxMtime = 0;
        let missing = false;
        for (const m of mp4s) {
          try {
            const mt = statSync(m.abs).mtimeMs || 0;
            m.mtimeMs = mt;
            if (mt > maxMtime) maxMtime = mt;
          } catch {
            missing = true;
          }
        }
        if (missing && p.virtual) {
          const refreshed = findMasterMp4s(p.root);
          p.mp4s = refreshed;
          for (const m of refreshed) if ((m.mtimeMs || 0) > maxMtime) maxMtime = m.mtimeMs || 0;
        }
        if (!maxMtime && !p.virtual && existsSync(p.file)) {
          try { maxMtime = statSync(p.file).mtimeMs || 0; } catch {}
        }
        const prev = mp4MtimeMap.get(slug);
        if (prev === undefined) {
          mp4MtimeMap.set(slug, maxMtime);
          if (watcherInitialized && maxMtime > 0) {
            latestActiveSlug = slug;
            remember(p.virtual ? p.root : p.file);
            markProjectRevisionsDone(slug, { renderMtimeMs: maxMtime });
            const uMeta = resolveUnitMeta(p.root, p.virtual ? null : p.file, loadPortfolioState(workspace));
            broadcastDispatchStatus({ event: 'video_updated', updatedSlug: slug, updatedName: uMeta.title || canonicalUnitKey(p.root), mtimeMs: maxMtime });
          }
        } else if (maxMtime > prev + 50) {
          mp4MtimeMap.set(slug, maxMtime);
          latestActiveSlug = slug;
          remember(p.virtual ? p.root : p.file);
          markProjectRevisionsDone(slug, { renderMtimeMs: maxMtime });
          const uMeta = resolveUnitMeta(p.root, p.virtual ? null : p.file, loadPortfolioState(workspace));
          broadcastDispatchStatus({ event: 'video_updated', updatedSlug: slug, updatedName: uMeta.title || canonicalUnitKey(p.root), mtimeMs: maxMtime });
        }
      }
      if (!latestActiveSlug && mp4MtimeMap.size > 0) {
        let bestSlug = null, bestMt = -1;
        for (const [s, mt] of mp4MtimeMap) {
          if (s !== 'sogtm-demo' && mt > bestMt) { bestMt = mt; bestSlug = s; }
        }
        if (bestSlug) latestActiveSlug = bestSlug;
      }
      watcherInitialized = true;
    } catch {}
  };
  pollWorkspaceVideos();
  setInterval(pollWorkspaceVideos, 5000).unref?.();
  const enqueueAndWakeAgent = payload => {
    const q = readDispatchQueue();
    const seq = (Number(q.seq) || 0) + 1;
    const item = { ok: true, seq, createdAt: Date.now(), ...payload };
    const pSlug = String(payload.slug || '').toLowerCase();
    agentProgress = {
      state: 'working',
      slug: payload.slug || '',
      message: payload.kind === 'backsound'
        ? 'Agent langsung menyusun & memasangkan Backsound kontekstual…'
        : `Agent langsung mengerjakan ${payload.count || 1} catatan revisi…`,
      updatedAt: Date.now(),
    };
    let matchedSlugBoundWaiter = false;
    for (const waiter of [...dispatchWaiters]) {
      const hasBoundSlug = waiter.slugs.size > 0;
      if (!hasBoundSlug || (pSlug && waiter.slugs.has(pSlug))) {
        if (hasBoundSlug && pSlug && waiter.slugs.has(pSlug)) matchedSlugBoundWaiter = true;
        dispatchWaiters.delete(waiter);
        try { json(waiter.res, item); } catch {}
      }
    }
    const deliveredDirectly = matchedSlugBoundWaiter;
    writeDispatchQueue({ seq, ackedSeq: deliveredDirectly ? seq : (q.ackedSeq || 0), pending: deliveredDirectly ? null : item });
    broadcastDispatchStatus();
    return { deliveredDirectly, seq };
  };

  let exporting = false;
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x'), path = decodeURIComponent(url.pathname);
    if (req.method === 'OPTIONS') {
      return res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, X-SOGTM-Studio',
      }).end();
    }
    if (req.method === 'POST') {
      const remote = req.socket?.remoteAddress || '';
      const isLoopback = !remote || remote === '127.0.0.1' || remote === '::1' || remote === '::ffff:127.0.0.1';
      const studioHdr = req.headers['x-sogtm-studio'] === '1';
      const origin = req.headers.origin;
      const trustedOrigin = studioHdr || !origin || origin === 'null' || /^(vscode-webview:|agy|file:|https?:\/\/(127\.0\.0\.1|localhost|\[::1\]))/i.test(origin);
      if (!isLoopback || !trustedOrigin) return res.writeHead(403).end('forbidden');
    }
    if (path === '/__office/forensic-state' && req.method === 'GET') {
      const mod = await loadForensicMod();
      if (!mod) return res.writeHead(503).end('forensic engine unavailable');
      try {
        const convId = url.searchParams.get('conversationId') || '';
        const mode = url.searchParams.get('mode') || 'auto';
        const data = await mod.getState(convId, mode);
        const nowMs = Date.now();
        const pendingOutbox = sidecarOutbox.filter(x => !x.acked && nowMs - x.createdAt < 300000);
        return json(res, { ...data, pendingOutbox });
      } catch (e) { return res.writeHead(500).end(e.message); }
    }
    if (path === '/__office/sessions' && req.method === 'GET') {
      const mod = await loadForensicMod();
      if (!mod) return res.writeHead(503).end('forensic engine unavailable');
      try {
        const slugQ = url.searchParams.get('slug') || '';
        return json(res, mod.resolveSessionsForSlug(slugQ));
      } catch (e) { return res.writeHead(500).end(e.message); }
    }
    if (path === '/__office/outbox-ack' && req.method === 'POST') {
      try {
        const { seq } = JSON.parse(await readBody(req) || '{}');
        for (const item of sidecarOutbox) {
          if (seq === undefined || Number(item.seq) === Number(seq)) item.acked = true;
        }
        return json(res, { ok: true });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }
    if (path === '/__office/bridge' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(`<!doctype html><html><head><meta charset="utf-8"></head><body><script>
window.addEventListener('message', async (ev) => {
  const d = ev.data;
  if (!d || d.type !== 'sogtm-office-proxy' || typeof d.path !== 'string' || !d.path.startsWith('/')) return;
  if (ev.origin && ev.origin !== 'null' && !/^(vscode-webview:|agy|file:|https?:\\/\\/(127\\.0\\.0\\.1|localhost|\\[::1\\])(:\\d+)?$)/i.test(ev.origin)) return;
  try {
    const r = await fetch(d.path, {
      method: d.method || 'GET',
      headers: { ...(d.headers || {}), 'X-SOGTM-Studio': '1' },
      ...(d.body !== undefined ? { body: d.body } : {}),
    });
    const txt = await r.text();
    let data = txt;
    try { data = JSON.parse(txt); } catch {}
    ev.source?.postMessage({ type: 'sogtm-office-proxy-res', reqId: d.reqId, ok: r.ok, status: r.status, data }, '*');
  } catch (err) {
    ev.source?.postMessage({ type: 'sogtm-office-proxy-res', reqId: d.reqId, ok: false, status: 0, error: String(err?.message || err) }, '*');
  }
});
window.parent?.postMessage({ type: 'sogtm-office-bridge-ready' }, '*');
</script></body></html>`);
    }
    if (path === '/__office/set-config' && req.method === 'POST') {
      const mod = await loadForensicMod();
      if (!mod) return res.writeHead(503).end('forensic engine unavailable');
      try {
        const body = JSON.parse(await readBody(req));
        return json(res, mod.setOfficeConfig(body));
      } catch (e) { return res.writeHead(400).end(e.message); }
    }
    if (path === '/__office/toggle-router' && (req.method === 'POST' || req.method === 'GET')) {
      const mod = await loadForensicMod();
      if (!mod) return res.writeHead(503).end('forensic engine unavailable');
      try {
        const body = req.method === 'POST' ? JSON.parse(await readBody(req) || '{}') : { enabled: url.searchParams.get('enabled') };
        return json(res, mod.toggleRouter(body.enabled));
      } catch (e) { return res.writeHead(400).end(e.message); }
    }
    if (path === '/__office/memory' && (req.method === 'POST' || req.method === 'GET')) {
      const mod = await loadForensicMod();
      if (!mod || !mod.crudMemory) return res.writeHead(503).end('memory crud unavailable');
      try {
        const body = req.method === 'POST'
          ? JSON.parse(await readBody(req) || '{}')
          : Object.fromEntries(url.searchParams.entries());
        return json(res, mod.crudMemory(body));
      } catch (e) { return res.writeHead(400).end(e.message); }
    }
    if (path === '/__office/crew-audit' && req.method === 'POST') {
      const mod = await loadForensicMod();
      if (!mod) return res.writeHead(503).end('forensic engine unavailable');
      try {
        const body = JSON.parse(await readBody(req) || '{}');
        return json(res, { ok: true, bus: mod.buildCrewHandoffBus(body.slug || '', true) });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }
    if (path === '/dispatch/status' && req.method === 'GET') {
      return json(res, currentDispatchStatus());
    }
    if (path === '/dispatch/events' && req.method === 'GET') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
      });
      res.write(`data: ${JSON.stringify(currentDispatchStatus())}\n\n`);
      sseClients.add(res);
      const ka = setInterval(() => { try { res.write(': ping\n\n'); } catch {} }, 20000);
      req.on('close', () => { clearInterval(ka); sseClients.delete(res); });
      return;
    }
    if (path === '/dispatch/wait' && req.method === 'GET') {
      const slugParam = String(url.searchParams.get('slug') || '').trim();
      const slugs = new Set(slugParam ? slugParam.split(',').map(s => s.trim().toLowerCase()).filter(Boolean) : []);
      const q = readDispatchQueue();
      const pendingSlug = String(q.pending?.slug || '').toLowerCase();
      // Deliver any recent un-acknowledged click (< 15 min old) matching slug filter immediately!
      if (q.pending && q.seq > (q.ackedSeq || 0) && (Date.now() - (q.pending.createdAt || 0) < 900000) && (slugs.size === 0 || (pendingSlug && slugs.has(pendingSlug)))) {
        const item = q.pending;
        writeDispatchQueue({ seq: q.seq, ackedSeq: q.seq, pending: null });
        return json(res, item);
      }
      const waiter = { res, slugs };
      dispatchWaiters.add(waiter);
      broadcastDispatchStatus();
      const kaTimer = setTimeout(() => {
        if (dispatchWaiters.delete(waiter)) {
          broadcastDispatchStatus();
          try { res.writeHead(204).end(); } catch {}
        }
      }, 600000);
      req.on('close', () => {
        clearTimeout(kaTimer);
        if (dispatchWaiters.delete(waiter)) broadcastDispatchStatus();
      });
      return;
    }
    if (path === '/dispatch/progress' && req.method === 'POST') {
      try {
        const { state = 'idle', slug = '', message = '' } = JSON.parse(await readBody(req));
        const targetSlug = slug || agentProgress.slug || latestActiveSlug || '';
        let completedCount = 0;
        if (state === 'done' && targetSlug) {
          completedCount = markProjectRevisionsDone(targetSlug, { fromDoneSignal: true });
        }
        agentProgress = { state, slug: targetSlug, message, updatedAt: Date.now() };
        broadcastDispatchStatus({ completedCount });
        return json(res, { ok: true, completedCount, ...currentDispatchStatus() });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }
    if (path === '/__sogtm/editor' || path === '/__motlab/editor') {
      return json(res, { sogtmStudio: 'editor', sogtmFrame: 'editor', motlab: 'editor', brand: 'SOGTM Studio Development', bootId: BOOT_ID, pid: process.pid, workspace });
    }
    if (req.method === 'POST' && (path === '/__sogtm/stop' || path === '/__motlab/stop')) {
      res.writeHead(204).end();
      if (exporting) exporting.abort();
      setTimeout(() => process.exit(0), exporting ? 1500 : 100);
      return;
    }
    if (path.startsWith('/__exports/')) {
      const f = join(EXPORTS_DIR, basename(path));
      if (!existsSync(f) || statSync(f).isDirectory()) return res.writeHead(404).end();
      return sendFile(req, res, f);
    }
    if (path.startsWith('/__sogtm/brand/') && (req.method === 'GET' || req.method === 'HEAD')) {
      const bFile = path.slice('/__sogtm/brand/'.length);
      if (bFile === 'bumper-in-scene.html' || bFile === 'bumper-out-scene.html') {
        const w = Number(url.searchParams.get('w')) || 1920, h = Number(url.searchParams.get('h')) || 1080;
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        return res.end(renderOfficialBumperSceneHtml(bFile.startsWith('bumper-out') ? 'out' : 'in', w, h));
      }
      const brandMap = {
        'watermark.png': OFFICIAL_BRAND.watermarkPng,
        'bumper-in.mp4': OFFICIAL_BRAND.bumperInMp4,
        'bumper-out.mp4': OFFICIAL_BRAND.bumperOutMp4,
        'bumper-in.m4a': OFFICIAL_BRAND.bumperInM4a,
        'bumper-out.m4a': OFFICIAL_BRAND.bumperOutM4a,
        'bumper-in-thumb.jpg': OFFICIAL_BRAND.bumperInThumb,
        'bumper-out-thumb.jpg': OFFICIAL_BRAND.bumperOutThumb,
        'bumper-in-hold.jpg': OFFICIAL_BRAND.bumperInHold4k,
      };
      const targetBrandFile = brandMap[bFile];
      if (!targetBrandFile || !existsSync(targetBrandFile)) return res.writeHead(404).end();
      return sendFile(req, res, targetBrandFile);
    }
    const stMatch = /^\/__studio\/([^/]+)\/(.+)$/.exec(path);
    if (stMatch && (req.method === 'GET' || req.method === 'HEAD')) {
      const [, stSlug, stFile] = stMatch;
      const f = join(studioSlugDir(stSlug), basename(stFile));
      if (!existsSync(f) || statSync(f).isDirectory()) return res.writeHead(404).end();
      return sendFile(req, res, f);
    }
    if (path === '/') {
      const first = latestActiveSlug || opened || (projects.has('sogtm-demo') ? 'sogtm-demo' : list()[0]?.slug);
      if (first) return res.writeHead(302, { Location: `/p/${first}/` }).end();
      return res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }).end(`No Learning Unit project in ${workspace} yet. Run sogtm-studio init <folder> or sogtm-studio edit <folder>.`);
    }
    if (path === '/projects') return json(res, { workspace: show(workspace), projects: list() });

    // Divisi Learning Development Executive & Manager Portfolio APIs
    if (path === '/portfolio' && req.method === 'GET') {
      const items = buildPortfolioItems();
      return json(res, {
        divisionName: portfolioState.divisionName || 'Divisi Learning Development · SoGTM',
        activeQuarter: portfolioState.activeQuarter || 'Q4',
        quarters: portfolioState.quarters,
        items,
      });
    }
    if (path === '/portfolio.csv' && req.method === 'GET') {
      const csv = buildPortfolioCsv(buildPortfolioItems());
      res.writeHead(200, {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="Laporan_Portofolio_LD_SOGTM.csv"',
        'Cache-Control': 'no-store',
      });
      return res.end(csv);
    }
    if (path === '/portfolio/target' && req.method === 'POST') {
      try {
        const body = JSON.parse(await readBody(req));
        portfolioState = loadPortfolioState(workspace);
        if (body.activeQuarter && portfolioState.quarters[body.activeQuarter]) portfolioState.activeQuarter = body.activeQuarter;
        if (body.quarter && portfolioState.quarters[body.quarter] && body.targetLu !== undefined) {
          portfolioState.quarters[body.quarter].targetLu = Math.max(1, Math.min(500, Math.round(Number(body.targetLu) || 12)));
        }
        savePortfolioState(portfolioState);
        return json(res, { ok: true, activeQuarter: portfolioState.activeQuarter, quarters: portfolioState.quarters });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }
    if (path === '/portfolio/unit' && req.method === 'POST') {
      try {
        const { slug, sogtm } = JSON.parse(await readBody(req));
        const rawSlug = String(slug || '');
        const normSlug = rawSlug.toLowerCase().replace(/[^a-z0-9._-]+/g, '-');
        if (!projects.has(rawSlug) && !projects.has(normSlug)) list();
        const p = projects.get(rawSlug) || projects.get(normSlug);
        if (!p) return res.writeHead(404).end('Project not found');
        const cur = resolveUnitMeta(p.root, p.virtual ? null : p.file, portfolioState);
        const clean = {
          tc: String(sogtm?.tc ?? cur.tc).trim().slice(0, 24),
          level: String(sogtm?.level ?? cur.level).trim().slice(0, 12),
          kb: String(sogtm?.kb ?? cur.kb).trim().slice(0, 12),
          lu: String(sogtm?.lu ?? cur.lu).trim().slice(0, 12),
          quarter: String(sogtm?.quarter ?? cur.quarter).trim().slice(0, 8),
          status: ['draft', 'review', 'revision', 'approved'].includes(sogtm?.status) ? sogtm.status : cur.status,
          lo: String(sogtm?.lo ?? cur.lo).trim().slice(0, 280),
          pic: String(sogtm?.pic ?? cur.pic).trim().slice(0, 64),
          title: String(sogtm?.title ?? cur.title).trim().slice(0, 120),
        };
        saveUnitMeta(p, clean);
        return json(res, { ok: true, sogtm: clean });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }

    if (req.method === 'POST' && path === '/open') {
      try {
        const { file } = JSON.parse(await readBody(req)), slug = registerAny(file);
        const p = projects.get(slug);
        if (p?.virtual) p.mp4s = findMasterMp4s(p.root);
        latestActiveSlug = slug;
        remember(p.virtual ? p.root : p.file);
        const uMeta = resolveUnitMeta(p.root, p.virtual ? null : p.file, loadPortfolioState(workspace));
        broadcastDispatchStatus({ event: 'project_opened', updatedSlug: slug, updatedName: uMeta.title || canonicalUnitKey(p.root), mtimeMs: Date.now() });
        return json(res, { url: `/p/${slug}/` });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }
    if (req.method === 'POST' && path === '/export/cancel') {
      if (exporting) exporting.abort();
      return res.writeHead(204).end();
    }
    const lib = pageLib(path);
    if (lib) return sendFile(req, res, lib);
    const m = /^\/p\/([^/]+)(\/.*)?$/.exec(path);
    if (!m) return res.writeHead(404).end();
    const reqSlug = m[1];
    const normSlug = reqSlug.toLowerCase().replace(/[^a-z0-9._-]+/g, '-');
    if (!projects.has(reqSlug) && !projects.has(normSlug)) {
      list();
      if (!projects.has(normSlug)) {
        try {
          const hit = readdirSync(workspace).find(d => d.toLowerCase().replace(/[^a-z0-9._-]+/g, '-') === normSlug);
          if (hit) registerAny(join(workspace, hit));
        } catch {}
      }
    }
    if (!projects.has(reqSlug) && projects.has(normSlug)) {
      return res.writeHead(302, { Location: `/p/${normSlug}${m[2] || '/'}${url.search}` }).end();
    }
    if (!projects.has(reqSlug) && normSlug === 'example' && projects.has('sogtm-demo')) {
      return res.writeHead(302, { Location: `/p/sogtm-demo/` }).end();
    }
    const p = projects.get(reqSlug);
    if (!p) {
      const fallback = projects.has('sogtm-demo') ? 'sogtm-demo' : list()[0]?.slug;
      if (fallback) return res.writeHead(302, { Location: `/p/${fallback}/` }).end();
      return res.writeHead(404).end('Proyek belum tersedia di SOGTM Studio Development.');
    }
    if (!m[2]) return res.writeHead(301, { Location: `/p/${reqSlug}/${url.search}` }).end();
    const { root } = p, sub = m[2];
    if (p.virtual) {
      const freshMp4s = findMasterMp4s(root);
      if (freshMp4s.length) p.mp4s = freshMp4s;
    }
    const all = p.virtual
      ? p.mp4s.map((v, i) => ({ file: i === 0 ? 'project.json' : `project-v${i}.json`, label: mp4VariantLabel(v.rel, i), mp4: v }))
      : versions(root);
    const version = f => all.some(v => v.file === f) ? f : (all[0]?.file || 'project.json');

    if (sub === '/versions' && req.method === 'GET') return json(res, all.map(({ file, label: lb }) => ({ file, label: lb })));
    if (sub === '/versions' && req.method === 'POST') {
      if (p.virtual) return res.writeHead(400).end('Proyek Master MP4 menggunakan varian file yang tersedia di folder.');
      try {
        const { from, name } = JSON.parse(await readBody(req)), slug = String(name || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        if (!slug) return res.writeHead(400).end('Nama versi harus berisi huruf atau angka.');
        const to = `project-${slug}.json`;
        if (existsSync(join(root, to))) return res.writeHead(409).end(`${to} sudah ada.`);
        copyFileSync(join(root, version(from)), join(root, to));
        return json(res, { file: to, label: label(to) });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }

    // Virtual endpoints for existing Rendered MP4 Learning Unit folders (100% non-destructive, multi-scene + stems + live captions!)
    if (p.virtual && /^\/project(-v\d+)?\.json$/.test(sub) && req.method === 'GET') {
      const idx = sub === '/project.json' ? 0 : Number(sub.match(/\d+/)?.[0] || 0);
      const mp4 = p.mp4s[idx] || p.mp4s[0];
      if (!mp4) return res.writeHead(404).end();
      const info = probeMp4Fast(mp4.abs) || { width: 1920, height: 1080, duration: 10, fps: 30, hasAudio: true };
      const sogtm = resolveUnitMeta(root, null, loadPortfolioState(workspace));
      const scfg = loadStudioConfig(m[1], sogtm, basename(root));
      return json(res, applyStudioFxToProject(buildVirtualProjectData(root, idx, mp4, info, sogtm), m[1], scfg, info.width, info.height));
    }
    if (p.virtual && sub === '/__virtual_scene.html' && (req.method === 'GET' || req.method === 'HEAD')) {
      const idx = Number(url.searchParams.get('v') || 0);
      const mp4 = p.mp4s[idx] || p.mp4s[0];
      if (!mp4) return res.writeHead(404).end();
      const info = probeMp4Fast(mp4.abs);
      let mtimeMs = mp4.mtimeMs || 0;
      try { mtimeMs = statSync(mp4.abs).mtimeMs; } catch {}
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      return req.method === 'HEAD' ? res.end() : res.end(virtualSceneHtml(mp4.rel, info, mtimeMs));
    }
    if (p.virtual && sub === '/__virtual_audio.m4a' && (req.method === 'GET' || req.method === 'HEAD')) {
      const stemRel = url.searchParams.get('stem');
      if (stemRel) {
        const stemAbs = resolve(root, stemRel);
        if (!stemAbs.startsWith(root + sep) || !existsSync(stemAbs) || statSync(stemAbs).isDirectory()) return res.writeHead(404).end();
        const proxy = ensureAudioProxy(stemAbs);
        if (!proxy) return res.writeHead(404).end();
        return sendFile(req, res, proxy);
      }
      const idx = Number(url.searchParams.get('v') || 0);
      const mp4 = p.mp4s[idx] || p.mp4s[0];
      if (!mp4) return res.writeHead(404).end();
      const proxy = ensureAudioProxy(mp4.abs);
      if (!proxy) return res.writeHead(404).end();
      return sendFile(req, res, proxy);
    }
    // Enrich native project.json GET with resolved L&D metadata, VO word count, & Studio FX config
    if (!p.virtual && req.method === 'GET' && all.some(v => '/' + v.file === sub)) {
      try {
        const raw = JSON.parse(readFileSync(join(root, sub.slice(1)), 'utf8'));
        raw.sogtm = resolveUnitMeta(root, join(root, sub.slice(1)), loadPortfolioState(workspace));
        const vw = countVoWords(root);
        if (vw) raw.voWords = vw;
        const scfg = loadStudioConfig(m[1], raw.sogtm, basename(root));
        return json(res, applyStudioFxToProject(raw, m[1], scfg, 1920, 1080));
      } catch {}
    }

    // Studio Branding (1-click Watermark, Bumper In/Out) & Backsound Auto-dB Endpoints
    if (sub === '/studio-config' && req.method === 'GET') {
      return json(res, { ok: true, studioConfig: loadStudioConfig(m[1]) });
    }
    if (sub === '/studio-config' && req.method === 'POST') {
      try {
        const patch = JSON.parse(await readBody(req));
        const studioConfig = saveStudioConfig(m[1], patch);
        return json(res, { ok: true, studioConfig });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }
    if (sub === '/studio-upload' && req.method === 'POST') {
      try {
        const filename = url.searchParams.get('filename') || 'backsound.mp3';
        const targetDuration = Number(url.searchParams.get('duration')) || 60;
        const buf = await readBuffer(req);
        if (!buf.length) throw new Error('File kosong.');
        const prevCfg = loadStudioConfig(m[1]).backsound || {};
        const resUp = await saveUploadedStudioAsset({ slug: m[1], filename, buffer: buf, targetDuration });
        const studioConfig = saveStudioConfig(m[1], {
          backsound: {
            ...prevCfg,
            enabled: true,
            source: 'manual',
            fileUrl: resUp.fileUrl,
            label: `Backsound · ${basename(filename)}`,
            autoDb: prevCfg.autoDb !== false,
            levelDb: Number.isFinite(Number(prevCfg.levelDb)) ? Number(prevCfg.levelDb) : -21,
            measuredLufs: resUp.meanDb,
          },
        });
        return json(res, { ok: true, ...resUp, studioConfig });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }
    if (sub === '/backsound/generate' && req.method === 'POST') {
      try {
        const { mood = 'auto', customPrompt = '', duration = 60, engine = 'auto', levelDb, autoDb } = JSON.parse(await readBody(req));
        const curUnit = resolveUnitMeta(root, p.virtual ? null : p.file, loadPortfolioState(workspace));
        const mp4 = p.virtual ? p.mp4s?.[0] : null;
        const scList = p.virtual && mp4
          ? buildVirtualProjectData(root, 0, mp4, probeMp4Fast(mp4.abs) || { width: 1920, height: 1080, duration, fps: 30, hasAudio: true }, curUnit).scenes
          : [];
        const promptUsed = buildContextualBgmPrompt({ unit: curUnit, name: basename(root), scenes: scList, mood, customPrompt });
        const gen = await generateElevenLabsBacksound({ slug: m[1], prompt: promptUsed, mood, customPrompt, duration, engine });
        const prevCfg = loadStudioConfig(m[1]).backsound || {};
        const srcPrefix = gen.source === 'elevenlabs'
          ? 'Backsound AI · ElevenLabs'
          : gen.source === 'google'
            ? 'Backsound AI · Google Lyria 3'
            : gen.source === 'google-local'
              ? 'Backsound Studio · Google Synth Rp0'
              : 'Backsound Studio · Lokal Rp0';
        const studioConfig = saveStudioConfig(m[1], {
          backsound: {
            enabled: true,
            source: gen.source || 'local',
            fileUrl: gen.fileUrl,
            label: `${srcPrefix} (${String(mood).toUpperCase()})`,
            mood,
            prompt: customPrompt,
            autoDb: autoDb !== undefined ? !!autoDb : (prevCfg.autoDb !== false),
            levelDb: levelDb !== undefined ? Number(levelDb) : (Number(prevCfg.levelDb) || -21),
            measuredLufs: gen.meanDb,
          },
        });
        return json(res, { ok: true, ...gen, promptUsed, studioConfig });
      } catch (e) { return res.writeHead(500).end(e.message); }
    }
    if (sub === '/backsound/agent-brief' && req.method === 'POST') {
      try {
        const {
          provider = 'google',
          targetConversationId = 'auto',
          viaParentBridge = false,
          mood = 'auto',
          customPrompt = '',
          duration = 60,
          levelDb = -21,
        } = JSON.parse(await readBody(req));
        const prov = provider === 'elevenlabs' ? 'elevenlabs' : 'google';
        const mod = await loadForensicMod();
        const sessInfo = mod ? mod.resolveSessionsForSlug(m[1]) : null;
        let resolvedConvId = '';
        let resolvedTitle = 'Sesi Chat Aktif';
        if (targetConversationId && targetConversationId !== 'auto' && targetConversationId !== 'active') {
          resolvedConvId = String(targetConversationId);
          resolvedTitle = sessInfo?.sessions?.find(s => s.conversationId === resolvedConvId)?.title || resolvedConvId.slice(0, 8);
        } else if (targetConversationId !== 'active' && sessInfo?.matchedSession) {
          resolvedConvId = sessInfo.matchedSession.conversationId;
          resolvedTitle = sessInfo.matchedSession.title;
        }
        const curUnit = resolveUnitMeta(root, p.virtual ? null : p.file, loadPortfolioState(workspace));
        const promptUsed = buildContextualBgmPrompt({ unit: curUnit, name: basename(root), mood, customPrompt });
        const briefPath = join(studioSlugDir(m[1]), 'BACKSOUND_SOGTM.md');
        const provHeading = prov === 'elevenlabs'
          ? 'ElevenLabs AI (ElevenLabs Music / Sound Studio API)'
          : 'Google AI (Google Flow AI Ultra / Google Lyria / Gemini Audio Pipeline)';
        const briefMarkdown = [
          `# Permintaan Backsound Otomatis (${prov === 'elevenlabs' ? 'ElevenLabs AI' : 'Google AI / Lyria / Flow'}) — ${basename(root)}`,
          `- Provider Pilihan User: **${provHeading}**`,
          `- Folder Proyek: \`${root}\``,
          `- Target Sesi Agent: \`${resolvedTitle}\`${resolvedConvId ? ` (\`${resolvedConvId}\`)` : ''}`,
          `- Durasi Target Video: \`${Number(duration).toFixed(2)} detik\``,
          `- Unit Kurikulum: \`${[curUnit.tc, curUnit.level, curUnit.kb, curUnit.lu].filter(Boolean).join(' · ') || '-'}\``,
          `- Judul / LO: ${curUnit.lo || curUnit.title || basename(root)}`,
          `- Mood & Prompt Musik: ${promptUsed}`,
          `- Standar Mixing Otomatis: Vocal-Pocket EQ \`-2.8 dB @ 640 Hz\`, Ducking di bawah VO pada \`${levelDb} dB\`, dan Master akhir \`-14.0 LUFS / -1.0 dBTP\`.`,
          '',
        ].join('\n');
        writeFileSync(briefPath, briefMarkdown);
        // Immediately compose & activate an initial backsound stem (<1s for Google Harmonic, ~6s for ElevenLabs)
        // so the user hears working backsound on the timeline right away while the Agent session also executes!
        const prevBg = loadStudioConfig(m[1]).backsound || {};
        const genInit = await generateElevenLabsBacksound({
          slug: m[1],
          prompt: promptUsed,
          mood,
          customPrompt,
          duration,
          engine: prov,
        });
        const srcPrefix = genInit.source === 'elevenlabs'
          ? 'Backsound AI · ElevenLabs'
          : genInit.source === 'google'
            ? 'Backsound AI · Google Lyria 3'
            : genInit.source === 'google-local'
              ? 'Backsound · Google Harmonic'
              : 'Backsound · Studio';
        const studioConfig = saveStudioConfig(m[1], {
          backsound: {
            ...prevBg,
            enabled: true,
            source: genInit.source || prov,
            fileUrl: genInit.fileUrl,
            label: `${srcPrefix} (${String(mood).toUpperCase()})`,
            mood,
            prompt: customPrompt,
            autoDb: prevBg.autoDb !== false,
            levelDb: Number.isFinite(Number(levelDb)) ? Number(levelDb) : -21,
            measuredLufs: genInit.meanDb,
          },
        });
        const agentCmd = prov === 'elevenlabs'
          ? `/sogtm-orchestrator-learning-video buatkan dan pasangkan backsound instrumental kontekstual menggunakan **ElevenLabs Music / Sound Studio API** (~/.config/elevenlabs/key) berdurasi ${Number(duration).toFixed(1)}s untuk proyek "${basename(root)}" (detail brief di "${briefPath}"), terapkan Vocal-Pocket EQ -2.8 dB @ 640 Hz + auto-ducking VO ${levelDb} dB + mastering -14.0 LUFS, simpan ke ~/.sogtm-studio/studio-media/${m[1]}/config.json, lalu panggil sogtm-studio dispatch-status done ${m[1]} "Backsound ElevenLabs aktif"`
          : `/sogtm-orchestrator-learning-video buatkan dan pasangkan backsound instrumental kontekstual menggunakan **Google AI (Google Flow AI Ultra / Google Lyria / Gemini Audio Pipeline)** berdurasi ${Number(duration).toFixed(1)}s untuk proyek "${basename(root)}" (detail brief di "${briefPath}"), terapkan Vocal-Pocket EQ -2.8 dB @ 640 Hz + auto-ducking VO ${levelDb} dB + mastering -14.0 LUFS, simpan ke ~/.sogtm-studio/studio-media/${m[1]}/config.json, lalu panggil sogtm-studio dispatch-status done ${m[1]} "Backsound Google AI aktif"`;
        const { deliveredDirectly, seq } = enqueueAndWakeAgent({
          kind: 'backsound',
          provider: prov,
          slug: m[1],
          name: basename(root),
          root,
          count: 1,
          briefPath,
          prompt: agentCmd,
          briefMarkdown,
          targetConversationId: resolvedConvId,
          targetSessionTitle: resolvedTitle,
        });
        let outboxQueued = false;
        if (!viaParentBridge && !deliveredDirectly) {
          pushSidecarOutbox({
            seq,
            kind: 'backsound',
            provider: prov,
            slug: m[1],
            prompt: agentCmd,
            targetConversationId: resolvedConvId,
            targetSessionTitle: resolvedTitle,
            createdAt: Date.now(),
            acked: false,
          });
          outboxQueued = true;
        }
        return json(res, {
          ok: true,
          deliveredDirectly,
          outboxQueued,
          seq,
          provider: prov,
          targetConversationId: resolvedConvId,
          targetSessionTitle: resolvedTitle,
          prompt: agentCmd,
          briefPath,
          fileUrl: genInit.fileUrl,
          engineUsed: genInit.engineUsed,
          studioConfig,
        });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }

    // L&D Curriculum Metadata save (`TC/Level/KB/LU/Quarter/Status/LO/PIC`)
    if (sub === '/unit' && req.method === 'POST') {
      try {
        const { sogtm } = JSON.parse(await readBody(req));
        const cur = resolveUnitMeta(root, p.virtual ? null : p.file, loadPortfolioState(workspace));
        const clean = {
          tc: String(sogtm?.tc ?? cur.tc).trim().slice(0, 24),
          level: String(sogtm?.level ?? cur.level).trim().slice(0, 12),
          kb: String(sogtm?.kb ?? cur.kb).trim().slice(0, 12),
          lu: String(sogtm?.lu ?? cur.lu).trim().slice(0, 12),
          quarter: String(sogtm?.quarter ?? cur.quarter).trim().slice(0, 8),
          status: ['draft', 'review', 'revision', 'approved'].includes(sogtm?.status) ? sogtm.status : cur.status,
          lo: String(sogtm?.lo ?? cur.lo).trim().slice(0, 280),
          pic: String(sogtm?.pic ?? cur.pic).trim().slice(0, 64),
          title: String(sogtm?.title ?? cur.title).trim().slice(0, 120),
        };
        saveUnitMeta(p, clean);
        return json(res, { ok: true, sogtm: clean });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }

    // 1-Click Direct Live Dispatch Open Tagged Notes -> REVISI_SOGTM.md + Immediate Agent Wakeup
    if (sub === '/dispatch' && req.method === 'POST') {
      try {
        const { project, bumperInOffset = 0, targetConversationId = 'auto', viaParentBridge = false, onlyIds = null } = JSON.parse(await readBody(req)), v = version(project);
        const primarySel = join(root, 'selection.json');
        const shadowSel = join(SELECTIONS_DIR, `${m[1]}.json`);
        const selFile = existsSync(primarySel) ? primarySel : shadowSel;
        const sdata = existsSync(selFile) ? JSON.parse(readFileSync(selFile, 'utf8')) : { marks: [] };
        const onlySet = Array.isArray(onlyIds) && onlyIds.length ? new Set(onlyIds.map(String)) : null;
        const allProjMarks = (sdata.marks || []).filter(mk => mk.project === v);
        const doneCount = allProjMarks.filter(mk => mk.done).length;
        const openMarks = allProjMarks.filter(mk => !mk.done && (!onlySet || onlySet.has(String(mk.id || mk.n))));
        if (!openMarks.length) return json(res, { ok: false, count: 0, doneCount });
        const mod = await loadForensicMod();
        const sessInfo = mod ? mod.resolveSessionsForSlug(m[1]) : null;
        let resolvedConvId = '';
        let resolvedTitle = 'Sesi Chat Aktif';
        if (targetConversationId && targetConversationId !== 'auto' && targetConversationId !== 'active') {
          resolvedConvId = String(targetConversationId);
          resolvedTitle = sessInfo?.sessions?.find(s => s.conversationId === resolvedConvId)?.title || resolvedConvId.slice(0, 8);
        } else if (targetConversationId !== 'active' && sessInfo?.matchedSession) {
          resolvedConvId = sessInfo.matchedSession.conversationId;
          resolvedTitle = sessInfo.matchedSession.title;
        }
        const unit = resolveUnitMeta(root, p.virtual ? null : join(root, v), loadPortfolioState(workspace));
        const unitLine = [unit.tc, unit.level, unit.kb, unit.lu, unit.quarter].filter(Boolean).join(' · ');
        const hasSfxNotes = openMarks.some(mk => String(mk.category || '').toUpperCase() === 'SFX');
        const hasVisualNotes = openMarks.some(mk => !['SFX', 'AUDIO VO'].includes(String(mk.category || '').toUpperCase()));
        const inOff = Math.max(0, Number(bumperInOffset) || 0);
        const nowIso = new Date().toISOString();
        const lines = [
          `# Dokumen Revisi L&D — ${basename(root)}${unitLine ? ` (${unitLine})` : ''}`,
          `- Folder Proyek: \`${root}\``,
          `- File Selection: \`${selFile}\``,
          `- Versi: \`${v}\``,
          ...(unit.lo ? [`- Learning Objective (LO): ${unit.lo}`] : []),
          `- Waktu Dispatch: \`${nowIso}\``,
          `- Status Antrean: **${openMarks.length} catatan BELUM SELESAI dikirim** · **${doneCount} catatan SUDAH SELESAI dikecualikan (JANGAN dikerjakan ulang!)**`,
          ...(hasSfxNotes ? [
            `- Panduan Revisi SFX: Gunakan skill \`sogtm-sound-designer\` (\`SFX_OneShots_Studio_SOGTM/katalog_sfx.txt\`)${!hasVisualNotes ? ' dan lakukan Fast Audio-Only Remux (\`ffmpeg -c:v copy\`, -14.0 LUFS) tanpa merender ulang frame video!' : '.'}`,
          ] : []),
          '',
          `## Daftar Catatan Revisi BELUM SELESAI (${openMarks.length} item aktif — hanya kerjakan daftar ini)`,
          ...openMarks.map(mk => {
            const cat = mk.category ? `[${mk.category.toUpperCase()}] ` : '';
            const cueInfo = mk.sfxCue ? ` · Cue SFX: \`${mk.sfxCue}\`` : '';
            const rawSec = mk.lessonTime ?? Math.max(0, (mk.time || 0) - inOff);
            const loc = mk.range
              ? `Rentang ${Math.max(0, mk.range.start - inOff).toFixed(2)}s–${Math.max(0, mk.range.end - inOff).toFixed(2)}s`
              : `Scene ${mk.lessonSceneIndex || mk.sceneIndex} (${mk.sceneCode || mk.scene}) @ ${rawSec.toFixed(2)}s materi (lokal scene ${(mk.sceneTime || 0).toFixed(2)}s, frame ${mk.frame})`;
            const geo = mk.box ? `Area Kotak [${mk.box.x}, ${mk.box.y}, ${mk.box.w}x${mk.box.h}]` : mk.point ? `Titik (${mk.point.x}, ${mk.point.y})` : (mk.category === 'SFX' ? 'Jalur Audio SFX & Foley' : 'Rentang Timeline');
            return `${mk.n}. **${cat}${loc}** · ${geo}${cueInfo}${mk.image ? ` · Tangkapan: \`${mk.image}\`` : ''}\n   - Instruksi Revisi: ${mk.note || '(Periksa area yang ditandai)'}`;
          }),
          '',
          `## Protokol Penutupan Revisi (Wajib)`,
          `- Setelah ke-${openMarks.length} item di atas selesai dirender ke MP4 master, jalankan \`~/.local/bin/sogtm-studio dispatch-status done ${m[1]} "Selesai mengerjakan ${openMarks.length} revisi"\` agar status catatan otomatis berubah menjadi **Selesai (✓)** dan tidak terkirim ulang pada revisi berikutnya.`,
          '',
        ];
        const briefMarkdown = lines.join('\n');
        const briefAbs = join(root, 'REVISI_SOGTM.md');
        writeFileSync(briefAbs, briefMarkdown);
        saveUnitMeta(p, { ...unit, status: 'revision' });
        const prompt = `/sogtm-orchestrator-learning-video kerjakan HANYA ${openMarks.length} catatan revisi BELUM SELESAI (${openMarks.map(x => '#' + x.n).join(', ')}) pada "${briefAbs}" (${doneCount} catatan yang sudah selesai dikecualikan agar tidak dijalankan ulang), lalu jalankan sogtm-studio dispatch-status done ${m[1]}`;
        const { deliveredDirectly, seq } = enqueueAndWakeAgent({
          kind: 'revision',
          slug: m[1],
          name: basename(root),
          root,
          count: openMarks.length,
          briefPath: briefAbs,
          prompt,
          briefMarkdown,
          targetConversationId: resolvedConvId,
          targetSessionTitle: resolvedTitle,
        });

        // Stamp dispatchedAt & dispatchedSeq on dispatched openMarks in selection.json so completion auto-marks them done!
        const dispIds = new Set(openMarks.map(mk => mk.id || `#${mk.n}`));
        const stampMs = Date.now();
        sdata.marks = (sdata.marks || []).map(mk => {
          const k = mk.id || `#${mk.n}`;
          if (mk.project === v && !mk.done && dispIds.has(k)) {
            return { ...mk, createdAt: mk.createdAt || stampMs, dispatchedAt: stampMs, dispatchedSeq: seq };
          }
          return mk;
        });
        try {
          mkdirSync(dirname(selFile), { recursive: true });
          const outJson = JSON.stringify(sdata, null, 2);
          writeFileSync(selFile, outJson);
          if (selFile !== shadowSel && existsSync(shadowSel)) writeFileSync(shadowSel, outJson);
        } catch {}

        let outboxQueued = false;
        if (!viaParentBridge && !deliveredDirectly) {
          pushSidecarOutbox({
            seq,
            kind: 'revision',
            provider: 'revision',
            slug: m[1],
            prompt,
            targetConversationId: resolvedConvId,
            targetSessionTitle: resolvedTitle,
            createdAt: Date.now(),
            acked: false,
          });
          outboxQueued = true;
        }
        return json(res, {
          ok: true,
          deliveredDirectly,
          outboxQueued,
          seq,
          count: openMarks.length,
          doneCount,
          marks: sdata.marks.filter(mk => mk.project === v),
          targetConversationId: resolvedConvId,
          targetSessionTitle: resolvedTitle,
          briefFile: 'REVISI_SOGTM.md',
          prompt,
          status: 'revision',
        });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }

    // 1-Click Storyboard Contact Sheet Builder (works for both Canvas projects and Master MP4 folders!)
    if (sub === '/storyboard' && req.method === 'POST') {
      try {
        const { project } = JSON.parse(await readBody(req)), v = version(project);
        const script = join(ENGINE_ROOT, 'skills', 'sogtm-studio', 'scripts', 'contact_sheet.py');
        const tmp = mkdtempSync(join(tmpdir(), 'sogtm-sb-'));
        try {
          if (p.virtual) {
            const idx = v === 'project.json' ? 0 : Number(v.match(/\d+/)?.[0] || 0);
            const mp4 = p.mp4s[idx] || p.mp4s[0];
            const info = probeMp4Fast(mp4.abs) || { width: 1920, height: 1080, duration: 12, fps: 30, hasAudio: true };
            const vdata = buildVirtualProjectData(root, idx, mp4, info, {});
            const scs = vdata.scenes || [];
            const pickScenes = scs.length <= 12 ? scs : Array.from({ length: 12 }, (_, k) => scs[Math.min(scs.length - 1, Math.floor((k / 12) * scs.length))]);
            for (const [k, sc] of pickScenes.entries()) {
              const tSec = Math.min(info.duration - 0.1, (sc.clipFrom || 0) + (sc.clipDur || 2) * 0.52);
              const tag = String(sc.code || `S${k + 1}`).replace(/[^A-Za-z0-9_-]/g, '');
              const outJpg = join(tmp, `${String(k + 1).padStart(2, '0')}-${tag}-${tSec.toFixed(1)}s.jpg`);
              spawnSync('ffmpeg', ['-y', '-v', 'error', '-ss', Math.max(0, tSec).toFixed(2), '-i', mp4.abs, '-frames:v', '1', '-q:v', '3', outJpg], { timeout: 10000 });
            }
            mkdirSync(EXPORTS_DIR, { recursive: true });
            const outName = `Storyboard_${m[1]}.jpg`, absOut = join(EXPORTS_DIR, outName);
            spawnSync('python3', [script, tmp, absOut, '--cols', pickScenes.length > 6 ? '4' : '3'], { encoding: 'utf8' });
            return json(res, { ok: true, file: `/__exports/${outName}`, label: outName });
          }
          const vFile = join(root, v);
          const pdata = JSON.parse(readFileSync(vFile, 'utf8')), scList = projectScenes(pdata);
          const frames = [];
          for (const [idx, sc] of scList.entries()) {
            const subDir = join(tmp, `s${idx}`);
            const outFiles = await renderStills({ page: join(root, sc.file), root, outDir: subDir, times: [1.65], scale: 1, format: 'jpg', log: () => {} });
            if (outFiles[0]) {
              const named = join(tmp, `${String(idx + 1).padStart(2, '0')}-${basename(sc.file, '.html')}.jpg`);
              copyFileSync(outFiles[0], named); frames.push(named);
            }
          }
          mkdirSync(join(root, 'out'), { recursive: true });
          const relOut = `out/Storyboard_${projectPaths(vFile).name}.jpg`, absOut = join(root, relOut);
          const r = spawnSync('python3', [script, tmp, absOut], { encoding: 'utf8' });
          if (r.status !== 0 && frames[0]) copyFileSync(frames[0], absOut);
          return json(res, { ok: true, file: relOut, label: relOut });
        } finally { rmSync(tmp, { recursive: true, force: true }); }
      } catch (e) { return res.writeHead(500).end(e.message); }
    }

    // 1-Click L&D Handover Specification Document (.md)
    if (sub === '/handover' && req.method === 'POST') {
      try {
        const { project, width = 1920, height = 1080, fps = 30, duration = 0 } = JSON.parse(await readBody(req)), v = version(project);
        const unit = resolveUnitMeta(root, p.virtual ? null : join(root, v), loadPortfolioState(workspace));
        const voWords = countVoWords(root);
        const openMarks = readOpenNotesCount(root, m[1]);
        const vIdx = v === 'project.json' ? 0 : Number(v.match(/\d+/)?.[0] || 0);
        const vMp4 = p.virtual ? (p.mp4s[vIdx] || p.mp4s[0]) : null;
        const scenes = p.virtual
          ? buildVirtualProjectData(root, vIdx, vMp4, probeMp4Fast(vMp4.abs) || { width, height, duration: duration || 10, fps, hasAudio: true }, unit).scenes
          : projectScenes(JSON.parse(readFileSync(join(root, v), 'utf8')));
        const md = buildHandoverMarkdown({ name: basename(root), root, unit, width, height, fps, duration, voWords, scenes, openMarks });
        if (p.virtual) {
          mkdirSync(EXPORTS_DIR, { recursive: true });
          const outName = `Handover_LD_${m[1]}.md`;
          writeFileSync(join(EXPORTS_DIR, outName), md);
          return json(res, { ok: true, file: `/__exports/${outName}`, label: outName });
        }
        mkdirSync(join(root, 'out'), { recursive: true });
        const relOut = `out/Handover_LD_${projectPaths(join(root, v)).name}.md`;
        writeFileSync(join(root, relOut), md);
        return json(res, { ok: true, file: relOut, label: relOut });
      } catch (e) { return res.writeHead(500).end(e.message); }
    }

    if (req.method === 'GET' && sub === '/selection.json') {
      const primary = join(root, 'selection.json'), shadow = join(SELECTIONS_DIR, `${m[1]}.json`);
      if (existsSync(primary)) return sendFile(req, res, primary);
      if (existsSync(shadow)) return sendFile(req, res, shadow);
      return json(res, { marks: [] });
    }

    if (req.method === 'POST' && sub === '/selection') {
      try {
        const { images = {}, project, marks = [], toggled = [], deleted = [], png, ...sel } = JSON.parse(await readBody(req)), v = version(project);
        const primary = join(root, 'selection.json'), shadow = join(SELECTIONS_DIR, `${m[1]}.json`);
        const srcFile = existsSync(primary) ? primary : shadow;
        let old = []; try { old = JSON.parse(readFileSync(srcFile, 'utf8')).marks || []; } catch {}
        const { all, renumbered } = mergeNotes(old, { marks, toggled, deleted }, v), moved = new Set(renumbered.map(([, from]) => String(from)));
        // Keep virtual MP4 folders untouched on mere playhead clicks; write into folder only when notes exist (or already existed)
        const useShadowOnly = p.virtual && all.length === 0 && !existsSync(primary);
        const destFile = useShadowOnly ? shadow : primary;
        mkdirSync(dirname(destFile), { recursive: true });
        writeFileSync(destFile, JSON.stringify({ project: v, ...sel, marks: all }, null, 2));
        if (!useShadowOnly) {
          const dir = join(root, 'selection'), keep = new Set(all.filter(mk => mk.image).map(mk => `${mk.n}.png`));
          for (const [n, data] of Object.entries(images)) {
            if (!keep.has(`${n}.png`) || moved.has(n)) continue;
            mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, `${n}.png`), Buffer.from(data.slice(data.indexOf(',') + 1), 'base64'));
          }
          if (existsSync(dir)) for (const f of readdirSync(dir)) if (/^\d+\.png$/.test(f) && !keep.has(f)) rmSync(join(dir, f), { force: true });
          rmSync(join(root, 'selection.png'), { force: true });
        }
        return json(res, { renumbered: renumbered.map(([id, , n]) => [id, n]), marks: all.filter(mk => mk.project === v), others: all.filter(mk => mk.project !== v) });
      } catch (e) { return res.writeHead(400).end(e.message); }
    }

    if (req.method === 'POST' && sub === '/export') {
      if (p.virtual) {
        // Master MP4 export: supports -14 LUFS, CapCut (#057A7C 55%) CC, Telkom CorpU Watermark, Telkom CorpU Bumper In/Out, & Custom/ElevenLabs Backsound
        const scfg = loadStudioConfig(m[1]);
        const {
          project,
          lufs14 = true,
          captions = scfg.captions !== false,
          watermark = scfg.watermark === true,
          bumperIn = scfg.bumperIn === true,
          bumperOut = scfg.bumperOut === true,
        } = JSON.parse(await readBody(req)), v = version(project);
        const idx = v === 'project.json' ? 0 : Number(v.match(/\d+/)?.[0] || 0);
        const mp4 = p.mp4s[idx] || p.mp4s[0];
        const bgmFile = scfg?.backsound?.enabled && scfg.backsound.fileUrl
          ? join(studioSlugDir(m[1]), basename(scfg.backsound.fileUrl.split('?')[0]))
          : null;
        const hasBgm = bgmFile && existsSync(bgmFile);
        const useWm = watermark && existsSync(OFFICIAL_BRAND.watermarkPng);
        const useBi = bumperIn && existsSync(OFFICIAL_BRAND.bumperInMp4);
        const useBo = bumperOut && existsSync(OFFICIAL_BRAND.bumperOutMp4);
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
        if (!lufs14 && !captions && !hasBgm && !useWm && !useBi && !useBo) { res.end(`DONE ${mp4.rel} 0\n`); return; }
        mkdirSync(EXPORTS_DIR, { recursive: true });
        const startedAt = Date.now();
        const info = probeMp4Fast(mp4.abs) || { width: 1920, height: 1080, duration: 10, fps: 30, hasAudio: true };
        const vdata = captions ? buildVirtualProjectData(root, idx, mp4, info, {}) : null;
        const needAss = captions && vdata?.captions?.length && !/withthtext/i.test(mp4.rel);
        const suffix = `${captions ? '-CC' : '-Clean'}${useWm ? '-WM' : ''}${useBi || useBo ? '-Bumper' : ''}${hasBgm ? '-BGM' : ''}${lufs14 ? '-14LUFS' : ''}`;
        const outName = `${m[1]}-LMS${suffix}.mp4`, absOut = join(EXPORTS_DIR, outName);
        const tmp = mkdtempSync(join(tmpdir(), 'sogtm-exp-'));
        try {
          const coreOut = (useBi || useBo) ? join(tmp, 'core_main.mp4') : absOut;
          const args = ['-y', '-v', 'error', '-i', mp4.abs];
          let nextIn = 1, wmIdx = -1, bgmIdx = -1;
          if (useWm) { wmIdx = nextIn++; args.push('-i', OFFICIAL_BRAND.watermarkPng); }
          if (hasBgm) { bgmIdx = nextIn++; args.push('-stream_loop', '-1', '-i', bgmFile); }

          const fcParts = [];
          let vMap = '0:v:0';
          if (useWm || needAss || useBi || useBo) {
            res.write('Rendering visual layers (Telkom CorpU Watermark / CapCut CC)...\n');
            let curV = '[0:v]';
            if ((useBi || useBo) && (info.width !== 1920 || info.height !== 1080)) {
              fcParts.push(`${curV}scale=1920:1080:flags=lanczos[v_sc]`);
              curV = '[v_sc]';
            }
            if (useWm) {
              const targetW = (useBi || useBo) ? 1920 : info.width, targetH = (useBi || useBo) ? 1080 : info.height;
              fcParts.push(`[${wmIdx}:v]scale=${targetW}:${targetH}[wm_s];${curV}[wm_s]overlay=0:0[v_wm]`);
              curV = '[v_wm]';
            }
            if (needAss) {
              const assW = (useBi || useBo) ? 1920 : info.width, assH = (useBi || useBo) ? 1080 : info.height;
              const assFile = join(tmp, 'captions.ass');
              writeFileSync(assFile, buildCapCutAss(vdata.captions, assW, assH));
              fcParts.push(`${curV}ass=${assFile.replace(/:/g, '\\:')}[v_cc]`);
              curV = '[v_cc]';
            }
            vMap = curV;
          }

          let aMap = '0:a:0';
          if (hasBgm && info.hasAudio) {
            const db = Number.isFinite(Number(scfg.backsound.levelDb)) ? Number(scfg.backsound.levelDb) : -21;
            const linGain = Math.pow(10, (db + 18) / 20).toFixed(4);
            if (scfg.backsound.autoDb !== false) {
              fcParts.push(`[0:a]asplit=2[vo_sc][vo_main];[${bgmIdx}:a]volume=${linGain}[bgm_lvl];[bgm_lvl][vo_sc]sidechaincompress=threshold=0.05:ratio=3.2:attack=18:release=320[bgm_duck];[vo_main][bgm_duck]amix=inputs=2:duration=first:dropout_transition=0${lufs14 ? ',loudnorm=I=-14:TP=-1.0:LRA=11' : ''}[aout]`);
            } else {
              fcParts.push(`[${bgmIdx}:a]volume=${linGain}[bgm_lvl];[0:a][bgm_lvl]amix=inputs=2:duration=first:dropout_transition=0${lufs14 ? ',loudnorm=I=-14:TP=-1.0:LRA=11' : ''}[aout]`);
            }
            aMap = '[aout]';
          } else if (lufs14 && info.hasAudio) {
            fcParts.push(`[0:a]loudnorm=I=-14:TP=-1.0:LRA=11[aout]`);
            aMap = '[aout]';
          }

          if (fcParts.length) args.push('-filter_complex', fcParts.join(';'));
          args.push('-map', vMap, '-map', aMap);
          if (vMap !== '0:v:0') args.push('-r', '30', '-c:v', 'h264_videotoolbox', '-b:v', '8M', '-pix_fmt', 'yuv420p');
          else args.push('-c:v', 'copy');
          if (aMap !== '0:a:0' || useBi || useBo) args.push('-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2');
          else args.push('-c:a', 'copy');
          args.push(coreOut);

          let r = spawnSync('ffmpeg', args, { timeout: 240000 });
          if (r.status !== 0 && args.includes('h264_videotoolbox')) {
            r = spawnSync('ffmpeg', args.map(x => x === 'h264_videotoolbox' ? 'libx264' : x), { timeout: 240000 });
          }
          if (r.status !== 0) { res.end(`DONE ${mp4.rel} 0\n`); return; }

          if (useBi || useBo) {
            res.write('Joining Telkom CorpU Bumpers + SOGTM Dynamic Brand Transitions...\n');
            joinBumpersWithSogtmStingers(coreOut, absOut, useBi, useBo);
          }
          res.end(`DONE /__exports/${outName} ${Math.max(1, Math.round((Date.now() - startedAt) / 1000))}\n`);
        } finally { rmSync(tmp, { recursive: true, force: true }); }
        return;
      }
      if (exporting) return res.writeHead(409).end('another export is still running');
      exporting = new AbortController();
      const started = Date.now(), { signal } = exporting, body = await readBody(req);
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      try {
        const scfgCanvas = loadStudioConfig(m[1]);
        const {
          project,
          scale,
          tag,
          lufs14 = true,
          captions = scfgCanvas.captions !== false,
          watermark = scfgCanvas.watermark === true,
          bumperIn = scfgCanvas.bumperIn === true,
          bumperOut = scfgCanvas.bumperOut === true,
        } = JSON.parse(body), file = join(root, version(project));
        const ccSuffix = captions === false ? '-NoCC' : '';
        const wmSuffix = watermark ? '-WM' : '';
        const bpSuffix = (bumperIn || bumperOut) ? '-Bumper' : '';
        const rel = `out/${projectPaths(file).name}-${String(tag).replace(/\W/g, '')}${ccSuffix}${wmSuffix}${bpSuffix}.mp4`;
        const absFinal = join(root, rel);
        await renderProject({ dir: file, out: absFinal, scale: Number(scale) || 2, lufs14: lufs14 !== false, captions: captions !== false, signal, log: line => { console.log(line); res.write(line + '\n'); } });
        const bgmCanvasFile = scfgCanvas?.backsound?.enabled && scfgCanvas.backsound.fileUrl
          ? join(studioSlugDir(m[1]), basename(scfgCanvas.backsound.fileUrl.split('?')[0]))
          : null;
        const hasCanvasBgm = bgmCanvasFile && existsSync(bgmCanvasFile);
        const useWm = watermark && existsSync(OFFICIAL_BRAND.watermarkPng);
        const useBi = bumperIn && existsSync(OFFICIAL_BRAND.bumperInMp4);
        const useBo = bumperOut && existsSync(OFFICIAL_BRAND.bumperOutMp4);
        if (hasCanvasBgm || useWm || useBi || useBo) {
          const tmp = mkdtempSync(join(tmpdir(), 'sogtm-cexp-'));
          try {
            const info = probeMp4Fast(absFinal) || { width: 1920, height: 1080, hasAudio: false };
            let coreVid = absFinal;
            if (hasCanvasBgm || useWm || ((useBi || useBo) && (info.width !== 1920 || info.height !== 1080))) {
              res.write('Applying Watermark / Backsound Auto-dB...\n');
              coreVid = join(tmp, 'core_wm.mp4');
              const tw = (useBi || useBo) ? 1920 : info.width, th = (useBi || useBo) ? 1080 : info.height;
              const argsC = ['-y', '-v', 'error', '-i', absFinal];
              let nextInC = 1, wmIdxC = -1, bgmIdxC = -1;
              if (useWm) { wmIdxC = nextInC++; argsC.push('-i', OFFICIAL_BRAND.watermarkPng); }
              if (hasCanvasBgm) { bgmIdxC = nextInC++; argsC.push('-stream_loop', '-1', '-i', bgmCanvasFile); }
              const fcC = [];
              let vMapC = '0:v:0';
              if (useWm || ((useBi || useBo) && (info.width !== 1920 || info.height !== 1080))) {
                fcC.push(useWm
                  ? `[0:v]scale=${tw}:${th}:flags=lanczos[v0];[${wmIdxC}:v]scale=${tw}:${th}[wm];[v0][wm]overlay=0:0[vout]`
                  : `[0:v]scale=${tw}:${th}:flags=lanczos[vout]`);
                vMapC = '[vout]';
              }
              let aMapC = info.hasAudio ? '0:a:0' : null;
              if (hasCanvasBgm) {
                const dbC = Number.isFinite(Number(scfgCanvas.backsound.levelDb)) ? Number(scfgCanvas.backsound.levelDb) : -21;
                const linG = Math.pow(10, (dbC + 18) / 20).toFixed(4);
                if (info.hasAudio) {
                  if (scfgCanvas.backsound.autoDb !== false) {
                    fcC.push(`[0:a]asplit=2[vsc][vm];[${bgmIdxC}:a]volume=${linG}[bg];[bg][vsc]sidechaincompress=threshold=0.05:ratio=3.2:attack=18:release=320[bgd];[vm][bgd]amix=inputs=2:duration=first:dropout_transition=0${lufs14 !== false ? ',loudnorm=I=-14:TP=-1.0:LRA=11' : ''}[aout]`);
                  } else {
                    fcC.push(`[${bgmIdxC}:a]volume=${linG}[bg];[0:a][bg]amix=inputs=2:duration=first:dropout_transition=0${lufs14 !== false ? ',loudnorm=I=-14:TP=-1.0:LRA=11' : ''}[aout]`);
                  }
                } else {
                  fcC.push(`[${bgmIdxC}:a]atrim=0:${Math.max(1, info.duration || 10).toFixed(2)},volume=${linG}${lufs14 !== false ? ',loudnorm=I=-14:TP=-1.0:LRA=11' : ''}[aout]`);
                }
                aMapC = '[aout]';
              }
              if (fcC.length) argsC.push('-filter_complex', fcC.join(';'));
              argsC.push('-map', vMapC, ...(aMapC ? ['-map', aMapC] : []));
              if (vMapC !== '0:v:0') argsC.push('-r', '30', '-c:v', 'h264_videotoolbox', '-b:v', '8M', '-pix_fmt', 'yuv420p');
              else argsC.push('-c:v', 'copy');
              if (aMapC) argsC.push('-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2');
              argsC.push(coreVid);
              let rw = spawnSync('ffmpeg', argsC, { timeout: 180000 });
              if (rw.status !== 0 && argsC.includes('h264_videotoolbox')) rw = spawnSync('ffmpeg', argsC.map(x => x === 'h264_videotoolbox' ? 'libx264' : x), { timeout: 180000 });
              if (rw.status === 0 && !useBi && !useBo) copyFileSync(coreVid, absFinal);
            }
            if (useBi || useBo) {
              res.write('Joining Telkom CorpU Bumpers + SOGTM Dynamic Brand Transitions...\n');
              const joined = join(tmp, 'joined.mp4');
              joinBumpersWithSogtmStingers(coreVid, joined, useBi, useBo);
              if (existsSync(joined)) copyFileSync(joined, absFinal);
            }
          } finally { rmSync(tmp, { recursive: true, force: true }); }
        }
        res.end(`DONE ${rel} ${Math.round((Date.now() - started) / 1000)}\n`);
      } catch (e) {
        if (signal.aborted) { console.log('\nExport cancelled'); res.end('CANCELLED\n'); }
        else { console.error(e); res.end(`ERROR ${e.message.split('\n')[0]}\n`); }
      }
      exporting = false;
      return;
    }

    if (sub === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store, no-cache, must-revalidate' });
      const file = version(url.searchParams.get('v'));
      const verLabel = all.find(x => x.file === file)?.label || label(file);
      const uTitle = resolveUnitMeta(root, p.virtual ? null : p.file, loadPortfolioState(workspace)).title || canonicalUnitKey(root);
      const fill = { name: uTitle, project: file, version: verLabel, slug: m[1], bootId: BOOT_ID };
      return res.end(readFileSync(new URL('./editor.html', import.meta.url), 'utf8').replace(/\{\{(\w+)\}\}/g, (allMatch, k) => fill[k] ?? allMatch));
    }
    const asset = join(root, sub);
    if (!asset.startsWith(root + sep) || !existsSync(asset) || statSync(asset).isDirectory()) return res.writeHead(404).end();
    sendFile(req, res, asset);
  });

  const handOver = async at => {
    const r = await fetch(`http://127.0.0.1:${at}/__sogtm/editor`, { signal: AbortSignal.timeout(1500) }).then(r => r.json()).catch(() => null);
    if ((r?.sogtmStudio !== 'editor' && r?.sogtmFrame !== 'editor')
      || (r?.brand && r.brand !== 'SOGTM Studio Development')
      || (r?.workspace && !String(r.workspace).startsWith(homedir()))) return null;
    if (!opened) return `http://127.0.0.1:${at}`;
    const p = projects.get(opened);
    const o = await fetch(`http://127.0.0.1:${at}/open`, { method: 'POST', body: JSON.stringify({ file: p.virtual ? p.root : p.file }) });
    if (!o.ok) throw new Error(await o.text());
    return `http://127.0.0.1:${at}${(await o.json()).url}`;
  };
  return new Promise((ok, no) => {
    server.on('error', async e => {
      if (e.code !== 'EADDRINUSE' || port > 4190) return no(e);
      try {
        const there = await handOver(port);
        if (there) { console.log(`SOGTM Studio Development: ${there}  (in running viewer)`); return ok('joined'); }
      } catch (err) { return no(err); }
      server.listen(++port, '127.0.0.1');
    });
    server.on('listening', () => {
      try {
        mkdirSync(join(homedir(), '.sogtm-studio'), { recursive: true });
        writeFileSync(join(homedir(), '.sogtm-studio', 'server.json'), JSON.stringify({
          port, pid: process.pid, home: homedir(), workspace, updatedAt: new Date().toISOString()
        }, null, 2));
      } catch {}
      const n = list().length;
      const p = opened ? projects.get(opened) : null;
      console.log(`SOGTM Studio Development: http://127.0.0.1:${port}${opened ? `/p/${opened}/  (${p.virtual ? p.root : p.file})` : ''}`);
      console.log(`  ${n} Learning Unit${n === 1 ? '' : 's'} discovered in workspace: ${workspace}`);
    });
    server.listen(port, '127.0.0.1');
  });
}
