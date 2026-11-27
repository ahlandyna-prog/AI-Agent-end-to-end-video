/**
 * SOGTM Forensic Telemetry, <1ms RAM Cache, SQLite+FTS5 Memory CRUD, Transparent 3-Metric Cost Engine,
 * Non-Spam Smart Notifications, Real @routellm PreInvocation Bridge & Studio :4173 Handoff Bus.
 * 100% Pure Node.js Built-ins (node:fs, node:net, node:path, node:sqlite, node:child_process) — Zero Extra NPM.
 */
import { spawn } from 'node:child_process';
import {
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  readSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import net from 'node:net';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const HOME = homedir();

function resolveSogtmWorkspace() {
  const candidates = [
    process.env.SOGTM_WORKSPACE,
    join(HOME, 'Downloads', 'Programatic Video - SOGTM'),
    join(HOME, 'SOGTM_Video_Studio_Workspace'),
    process.cwd(),
  ].filter(Boolean);
  for (const c of candidates) {
    try {
      if (existsSync(join(c, 'AGENTS.md')) || existsSync(join(c, '.agents'))) return c;
    } catch {}
  }
  return candidates[0] || process.cwd();
}

export const WS = resolveSogtmWorkspace();
const GEMINI_DIR = join(HOME, '.gemini', 'antigravity');
const BRAIN_DIR = join(GEMINI_DIR, 'brain');
const SUMMARIES_DB = join(GEMINI_DIR, 'conversation_summaries.db');
const OFFICE_DATA_DIR = join(GEMINI_DIR, 'plugin_data', 'sogtm-agent-office');
const SESSIONS_DIR = join(OFFICE_DATA_DIR, 'sessions');
const CONFIG_PATH = join(OFFICE_DATA_DIR, 'config.json');
const ROUTER_STATE_PATH = join(GEMINI_DIR, 'plugin_data', 'route-llm', 'state.json');
const WS_ROUTER_MIRROR = join(WS, '.agents', 'memory', 'router_state.json');
const MEMORY_DIR = join(WS, '.agents', 'memory');
const MEMORY_MD_PATH = join(MEMORY_DIR, 'MEMORY.md');
const PROFILE_MD_PATH = join(MEMORY_DIR, 'USER_PROFILE.md');
const OFFICE_MEM_DB_PATH = join(MEMORY_DIR, 'office_memories.db');
const CREW_BUS_PATH = join(MEMORY_DIR, 'crew_handoff_bus.json');
const PORTFOLIO_FILE = join(HOME, '.sogtm-studio', 'ld-portfolio.json');
const STUDIO_MEDIA_DIR = join(HOME, '.sogtm-studio', 'studio-media');
const STUDIO_SELECTIONS_DIR = join(HOME, '.sogtm-studio', 'selections');
const UI_BUNDLE_PATH = join(__dirname, 'index.html');
const STUDIO_CLI = process.platform === 'win32'
  ? join(HOME, '.local', 'bin', 'sogtm-studio.cmd')
  : join(HOME, '.local', 'bin', 'sogtm-studio');
export const BRAIN_FULL_HTML = join(WS, 'Otak_Agent_SOGTM_Obsidian_Graph.html');

const UUID_RE = /^[0-9a-f-]{8,}$/i;
const SLUG_RE = /^[A-Za-z0-9_-]{1,80}$/;

const TIER_PRICING = {
  pro_std:       { in: 1.25, cached: 0.125, out: 10.00 },
  pro_long:      { in: 2.50, cached: 0.250, out: 15.00 },
  claude_opus:   { in: 5.00, cached: 0.500, out: 25.00 },
  claude_sonnet: { in: 3.00, cached: 0.300, out: 15.00 },
  gpt_oss:       { in: 0.15, cached: 0.040, out: 0.60 },
  flash:         { in: 0.30, cached: 0.030, out: 2.50 },
  flash_lite:    { in: 0.10, cached: 0.010, out: 0.40 },
};

// Official Telkom CorpU / SoGTM Brand-Aligned 8 Studio Crew Roles
export const STUDIO_CREW_META = [
  { id: 'orchestrator', name: 'Executive Producer',           badgeTheme: 'leader', color: '#15254E', fullRole: 'Executive Producer · /sogtm-orchestrator-learning-video' },
  { id: 'intake',       name: 'Scriptwriter & VO Director',   badgeTheme: 'teal',   color: '#057A7C', fullRole: 'Scriptwriter & VO Director (Intake, Naskah & Transkrip)' },
  { id: 'storyboard',   name: 'Storyboard & Art Director',    badgeTheme: 'amber',  color: '#D97706', fullRole: 'Storyboard & Art Director (Visual Concept & Metafora)' },
  { id: 'talkinghead',  name: 'Presenter & Stage Director',   badgeTheme: 'sky',    color: '#0284C7', fullRole: 'Presenter & Stage Director (Talking Head & Rack Focus)' },
  { id: 'animator',     name: 'Lead 2D/3D Motion Animator',   badgeTheme: 'green',  color: '#16A34A', fullRole: 'Lead 2D/3D Motion Animator (Scene Code, camNull & WebCodecs)' },
  { id: 'sound',        name: 'Audio & Sound Engineer',       badgeTheme: 'cyan',   color: '#2796A3', fullRole: 'Audio & Sound Engineer (Woven SFX, Auto-Ducking -14 LUFS)' },
  { id: 'caption',      name: 'Typography & NLE Editor',      badgeTheme: 'purple', color: '#1F2855', fullRole: 'Typography & NLE Editor (Kinetic v3.3, CapCut #057A7C & Bumper)' },
  { id: 'qc',           name: 'QA & Forensics Auditor',       badgeTheme: 'rose',   color: '#E11D48', fullRole: 'QA & Forensics Auditor (Zero-Overlap, Safe Margin 10% & QC)' },
];

const STATION_META = {
  lounge:    { id: 'lounge',    label: 'Standby · Lounge SoGTM', icon: '☕' },
  desk:      { id: 'desk',      label: 'Merancang & Orkestrasi', icon: '🎬' },
  brain:     { id: 'brain',     label: 'Membaca Vault & Skill',  icon: '◈' },
  code:      { id: 'code',      label: 'Menulis Scene & Sistem', icon: '✏️' },
  server:    { id: 'server',    label: 'Terminal & Render GPU',  icon: '⚡' },
  subagents: { id: 'subagents', label: 'Koordinasi Tim Studio',  icon: '🤖' },
};

const TOOL_STATION = {
  read_file: 'brain', search_web: 'brain', search_marketplace: 'brain', list_resources: 'brain', read_resource: 'brain',
  write_file: 'code', edit_file: 'code',
  run_command: 'server', manage_task: 'server',
  invoke_subagent: 'subagents', send_message: 'subagents', swarm: 'subagents',
};

// ── High-Speed <1ms RAM Caches (mtimeMs + size + 16KB readSync header) ──────
const header16kBuf = Buffer.allocUnsafe(16384);
const headerPromptCache = new Map(); // path -> { mtimeMs, size, hasUserInput }
const transcriptCache = new Map();
const rollupCache = new Map();
let dbSummaryCache = { ts: 0, mtimeMs: 0, size: 0, byId: new Map(), childrenOf: new Map() };
let latestConvCache = { ts: 0, dirMtime: 0, convId: '' };
let unitsCache = { ts: 0, units: [] };
let aggCache = { ts: 0, key: '', data: null };
let handoffCache = { ts: 0, slug: '', data: null };
let secondBrainCache = { sig: '', data: null };
let port4173Cache = { ts: 0, online: false, inflight: false };
let configCache = { mtimeMs: -1, val: { usdToIdr: 16300, monthlyPlanUsd: 19.99 } };
let routerCache = { mtimeMs: -1, enabled: true };
let memMutationSeq = 1;
let hotStateCache = { ts: 0, key: '', payload: null };

function fastStat(p) {
  try { return statSync(p); } catch { return null; }
}

function getUiBuildMtime() {
  const st = fastStat(UI_BUNDLE_PATH);
  return st ? Math.round(st.mtimeMs) : 0;
}

function safeReadJson(path, fallback = null) {
  try { return JSON.parse(readFileSync(path, 'utf-8')); } catch { return fallback; }
}

function safeWriteJson(path, obj) {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, JSON.stringify(obj, null, 2) + '\n', 'utf-8');
    return true;
  } catch { return false; }
}

function stripOuterQuotes(v) {
  if (typeof v !== 'string') return '';
  const s = v.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    try { const p = JSON.parse(s); if (typeof p === 'string') return p; } catch {}
    return s.slice(1, -1);
  }
  return s;
}

/**
 * Ultra-fast 16 KB header check via fs.readSync (never loads multi-MB transcripts just to verify USER_INPUT!)
 */
function hasUserInputHeaderFast(tPath, st) {
  const prev = headerPromptCache.get(tPath);
  if (prev && prev.mtimeMs === st.mtimeMs && prev.size === st.size) return prev.hasUserInput;
  let hasUserInput = false;
  let fd = -1;
  try {
    fd = openSync(tPath, 'r');
    const bytesRead = readSync(fd, header16kBuf, 0, 16384, 0);
    if (bytesRead > 0) {
      const headStr = header16kBuf.subarray(0, bytesRead).toString('utf-8');
      hasUserInput = headStr.includes('"USER_INPUT"');
      if (!hasUserInput && st.size > 16384) {
        // Check second 16 KB chunk if system header was long
        const b2 = readSync(fd, header16kBuf, 0, 16384, 16384);
        if (b2 > 0) hasUserInput = header16kBuf.subarray(0, b2).toString('utf-8').includes('"USER_INPUT"');
      }
    }
  } catch {} finally {
    if (fd >= 0) { try { closeSync(fd); } catch {} }
  }
  headerPromptCache.set(tPath, { mtimeMs: st.mtimeMs, size: st.size, hasUserInput });
  return hasUserInput;
}

export function checkPortOpen(port = 4173, timeoutMs = 110) {
  return new Promise((res) => {
    const sock = net.connect({ port, host: '127.0.0.1' });
    let settled = false;
    const finish = (ok) => { if (settled) return; settled = true; try { sock.destroy(); } catch {} res(ok); };
    sock.setTimeout(timeoutMs);
    sock.on('connect', () => finish(true));
    sock.on('timeout', () => finish(false));
    sock.on('error', () => finish(false));
  });
}

async function getPort4173Cached() {
  const now = Date.now();
  if (port4173Cache.ts > 0 && now - port4173Cache.ts < 2200) {
    return port4173Cache.online;
  }
  if (port4173Cache.ts > 0 && !port4173Cache.inflight) {
    port4173Cache.inflight = true;
    checkPortOpen(4173, 100).then((ok) => {
      port4173Cache = { ts: Date.now(), online: ok, inflight: false };
    }).catch(() => { port4173Cache.inflight = false; });
    return port4173Cache.online;
  }
  const online = await checkPortOpen(4173, 110);
  port4173Cache = { ts: Date.now(), online, inflight: false };
  return online;
}

export function readConfig() {
  const st = fastStat(CONFIG_PATH);
  const mtimeMs = st ? st.mtimeMs : 0;
  if (mtimeMs === configCache.mtimeMs) return configCache.val;
  const raw = safeReadJson(CONFIG_PATH, {});
  const usdToIdr = Math.max(1000, Math.min(100000, Number(raw?.usdToIdr) || 16300));
  const monthlyPlanUsd = Math.max(0, Math.min(2000, Number(raw?.monthlyPlanUsd ?? 19.99)));
  const val = { usdToIdr, monthlyPlanUsd: +monthlyPlanUsd.toFixed(2) };
  configCache = { mtimeMs, val };
  return val;
}

export function setOfficeConfig(patch = {}) {
  const cur = readConfig();
  const next = { ...cur };
  if (patch.usdToIdr !== undefined) {
    const num = Number(patch.usdToIdr);
    if (Number.isFinite(num) && num >= 1000 && num <= 100000) next.usdToIdr = Math.round(num);
  }
  if (patch.monthlyPlanUsd !== undefined) {
    const mp = Number(patch.monthlyPlanUsd);
    if (Number.isFinite(mp) && mp >= 0 && mp <= 2000) next.monthlyPlanUsd = +mp.toFixed(2);
  }
  const ok = safeWriteJson(CONFIG_PATH, next);
  configCache = { mtimeMs: -1, val: next };
  aggCache.ts = 0;
  hotStateCache.ts = 0;
  return { ok, ...next };
}

export function readRouterState() {
  const st = fastStat(ROUTER_STATE_PATH);
  const mtimeMs = st ? st.mtimeMs : 0;
  if (mtimeMs === routerCache.mtimeMs) return { enabled: routerCache.enabled };
  const raw = safeReadJson(ROUTER_STATE_PATH, { enabled: true });
  const enabled = raw?.enabled !== false;
  routerCache = { mtimeMs, enabled };
  return { enabled };
}

export function toggleRouter(enabled) {
  const next = enabled === true || enabled === 1 || String(enabled).toLowerCase() === 'true' || String(enabled).toLowerCase() === '1';
  const payload = { enabled: next, updatedAt: new Date().toISOString() };
  const ok = safeWriteJson(ROUTER_STATE_PATH, payload);
  safeWriteJson(WS_ROUTER_MIRROR, payload);
  routerCache = { mtimeMs: -1, enabled: next };
  hotStateCache.ts = 0;
  return { ok, enabled: next, hookPath: ROUTER_STATE_PATH };
}

export async function openExternalTarget(kind = 'studio', slug = '') {
  if (kind === 'brain') {
    if (!existsSync(BRAIN_FULL_HTML)) return { ok: false, error: 'Brain HTML not found' };
    spawn('open', [BRAIN_FULL_HTML], { detached: true, stdio: 'ignore' }).unref();
    return { ok: true, target: BRAIN_FULL_HTML };
  }
  const cleanSlug = SLUG_RE.test(String(slug || '')) ? String(slug) : '';
  const normSlug = cleanSlug ? cleanSlug.toLowerCase().replace(/[^a-z0-9._-]+/g, '-') : '';
  const isUp = await checkPortOpen(4173);
  port4173Cache = { ts: Date.now(), online: isUp, inflight: false };
  if (isUp) {
    const targetUrl = normSlug ? `http://127.0.0.1:4173/p/${normSlug}/` : 'http://127.0.0.1:4173/';
    if (kind !== 'studio-ensure') spawn('open', [targetUrl], { detached: true, stdio: 'ignore' }).unref();
    return { ok: true, online: true, target: targetUrl, startedServer: false };
  }
  if (existsSync(STUDIO_CLI)) {
    const candidate = cleanSlug && existsSync(join(WS, cleanSlug)) ? join(WS, cleanSlug) : join(WS, 'SOGTM_Studio_Development/sogtm-demo');
    spawn(STUDIO_CLI, ['edit', candidate], { cwd: WS, detached: true, stdio: 'ignore' }).unref();
    return { ok: true, online: false, target: `Launching :4173 (${normSlug || 'sogtm-demo'})`, startedServer: true };
  }
  return { ok: false, error: 'SOGTM Studio CLI not found' };
}

// ── SQLite + FTS5 Memory CRUD Manager (Modul 2.3 — Zero-NPM, Protected Core Rules) ──
let memDb = null;
let lastSyncedMemMdMtime = -1;

const PROTECTED_RULE_IDS = new Set([
  'core', 'subagents', 'trainer', 'adaptive_memory',
  'moc_video', 'moc_motion', 'moc_audio', 'moc_story', 'moc_3d', 'moc_ops',
  'rule_agents', 'rule_anim', 'n11', 'n12', 'n13', 'n14', 'n15', 'n16',
  'n17', 'n18', 'n19', 'n20', 'n21', 'n22', 'n23', 'n24', 'n25', 'n26', 'n27', 'n28',
]);

function parseMemoryMarkdown() {
  const entries = [];
  try {
    if (!existsSync(MEMORY_MD_PATH)) return entries;
    const memRaw = readFileSync(MEMORY_MD_PATH, 'utf-8');
    for (const blk of memRaw.split(/^###\s+/m).slice(1)) {
      const idx = blk.indexOf('\n');
      const heading = (idx >= 0 ? blk.slice(0, idx) : blk).trim();
      const body = idx >= 0 ? blk.slice(idx + 1) : '';
      const idMatch = heading.match(/^\[(MEM-\d+)\]\s*(.+)$/);
      const id = idMatch ? idMatch[1] : `MEM-${String(entries.length + 1).padStart(3, '0')}`;
      const numMatch = id.match(/(\d+)/);
      entries.push({
        id,
        title: (idMatch ? idMatch[2] : heading).trim(),
        category: (body.match(/\*\*Category\*\*:\s*`?([^`\n]+)`?/i)?.[1] || 'general').trim(),
        updated: (body.match(/\*\*Updated\*\*:\s*`?([^`\n]+)`?/i)?.[1] || new Date().toISOString().slice(0, 10)).trim(),
        summary: (body.match(/\*\*Summary\*\*:\s*([^\n]+)/i)?.[1] || '').trim(),
        sortNum: numMatch ? Number(numMatch[1]) : entries.length + 1,
      });
    }
  } catch {}
  return entries;
}

function writeMemoriesBackToMarkdown(rows) {
  try {
    mkdirSync(MEMORY_DIR, { recursive: true });
    let header = '# Long-Term Memory — SOGTM Autonomous Video Studio\n\n> Auto-maintained by `sogtm_brain.py` & SOGTM Agent Office SQLite FTS5 Memory Manager.\n\n';
    if (existsSync(MEMORY_MD_PATH)) {
      const cur = readFileSync(MEMORY_MD_PATH, 'utf-8');
      const firstIdx = cur.search(/^###\s+/m);
      if (firstIdx > 0) header = cur.slice(0, firstIdx);
    }
    const sorted = [...rows].sort((a, b) => (a.sort_num || a.sortNum || 0) - (b.sort_num || b.sortNum || 0));
    const body = sorted.map((m) => (
      `### [${m.id}] ${m.title}\n` +
      `- **Category**: \`${m.category || 'general'}\`\n` +
      `- **Updated**: \`${m.updated || new Date().toISOString().slice(0, 10)}\`\n` +
      `- **Summary**: ${m.summary || ''}\n`
    )).join('\n');
    writeFileSync(MEMORY_MD_PATH, header.trimEnd() + '\n\n' + body, 'utf-8');
    const st = fastStat(MEMORY_MD_PATH);
    lastSyncedMemMdMtime = st ? st.mtimeMs : Date.now();
  } catch {}
}

function ensureMemorySqliteSynced() {
  mkdirSync(MEMORY_DIR, { recursive: true });
  if (!memDb) {
    memDb = new DatabaseSync(OFFICE_MEM_DB_PATH);
    memDb.exec(`
      CREATE TABLE IF NOT EXISTS dynamic_memories (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        summary TEXT NOT NULL,
        updated TEXT NOT NULL,
        sort_num INTEGER NOT NULL
      );
      CREATE VIRTUAL TABLE IF NOT EXISTS dynamic_memories_fts USING fts5(id, title, category, summary);
    `);
  }
  const mdStat = fastStat(MEMORY_MD_PATH);
  const mdMtime = mdStat ? mdStat.mtimeMs : 0;
  if (mdMtime !== lastSyncedMemMdMtime) {
    const mdEntries = parseMemoryMarkdown();
    if (mdEntries.length > 0) {
      memDb.exec('BEGIN');
      try {
        memDb.exec('DELETE FROM dynamic_memories; DELETE FROM dynamic_memories_fts;');
        const ins = memDb.prepare('INSERT INTO dynamic_memories (id, title, category, summary, updated, sort_num) VALUES (?, ?, ?, ?, ?, ?)');
        const insFts = memDb.prepare('INSERT INTO dynamic_memories_fts (id, title, category, summary) VALUES (?, ?, ?, ?)');
        for (const m of mdEntries) {
          ins.run(m.id, m.title, m.category, m.summary, m.updated, m.sortNum);
          insFts.run(m.id, m.title, m.category, m.summary);
        }
        memDb.exec('COMMIT');
      } catch {
        try { memDb.exec('ROLLBACK'); } catch {}
      }
    }
    lastSyncedMemMdMtime = mdMtime;
  }
  return memDb;
}

function listAllDynamicMemories() {
  try {
    const db = ensureMemorySqliteSynced();
    return db.prepare('SELECT id, title, category, summary, updated, sort_num FROM dynamic_memories ORDER BY sort_num DESC').all();
  } catch {
    return parseMemoryMarkdown().reverse();
  }
}

export function crudMemory(payload = {}) {
  const action = String(payload.action || 'list').toLowerCase().trim();
  const db = ensureMemorySqliteSynced();

  if (action === 'search') {
    const q = String(payload.query || '').trim();
    if (!q) return { ok: true, items: listAllDynamicMemories() };
    const tokens = q.replace(/[^\p{L}\p{N}_-]+/gu, ' ').trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return { ok: true, items: listAllDynamicMemories() };
    const ftsQuery = tokens.map((t) => `"${t.replace(/"/g, '')}"*`).join(' AND ');
    try {
      const hits = db.prepare(`
        SELECT m.id, m.title, m.category, m.summary, m.updated, m.sort_num
        FROM dynamic_memories_fts f
        JOIN dynamic_memories m ON m.id = f.id
        WHERE dynamic_memories_fts MATCH ?
        ORDER BY rank
      `).all(ftsQuery);
      return { ok: true, items: hits };
    } catch {
      const low = q.toLowerCase();
      return {
        ok: true,
        items: listAllDynamicMemories().filter((m) => `${m.id} ${m.title} ${m.category} ${m.summary}`.toLowerCase().includes(low)),
      };
    }
  }

  if (action === 'list') {
    return { ok: true, items: listAllDynamicMemories() };
  }

  const rawId = String(payload.id || '').trim();
  if ((action === 'edit' || action === 'delete') && (!rawId.startsWith('MEM-') || PROTECTED_RULE_IDS.has(rawId))) {
    return {
      ok: false,
      readOnly: true,
      error: '🔒 Aturan Sistem (AGENTS.md / SKILL.md) bersifat Read-Only dan dilindungi dari penghapusan.',
    };
  }

  if (action === 'add') {
    const title = String(payload.title || '').trim().slice(0, 140);
    const category = String(payload.category || 'general').trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '-') || 'general';
    const summary = String(payload.summary || '').trim().slice(0, 900);
    if (!title || !summary) return { ok: false, error: 'Judul dan isi ringkasan memori wajib diisi.' };
    const maxRow = db.prepare('SELECT COALESCE(MAX(sort_num), 0) AS mx FROM dynamic_memories').get();
    const nextNum = (Number(maxRow?.mx) || 0) + 1;
    const id = `MEM-${String(nextNum).padStart(3, '0')}`;
    const updated = new Date().toISOString().slice(0, 10);
    db.prepare('INSERT INTO dynamic_memories (id, title, category, summary, updated, sort_num) VALUES (?, ?, ?, ?, ?, ?)')
      .run(id, title, category, summary, updated, nextNum);
    db.prepare('INSERT INTO dynamic_memories_fts (id, title, category, summary) VALUES (?, ?, ?, ?)')
      .run(id, title, category, summary);
    const all = db.prepare('SELECT id, title, category, summary, updated, sort_num FROM dynamic_memories ORDER BY sort_num ASC').all();
    writeMemoriesBackToMarkdown(all);
    memMutationSeq += 1;
    secondBrainCache.sig = '';
    hotStateCache.ts = 0;
    return { ok: true, action: 'add', item: { id, title, category, summary, updated }, items: all.slice().reverse() };
  }

  if (action === 'edit') {
    const existing = db.prepare('SELECT * FROM dynamic_memories WHERE id = ?').get(rawId);
    if (!existing) return { ok: false, error: `Memori ${rawId} tidak ditemukan.` };
    const title = String(payload.title ?? existing.title).trim().slice(0, 140);
    const category = String(payload.category ?? existing.category).trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '-') || existing.category;
    const summary = String(payload.summary ?? existing.summary).trim().slice(0, 900);
    if (!title || !summary) return { ok: false, error: 'Judul dan ringkasan tidak boleh kosong.' };
    const updated = new Date().toISOString().slice(0, 10);
    db.prepare('UPDATE dynamic_memories SET title = ?, category = ?, summary = ?, updated = ? WHERE id = ?')
      .run(title, category, summary, updated, rawId);
    db.prepare('DELETE FROM dynamic_memories_fts WHERE id = ?').run(rawId);
    db.prepare('INSERT INTO dynamic_memories_fts (id, title, category, summary) VALUES (?, ?, ?, ?)')
      .run(rawId, title, category, summary);
    const all = db.prepare('SELECT id, title, category, summary, updated, sort_num FROM dynamic_memories ORDER BY sort_num ASC').all();
    writeMemoriesBackToMarkdown(all);
    memMutationSeq += 1;
    secondBrainCache.sig = '';
    hotStateCache.ts = 0;
    return { ok: true, action: 'edit', item: { id: rawId, title, category, summary, updated }, items: all.slice().reverse() };
  }

  if (action === 'delete') {
    const existing = db.prepare('SELECT * FROM dynamic_memories WHERE id = ?').get(rawId);
    if (!existing) return { ok: false, error: `Memori ${rawId} tidak ditemukan.` };
    db.prepare('DELETE FROM dynamic_memories WHERE id = ?').run(rawId);
    db.prepare('DELETE FROM dynamic_memories_fts WHERE id = ?').run(rawId);
    const all = db.prepare('SELECT id, title, category, summary, updated, sort_num FROM dynamic_memories ORDER BY sort_num ASC').all();
    writeMemoriesBackToMarkdown(all);
    memMutationSeq += 1;
    secondBrainCache.sig = '';
    hotStateCache.ts = 0;
    return { ok: true, action: 'delete', deletedId: rawId, items: all.slice().reverse() };
  }

  return { ok: false, error: `Unknown memory action: ${action}` };
}

function readConversationSummaries() {
  const now = Date.now();
  const st = fastStat(SUMMARIES_DB);
  const mtimeMs = st ? st.mtimeMs : 0;
  const size = st ? st.size : 0;
  if (dbSummaryCache.byId.size > 0 && ((mtimeMs === dbSummaryCache.mtimeMs && size === dbSummaryCache.size) || now - dbSummaryCache.ts < 8000)) {
    return dbSummaryCache;
  }
  const byId = new Map();
  const childrenOf = new Map();
  if (st) {
    let db = null;
    try {
      db = new DatabaseSync(SUMMARIES_DB, { readOnly: true });
      const rows = db.prepare(`
        SELECT conversation_id, title, agent_name, parent_conversation_id, nesting_depth, workspace_uris, step_count, last_modified_time
        FROM conversation_summaries
      `).all();
      for (const r of rows) {
        byId.set(r.conversation_id, r);
        const pid = r.parent_conversation_id || '';
        if (pid) {
          if (!childrenOf.has(pid)) childrenOf.set(pid, []);
          childrenOf.get(pid).push(r.conversation_id);
        }
      }
    } catch {} finally {
      try { db?.close(); } catch {}
    }
  }
  dbSummaryCache = { ts: now, mtimeMs, size, byId, childrenOf };
  return dbSummaryCache;
}

function inferSlugFromSummaryTitle(title = '') {
  const raw = String(title || '').trim();
  const tcFull = raw.match(/\b(TC\d+_L\d+_KB\d+_LU\d+|CRM_[A-Za-z0-9_-]+|SOGTM_[A-Za-z0-9_-]+|sogtm-demo)\b/i);
  if (tcFull) return tcFull[1];
  const numTitle = raw.match(/\b(\d{3})\s*[-·]\s*Level\s*(\d+)\s*[-·]\s*KB\s*(\d+)\s*[-·]\s*LU\s*(\d+)\b/i);
  if (numTitle) return `TC${numTitle[1]}_L${numTitle[2]}_KB${numTitle[3]}_LU${numTitle[4]}`;
  return '';
}

function humanizeModelName(raw) {
  const s = String(raw || '').trim();
  if (!s || s.toLowerCase() === 'auto') return 'Orchestrator (Carbon)';
  const low = s.toLowerCase();
  if (low.includes('claude-opus-5-5')) return 'Claude Opus 5.5';
  if (low.includes('claude-sonnet-5-5')) return 'Claude Sonnet 5.5';
  if (low.includes('gpt-oss-120b')) return 'GPT-OSS 120B';
  if (low.includes('gemini-pro-orchestrator-argon')) return 'Orchestrator (Argon)';
  if (low.includes('gemini-pro-orchestrator-neon')) return 'Orchestrator (Neon)';
  if (low.includes('gemini-pro-orchestrator')) return 'Orchestrator (Carbon)';
  if (low.includes('flash-worker') || low.includes('flash_worker')) return 'Flash Worker (Execution)';
  if (low.includes('flash_lite') || low.includes('flash-lite') || low === 'lite') return 'Gemini Flash Lite';
  if (low.includes('3.8-flash') || low.includes('3-8-flash')) return 'Gemini 3.8 Flash';
  if (low.includes('hydrogen')) return 'Gemini 4 Hydrogen';
  if (low.includes('flash')) return 'Gemini Flash';
  if (low.includes('carbon')) return 'Gemini 4 Carbon';
  if (low.includes('argon')) return 'Gemini 4 Argon';
  if (low.includes('neon')) return 'Gemini 4 Neon';
  if (low.includes('pro')) return 'Gemini Pro';
  return s.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function routeBucketOf(raw) {
  const low = String(raw || '').toLowerCase();
  if (low.includes('claude') || low.includes('sonnet') || low.includes('opus') || low.includes('gpt-oss')) return 'claude_gpt';
  if (low.includes('flash_lite') || low.includes('flash-lite') || low === 'lite') return 'flash_lite';
  if (low.includes('flash') || low.includes('hydrogen')) return 'flash';
  return 'pro';
}

function stepCostUsdForensic(newInTok, cachedInTok, outTok, rawModel) {
  const low = String(rawModel || '').toLowerCase();
  const ctxTotal = newInTok + cachedInTok;
  let rates = ctxTotal > 200_000 ? TIER_PRICING.pro_long : TIER_PRICING.pro_std;
  if (low.includes('opus')) rates = TIER_PRICING.claude_opus;
  else if (low.includes('sonnet')) rates = TIER_PRICING.claude_sonnet;
  else if (low.includes('gpt-oss')) rates = TIER_PRICING.gpt_oss;
  else if (low.includes('flash_lite') || low.includes('flash-lite') || low === 'lite') rates = TIER_PRICING.flash_lite;
  else if (low.includes('flash') || low.includes('hydrogen')) rates = TIER_PRICING.flash;

  const proRates = ctxTotal > 200_000 ? TIER_PRICING.pro_long : TIER_PRICING.pro_std;
  const actual = (newInTok * rates.in + cachedInTok * rates.cached + outTok * rates.out) / 1_000_000;
  const proBaseline = (newInTok * proRates.in + cachedInTok * proRates.cached + outTok * proRates.out) / 1_000_000;
  return { actual, proBaseline };
}

function cleanUserPrompt(rawContent) {
  let text = String(rawContent || '');
  const m = text.match(/<USER_REQUEST>\s*([\s\S]*?)\s*<\/USER_REQUEST>/i);
  if (m) text = m[1];
  text = text.replace(/<ADDITIONAL_METADATA>[\s\S]*?<\/ADDITIONAL_METADATA>/gi, '');
  text = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return text;
}

function classifyRun(prompt) {
  if (/revisi|perbaiki|ubah|fix|ganti|edit/i.test(prompt)) return { category: 'revision', badge: '✏️ Revisi' };
  if (/video|render|storyboard|mp4|animasi|scene|talking head|\bvo\b|sound|caption|sogtm-orchestrator|backsound|template|sfx/i.test(prompt)) {
    return { category: 'video', badge: '🎬 Pembuatan Video' };
  }
  return { category: 'chat', badge: '💬 Diskusi & Sistem' };
}

function detectSpecialistFromBlob(blob, fallbackId = 'orchestrator') {
  const s = String(blob || '').toLowerCase();
  if (/vo_|\.wav|whisper|tts|intake|video-script|scriptforge/.test(s)) return 'intake';
  if (/storyboard|master_blocks|shotcraft|precedent|b\d\d\.jpg/.test(s)) return 'storyboard';
  if (/talking[-_ ]?head|cleanth|withthtext|tahap1_sync/.test(s)) return 'talkinghead';
  if (/sound|sfx|woven_sfx|katalog_sfx|lufs|ebur128|duck|backsound|foley|audio_master|music\.py|studio-fx/.test(s)) return 'sound';
  if (/caption|subtitle|capcut|kinetic|t63_|kt\d\d|\.ass|\.srt|video_final|mux|concat/.test(s)) return 'caption';
  if (/forensics|\bqc\b|look\.py|playwright|selftest|lint|review-konten/.test(s)) return 'qc';
  if (/scenes_|hyperframes|remotion|gsap|kokbisa|three|gl3d|broll|renderat|editor\.|sogtm-agent-office|ruang|brain/.test(s)) return 'animator';
  return fallbackId;
}

function summarizeToolAction(tc) {
  const name = tc?.name || 'tool';
  const args = tc?.args || {};
  const path = stripOuterQuotes(args.Path || args.path || '');
  const file = path ? path.split('/').filter(Boolean).pop() : '';
  const cmd = stripOuterQuotes(args.toolSummary || args.CommandLine || '');
  const role = stripOuterQuotes(args.Role || args.TypeName || args.name || '');
  const query = stripOuterQuotes(args.query || '');
  switch (name) {
    case 'read_file': return file ? `Baca ${file}` : 'Baca referensi';
    case 'write_file': return file ? `Tulis ${file}` : 'Tulis file baru';
    case 'edit_file': return file ? `Edit ${file}` : 'Edit file';
    case 'run_command': return cmd ? cmd.slice(0, 46) : 'Jalankan perintah lokal';
    case 'invoke_subagent': return role ? `Crew: ${role}` : 'Delegasi subagent';
    case 'swarm': {
      const act = stripOuterQuotes(args.action || '');
      return act === 'add' ? `Swarm ${role || 'worker'} (${humanizeModelName(args.model || '')})` : `Swarm: ${act || 'koordinasi'}`;
    }
    case 'send_message': return 'Kirim pesan antar-agent';
    case 'search_web': return query ? `Cari: ${query.slice(0, 34)}` : 'Pencarian web';
    case 'ask_question': return 'Menunggu pilihan konfirmasi pengguna';
    case 'enter_plan_mode': case 'exit_plan_mode': return 'Koordinasi rencana & fase';
    default: return name;
  }
}

function extractBrainTouchesFromToolCalls(toolCalls, touches) {
  for (const tc of toolCalls) {
    const name = tc?.name || '';
    const args = tc?.args || {};
    const path = stripOuterQuotes(args.Path || args.path || '');
    const cmd = stripOuterQuotes(args.CommandLine || '');
    const blob = `${name} ${path} ${cmd} ${JSON.stringify(args)}`.toLowerCase();
    if (name === 'invoke_subagent' || name === 'swarm' || name === 'send_message') { touches.add('subagents'); touches.add('moc_ops'); }
    if (/route[-_]?llm|classify_route|router_state/.test(blob)) { touches.add('moc_ops'); touches.add('n25'); }
    if (/agents\.md/.test(blob)) { touches.add('core'); touches.add('rule_agents'); }
    if (/animator-motion-engine/.test(blob)) { touches.add('moc_motion'); touches.add('rule_anim'); touches.add('n15'); }
    if (/sogtm_brain|recall_fts5|office_memories|memory\.md/.test(blob)) { touches.add('adaptive_memory'); touches.add('n26'); touches.add('n27'); }
    const memHit = blob.match(/\bmem-\d{3}\b/i);
    if (memHit) touches.add(memHit[0].toUpperCase());
    if (/user_profile\.md/.test(blob)) { touches.add('adaptive_memory'); touches.add('n28'); }
    if (/sogtm-studio|sogtm_studio|sogtm-agent-office|sidecar/.test(blob)) { touches.add('moc_video'); touches.add('n12'); }
    if (/sogtm-orchestrator/.test(blob)) { touches.add('moc_video'); touches.add('n11'); }
    if (/hyperframes/.test(blob)) { touches.add('moc_video'); touches.add('n13'); }
    if (/remotion/.test(blob)) { touches.add('moc_video'); touches.add('n14'); }
    if (/motionclone|extract_motionclone_dna/.test(blob)) { touches.add('trainer'); touches.add('moc_motion'); }
    if (/shotcraft|playwright/.test(blob)) { touches.add('moc_motion'); touches.add('n16'); }
    if (/mve|forensics/.test(blob)) { touches.add('moc_motion'); touches.add('n17'); }
    if (/sound|sfx|woven|ffmpeg|lufs|vo_|backsound|music\.py/.test(blob)) { touches.add('moc_audio'); touches.add('n18'); }
    if (/capcut|subtitle|caption|kinetic/.test(blob)) { touches.add('moc_audio'); touches.add('n19'); }
    if (/kokbisa/.test(blob)) { touches.add('moc_story'); touches.add('n20'); }
    if (/hpl|tcuc/.test(blob)) { touches.add('moc_story'); touches.add('n21'); }
    if (/artikel|bank-soal/.test(blob)) { touches.add('moc_story'); touches.add('n22'); }
    if (/blender|three\.module|ruang|office3d/.test(blob)) { touches.add('moc_3d'); touches.add('n23'); }
    if (/produksi-3d|flow/.test(blob)) { touches.add('moc_3d'); touches.add('n24'); }
  }
}

function parseSingleTranscript(tPath, sessModelRaw, summaryRow, usdToIdr) {
  const st = fastStat(tPath);
  if (!st) return null;
  const sumTitle = summaryRow?.title || '';
  const cacheKey = `${tPath}|${sessModelRaw}|${sumTitle}|${usdToIdr}`;
  const cached = transcriptCache.get(cacheKey);
  if (cached && cached.mtimeMs === st.mtimeMs && cached.size === st.size) return cached.parsed;

  let raw = '';
  try { raw = readFileSync(tPath, 'utf-8'); } catch { return null; }

  const lines = raw.split('\n');
  let priorContextChars = 0;
  let latestContextTokens = 0;
  let lastStep = null;
  let lastToolCall = null;
  let hasUserPrompt = false;
  let firstPrompt = '';
  let detectedProjectSlug = inferSlugFromSummaryTitle(sumTitle);
  let startTimeMs = 0;
  let inExecutionPhase = false;
  let exactStepsCount = 0;
  let estimatedStepsCount = 0;
  let lastRouteTier = 'STANDARD_EXECUTION';

  let ownNewIn = 0;
  let ownCacheRead = 0;
  let ownOut = 0;
  let ownCostUsd = 0;
  let ownProUsd = 0;

  // Smart notification signals
  let pendingApprovalInfo = null;
  let lastRenderedOutput = null;
  let repeatedCmdSig = '';
  let repeatedCmdCount = 0;
  let maxRepeatedInfo = null;

  const recentActions = [];
  const subagentInvokes = [];
  const routingCounts = { flash_lite: 0, flash: 0, claude_gpt: 0, pro: 0 };
  const brainTouchesCurrentRun = new Set();
  const specialistActivity = {};
  const runs = [];
  let currentRun = null;

  const touchWriteSlug = (txt) => {
    if (detectedProjectSlug) return;
    const m = String(txt || '').match(/\b(TC\d+_[A-Za-z0-9_-]+|CRM_[A-Za-z0-9_-]+|SOGTM_Template_\d+|SOGTM_Kinetic_Text_Pack|sogtm-demo)\b/);
    if (m) detectedProjectSlug = m[1];
  };

  const ensureRun = (ts, promptText) => {
    const cls = classifyRun(promptText);
    const tsMs = ts ? Date.parse(ts) : st.mtimeMs;
    const run = {
      id: `run-${runs.length + 1}`,
      timestamp: ts || new Date(st.mtimeMs).toISOString(),
      tsMs: Number.isFinite(tsMs) ? tsMs : st.mtimeMs,
      category: cls.category,
      badge: cls.badge,
      prompt: promptText.slice(0, 140) || 'Eksekusi Sesi',
      tokensIn: 0,
      tokensCached: 0,
      tokensOut: 0,
      subagentTokens: 0,
      totalTokens: 0,
      actualUsd: 0,
      proBaselineUsd: 0,
      costRpExact: 0,
      costRp: 0,
      savedUsd: 0,
      savedRp: 0,
      subagentCalls: 0,
      childConvsCount: 0,
    };
    runs.push(run);
    currentRun = run;
    brainTouchesCurrentRun.clear();
    pendingApprovalInfo = null;
    repeatedCmdSig = '';
    repeatedCmdCount = 0;
    maxRepeatedInfo = null;
    return run;
  };

  for (const line of lines) {
    if (!line.trim()) continue;
    let step;
    try { step = JSON.parse(line); } catch { continue; }
    lastStep = step;
    const stepType = step.type || '';
    const ts = step.created_at || '';
    const tsMs = ts ? Date.parse(ts) : 0;
    if (!startTimeMs && tsMs) startTimeMs = tsMs;

    const stepContentStr = String(step.content || '');
    const stepThinkingStr = String(step.thinking || '');
    const toolCalls = Array.isArray(step.tool_calls) ? step.tool_calls : [];
    const tcStr = toolCalls.length ? JSON.stringify(toolCalls) : '';
    const deltaChars = Math.max(320, stepContentStr.length + tcStr.length);

    const tierMatch = stepContentStr.match(/\[ROUTE-LLM:\s*ON\s*\|\s*Tier=([A-Z_]+)\]/);
    if (tierMatch) lastRouteTier = tierMatch[1];

    if (stepType === 'USER_INPUT') {
      hasUserPrompt = true;
      inExecutionPhase = false;
      pendingApprovalInfo = null;
      const prompt = cleanUserPrompt(stepContentStr);
      touchWriteSlug(prompt);
      if (prompt) {
        if (!firstPrompt) firstPrompt = prompt;
        ensureRun(ts, prompt);
        recentActions.push({
          kind: 'user',
          icon: '💬',
          tool: 'USER_INPUT',
          label: prompt.slice(0, 68),
          timestamp: ts,
          status: step.status || 'DONE',
        });
      }
      priorContextChars = Math.min(800_000, priorContextChars + deltaChars);
      continue;
    }

    if (stepType === 'PLANNER_RESPONSE') {
      if (!currentRun) ensureRun(ts, 'Eksekusi Sesi');

      const hasExact = typeof step.input_tokens === 'number' && typeof step.output_tokens === 'number';
      if (hasExact) exactStepsCount += 1;
      else estimatedStepsCount += 1;

      const newInTok = hasExact ? Math.max(0, Number(step.input_tokens) || 0) : Math.max(80, Math.round(deltaChars / 4));
      const cachedInTok = hasExact ? Math.max(0, Number(step.cache_read_tokens) || 0) : Math.round(priorContextChars / 4);
      const outTok = hasExact
        ? Math.max(0, Number(step.output_tokens) || 0)
        : Math.max(40, Math.round((stepContentStr.length + stepThinkingStr.length + tcStr.length) / 4));

      if (hasExact) latestContextTokens = newInTok + cachedInTok;

      let rawStepModel = step.model || '';
      if (!rawStepModel) {
        if (toolCalls.some((tc) => tc?.name === 'exit_plan_mode')) rawStepModel = sessModelRaw;
        else if (inExecutionPhase) rawStepModel = 'gemini-flash-worker-agy';
        else rawStepModel = sessModelRaw;
      }
      const bucket = routeBucketOf(rawStepModel);
      const dispModel = humanizeModelName(rawStepModel);
      routingCounts[bucket] = (routingCounts[bucket] || 0) + 1;

      const { actual, proBaseline } = stepCostUsdForensic(newInTok, cachedInTok, outTok, rawStepModel);
      ownNewIn += newInTok;
      ownCacheRead += cachedInTok;
      ownOut += outTok;
      ownCostUsd += actual;
      ownProUsd += proBaseline;

      currentRun.tokensIn += newInTok;
      currentRun.tokensCached += cachedInTok;
      currentRun.tokensOut += outTok;
      currentRun.totalTokens += newInTok + cachedInTok + outTok;
      currentRun.actualUsd += actual;
      currentRun.proBaselineUsd += proBaseline;

      extractBrainTouchesFromToolCalls(toolCalls, brainTouchesCurrentRun);

      for (const tc of toolCalls) {
        lastToolCall = tc;
        const tName = tc?.name || 'tool';
        const args = tc?.args || {};
        const label = summarizeToolAction(tc);
        const pathArg = stripOuterQuotes(args.Path || args.path || '');
        const cmdArg = stripOuterQuotes(args.CommandLine || '');

        // Track repeated identical command/tool loops (>3x)
        const sigNow = `${tName}::${(cmdArg || pathArg).slice(0, 90)}`;
        if (sigNow && (tName === 'run_command' || step.status === 'ERROR') && sigNow === repeatedCmdSig) {
          repeatedCmdCount += 1;
          if (repeatedCmdCount > 3) {
            maxRepeatedInfo = { count: repeatedCmdCount, label, timestamp: ts || new Date(st.mtimeMs).toISOString() };
          }
        } else if (tName === 'run_command' || tName === 'edit_file' || tName === 'write_file') {
          repeatedCmdSig = sigNow;
          repeatedCmdCount = 1;
        }

        // Detect Approval Needed (ask_question or Artifact RequestFeedback: true)
        if (tName === 'ask_question') {
          pendingApprovalInfo = {
            kind: 'question',
            file: 'Menu Pilihan Interaktif Chat',
            timestamp: ts || new Date(st.mtimeMs).toISOString(),
          };
        } else if ((tName === 'write_file' || tName === 'edit_file') && args.ArtifactMetadata?.RequestFeedback === true) {
          const baseF = pathArg.split('/').pop() || 'Dokumen Review';
          pendingApprovalInfo = {
            kind: 'artifact_feedback',
            file: baseF,
            timestamp: ts || new Date(st.mtimeMs).toISOString(),
          };
        }

        // Detect completed video/storyboard output
        if (/Video_Final_.*\.mp4|Showcase_.*\.mp4|CleanTH\.mp4|Storyboard_Master_Sheet\.jpg/i.test(`${pathArg} ${cmdArg}`)) {
          const outMatch = `${pathArg} ${cmdArg}`.match(/([A-Za-z0-9_-]*(?:Video_Final|Showcase|CleanTH|Storyboard_Master_Sheet)[A-Za-z0-9_.-]*\.(?:mp4|jpg))/i);
          if (outMatch) {
            lastRenderedOutput = {
              file: outMatch[1],
              timestamp: ts || new Date(st.mtimeMs).toISOString(),
              stepIdx: step.step_index || runs.length,
            };
          }
        }

        if ((tName === 'write_file' || tName === 'edit_file') && !pathArg.includes('.gemini/') && !pathArg.includes('.agents/')) {
          touchWriteSlug(pathArg);
        }
        const specId = detectSpecialistFromBlob(`${tName} ${pathArg} ${JSON.stringify(args)}`, 'orchestrator');
        const subModel = (args.Model || args.model) ? humanizeModelName(args.Model || args.model) : dispModel;
        specialistActivity[specId] = {
          touches: (specialistActivity[specId]?.touches || 0) + 1,
          lastTask: label,
          lastModel: subModel,
          timestamp: ts,
        };
        recentActions.push({
          kind: 'tool',
          icon: STATION_META[TOOL_STATION[tName] || 'desk']?.icon || '⚙️',
          tool: tName,
          label,
          timestamp: ts,
          status: step.status || 'DONE',
        });

        if (tName === 'exit_plan_mode') inExecutionPhase = true;
        if (tName === 'enter_plan_mode') inExecutionPhase = false;

        if (tName === 'invoke_subagent' || (tName === 'swarm' && /^(add|model)$/i.test(String(args?.action || '')))) {
          const rm = stripOuterQuotes(args.Model || args.model || 'inherit') || 'inherit';
          const hm = rm === 'inherit' ? dispModel : humanizeModelName(rm);
          const role = stripOuterQuotes(args.Role || args.TypeName || args.name || 'Worker');
          subagentInvokes.push({
            role,
            typeName: stripOuterQuotes(args.TypeName || (tName === 'swarm' ? 'swarm' : 'self')),
            model: hm,
            resolvedTier: routeBucketOf(rm === 'inherit' ? rawStepModel : rm),
            timestamp: ts,
            status: step.status || 'DONE',
          });
          currentRun.subagentCalls += 1;
          const subSpec = detectSpecialistFromBlob(`${role} ${args.Prompt || args.brief || ''}`, specId);
          specialistActivity[subSpec] = {
            touches: (specialistActivity[subSpec]?.touches || 0) + 1,
            lastTask: role,
            lastModel: hm,
            timestamp: ts,
          };
        }
      }

      if (!toolCalls.length && stepContentStr.trim()) {
        recentActions.push({
          kind: 'reply',
          icon: '✨',
          tool: 'RESPONSE',
          label: stepContentStr.replace(/\s+/g, ' ').trim().slice(0, 68),
          timestamp: ts,
          status: step.status || 'DONE',
        });
      }
      priorContextChars = Math.min(800_000, priorContextChars + deltaChars);
      continue;
    }

    if (stepContentStr.includes('[plan review due]')) inExecutionPhase = false;
    priorContextChars = Math.min(800_000, priorContextChars + Math.min(deltaChars, 6000));
  }

  const officialTitle = String(sumTitle || '').trim();
  const displayTitle = officialTitle
    ? officialTitle
    : (detectedProjectSlug ? `🎬 ${detectedProjectSlug}` : (firstPrompt.slice(0, 46) || 'Sesi Chat SoGTM'));

  const parsed = {
    mtimeMs: st.mtimeMs,
    size: st.size,
    startTimeMs: startTimeMs || st.mtimeMs,
    hasUserPrompt,
    officialTitle,
    displayTitle,
    firstPrompt: firstPrompt || officialTitle || 'Sesi Chat SoGTM',
    projectSlug: detectedProjectSlug,
    lastStep,
    lastToolCall,
    lastRouteTier,
    pendingApprovalInfo,
    lastRenderedOutput,
    maxRepeatedInfo,
    recentActions: recentActions.slice(-8).reverse(),
    subagents: subagentInvokes.slice(-12),
    specialistActivity,
    routingCounts,
    runs,
    brainTouches: Array.from(brainTouchesCurrentRun),
    exactStepsCount,
    estimatedStepsCount,
    ownNewIn,
    ownCacheRead,
    ownOut,
    ownCostUsd,
    ownProUsd,
    contextWindowPct: Math.min(100, +(((latestContextTokens > 0 ? latestContextTokens : priorContextChars / 4) / 1_000_000) * 100).toFixed(1)),
  };

  transcriptCache.set(cacheKey, { mtimeMs: st.mtimeMs, size: st.size, parsed });
  return parsed;
}

function collectDescendants(convId, childrenOf, seen = new Set()) {
  const out = [];
  for (const cid of (childrenOf.get(convId) || [])) {
    if (seen.has(cid)) continue;
    seen.add(cid);
    out.push(cid);
    out.push(...collectDescendants(cid, childrenOf, seen));
  }
  return out;
}

function parseSessionWithSubagents(convId, dbInfo, usdToIdr) {
  const tPath = join(BRAIN_DIR, convId, '.system_generated/logs/transcript.jsonl');
  const rootSt = fastStat(tPath);
  if (!rootSt) return null;

  const childIds = collectDescendants(convId, dbInfo.childrenOf);
  let childSig = '';
  for (const cid of childIds) {
    const cst = fastStat(join(BRAIN_DIR, cid, '.system_generated/logs/transcript.jsonl'));
    if (cst) childSig += `${cid}:${cst.mtimeMs}:${cst.size}|`;
  }
  const sessPath = join(SESSIONS_DIR, `${convId}.json`);
  const sessSt = fastStat(sessPath);
  const rollupKey = `${convId}|${usdToIdr}|${rootSt.mtimeMs}|${rootSt.size}|${sessSt ? sessSt.mtimeMs : 0}|${dbInfo.byId.get(convId)?.title || ''}|${childSig}`;
  const cachedRollup = rollupCache.get(rollupKey);
  if (cachedRollup) return cachedRollup;

  const sess = safeReadJson(sessPath, {});
  const sessModel = sess?.modelName || 'gemini-pro-orchestrator';
  const sumRow = dbInfo.byId.get(convId) || null;
  const parsed = parseSingleTranscript(tPath, sessModel, sumRow, usdToIdr);
  if (!parsed) return null;

  const runs = parsed.runs.map((r) => ({ ...r }));
  const routingCounts = { ...parsed.routingCounts };
  const specialistActivity = { ...parsed.specialistActivity };
  let exactStepsCount = parsed.exactStepsCount;
  let estimatedStepsCount = parsed.estimatedStepsCount;
  let totalNewIn = parsed.ownNewIn;
  let totalCacheRead = parsed.ownCacheRead;
  let totalOut = parsed.ownOut;
  let subagentTokens = 0;
  let subagentCostUsd = 0;
  let mergedChildConvs = 0;

  for (const cid of childIds) {
    const cPath = join(BRAIN_DIR, cid, '.system_generated/logs/transcript.jsonl');
    const cSess = safeReadJson(join(SESSIONS_DIR, `${cid}.json`), {});
    const cRow = dbInfo.byId.get(cid) || null;
    const cDefaultModel = cSess?.modelName || (cRow?.agent_name === 'browser' ? 'gemini-3.8-flash-medium' : sessModel);
    const cp = parseSingleTranscript(cPath, cDefaultModel, cRow, usdToIdr);
    if (!cp) continue;
    mergedChildConvs += 1;
    exactStepsCount += cp.exactStepsCount;
    estimatedStepsCount += cp.estimatedStepsCount;
    const cTokens = cp.ownNewIn + cp.ownCacheRead + cp.ownOut;
    subagentTokens += cTokens;
    subagentCostUsd += cp.ownCostUsd;
    totalNewIn += cp.ownNewIn;
    totalCacheRead += cp.ownCacheRead;
    totalOut += cp.ownOut;
    for (const k of ['flash_lite', 'flash', 'claude_gpt', 'pro']) {
      routingCounts[k] = (routingCounts[k] || 0) + (cp.routingCounts[k] || 0);
    }
    for (const [sid, info] of Object.entries(cp.specialistActivity)) {
      const prev = specialistActivity[sid];
      specialistActivity[sid] = {
        touches: (prev?.touches || 0) + info.touches,
        lastTask: info.lastTask,
        lastModel: info.lastModel,
        timestamp: info.timestamp,
      };
    }

    if (runs.length) {
      let targetRun = runs[0];
      for (const r of runs) {
        if (r.tsMs <= cp.startTimeMs + 5000) targetRun = r;
      }
      targetRun.tokensIn += cp.ownNewIn;
      targetRun.tokensCached += cp.ownCacheRead;
      targetRun.tokensOut += cp.ownOut;
      targetRun.subagentTokens += cTokens;
      targetRun.totalTokens += cTokens;
      targetRun.actualUsd += cp.ownCostUsd;
      targetRun.proBaselineUsd += cp.ownProUsd;
      targetRun.childConvsCount += 1;
    }
  }

  let sessionCostRp = 0;
  let sessionSavedRp = 0;
  let sessionCostUsd = 0;
  let sessionSavedUsd = 0;
  let sessionTokens = 0;
  const breakdown = { videoRp: 0, videoUsd: 0, videoRuns: 0, revisionRp: 0, revisionUsd: 0, revisionRuns: 0, chatRp: 0, chatUsd: 0, chatRuns: 0 };

  for (const r of runs) {
    r.costRpExact = Math.max(0, r.actualUsd * usdToIdr);
    r.costRp = Math.max(0, Math.round(r.costRpExact));
    r.savedUsd = Math.max(0, r.proBaselineUsd - r.actualUsd);
    r.savedRp = Math.max(0, Math.round(r.savedUsd * usdToIdr));
    sessionCostRp += r.costRp;
    sessionSavedRp += r.savedRp;
    sessionCostUsd += Math.max(0, r.actualUsd);
    sessionSavedUsd += r.savedUsd;
    sessionTokens += r.totalTokens;
    if (r.category === 'video') { breakdown.videoRp += r.costRp; breakdown.videoUsd += Math.max(0, r.actualUsd); breakdown.videoRuns += 1; }
    else if (r.category === 'revision') { breakdown.revisionRp += r.costRp; breakdown.revisionUsd += Math.max(0, r.actualUsd); breakdown.revisionRuns += 1; }
    else { breakdown.chatRp += r.costRp; breakdown.chatUsd += Math.max(0, r.actualUsd); breakdown.chatRuns += 1; }
  }

  const runsRev = runs.slice().reverse();
  const result = {
    ...parsed,
    runs: runsRev,
    lastRun: runsRev[0] || null,
    routingCounts,
    specialistActivity,
    breakdown,
    sessionCostRp,
    sessionSavedRp,
    sessionCostUsd,
    sessionSavedUsd,
    sessionTokens,
    tokenBreakdown: {
      newIn: totalNewIn,
      cacheRead: totalCacheRead,
      out: totalOut,
      subagentTokens,
      subagentCostUsd,
      mergedChildConvs,
    },
    telemetryAccuracy: {
      exactStepsCount,
      estimatedStepsCount,
      pctExact: exactStepsCount + estimatedStepsCount > 0 ? Math.round((exactStepsCount / (exactStepsCount + estimatedStepsCount)) * 100) : 100,
    },
  };
  if (rollupCache.size > 60) rollupCache.clear();
  rollupCache.set(rollupKey, result);
  return result;
}

function getLatestSogtmConversationId(dbInfo) {
  const now = Date.now();
  const bStat = fastStat(BRAIN_DIR);
  const dirMtime = bStat ? bStat.mtimeMs : 0;
  if (latestConvCache.convId && now - latestConvCache.ts < 1500 && latestConvCache.dirMtime === dirMtime) {
    return latestConvCache.convId;
  }
  let bestId = '';
  let bestScore = -1;
  try {
    const candidates = [];
    for (const entry of readdirSync(BRAIN_DIR, { withFileTypes: true })) {
      if (!entry.isDirectory() || !UUID_RE.test(entry.name)) continue;
      const sumRow = dbInfo.byId.get(entry.name);
      if (sumRow && (sumRow.parent_conversation_id || Number(sumRow.nesting_depth) > 0)) continue;
      const tPath = join(BRAIN_DIR, entry.name, '.system_generated/logs/transcript.jsonl');
      const st = fastStat(tPath);
      if (!st) continue;
      const wsBoost = sumRow?.workspace_uris?.includes('Programatic%20Video%20-%20SOGTM') ? 1 : 0;
      candidates.push({ id: entry.name, tPath, st, mtimeMs: st.mtimeMs, wsBoost });
    }
    candidates.sort((a, b) => b.wsBoost - a.wsBoost || b.mtimeMs - a.mtimeMs);
    for (const c of candidates.slice(0, 15)) {
      if (!hasUserInputHeaderFast(c.tPath, c.st)) continue;
      const sess = safeReadJson(join(SESSIONS_DIR, `${c.id}.json`), {});
      const hookMs = sess?.updatedAt ? Number(sess.updatedAt) * 1000 : 0;
      const score = (c.wsBoost ? 1e12 : 0) + Math.max(c.mtimeMs, hookMs);
      if (score > bestScore) { bestScore = score; bestId = c.id; }
    }
  } catch {}
  latestConvCache = { ts: now, dirMtime, convId: bestId };
  return bestId;
}

function resolveRootConversationId(rawConvId, mode, dbInfo) {
  const toRoot = (cid) => {
    let cur = cid;
    for (let i = 0; i < 4; i++) {
      const p = dbInfo.byId.get(cur)?.parent_conversation_id;
      if (!p) break;
      cur = p;
    }
    return cur;
  };
  if (rawConvId && UUID_RE.test(rawConvId)) {
    const rootId = toRoot(rawConvId);
    if (existsSync(join(BRAIN_DIR, rootId, '.system_generated/logs/transcript.jsonl'))) return rootId;
  }
  return getLatestSogtmConversationId(dbInfo);
}

export function resolveSessionsForSlug(rawSlug = '') {
  const dbInfo = readConversationSummaries();
  const config = readConfig();
  const agg = computeAggregateCosts(config.usdToIdr, config.monthlyPlanUsd, dbInfo);
  const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const parseTuple = (s) => {
    const m = String(s || '').toLowerCase().match(/(?:tc|cr|kurikulum)?\s*0*(\d+)[\s_-]*l(?:evel)?\s*0*(\d+)[\s_-]*kb\s*0*(\d+)(?:[\s_-]*lu\s*0*(\d+))?/);
    if (!m) return null;
    return { tc: m[1], lv: m[2], kb: m[3], lu: m[4] || '' };
  };
  const normSlug = norm(rawSlug);
  const slugTuple = parseTuple(rawSlug);

  let matchedSession = null;
  let bestScore = 0;
  for (const r of (agg.recentSessions || [])) {
    let score = 0;
    const rProjNorm = norm(r.projectSlug);
    const rTitleNorm = norm(r.title);
    const titleTuple = parseTuple(r.title);
    const projTuple = parseTuple(r.projectSlug);
    const matchesTitleTuple = Boolean(
      slugTuple && titleTuple &&
      titleTuple.tc === slugTuple.tc && titleTuple.lv === slugTuple.lv &&
      titleTuple.kb === slugTuple.kb && titleTuple.lu === slugTuple.lu
    );
    const matchesProjTuple = Boolean(
      slugTuple && projTuple &&
      projTuple.tc === slugTuple.tc && projTuple.lv === slugTuple.lv &&
      projTuple.kb === slugTuple.kb && projTuple.lu === slugTuple.lu
    );
    const matchesTitleSlug = Boolean(normSlug.length >= 5 && rTitleNorm.includes(normSlug));

    if (normSlug && rProjNorm && rProjNorm === normSlug) score = 100;
    else if (matchesTitleTuple || matchesProjTuple) score = 90;
    else if (matchesTitleSlug || (normSlug.length >= 5 && rProjNorm.includes(normSlug))) score = 70;

    if (score >= 70) {
      if (matchesTitleTuple || matchesTitleSlug) score += 25;
      score += Math.min(15, Math.floor((r.videoRuns || 0) / 5));
    }
    if (score >= 70 && score > bestScore) {
      bestScore = score;
      matchedSession = {
        conversationId: r.conversationId,
        title: r.title,
        projectSlug: r.projectSlug || '',
        score,
      };
    }
  }

  return {
    slug: rawSlug,
    matchedSession,
    activeConversationId: getLatestSogtmConversationId(dbInfo),
    sessions: agg.recentSessions || [],
  };
}

function computeAggregateCosts(usdToIdr, monthlyPlanUsd, dbInfo) {
  const now = new Date();
  const key = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}|${usdToIdr}|${monthlyPlanUsd}`;
  if (Date.now() - aggCache.ts < 15000 && aggCache.key === key && aggCache.data) return aggCache.data;

  const monthStartMs = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const dayStartMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  let todayCostRp = 0;
  let monthValuationRp = 0;
  let monthValuationUsd = 0;
  let monthPureHppRp = 0;
  let monthPureHppUsd = 0;
  let monthSessionsCount = 0;
  const completedProjectSlugsMonth = new Set();
  let completedVideoSessionsMonth = 0;
  const projectCosts = {};
  const projectCostsUsd = {};
  const recentSessionsList = [];

  try {
    for (const entry of readdirSync(BRAIN_DIR, { withFileTypes: true })) {
      if (!entry.isDirectory() || !UUID_RE.test(entry.name)) continue;
      const sumRow = dbInfo.byId.get(entry.name);
      if (sumRow && (sumRow.parent_conversation_id || Number(sumRow.nesting_depth) > 0)) continue;
      const tPath = join(BRAIN_DIR, entry.name, '.system_generated/logs/transcript.jsonl');
      const st = fastStat(tPath);
      if (!st || st.mtimeMs < monthStartMs) continue;
      if (!hasUserInputHeaderFast(tPath, st)) continue;

      const parsed = parseSessionWithSubagents(entry.name, dbInfo, usdToIdr);
      if (!parsed || !parsed.hasUserPrompt) continue;

      monthSessionsCount += 1;
      monthValuationRp += parsed.sessionCostRp;
      monthValuationUsd += parsed.sessionCostUsd || 0;
      const sessPureRp = (parsed.breakdown.videoRp || 0) + (parsed.breakdown.revisionRp || 0);
      const sessPureUsd = (parsed.breakdown.videoUsd || 0) + (parsed.breakdown.revisionUsd || 0);
      monthPureHppRp += sessPureRp;
      monthPureHppUsd += sessPureUsd;

      const isVideoOut = Boolean(parsed.projectSlug || parsed.breakdown.videoRuns > 0 || parsed.lastRenderedOutput);
      if (isVideoOut) {
        completedVideoSessionsMonth += 1;
        if (parsed.projectSlug) completedProjectSlugsMonth.add(parsed.projectSlug.toLowerCase());
      }

      if (parsed.projectSlug) {
        projectCosts[parsed.projectSlug] = (projectCosts[parsed.projectSlug] || 0) + parsed.sessionCostRp;
        projectCostsUsd[parsed.projectSlug] = (projectCostsUsd[parsed.projectSlug] || 0) + (parsed.sessionCostUsd || 0);
      }

      recentSessionsList.push({
        conversationId: entry.name,
        title: parsed.displayTitle,
        projectSlug: parsed.projectSlug || '',
        isVideoProject: isVideoOut,
        runsCount: parsed.runs.length,
        videoRuns: parsed.breakdown.videoRuns,
        revisionRuns: parsed.breakdown.revisionRuns,
        pureHppRp: sessPureRp,
        pureHppUsd: sessPureUsd,
        costRp: parsed.sessionCostRp,
        savedRp: parsed.sessionSavedRp,
        costUsd: parsed.sessionCostUsd || 0,
        savedUsd: parsed.sessionSavedUsd || 0,
        childConvsCount: parsed.tokenBreakdown.mergedChildConvs,
        updatedAt: new Date(st.mtimeMs).toISOString(),
        mtimeMs: st.mtimeMs,
      });

      if (st.mtimeMs >= dayStartMs) {
        let runToday = 0;
        for (const r of parsed.runs) if ((r.tsMs || 0) >= dayStartMs) runToday += r.costRp;
        todayCostRp += runToday > 0 ? runToday : parsed.sessionCostRp;
      }
    }
  } catch {}

  // Also check workspace video folders modified this month so real finished outputs are counted accurately
  try {
    for (const e of readdirSync(WS, { withFileTypes: true })) {
      if (!e.isDirectory() || e.name.startsWith('.')) continue;
      if (/^(TC\d+|CRM_|SOGTM_Template_|SOGTM_Kinetic_Text_Pack)/i.test(e.name)) {
        const pDir = join(WS, e.name);
        const dirSt = fastStat(pDir);
        if (dirSt && dirSt.mtimeMs >= monthStartMs) {
          completedProjectSlugsMonth.add(e.name.toLowerCase());
        }
      }
    }
  } catch {}

  const completedOutputsMonth = Math.max(completedProjectSlugsMonth.size, completedVideoSessionsMonth);
  recentSessionsList.sort((a, b) => b.mtimeMs - a.mtimeMs);
  const data = {
    todayCostRp,
    monthValuationRp,
    monthValuationUsd,
    monthPureHppRp,
    monthPureHppUsd,
    monthSessionsCount,
    completedOutputsMonth,
    projectCosts,
    projectCostsUsd,
    recentSessions: recentSessionsList.slice(0, 14).map(({ mtimeMs, ...rest }) => rest),
  };
  aggCache = { ts: Date.now(), key, data };
  return data;
}

function getWorkspaceUnits(projectCosts = {}, projectCostsUsd = {}) {
  const nowMs = Date.now();
  const portfolio = safeReadJson(PORTFOLIO_FILE, { activeQuarter: 'Q4', units: {} });
  if (nowMs - unitsCache.ts >= 15000) {
    const discovered = new Map();
    for (const [slug, meta] of Object.entries(portfolio?.units || {})) {
      discovered.set(slug, { slug, tc: meta.tc || '', level: meta.level || '', kb: meta.kb || '', lu: meta.lu || '', status: meta.status || 'Draft', title: meta.title || slug });
    }
    try {
      for (const e of readdirSync(WS, { withFileTypes: true })) {
        if (!e.isDirectory()) continue;
        if (/^(TC\d+|CRM_|SOGTM_Template_|SOGTM_Kinetic_Text_Pack|sogtm-demo)/i.test(e.name) && !discovered.has(e.name)) {
          discovered.set(e.name, {
            slug: e.name,
            tc: (e.name.match(/^(TC\d+)/i)?.[1] || '').toUpperCase(),
            level: (e.name.match(/_(L\d+)/i)?.[1] || '').toUpperCase(),
            kb: (e.name.match(/_(KB\d+)/i)?.[1] || '').toUpperCase(),
            lu: (e.name.match(/_(LU\d+)/i)?.[1] || '').toUpperCase(),
            status: 'Tersedia',
            title: e.name.replace(/[-_]+/g, ' '),
          });
        }
      }
    } catch {}
    unitsCache = { ts: nowMs, units: Array.from(discovered.values()) };
  }
  const units = unitsCache.units.map((u) => {
    const studioSlug = u.slug.toLowerCase().replace(/[^a-z0-9._-]+/g, '-');
    return {
      ...u,
      studioSlug,
      estimatedCostRp: projectCosts[u.slug] || 0,
      estimatedCostUsd: projectCostsUsd[u.slug] || 0,
      url: `http://127.0.0.1:4173/p/${studioSlug}/`,
    };
  });
  return { activeQuarter: portfolio?.activeQuarter || 'Q4', units };
}

export function buildCrewHandoffBus(projectSlug = '', force = false) {
  const normSlug = (projectSlug || 'TC002_L3_KB1_LU2').trim();
  if (!force && Date.now() - handoffCache.ts < 8000 && handoffCache.slug === normSlug && handoffCache.data) {
    return handoffCache.data;
  }

  let projDir = join(WS, normSlug);
  if (!existsSync(projDir)) projDir = join(WS, 'TC002_L3_KB1_LU2');
  const folderName = projDir.split('/').pop() || normSlug;
  const studioSlug = folderName.toLowerCase().replace(/[^a-z0-9._-]+/g, '-');
  let files = [];
  try { files = readdirSync(projDir); } catch {}
  let txFiles = [];
  try { txFiles = readdirSync(join(projDir, 'transcripts')); } catch {}

  const voJsonTop = files.find((f) => /^(VO_.*|words_global.*)\.json$/i.test(f));
  const voJsonSub = !voJsonTop ? txFiles.find((f) => /^(VO_.*|words_global.*)\.json$/i.test(f)) : null;
  const voJsonPath = voJsonTop ? join(projDir, voJsonTop) : (voJsonSub ? join(projDir, 'transcripts', voJsonSub) : null);
  const voJson = voJsonTop || (voJsonSub ? `transcripts/${voJsonSub}` : '');
  let voWords = 0;
  if (voJsonPath) {
    const d = safeReadJson(voJsonPath, null);
    if (Array.isArray(d?.words)) voWords = d.words.length;
    else if (Array.isArray(d)) voWords = d.length;
    else if (Array.isArray(d?.segments)) voWords = d.segments.reduce((s, sg) => s + (Array.isArray(sg.words) ? sg.words.length : 0), 0);
  }
  const hasVoMaster = files.some((f) => /^vo_master.*\.(wav|m4a|mp3)$/i.test(f));
  const hasAudioMaster = files.some((f) => /^(audio_master|sfx_).*\.(wav|m4a|mp3)$/i.test(f));

  const manifestFile = files.find((f) => /^timeline.*manifest\.json$/i.test(f) || f === 'tahap1_timeline_manifest.json' || f === 'scenes_vo_data.json');
  let sceneCount = 0;
  if (manifestFile) {
    const mj = safeReadJson(join(projDir, manifestFile), null);
    sceneCount = Array.isArray(mj) ? mj.length : (mj?.timeline?.length || mj?.scenes?.length || mj?.blocks?.length || 0);
    if (!voWords && Array.isArray(mj)) {
      voWords = mj.reduce((s, b) => s + String(b?.vo || b?.script || '').trim().split(/\s+/).filter(Boolean).length, 0);
    }
  } else {
    sceneCount = files.filter((f) => /^(scene|b\d\d|shot|t63_|kt\d\d).*\.(html|jpg|png)$/i.test(f)).length;
  }

  const hasStoryboard = files.some((f) => /storyboard|master_12|katalog_12/i.test(f));
  const thFiles = files.filter((f) => /(cleanth|withthtext|talking|th\d+)/i.test(f));
  const bgmCfg = safeReadJson(join(STUDIO_MEDIA_DIR, studioSlug, 'config.json'), {});
  const bgmActive = Boolean(bgmCfg?.backsound?.enabled && bgmCfg?.backsound?.fileUrl);
  const bgmDb = Number(bgmCfg?.backsound?.levelDb ?? -21);
  const hasCapAss = files.some((f) => /\.(ass|srt)$/i.test(f)) || Boolean(voJson) || sceneCount > 0;
  const finalMp4s = files.filter((f) => /(video_final|showcase|cleanth|1080p|60fps|master)/i.test(f) && /\.mp4$/i.test(f));
  const hasForensicsCache = files.includes('.qc_forensics_cache.json');

  let openNotes = 0;
  const primarySel = join(projDir, 'selection.json');
  const shadowSel = join(STUDIO_SELECTIONS_DIR, `${studioSlug}.json`);
  const selData = safeReadJson(existsSync(primarySel) ? primarySel : shadowSel, {});
  if (Array.isArray(selData?.marks)) openNotes = selData.marks.filter((m) => !m.done).length;

  const roles = {
    intake: {
      status: (voJson || hasVoMaster) ? 'Siap Handoff' : 'Standby Naskah',
      metric: voWords > 0 ? `${voWords} kata VO${hasVoMaster ? ' · vo_master WAV' : ''}` : (hasVoMaster ? 'vo_master WAV siap' : 'Mode Visual / Tanpa VO'),
      toRole: 'Storyboard & Art Director',
      handoff: voWords > 0 ? `Timestamp VO ${voWords} kata dikirim ke Storyboard` : 'Pacing frame deterministik aktif',
    },
    storyboard: {
      status: (hasStoryboard || sceneCount > 0) ? 'Sinkron Scene' : 'Menunggu Konsep',
      metric: `${sceneCount} blok scene${hasStoryboard ? ' · Sheet OK' : ''}`,
      toRole: 'Lead 2D/3D Motion Animator',
      handoff: sceneCount > 0 ? `${sceneCount} shot siap dianimasikan` : 'Butuh breakdown shot awal',
    },
    talkinghead: {
      status: thFiles.length ? 'Aset Tersedia' : 'Mode Full Animasi',
      metric: thFiles.length ? `${thFiles.length} file Presenter/CleanTH` : '0 file Presenter',
      toRole: 'Lead 2D/3D Motion Animator',
      handoff: thFiles.length ? 'Kunci wajah Presenter bersih & Cutaway 1:1' : 'Fokus panggung full animasi 2.5D',
    },
    animator: {
      status: (sceneCount > 0 || finalMp4s.length > 0) ? 'Aktif Render' : 'Standby',
      metric: finalMp4s.length ? `${finalMp4s.length} MP4 Master (${sceneCount || '?'} blok)` : `${sceneCount} scene kode`,
      preservePreview: finalMp4s[0] || '',
      toRole: 'Audio & Sound Engineer',
      handoff: finalMp4s.length ? `Master ${finalMp4s[0]} diserahkan ke Audio` : 'Render scene sebelum final mix',
    },
    sound: {
      status: bgmActive ? `Backsound ${bgmDb} dB` : (hasAudioMaster ? 'Woven SFX -14 LUFS' : 'Perlu Stem Audio'),
      metric: bgmActive ? `${bgmCfg.backsound.label || 'BGM Aktif'} (${bgmDb} dB)` : (hasAudioMaster ? 'Stem 48kHz Woven SFX siap' : 'Stem audio belum dipasang'),
      toRole: 'Typography & NLE Editor',
      handoff: bgmActive ? `Stem BGM ${bgmDb} dB + Ducking siap dimux -14 LUFS` : '6 Keluarga Woven SFX organik terpasang',
      actionKind: 'backsound',
    },
    caption: {
      status: hasCapAss ? 'Caption #057A7C Siap' : 'Perlu Subtitle',
      metric: hasCapAss ? 'Kinetic v3.3 + Poppins 55% CorpU' : 'Belum ada transkrip caption',
      toRole: 'QA & Forensics Auditor',
      handoff: 'Toggle [CC], [WM], [Bumper In/Out] siap diverifikasi di :4173',
    },
    qc: {
      status: openNotes === 0 && (finalMp4s.length > 0 || hasForensicsCache) ? 'Lolos QC L&D' : 'Audit Siap',
      metric: `${openNotes} catatan terbuka · ${finalMp4s.length ? `${finalMp4s.length} MP4 OK` : 'Audit siap'}`,
      toRole: 'Executive Producer',
      handoff: openNotes > 0 ? `Ada ${openNotes} catatan revisi menunggu penyelesaian` : 'Siap tayang & lolos Zero-Overlap',
    },
  };

  const checks = [Boolean(voJson || hasVoMaster || sceneCount > 0), sceneCount > 0 || hasStoryboard, finalMp4s.length > 0, Boolean(bgmActive || hasAudioMaster), hasCapAss, openNotes === 0];
  const readinessPct = Math.round((checks.filter(Boolean).length / checks.length) * 100);
  const peers = [
    { from: 'intake',      to: 'storyboard',   label: roles.intake.handoff,     shortChat: 'VO sync 1:1 siap!' },
    { from: 'storyboard',  to: 'animator',     label: roles.storyboard.handoff, shortChat: 'Shot & palet CorpU terkunci!' },
    { from: 'animator',    to: 'sound',        label: roles.animator.handoff,   shortChat: '60fps silk render mulus!' },
    { from: 'sound',       to: 'caption',      label: roles.sound.handoff,      shortChat: 'Woven SFX 48kHz bersih!' },
    { from: 'caption',     to: 'qc',           label: roles.caption.handoff,    shortChat: 'Single caret 0px overlap!' },
    { from: 'qc',          to: 'orchestrator', label: roles.qc.handoff,         shortChat: 'QC L&D 100% aman!' },
  ];

  const bus = {
    updatedAt: new Date().toISOString(),
    projectSlug: folderName,
    studioSlug,
    previewMp4: finalMp4s[0] || '',
    readinessPct,
    openNotes,
    bgmActive,
    bgmDb,
    roles,
    peers,
  };
  safeWriteJson(CREW_BUS_PATH, bus);
  handoffCache = { ts: Date.now(), slug: normSlug, data: bus };
  return bus;
}

function mapMemCategoryToHub(cat = '') {
  const c = String(cat).toLowerCase();
  if (c.includes('audio') || c.includes('sfx')) return 'moc_audio';
  if (c.includes('camera') || c.includes('motion')) return 'moc_motion';
  if (c.includes('3d')) return 'moc_3d';
  if (c.includes('story')) return 'moc_story';
  return 'adaptive_memory';
}

function readSecondBrain(brainTouches = [], isWorking = false) {
  const syncPath = join(MEMORY_DIR, 'brain_sync_state.json');
  const syncSt = fastStat(syncPath);
  const memSt = fastStat(MEMORY_MD_PATH);
  const profSt = fastStat(PROFILE_MD_PATH);
  const sig = `${memMutationSeq}|${syncSt?.mtimeMs || 0}|${memSt?.mtimeMs || 0}|${profSt?.mtimeMs || 0}|${isWorking ? 1 : 0}|${brainTouches.join(',')}`;
  if (secondBrainCache.sig === sig && secondBrainCache.data) return secondBrainCache.data;

  const syncState = safeReadJson(syncPath, {});
  const stats = syncState?.stats || { total_nodes: 266, total_edges: 545, workspace_skills: 206, memories: 34, subagents: 11 };
  const memories = listAllDynamicMemories();

  const profileBullets = [];
  try {
    if (profSt) {
      const profRaw = readFileSync(PROFILE_MD_PATH, 'utf-8');
      for (const line of profRaw.split('\n')) {
        const m = line.match(/^\s*-\s+(.+)$/);
        if (m) profileBullets.push(m[1].replace(/\*\*/g, '').trim());
      }
    }
  } catch {}

  const nodes = [
    { id: 'core', label: 'SoGTM Core', group: 'core', readOnly: true, fileRef: 'AGENTS.md', detail: 'Pusat orkestrasi 206 skill & Quad-Engine Telkom CorpU' },
    { id: 'subagents', label: 'Tim Studio (8 Role)', group: 'subagents', readOnly: true, detail: 'Executive Producer + 7 Spesialis + Multi-Model Router' },
    { id: 'trainer', label: 'MotionClone', group: 'trainer', readOnly: true, detail: 'Ekstraksi DNA kamera & style referensi :4319' },
    { id: 'adaptive_memory', label: 'Self-Learning SQLite', group: 'adaptive_memory', readOnly: true, detail: `${memories.length} memori dinamis CRUD & FTS5 BM25 recall` },
    { id: 'moc_video', label: 'Video & Studio', group: 'moc', readOnly: true, detail: 'SOGTM Studio WebCodecs :4173, HyperFrames, Remotion' },
    { id: 'moc_motion', label: 'Motion & Kinetic', group: 'moc', readOnly: true, detail: 'camNull, 24 Kinetic Text v3.3 Silk, Zero-Skew' },
    { id: 'moc_audio', label: 'Woven SFX & -14 LUFS', group: 'moc', readOnly: true, detail: '6 Keluarga Editorial Woven_SFX v3.1 & Dual Vocal-Pocket EQ' },
    { id: 'moc_story', label: 'Story & Naskah', group: 'moc', readOnly: true, detail: 'Kok Bisa Metafora, TCUC/HPL, 2D SOGTM Style' },
    { id: 'moc_3d', label: '3D WebGL & Flow', group: 'moc', readOnly: true, detail: 'Three.js 60fps Office, Viral 3D & Google Flow 4K' },
    { id: 'moc_ops', label: 'Router & QC Gate', group: 'moc', readOnly: true, detail: '@routellm PreInvocation Hook & Zero-Truncation Rules' },
  ];

  const protectedLeaves = [
    ['rule_agents', 'AGENTS.md', 'core', '🔒 Aturan Sistem Inti (<=22 KB, 0 Byte Truncated)'],
    ['rule_anim', 'animator-motion-engine.md', 'moc_motion', '🔒 Aturan Sistem 17 Pilar Penganimasian (<=22 KB)'],
    ['n11', 'sogtm-orchestrator/SKILL.md', 'moc_video', '🔒 Skill Utama 4-Gate Pipeline & Palet Telkom CorpU'],
    ['n12', 'sogtm-studio :4173', 'moc_video', '🔒 Engine WebCodecs Metal GPU & L&D Review'],
    ['n13', 'hyperframes-core', 'moc_video', '🔒 GSAP paused timeline & 7 lint rules'],
    ['n15', 'sogtm-kinetic-text v3.3', 'moc_motion', '🔒 24 Template Kinetic Silk & Single Caret 0px Overlap'],
    ['n17', 'mve-pro-finishing', 'moc_motion', '🔒 10 Pilar Craft Finishing Profesional'],
    ['n18', 'add-sfx · Woven_SFX v3.1', 'moc_audio', '🔒 6 Keluarga SFX: Click, Tick, Swoosh, Shutter, Flash, Typewriting'],
    ['n19', 'CapCut #057A7C 55%', 'moc_audio', '🔒 Standar Subtitle Poppins SemiBold Telkom CorpU'],
    ['n20', '2D SOGTM Style (LU2)', 'moc_story', '🔒 Chibi Lineless 0% Stroke, 2-Bone IK & Portal Zoom'],
    ['n24', 'produksi-3d-flow', 'moc_3d', '🔒 Pipeline Google Flow Veo 3.1 4K Asli'],
    ['n25', 'route-llm Hook', 'moc_ops', '🔒 PreInvocation Smart Model Router & Quota Balancer'],
    ['n26', 'office_memories.db (FTS5)', 'adaptive_memory', '🔒 Database SQLite FTS5 Built-in Sinkron Instan'],
  ];

  const edges = [
    ['core', 'subagents'], ['core', 'trainer'], ['core', 'adaptive_memory'],
    ['core', 'moc_video'], ['core', 'moc_motion'], ['core', 'moc_audio'],
    ['core', 'moc_story'], ['core', 'moc_3d'], ['core', 'moc_ops'],
    ['trainer', 'moc_motion'], ['subagents', 'moc_ops'], ['adaptive_memory', 'moc_ops'],
  ];

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  for (const [id, label, hub, detail] of protectedLeaves) {
    const node = { id, label, group: 'rule_skill', hub, readOnly: true, systemBadge: '🔒 Aturan Sistem (Read-Only)', detail };
    nodes.push(node); nodeMap.set(id, node); edges.push([hub, id]);
  }

  // Attach dynamic editable MEM-xxx nodes into the live Knowledge Graph (up to 10 most recent)
  for (const m of memories.slice(0, 10)) {
    const hub = mapMemCategoryToHub(m.category);
    const shortLbl = `${m.id}: ${m.title.length > 22 ? m.title.slice(0, 20) + '…' : m.title}`;
    const node = {
      id: m.id,
      memId: m.id,
      label: shortLbl,
      fullTitle: m.title,
      category: m.category,
      updated: m.updated,
      group: 'mem',
      hub,
      readOnly: false,
      detail: m.summary,
    };
    nodes.push(node);
    nodeMap.set(m.id, node);
    edges.push(['adaptive_memory', m.id]);
    if (hub !== 'adaptive_memory') edges.push([hub, m.id]);
  }

  const activeSet = new Set(['core']);
  const seenEdge = new Set();
  const pathways = [];
  const pushEdge = (a, b) => { const k = `${a}->${b}`; if (!seenEdge.has(k)) { seenEdge.add(k); pathways.push([a, b]); } };
  const defaultTouches = ['rule_agents', 'moc_ops', 'n25', 'moc_audio', 'n18', 'adaptive_memory'];
  if (memories[0]?.id) defaultTouches.push(memories[0].id);

  for (const id of (brainTouches.length ? brainTouches : defaultTouches)) {
    const n = nodeMap.get(id);
    if (!n) continue;
    activeSet.add(id);
    if (n.hub) {
      activeSet.add(n.hub);
      pushEdge('core', n.hub);
      pushEdge(n.hub, id);
    } else if (id !== 'core') {
      pushEdge('core', id);
    }
  }
  if (memories[0]?.id && activeSet.has('adaptive_memory')) {
    activeSet.add(memories[0].id);
    pushEdge('adaptive_memory', memories[0].id);
  }

  const activeLeafLabels = Array.from(activeSet)
    .map((id) => nodeMap.get(id))
    .filter((n) => n && n.group !== 'core' && n.group !== 'moc')
    .slice(0, 4)
    .map((n) => n.label);
  const liveSummary = activeLeafLabels.length
    ? `${isWorking ? '⚡ Sinapsis & Recall Aktif:' : '◈ Jalur Memori Sesi Ini:'} SoGTM Core → ${activeLeafLabels.join(' · ')}`
    : '◈ SoGTM Core Standby';

  const peerInsights = safeReadJson(join(MEMORY_DIR, 'peer_insights.json'), null);
  const data = {
    stats: {
      totalNodes: Number(stats.total_nodes) || 266,
      totalEdges: Number(stats.total_edges) || 545,
      workspaceSkills: Number(stats.workspace_skills) || 206,
      memoriesCount: memories.length || Number(stats.memories) || 34,
      subagentsCount: Number(stats.subagents) || 11,
    },
    live: { isFiring: isWorking, activeNodeIds: Array.from(activeSet), activePathways: pathways, summary: liveSummary },
    memories,
    profileBullets,
    peerInsights,
    graph: { nodes, edges },
  };
  secondBrainCache = { sig, data };
  return data;
}

/**
 * Builds Non-Spam, Human-Friendly Smart Notifications (Modul 5.1)
 * Strictly 4 real conditions, zero 5-minute repeat spam, clear 📍 source & Rp0 subscription note.
 */
function buildSmartNotifications(convId, parsed, isWorking, crewBus) {
  const items = [];
  if (!parsed) return items;
  const sessTitle = parsed.displayTitle || 'Sesi Chat Aktif';
  const slug = parsed.projectSlug || crewBus?.studioSlug || '';

  // 1. Approval Needed (Gate / Artifact Review / Interactive Question)
  if (!isWorking && parsed.pendingApprovalInfo) {
    const pa = parsed.pendingApprovalInfo;
    items.push({
      id: `approve-${convId}-${parsed.runs?.length || 1}-${pa.file}`,
      type: 'need_approval',
      severity: 'warn',
      title: 'Menunggu Persetujuan Anda',
      location: `📍 ${pa.kind === 'question' ? 'Modal Pilihan di Chat Aktif' : `Panel Artifact (${pa.file})`}`,
      message: pa.kind === 'question'
        ? `Agent telah menyiapkan menu pilihan di "${sessTitle}" dan berhenti sejenak menunggu keputusan Anda.`
        : `Dokumen "${pa.file}" siap ditinjau. Klik Proceed untuk lanjut atau beri catatan revisi.`,
      freeNote: 'Rp0 tagihan tambahan — proses tunggu tidak memakai token & tercakup penuh dalam paket langganan bulanan Anda.',
      explain: 'Sesuai standar 4-Gate Studio SoGTM, Agent tidak akan melompat merender tahap berat sebelum Anda menyetujui pratinjau agar waktu & kuota Anda tetap hemat.',
      actionLabel: 'Lihat Sesi Ini',
      actionTarget: 'office',
      timestamp: pa.timestamp,
    });
  }

  // 2. Stuck / Repeated Command Loop (> 3x consecutive)
  if (parsed.maxRepeatedInfo && parsed.maxRepeatedInfo.count > 3) {
    const mr = parsed.maxRepeatedInfo;
    items.push({
      id: `stuck-${convId}-${parsed.runs?.length || 1}-${mr.count}`,
      type: 'stuck_loop',
      severity: 'alert',
      title: `Perintah Diulang ${mr.count}x Berturut-turut`,
      location: `📍 Terminal / Eksekusi (${sessTitle})`,
      message: `Langkah "${mr.label}" terdeteksi berulang ${mr.count} kali pada giliran ini.`,
      freeNote: 'Rp0 tagihan tambahan di luar paket langganan bulanan Anda (bukan tagihan API eksternal), namun menghentikan loop menjaga kuota bulanan tetap awet.',
      explain: 'Kondisi ini muncul bila sebuah proses lokal menunggu respons atau mengalami kendala berulang lebih dari 3 kali. Anda dapat mengarahkan ulang Agent lewat kartu role di 3D Office.',
      actionLabel: 'Buka 3D Office',
      actionTarget: 'office',
      timestamp: mr.timestamp,
    });
  }

  // 3. Long Context Window Info — STRICTLY ONCE PER SESSION (deduped by convId!)
  if ((parsed.contextWindowPct || 0) >= 62) {
    items.push({
      id: `ctx-once-${convId}`,
      type: 'long_context_once',
      severity: 'info',
      title: `Info Ruang Memori Percakapan (${parsed.contextWindowPct}%)`,
      location: `📍 Sesi Chat "${sessTitle}" (Muncul maksimal 1x per sesi)`,
      message: `Percakapan ini sudah memuat banyak riwayat (${parsed.contextWindowPct}% kapasitas jendela konteks). Bila ingin lebih ringan, Anda bisa mengetik /compact di chat.`,
      freeNote: 'Rp0 tagihan tambahan — pemakaian dalam paket langganan bulanan tetap Rp0 (angka di tab Biaya hanyalah estimasi ekuivalen token, bukan tagihan ke kartu Anda).',
      explain: 'Semakin panjang riwayat satu ruang chat, semakin banyak teks lama yang ikut dibaca ulang oleh AI di tiap giliran. Fitur /compact merangkum riwayat lama agar respon kembali gesit.',
      actionLabel: 'Cek Rincian Biaya',
      actionTarget: 'costs',
      timestamp: new Date(parsed.mtimeMs || Date.now()).toISOString(),
    });
  }

  // 4. Output / Render Completed
  if (!isWorking && parsed.lastRenderedOutput) {
    const out = parsed.lastRenderedOutput;
    items.push({
      id: `render-done-${convId}-${out.file}-${out.stepIdx}`,
      type: 'render_done',
      severity: 'success',
      title: 'Output Visual / Video Selesai Dirender',
      location: `📍 Studio :4173 · ${out.file}`,
      message: `Berkas "${out.file}" telah selesai diproduksi dan siap diputar atau direview per frame.`,
      freeNote: 'Rp0 tagihan tambahan — rendering WebCodecs/FFmpeg berjalan lokal di perangkat Anda tanpa biaya cloud ekstra.',
      explain: 'File video/storyboard hasil render otomatis terhubung ke Live Editor Studio :4173 lengkap dengan tombol [CC], [WM], [Bumper], dan penanda revisi frame.',
      actionLabel: '🎬 Buka di Live Editor',
      actionTarget: 'studio',
      actionSlug: slug,
      timestamp: out.timestamp,
    });
  }

  return items;
}

export async function getState(rawConvId = '', mode = 'auto') {
  const nowMs = Date.now();
  const reqKey = `${rawConvId || ''}|${mode || 'auto'}`;
  if (hotStateCache.payload && hotStateCache.reqKey === reqKey && hotStateCache.memSeq === memMutationSeq) {
    if (nowMs - hotStateCache.ts < 300) return hotStateCache.payload;
    if (nowMs - hotStateCache.ts < 1500) {
      const fastTSt = hotStateCache.tPath ? fastStat(hotStateCache.tPath) : null;
      if ((fastTSt?.size || 0) === hotStateCache.tSize && (fastTSt?.mtimeMs || 0) === hotStateCache.tMtime) {
        return hotStateCache.payload;
      }
    }
  }

  const dbInfo = readConversationSummaries();
  const convId = resolveRootConversationId(rawConvId, mode, dbInfo);
  const config = readConfig();
  const router = readRouterState();

  const tPath = convId ? join(BRAIN_DIR, convId, '.system_generated/logs/transcript.jsonl') : '';
  const tSt = tPath ? fastStat(tPath) : null;
  const sessPath = convId ? join(SESSIONS_DIR, `${convId}.json`) : '';
  const sSt = sessPath ? fastStat(sessPath) : null;

  const hotKey = `${convId}|${mode}|${tSt?.mtimeMs || 0}|${tSt?.size || 0}|${sSt?.mtimeMs || 0}|${router.enabled ? 1 : 0}|${config.usdToIdr}|${config.monthlyPlanUsd}|${memMutationSeq}`;
  if (hotStateCache.payload && hotStateCache.key === hotKey && nowMs - hotStateCache.ts < 3000) {
    return hotStateCache.payload;
  }

  const sessMeta = sessPath ? safeReadJson(sessPath, {}) : {};
  const modelRaw = sessMeta?.modelName || 'gemini-pro-orchestrator';
  const modelDisplay = humanizeModelName(modelRaw);
  const coordTier = routeBucketOf(modelRaw);

  const parsed = convId ? parseSessionWithSubagents(convId, dbInfo, config.usdToIdr) : null;
  const nowSec = nowMs / 1000;
  const hookWorking = sessMeta?.phase === 'working' && nowSec - (Number(sessMeta?.updatedAt) || 0) < 180;
  const lastStep = parsed?.lastStep || null;
  const lastStepMs = lastStep?.created_at ? Date.parse(lastStep.created_at) : 0;
  const isCompletedTextReply = lastStep?.type === 'PLANNER_RESPONSE' && lastStep?.status === 'DONE' && (!Array.isArray(lastStep?.tool_calls) || lastStep.tool_calls.length === 0);
  const isWorking = Boolean(hookWorking || (lastStepMs && (nowMs - lastStepMs) / 1000 < 15 && !isCompletedTextReply));

  let currentStation = 'lounge';
  let activeDetail = STATION_META.lounge.label;
  let activeSpecialistId = 'orchestrator';
  if (isWorking) {
    const lastTc = parsed?.lastToolCall;
    const lastTcName = lastTc?.name || '';
    activeSpecialistId = detectSpecialistFromBlob(`${lastTcName} ${JSON.stringify(lastTc?.args || {})}`, 'orchestrator');
    if (lastTcName && TOOL_STATION[lastTcName]) {
      currentStation = TOOL_STATION[lastTcName];
      activeDetail = summarizeToolAction(lastTc);
    } else {
      currentStation = 'desk';
      activeDetail = STATION_META.desk.label;
    }
  }

  const crewBus = buildCrewHandoffBus(parsed?.projectSlug || '');
  const specMap = parsed?.specialistActivity || {};
  const studioCrew = STUDIO_CREW_META.map((meta) => {
    const info = specMap[meta.id] || null;
    const roleBus = crewBus.roles?.[meta.id] || null;
    const isCoord = meta.id === 'orchestrator';
    const isNow = isWorking && (isCoord || activeSpecialistId === meta.id);
    const touchedInRun = Boolean(info && info.touches > 0);
    return {
      id: meta.id,
      name: meta.name,
      fullRole: meta.fullRole,
      color: meta.color,
      badgeTheme: meta.badgeTheme,
      state: isNow ? 'Working' : (touchedInRun ? 'Active' : (roleBus ? roleBus.status : 'Standby')),
      active: isNow,
      touched: touchedInRun,
      model: isCoord ? modelDisplay : (info?.lastModel || modelDisplay),
      task: isCoord
        ? (isWorking ? activeDetail : `Memimpin Studio · ${crewBus.projectSlug} (${crewBus.readinessPct}%)`)
        : (isNow ? (info?.lastTask || activeDetail) : (roleBus?.handoff || (touchedInRun ? info.lastTask : 'Siap Berkolaborasi'))),
      metric: roleBus?.metric || '',
      toRole: roleBus?.toRole || 'Executive Producer',
    };
  });

  const agg = computeAggregateCosts(config.usdToIdr, config.monthlyPlanUsd, dbInfo);
  const sessionCostRp = parsed?.sessionCostRp || 0;
  const sessionSavedRp = parsed?.sessionSavedRp || 0;
  const sessionCostUsd = parsed?.sessionCostUsd || 0;
  const sessionSavedUsd = parsed?.sessionSavedUsd || 0;
  const baselineSum = sessionCostRp + sessionSavedRp;
  const savedPct = baselineSum > 0 ? Math.round((sessionSavedRp / baselineSum) * 100) : 0;

  const bd = parsed?.breakdown || { videoRp: 0, videoUsd: 0, videoRuns: 0, revisionRp: 0, revisionUsd: 0, revisionRuns: 0, chatRp: 0, chatUsd: 0, chatRuns: 0 };
  const pureHppRp = (bd.videoRp || 0) + (bd.revisionRp || 0);
  const pureHppUsd = (bd.videoUsd || 0) + (bd.revisionUsd || 0);
  const monthlyPlanUsd = config.monthlyPlanUsd;
  const monthlyPlanRp = Math.round(monthlyPlanUsd * config.usdToIdr);
  const completedOutputsMonth = agg.completedOutputsMonth || 0;
  const outDivisor = Math.max(1, completedOutputsMonth);
  const modalPerOutputUsd = monthlyPlanUsd / outDivisor;
  const modalPerOutputRp = Math.round(monthlyPlanRp / outDivisor);

  const studioOnline = await getPort4173Cached();
  const studioData = getWorkspaceUnits(agg.projectCosts || {}, agg.projectCostsUsd || {});
  const lastRun = parsed?.runs?.[0] || null;
  const isOrchestratorCmd = /sogtm-orchestrator-learning-video|buat(?:kan)?\s+video|render\s+video/i.test(lastRun?.prompt || '');
  const isBriefing = Boolean(isWorking && lastRun && ((isOrchestratorCmd && (lastRun.totalTokens || 0) < 18000) || ((parsed?.runs?.length || 0) <= 1 && (parsed?.recentActions?.length || 0) <= 3)));
  const notifications = buildSmartNotifications(convId, parsed, isWorking, crewBus);

  const payload = {
    forensicVersion: 6,
    uiBuildMtime: getUiBuildMtime(),
    conversationId: convId,
    sessionTitle: parsed?.displayTitle || 'Sesi Chat Aktif',
    projectSlug: parsed?.projectSlug || crewBus.studioSlug || '',
    mode,
    updatedAt: new Date(nowMs).toISOString(),
    status: isWorking ? 'working' : 'standby',
    statusLabel: isWorking ? 'AKTIF' : 'STANDBY',
    pollHintMs: isWorking ? 1500 : 4500,
    isOrchestratorCmd,
    isBriefing,
    modelRaw,
    modelDisplay,
    coordinatorTier: coordTier,
    routerEnabled: router.enabled,
    routerInfo: {
      enabled: router.enabled,
      activeTier: router.enabled ? (parsed?.lastRouteTier || 'STANDARD_EXECUTION') : 'FULL_PRO_UNROUTED',
      stateFile: ROUTER_STATE_PATH,
    },
    currentStation,
    stationLabel: STATION_META[currentStation]?.label || STATION_META.lounge.label,
    activeDetail,
    studioCrew,
    crewHandoffBus: crewBus,
    notifications,
    recentActions: parsed?.recentActions || [],
    subagents: parsed?.subagents || [],
    routingCounts: parsed?.routingCounts || { flash_lite: 0, flash: 0, claude_gpt: 0, pro: 0 },
    runs: parsed?.runs || [],
    recentSessions: agg.recentSessions || [],
    costs: {
      actualBillRp: 0,
      lastRun,
      sessionCostRp,
      sessionSavedRp,
      sessionCostUsd,
      sessionSavedUsd,
      savedPct,
      pureHppRp,
      pureHppUsd,
      monthlyPlanUsd,
      monthlyPlanRp,
      completedOutputsMonth,
      modalPerOutputUsd,
      modalPerOutputRp,
      commercialFullRp: sessionCostRp + sessionSavedRp,
      commercialFullUsd: sessionCostUsd + sessionSavedUsd,
      breakdown: bd,
      sessionTokens: parsed?.sessionTokens || 0,
      tokenBreakdown: parsed?.tokenBreakdown || { newIn: 0, cacheRead: 0, out: 0, subagentTokens: 0, subagentCostUsd: 0, mergedChildConvs: 0 },
      telemetryAccuracy: parsed?.telemetryAccuracy || { exactStepsCount: 0, estimatedStepsCount: 0, pctExact: 100 },
      contextWindowPct: parsed?.contextWindowPct || 0,
      todayCostRp: agg.todayCostRp,
      monthValuationRp: agg.monthValuationRp,
      monthValuationUsd: agg.monthValuationUsd,
      monthPureHppRp: agg.monthPureHppRp,
      monthPureHppUsd: agg.monthPureHppUsd,
      monthSessionsCount: agg.monthSessionsCount,
      usdToIdr: config.usdToIdr,
    },
    studio4173: { online: studioOnline, baseUrl: 'http://127.0.0.1:4173', activeQuarter: studioData.activeQuarter, units: studioData.units },
    secondBrain: readSecondBrain(parsed?.brainTouches || [], isWorking),
  };

  hotStateCache = {
    ts: nowMs,
    reqKey,
    key: hotKey,
    tPath,
    tSize: tSt?.size || 0,
    tMtime: tSt?.mtimeMs || 0,
    memSeq: memMutationSeq,
    payload,
  };
  return payload;
}
