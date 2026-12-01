// Learning Development Division (L&D) engine for SOGTM Studio Development:
// - Persistent L&D Curriculum & Quarter Portfolio registry (~/.sogtm-studio/ld-portfolio.json)
// - Auto-discovery of both Native Canvas Projects (`project.json`) and Rendered Learning Unit MP4 folders (`TC002_*`, `TC271_*`, `CRM_*`)
// - Multi-Scene Timeline extraction (from `timeline_*_manifest.json`, `tahap1_timeline_manifest.json`, `scenes_vo_data.json`, `Storyboard_Master_Sheet*.html`, or `BLOCKS`),
//   Multi-Layer Audio Stems (`Voice Over` + `SFX/BGM/Master`), & Live CapCut SOGTM (#057A7C 55%) Captions
// - L&D Handover Spec (.md), ASS Subtitle generator (.ass), & Executive Portfolio CSV (.csv) generators
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, relative } from 'node:path';

export const STATE_DIR = join(homedir(), '.sogtm-studio');
export const PORTFOLIO_FILE = join(STATE_DIR, 'ld-portfolio.json');
export const EXPORTS_DIR = join(STATE_DIR, 'exports');
export const SELECTIONS_DIR = join(STATE_DIR, 'selections');
const AUDIO_CACHE_DIR = join(process.env.SOGTM_STUDIO_CACHE_DIR || join(homedir(), '.cache', 'sogtm-studio'), 'audio-proxy');
const PROBE_CACHE_FILE = join(process.env.SOGTM_STUDIO_CACHE_DIR || join(homedir(), '.cache', 'sogtm-studio'), 'mp4-probes.json');

const DEFAULT_QUARTERS = {
  Q1: { label: 'Q1 · Jan–Mar', targetLu: 12 },
  Q2: { label: 'Q2 · Apr–Jun', targetLu: 16 },
  Q3: { label: 'Q3 · Jul–Sep', targetLu: 18 },
  Q4: { label: 'Q4 · Okt–Des', targetLu: 20 },
};

const SKIP_TOP_DIRS = new Set([
  '.git', '.agents', '.claude', '.github', 'node_modules',
  'SOGTM_Studio_Development', 'SOGTM_Studio_Control_Room', 'SFX_OneShots_Studio_SOGTM',
  'growkaz-stickman-studio', 'kits', '_tmp_eval_frames', 'Test Video',
]);

// Acronyms & Proper Nouns preserved during CapCut SOGTM lowercase clause formatting
const KEEP_CASE = new Map([
  ['crm', 'CRM'], ['vrio', 'VRIO'], ['pestel', 'PESTEL'], ['swot', 'SWOT'], ['sla', 'SLA'],
  ['vip', 'VIP'], ['fcr', 'FCR'], ['sop', 'SOP'], ['kpi', 'KPI'], ['b2b', 'B2B'], ['b2c', 'B2C'],
  ['csat', 'CSAT'], ['nps', 'NPS'], ['voc', 'VoC'], ['uat', 'UAT'], ['lms', 'LMS'],
  ['sogtm', 'SoGTM'], ['tcuc', 'TCUC'], ['hpl', 'HPL'], ['it', 'IT'], ['ai', 'AI'], ['ui', 'UI'],
  ['ux', 'UX'], ['wa', 'WA'], ['whatsapp', 'WhatsApp'], ['nusanet', 'NusaNet'],
  ['raka', 'Raka'], ['nadia', 'Nadia'], ['indonesia', 'Indonesia'], ['abc', 'ABC'], ['abcs', 'ABCs'],
  ['24/7', '24/7'], ['q1', 'Q1'], ['q2', 'Q2'], ['q3', 'Q3'], ['q4', 'Q4'],
]);

export function loadPortfolioState(workspace) {
  try {
    if (existsSync(PORTFOLIO_FILE)) return JSON.parse(readFileSync(PORTFOLIO_FILE, 'utf8'));
  } catch {}
  const seeded = {
    divisionName: 'Divisi Learning Development · SoGTM',
    activeQuarter: 'Q4',
    quarters: structuredClone(DEFAULT_QUARTERS),
    units: {},
  };
  if (workspace) {
    const legacy = join(workspace, 'SOGTM_Studio_Control_Room', 'mc_state', 'quarter_targets.json');
    try {
      if (existsSync(legacy)) {
        const q = JSON.parse(readFileSync(legacy, 'utf8'));
        if (q.active_quarter && seeded.quarters[q.active_quarter]) seeded.activeQuarter = q.active_quarter;
        for (const k of ['Q1', 'Q2', 'Q3', 'Q4']) {
          if (q.quarters?.[k]?.target_lu) seeded.quarters[k].targetLu = Number(q.quarters[k].target_lu) || seeded.quarters[k].targetLu;
        }
      }
    } catch {}
  }
  savePortfolioState(seeded);
  return seeded;
}

export function savePortfolioState(state) {
  try {
    mkdirSync(STATE_DIR, { recursive: true });
    writeFileSync(PORTFOLIO_FILE, JSON.stringify(state, null, 2) + '\n');
  } catch {}
}

export function canonicalUnitKey(root) {
  const clean = basename(String(root || '')).trim();
  const parentName = root ? basename(dirname(String(root))).trim() : '';
  if (!/^TC[-_]?\d+/i.test(clean) && /^TC[-_]?\d+/i.test(parentName)) {
    return `${parentName}_${clean}`;
  }
  return clean;
}

export function inferUnitFromFolder(folderName, rootDir = '') {
  const clean = String(folderName || '').trim();
  const parentName = rootDir ? basename(dirname(rootDir)).trim() : '';
  const combined = (!/^TC[-_]?\d+/i.test(clean) && /^TC[-_]?\d+/i.test(parentName))
    ? `${parentName}_${clean}`
    : clean;
  const mTc = /^TC[-_]?(\d+)[-_]L(\d+)[-_]KB(\d+)[-_]LU(\d+)/i.exec(combined);
  if (mTc) {
    const tcNum = mTc[1];
    const topic = tcNum === '002' ? 'Analisis Lingkungan & Tren Kinerja Bisnis'
      : tcNum === '271' ? 'Manajemen Interaksi & Kebutuhan Pelanggan CRM'
      : tcNum === '032' ? 'Merencanakan Interaksi dengan Pelanggan Bisnis'
      : `Kompetensi TC-${tcNum}`;
    const defaultLo = tcNum === '002'
      ? 'Menganalisis lingkungan bisnis, daya saing, dan tren kinerja untuk menyusun rancangan kebutuhan bisnis yang terukur.'
      : tcNum === '271'
        ? 'Mengelola interaksi dan kebutuhan pelanggan secara sistematis melalui kerangka kerja CRM.'
        : tcNum === '032'
          ? 'Merencanakan dan memetakan interaksi strategis dengan pemangku kepentingan pelanggan bisnis untuk membangun hubungan jangka panjang yang terarah.'
          : `Memahami dan menerapkan kompetensi ${topic} (KB${mTc[3]} · LU${mTc[4]}).`;
    return {
      tc: `TC-${tcNum}`,
      level: `L${mTc[2]}`,
      kb: `KB${mTc[3]}`,
      lu: `LU${mTc[4]}`,
      quarter: 'Q4',
      title: `TC-${tcNum} - Level ${mTc[2]} - KB ${mTc[3]} - LU ${mTc[4]} ${topic}`,
      lo: defaultLo,
      pic: 'Tim Learning Development SoGTM',
    };
  }
  const mCrm = /^CRM[-_](.+?)(?:[-_]LU(\d+))?$/i.exec(clean);
  if (mCrm) {
    const human = mCrm[1].replace(/[-_]+/g, ' ').trim();
    return {
      tc: 'TC-271',
      level: 'L3',
      kb: 'KB1',
      lu: mCrm[2] ? `LU${mCrm[2]}` : 'LU2',
      quarter: 'Q4',
      title: `CRM · ${human}`,
    };
  }
  if (clean === 'sogtm-demo') {
    return {
      tc: 'SOGTM',
      level: 'L3',
      kb: 'KB1',
      lu: 'LU1',
      quarter: 'Q4',
      title: 'Showcase Standar Mesin & Studio Learning Video',
    };
  }
  return { tc: '', level: '', kb: '', lu: '', quarter: 'Q4', title: clean.replace(/[-_]+/g, ' ') };
}

// Finds master deliverable MP4s inside a Learning Unit folder, ranking clean/NoCaption/CleanTH masters first so live CC toggle works cleanly.
export function findMasterMp4s(root) {
  const candidates = [];
  const collect = (dir, prefix = '') => {
    let entries; try { entries = readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const e of entries) {
      if (!e.isFile() || !/\.mp4$/i.test(e.name) || e.name.startsWith('.')) continue;
      if (/^(tmp|temp|part|chunk|scene[_-]?\d|shot[_-]?\d|b\d\d|th\d\d|raw[_-])/i.test(e.name)) continue;
      const abs = join(dir, e.name);
      let st; try { st = statSync(abs); } catch { continue; }
      if (st.size < 400_000) continue;
      const n = e.name.toLowerCase();
      const isMasterName = n.includes('video_final') || n.includes('cleanth') || n.includes('withthtext') || n.includes('fullanimasi') || n.includes('final') || n.includes('master') || prefix === 'out/';
      if (!isMasterName && entries.length > 6) continue;
      const rank = (n.includes('cleanth') && n.includes('nocaption')) ? 0
        : n.includes('cleanth') ? 1
        : n.includes('nocaption') ? 2
        : (n.includes('video_final') && !n.includes('withthtext')) ? 3
        : n.includes('1080p') && !n.includes('withthtext') ? 4
        : n.includes('withthtext') ? 5 : 6;
      candidates.push({ rel: prefix + e.name, abs, size: st.size, mtimeMs: st.mtimeMs, rank });
    }
  };
  collect(root, '');
  if (existsSync(join(root, 'out'))) collect(join(root, 'out'), 'out/');
  candidates.sort((a, b) => a.rank - b.rank || b.rel.length - a.rel.length || b.mtimeMs - a.mtimeMs);
  const seenRankSize = new Set();
  return candidates.filter(c => {
    const sig = `${c.rank}|${c.size}`;
    if (seenRankSize.has(sig)) return false;
    seenRankSize.add(sig);
    return true;
  });
}

let probeCache = null;
function getProbes() {
  if (probeCache) return probeCache;
  try { probeCache = JSON.parse(readFileSync(PROBE_CACHE_FILE, 'utf8')); } catch { probeCache = {}; }
  return probeCache;
}
function saveProbes() {
  if (!probeCache) return;
  try { mkdirSync(dirname(PROBE_CACHE_FILE), { recursive: true }); writeFileSync(PROBE_CACHE_FILE, JSON.stringify(probeCache)); } catch {}
}

export function probeMp4Fast(absPath) {
  let st; try { st = statSync(absPath); } catch { return null; }
  if (st.size < 1024) return null;
  const key = `${absPath}|${st.size}|${Math.round(st.mtimeMs)}`;
  const cache = getProbes();
  if (cache[key]) return cache[key];
  const r = spawnSync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,width,height,r_frame_rate', '-of', 'json', absPath,
  ], { encoding: 'utf8', timeout: 5000 });
  if (r.status !== 0) return null;
  try {
    const j = JSON.parse(r.stdout);
    const vs = (j.streams || []).find(s => s.codec_type === 'video') || {};
    const hasAudio = (j.streams || []).some(s => s.codec_type === 'audio');
    const [num, den] = String(vs.r_frame_rate || '30/1').split('/').map(Number);
    const fps = den ? Math.round((num / den) * 100) / 100 : 30;
    const info = {
      width: Number(vs.width) || 1920,
      height: Number(vs.height) || 1080,
      duration: Math.max(0.1, Number(j.format?.duration) || 10),
      fps: fps > 0 && fps <= 120 ? Math.round(fps) : 30,
      hasAudio,
    };
    cache[key] = info;
    saveProbes();
    return info;
  } catch { return null; }
}

const voWordCache = new Map();
function countSpokenTokens(str) {
  return String(str || '').trim().split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
}
function countManifestVoWords(root) {
  try {
    const mf = readdirSync(root).find(f => /^timeline.*manifest\.json$/i.test(f) || f === 'tahap1_timeline_manifest.json' || f === 'scenes_vo_data.json');
    if (mf) {
      const j = JSON.parse(readFileSync(join(root, mf), 'utf8'));
      const arr = Array.isArray(j) ? j : (j.timeline || j.scenes || j.blocks || []);
      const w = arr.reduce((s, b) => s + countSpokenTokens(b.vo || b.script || b.transcript || b.text || ''), 0);
      if (w > 0) return w;
    }
  } catch {}
  return null;
}
export function countVoWords(root) {
  const dirs = [root, join(root, 'transcripts'), join(root, 'vo')].filter(d => existsSync(d));
  const voFiles = [];
  for (const d of dirs) {
    let entries; try { entries = readdirSync(d); } catch { continue; }
    for (const f of entries) {
      if ((/^VO.*\.json$/i.test(f) || /^words_global.*\.json$/i.test(f) || /^whisper.*\.json$/i.test(f) || /^transcript.*\.json$/i.test(f)) && !/_parsed\.json$/i.test(f) && !/valleys/i.test(f) && !/_raw\.json$/i.test(f)) {
        voFiles.push(join(d, f));
      }
    }
    if (voFiles.length) break;
  }
  if (!voFiles.length) return countManifestVoWords(root);
  const sig = voFiles.map(f => { try { return `${f}:${statSync(f).mtimeMs}`; } catch { return f; } }).join('|');
  if (voWordCache.has(root) && voWordCache.get(root).sig === sig) return voWordCache.get(root).words;
  // Prefer a single global words file if present to avoid double-counting VO_master + VO_words
  const globalFile = voFiles.find(f => /words_global|vo_words|vo_full\.json|vo_master|_master\.json/i.test(basename(f)));
  const useFiles = globalFile ? [globalFile] : voFiles.filter(f => /^VO_[1-9]\.json$/i.test(basename(f)) || !voFiles.some(x => /^VO_[1-9]\.json$/i.test(basename(x))));
  let words = 0;
  for (const f of useFiles) {
    try {
      const d = JSON.parse(readFileSync(f, 'utf8'));
      if (Array.isArray(d)) words += d.filter(x => typeof x === 'string' ? /[\p{L}\p{N}]/u.test(x) : /[\p{L}\p{N}]/u.test(x?.word || x?.text || '')).length;
      else if (Array.isArray(d.words)) words += d.words.filter(x => /[\p{L}\p{N}]/u.test(x?.word || x?.text || '')).length;
      else if (Array.isArray(d.transcription)) {
        for (const s of d.transcription) words += countSpokenTokens(s?.text || '');
      } else if (typeof d.text === 'string') words += countSpokenTokens(d.text);
      else if (Array.isArray(d.segments)) {
        for (const s of d.segments) {
          if (Array.isArray(s.words)) words += s.words.filter(x => /[\p{L}\p{N}]/u.test(x?.word || x?.text || '')).length;
          else if (typeof s.text === 'string') words += countSpokenTokens(s.text);
        }
      }
    } catch {}
  }
  const val = words > 0 ? words : countManifestVoWords(root);
  voWordCache.set(root, { sig, words: val });
  return val;
}

export function ensureAudioProxy(absMedia) {
  let st; try { st = statSync(absMedia); } catch { return null; }
  if (st.size < 1024) return null;
  const hash = createHash('sha1').update(`${absMedia}|${st.size}|${Math.round(st.mtimeMs)}`).digest('hex').slice(0, 16);
  mkdirSync(AUDIO_CACHE_DIR, { recursive: true });
  const out = join(AUDIO_CACHE_DIR, `${hash}.m4a`);
  if (existsSync(out) && statSync(out).size > 256) return out;
  const isMp4OrM4a = /\.(mp4|m4a)$/i.test(absMedia);
  let r = isMp4OrM4a ? spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', absMedia, '-vn', '-c:a', 'copy', out], { timeout: 15000 }) : { status: 1 };
  if (r.status !== 0 || !existsSync(out) || statSync(out).size < 256) {
    // Hardware AudioToolbox AAC on macOS is ~10x faster on 60MB PCM WAVs; fallback to native AAC
    const enc = process.platform === 'darwin' ? 'aac_at' : 'aac';
    r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', absMedia, '-vn', '-c:a', enc, '-b:a', '128k', out], { timeout: 25000 });
    if (r.status !== 0 || !existsSync(out) || statSync(out).size < 256) {
      r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-i', absMedia, '-vn', '-c:a', 'aac', '-b:a', '128k', out], { timeout: 25000 });
    }
  }
  return r.status === 0 && existsSync(out) ? out : null;
}

// Formats a raw clause into the official CapCut SOGTM Subtitle Standard (lowercase per clause, preserving acronyms/names, no trailing period)
function formatCapCutClause(rawWords) {
  const joined = rawWords.join(' ').replace(/\s+/g, ' ').replace(/^[—–-]\s*/, '').trim();
  if (!joined) return '';
  const stripped = joined.replace(/[.]+$/g, '').trim();
  return stripped.split(/\s+/).map(tok => {
    const m = /^([^A-Za-z0-9]*)([A-Za-z0-9/-]+)([^A-Za-z0-9]*)$/.exec(tok);
    if (!m) return tok.toLowerCase();
    const [, pre, core, post] = m;
    const low = core.toLowerCase();
    if (KEEP_CASE.has(low)) return pre + KEEP_CASE.get(low) + post;
    if (/^tc-?\d+$/i.test(core) || /^kb\d+$/i.test(core) || /^lu\d+$/i.test(core)) return pre + core.toUpperCase() + post;
    return pre + low + post;
  }).join(' ');
}

// Splits a clean script block into 3-7 word (<= 44 char) CapCut SOGTM clauses distributed across [tStart, tEnd]
function splitScriptToClauses(script, tStart, tEnd) {
  const clean = String(script || '')
    .replace(/\[[^\]]*\]/g, ' ') // remove stage tags like [00:00-00:02.50 Aktivitas Riset Lab]
    .replace(/["""]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!clean || tEnd - tStart < 0.25) return [];
  const tokens = clean.split(' ').filter(Boolean);
  if (!tokens.length) return [];

  const groups = [];
  let cur = [], curLen = 0;
  for (let i = 0; i < tokens.length; i++) {
    const w = tokens[i];
    const nextLen = curLen ? curLen + 1 + w.length : w.length;
    const hardPunct = /[.?!;:]$/.test(w);
    const softPunct = /[,—–]$/.test(w);
    cur.push(w);
    curLen = nextLen;
    const rem = tokens.length - 1 - i;
    const shouldBreak = (
      (cur.length >= 7) ||
      (curLen >= 40 && cur.length >= 3) ||
      (hardPunct && cur.length >= 2 && rem >= 2) ||
      (softPunct && cur.length >= 4 && rem >= 2)
    );
    if (shouldBreak && rem > 0) {
      groups.push(cur);
      cur = [];
      curLen = 0;
    }
  }
  if (cur.length) {
    if (cur.length === 1 && groups.length > 0 && groups[groups.length - 1].join(' ').length < 38) {
      groups[groups.length - 1].push(...cur);
    } else {
      groups.push(cur);
    }
  }

  const weights = groups.map(g => {
    const raw = g.join(' ');
    const punctBonus = (raw.match(/[.?!]/g)?.length || 0) * 6 + (raw.match(/[,;:—–]/g)?.length || 0) * 3.5;
    return Math.max(3, raw.length + punctBonus);
  });
  const totalW = weights.reduce((a, b) => a + b, 0) || 1;
  const span = Math.max(0.2, tEnd - tStart);
  let cursor = tStart;
  const out = [];
  for (let i = 0; i < groups.length; i++) {
    const dur = span * (weights[i] / totalW);
    const s = +cursor.toFixed(3);
    const e = +(i === groups.length - 1 ? tEnd : cursor + dur).toFixed(3);
    cursor += dur;
    const text = formatCapCutClause(groups[i]);
    if (text && e > s + 0.08) out.push({ start: s, end: e, text });
  }
  return out;
}

function parseClockSec(str) {
  const m = /(\d+):(\d+(?:\.\d+)?)/.exec(String(str || ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
}

function cleanShortTitle(raw, fallback) {
  let s = String(raw || '').replace(/\s+/g, ' ').trim();
  if (!s) return fallback;
  if (s.includes('—')) s = s.split('—').pop().trim();
  if (s.includes('·')) {
    const parts = s.split('·').map(x => x.trim()).filter(Boolean);
    s = parts.slice(0, 2).join(' · ');
  }
  return s.length > 54 ? s.slice(0, 52).trim() + '…' : s;
}

function parseStoryboardHtmlBlocks(root) {
  let entries; try { entries = readdirSync(root); } catch { return null; }
  const sbFile = entries.find(f => /^Storyboard_Master_Sheet.*\.html$/i.test(f));
  if (!sbFile) return null;
  let html; try { html = readFileSync(join(root, sbFile), 'utf8'); } catch { return null; }
  const cards = [...html.matchAll(/<div class="mcard">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/g)];
  const blocks = [];
  // Simpler robust split on `<div class="mcard">`
  const chunks = html.split('<div class="mcard">').slice(1);
  let voOffsetSec = 0;
  for (let i = 0; i < chunks.length; i++) {
    const ch = chunks[i];
    const mCode = /class="mcode"[^>]*>([^<]+)</.exec(ch);
    const mTime = /class="mtime"[^>]*>([^<]+)</.exec(ch);
    const mEnv = /class="menv"[^>]*>([\s\S]*?)<\/div>/.exec(ch);
    const mVo = /class="mvo"[^>]*>([\s\S]*?)<\/div>/.exec(ch);
    if (!mTime) continue;
    const parts = mTime[1].split(/[–—-]/);
    const vStart = parseClockSec(parts[0]);
    const vEnd = parseClockSec(parts[1]);
    if (!Number.isFinite(vStart) || !Number.isFinite(vEnd) || vEnd <= vStart) continue;
    const rawCode = (mCode ? mCode[1] : `S${String(i + 1).padStart(2, '0')}`).replace(/^BLOK\s*\d+\s*·\s*/i, '').trim();
    const rawVo = (mVo ? mVo[1] : '').replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
    let voStart = vStart;
    const preTag = /\[(\d+:\d+(?:\.\d+)?)[–—-](\d+:\d+(?:\.\d+)?)[^\]]*\]/.exec(rawVo);
    if (preTag) {
      const preEnd = parseClockSec(preTag[2]);
      if (Number.isFinite(preEnd) && preEnd > vStart && preEnd < vEnd) {
        voStart = preEnd;
        if (i === 0) voOffsetSec = preEnd;
      }
    }
    const envClean = (mEnv ? mEnv[1] : '').replace(/<[^>]+>/g, '').replace(/&rarr;|→/g, '->').replace(/&amp;/g, '&');
    blocks.push({
      code: rawCode || `B${String(i + 1).padStart(2, '0')}`,
      title: cleanShortTitle(envClean, `Scene ${i + 1}`),
      start: vStart,
      end: vEnd,
      voStart,
      voEnd: vEnd,
      vo: rawVo,
    });
  }
  return blocks.length >= 2 ? { blocks, voOffsetSec } : null;
}

function parseRenderScriptBlocks(root) {
  let entries; try { entries = readdirSync(root); } catch { return null; }
  const scriptFile = entries.find(f => /^render_.*final.*\.mjs$/i.test(f));
  if (!scriptFile) return null;
  let txt; try { txt = readFileSync(join(root, scriptFile), 'utf8'); } catch { return null; }
  const introM = /INTRO_PRE_VO_SEC\s*=\s*([\d.]+)/.exec(txt);
  const voOffsetSec = introM ? Number(introM[1]) || 0 : 0;
  const arrM = /const\s+(?:MASTER_)?BLOCKS\s*=\s*\[([\s\S]*?)\];/.exec(txt);
  if (!arrM) return voOffsetSec ? { blocks: null, voOffsetSec } : null;
  const blocks = [];
  for (const m of arrM[1].matchAll(/\{\s*idx:\s*\d+,\s*code:\s*['"]([^'"]+)['"][^}]*vStart:\s*([\d.]+),\s*vEnd:\s*([\d.]+)/g)) {
    const start = Number(m[2]), end = Number(m[3]);
    if (end > start) blocks.push({ code: m[1], title: `Blok ${m[1]}`, start, end, voStart: blocks.length === 0 ? Math.min(end, start + voOffsetSec) : start, voEnd: end, vo: '' });
  }
  return { blocks: blocks.length >= 2 ? blocks : null, voOffsetSec };
}

function parseManifestBlocks(root) {
  let entries; try { entries = readdirSync(root); } catch { return null; }
  const mf = entries.find(f => f === 'timeline_final_manifest.json')
    || entries.find(f => /^timeline.*manifest\.json$/i.test(f))
    || entries.find(f => f === 'tahap1_timeline_manifest.json')
    || entries.find(f => f === 'scenes_vo_data.json');
  if (!mf) return null;
  let j; try { j = JSON.parse(readFileSync(join(root, mf), 'utf8')); } catch { return null; }
  const arr = Array.isArray(j) ? j : (j.timeline || j.scenes || j.blocks || []);
  if (!Array.isArray(arr) || arr.length < 2) return null;
  let voOffsetSec = 0;
  const blocks = [];
  for (let i = 0; i < arr.length; i++) {
    const b = arr[i];
    const start = Number(b.vStart ?? b.voStart ?? b.startTime ?? b.start ?? NaN);
    const dur = Number(b.dur ?? b.duration ?? NaN);
    const end = Number.isFinite(Number(b.vEnd ?? b.voEnd ?? b.endTime ?? b.end))
      ? Number(b.vEnd ?? b.voEnd ?? b.endTime ?? b.end)
      : (Number.isFinite(start) && Number.isFinite(dur) ? start + dur : NaN);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start + 0.05) continue;
    const rawCode = String(b.code || b.id || `S${String(i + 1).padStart(2, '0')}`).replace(/^seg\d+_/i, '').toUpperCase();
    const title = cleanShortTitle(b.envName || b.shotLabel || (b.letter && b.word ? `${b.letter} · ${b.word}` : b.word) || b.title || b.label, `Scene ${i + 1}`);
    const voStart = b.voStartLocal !== undefined ? Math.min(end, start + Number(b.voStartLocal)) : start;
    const voEnd = b.voEndLocal !== undefined ? Math.min(end, start + Number(b.voEndLocal)) : end;
    if (i === 0 && voStart > start) voOffsetSec = voStart - start;
    let thumbUrl = null;
    const candFiles = [
      b.file,
      `s${rawCode.toLowerCase()}.jpg`,
      `${rawCode.toLowerCase()}.jpg`,
    ].filter(Boolean);
    for (const subDir of ['storyboard', 'Storyboard_Preview', '']) {
      for (const cf of candFiles) {
        const relPath = subDir ? `${subDir}/${cf}` : cf;
        if (existsSync(join(root, relPath))) { thumbUrl = relPath; break; }
      }
      if (thumbUrl) break;
    }
    blocks.push({
      code: rawCode,
      title,
      start,
      end,
      voStart,
      voEnd,
      vo: b.vo || b.script || b.transcript || '',
      words: Array.isArray(b.words) ? b.words : null,
      thumbUrl,
    });
  }
  return blocks.length >= 2 ? { blocks, voOffsetSec } : null;
}

function readTranscriptClausesFallback(root, voOffsetSec, totalDur) {
  const tDir = existsSync(join(root, 'transcripts')) ? join(root, 'transcripts') : join(root, 'vo');
  if (!existsSync(tDir)) return { clauses: [], segments: [] };
  let files; try { files = readdirSync(tDir).filter(f => /\.json$/i.test(f) && !/_parsed\.json$/i.test(f) && !/valleys/i.test(f) && !/_raw\.json$/i.test(f)); } catch { return { clauses: [], segments: [] }; }
  if (!files.length) return { clauses: [], segments: [] };
  const preferred = files.find(f => /vo_words|words_global|vo_master|_master\.json|vo_full|horror/i.test(f));
  const targetFiles = preferred ? [preferred] : files.filter(f => /^VO_[1-9]\.json$/i.test(f));
  const useList = targetFiles.length ? targetFiles.sort() : [files[0]];

  const words = [];
  const segments = [];
  let offset = voOffsetSec || 0;
  for (const f of useList) {
    try {
      const d = JSON.parse(readFileSync(join(tDir, f), 'utf8'));
      let maxEnd = 0;
      if (Array.isArray(d)) {
        for (const w of d) {
          const s = Number(w.start ?? w.t0 ?? 0) + offset, e = Number(w.end ?? w.t1 ?? s + 0.2) + offset;
          if (w.word || w.w) { words.push({ word: String(w.word || w.w).trim(), start: s, end: e }); if (e > maxEnd) maxEnd = e; }
        }
      } else if (Array.isArray(d.words)) {
        for (const w of d.words) {
          const s = Number(w.start ?? w.t0 ?? 0) + offset, e = Number(w.end ?? w.t1 ?? s + 0.2) + offset;
          if (w.word || w.w) { words.push({ word: String(w.word || w.w).trim(), start: s, end: e }); if (e > maxEnd) maxEnd = e; }
        }
      } else if (Array.isArray(d.segments)) {
        for (const seg of d.segments) {
          const ss = Number(seg.start || 0) + offset, se = Number(seg.end || ss + 1) + offset;
          if (se > maxEnd) maxEnd = se;
          if (seg.text) segments.push({ start: ss, end: se, text: String(seg.text).trim() });
          if (Array.isArray(seg.words)) {
            for (const w of seg.words) {
              const s = Number(w.start ?? ss) + offset, e = Number(w.end ?? s + 0.2) + offset;
              if (w.word) words.push({ word: String(w.word).trim(), start: s, end: e });
            }
          }
        }
      }
      if (useList.length > 1 && maxEnd > offset) offset = maxEnd + 0.35;
    } catch {}
  }

  const clauses = [];
  if (words.length >= 4) {
    let cur = [], s0 = 0;
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      if (!w.word || w.start >= totalDur) continue;
      if (!cur.length) s0 = w.start;
      cur.push(w.word);
      const next = words[i + 1];
      const gap = next ? next.start - w.end : 9;
      const charLen = cur.join(' ').length;
      if (cur.length >= 7 || (charLen >= 40 && cur.length >= 3) || gap >= 0.45 || /[.?!]$/.test(w.word)) {
        const text = formatCapCutClause(cur);
        if (text) clauses.push({ start: +Math.max(0, s0).toFixed(3), end: +Math.min(totalDur, w.end).toFixed(3), text });
        cur = [];
      }
    }
    if (cur.length) {
      const text = formatCapCutClause(cur);
      if (text) clauses.push({ start: +Math.max(0, s0).toFixed(3), end: +Math.min(totalDur, words[words.length - 1].end).toFixed(3), text });
    }
  } else if (segments.length) {
    for (const seg of segments) {
      if (seg.start < totalDur) clauses.push(...splitScriptToClauses(seg.text, seg.start, Math.min(totalDur, seg.end)));
    }
  }
  return { clauses, segments };
}

function resolveBlockWordTime(b, wObj) {
  if (wObj.gStart !== undefined && wObj.gEnd !== undefined) {
    return [Number(wObj.gStart), Number(wObj.gEnd)];
  }
  const ltS = wObj.lt_s ?? wObj.ltStart;
  const ltE = wObj.lt_e ?? wObj.ltEnd;
  if (ltS !== undefined && ltE !== undefined) {
    return [b.start + Number(ltS), b.start + Number(ltE)];
  }
  const rawS = Number(wObj.t0 ?? wObj.start ?? 0);
  const rawE = Number(wObj.t1 ?? wObj.end ?? rawS);
  if (b.start > 0.5 && rawS >= b.start - 0.08) {
    return [rawS, rawE];
  }
  return [b.start + rawS, b.start + rawE];
}

function buildCaptionsFromBlocks(blocks, root, voOffsetSec, totalDur) {
  const out = [];
  let hasScript = false;
  for (const b of blocks) {
    if (Array.isArray(b.words) && b.words.length) {
      hasScript = true;
      let cur = [], s0 = 0;
      for (let i = 0; i < b.words.length; i++) {
        const tok = String(b.words[i].w ?? b.words[i].word ?? '').trim();
        if (!tok) continue;
        const [ws, we] = resolveBlockWordTime(b, b.words[i]);
        if (/^[,.;:!?—–-]+$/.test(tok)) {
          if (cur.length) cur[cur.length - 1] += tok;
          if (/[.!?]$/.test(tok) && cur.length >= 2) {
            const text = formatCapCutClause(cur);
            if (text && we > s0) out.push({ start: +s0.toFixed(3), end: +Math.min(totalDur, we).toFixed(3), text });
            cur = [];
          }
          continue;
        }
        if (!cur.length) s0 = ws;
        cur.push(tok);
        if (cur.length >= 6 || cur.join(' ').length >= 38) {
          const text = formatCapCutClause(cur);
          if (text && we > s0) out.push({ start: +s0.toFixed(3), end: +Math.min(totalDur, we).toFixed(3), text });
          cur = [];
        }
      }
      if (cur.length) {
        const last = b.words[b.words.length - 1];
        const [, we] = resolveBlockWordTime(b, last);
        const text = formatCapCutClause(cur);
        if (text && we > s0) out.push({ start: +s0.toFixed(3), end: +Math.min(totalDur, we).toFixed(3), text });
      }
    } else if (b.vo && String(b.vo).trim()) {
      hasScript = true;
      out.push(...splitScriptToClauses(b.vo, Math.max(0, b.voStart ?? b.start), Math.min(totalDur, b.voEnd ?? b.end)));
    }
  }
  if (hasScript && out.length) return out;
  return readTranscriptClausesFallback(root, voOffsetSec, totalDur).clauses;
}

const SFX_KEY_META = {
  pops: ['Pop Utama', 1],
  subPops: ['Pop Item', 0],
  microPops: ['Pop Beruntun', 0],
  bounces: ['Bounce', 1],
  springs: ['Spring Hop', 2],
  checks: ['Chime ✓', 2],
  tealChimes: ['Chime Emas', 2],
  steppers: ['Stepper', 2],
  crosses: ['Alert !', 2],
  radars: ['Radar !', 2],
  swooshes: ['Whoosh Geser', 3],
  splitScreens: ['Split Wipe', 3],
  swells: ['Swell / Riser', 3],
  distHits: ['Impact Hit', 3],
  arrowImpact: ['Arrow Hit', 3],
  bags: ['Foley Tas', 3],
  poles: ['Foley Tongkat', 3],
  footsteps: ['Langkah Kaki', 1],
  cloths: ['Foley Jaket', 2],
  flips: ['Foley Kertas', 2],
  multis: ['Map Kertas', 3],
  locks: ['Kunci Mekanik', 3],
  gears: ['Roda Gigi', 3],
  poofs: ['Poof Transisi', 2],
  morphs: ['Morph Shimmer', 2],
  focusAirs: ['Desir Fokus', 2],
  chats: ['Notif Chat', 2],
  clicks: ['Klik UI', 1],
};

function extractProjectSfxCues(root, scenes, totalDur) {
  let entries; try { entries = readdirSync(root); } catch { return []; }
  const byCode = new Map();
  for (const s of scenes) {
    if (s.code) byCode.set(String(s.code).toUpperCase(), s);
  }
  const rawCues = [];

  // 1. Check JSON event files (e.g., provisional_events_*.json or render/events_*.json)
  const eventJsonCandidates = [
    ...entries.filter(f => /^(?:provisional_events|events).*\.json$/i.test(f)).map(f => join(root, f)),
    ...(existsSync(join(root, 'render'))
      ? (() => { try { return readdirSync(join(root, 'render')).filter(f => /^(?:provisional_events|events).*\.json$/i.test(f)).map(f => join(root, 'render', f)); } catch { return []; } })()
      : []),
  ];
  for (const ef of eventJsonCandidates) {
    try {
      const ej = JSON.parse(readFileSync(ef, 'utf8'));
      const evArr = Array.isArray(ej) ? ej : (Array.isArray(ej.events) ? ej.events : []);
      if (!evArr.length) continue;
      for (const ev of evArr) {
        const gt = +Number(ev.t ?? ev.time ?? NaN).toFixed(3);
        if (!Number.isFinite(gt) || gt < 0 || gt >= totalDur) continue;
        const scHit = scenes.find(s => gt >= s.clipFrom - 0.02 && gt < s.clipFrom + s.clipDur + 0.02);
        const rawLbl = String(ev.label || ev.type || 'SFX').trim();
        const codeMatch = /^(\d{2}[A-Z]|B\d{2}|S\d{2})\b/i.exec(rawLbl);
        const scCode = codeMatch ? codeMatch[1].toUpperCase() : (scHit?.code || '');
        const cleanLbl = rawLbl.replace(/^(\d{2}[A-Z]|B\d{2}|S\d{2})(?:->\d{2}[A-Z])?\s*/i, '').trim() || String(ev.type || 'SFX');
        rawCues.push({ time: gt, dur: 0.28, label: cleanLbl.slice(0, 32), prio: 2, scene: scCode });
      }
      if (rawCues.length) break;
    } catch {}
  }

  // 2. Fallback to render_*final*.mjs / finalize_*.mjs scripts
  const scriptFiles = entries
    .filter(f => /^(?:render_.*final|finalize_).*\.mjs$/i.test(f))
    .sort((a, b) => (/^render_/i.test(b) - /^render_/i.test(a)) || a.localeCompare(b));

  for (const sf of (rawCues.length ? [] : scriptFiles)) {
    let txt; try { txt = readFileSync(join(root, sf), 'utf8'); } catch { continue; }
    // Extract SCENE_SFX_MAP or ACTION_CUES object literal
    const mapMatch = /const\s+(?:SCENE_SFX_MAP|ACTION_CUES)\s*=\s*\{([\s\S]*?)\n  \};/.exec(txt);
    if (mapMatch) {
      const mapBody = mapMatch[1];
      for (const blkMatch of mapBody.matchAll(/\b([A-Za-z0-9_]+)\s*:\s*\{([\s\S]*?)\n    \}/g)) {
        const code = blkMatch[1].toUpperCase();
        const sc = byCode.get(code) || byCode.get('SCENE ' + code.replace(/^S/, ''));
        if (!sc) continue;
        const propsBody = blkMatch[2];
        for (const propMatch of propsBody.matchAll(/(\w+)\s*:\s*\[((?:[^\[\]]*|\[[^\]]*\])*)\]/g)) {
          const prop = propMatch[1];
          const meta = SFX_KEY_META[prop] || [prop, 1];
          const arrStr = propMatch[2];
          const tupleMatches = [...arrStr.matchAll(/\[\s*([\d.]+)/g)];
          const nums = tupleMatches.length
            ? tupleMatches.map(m => Number(m[1]))
            : [...arrStr.matchAll(/(?:^|,)\s*([\d.]+)/g)].map(m => Number(m[1]));
          for (const lt of nums) {
            if (!Number.isFinite(lt) || lt < 0 || lt > sc.clipDur + 0.2) continue;
            const gt = +(sc.clipFrom + lt).toFixed(3);
            if (gt < totalDur) rawCues.push({ time: gt, dur: 0.28, label: meta[0], prio: meta[1], scene: code });
          }
        }
      }
    }
    // Also extract PILL_SCHEDULE (typewriting SFX) & LATERAL_TRUCK_MOVES (camera whoosh)
    const pillMatch = /const\s+PILL_SCHEDULE\s*=\s*\{([\s\S]*?)\n  \};/.exec(txt);
    if (pillMatch) {
      for (const bm of pillMatch[1].matchAll(/\b([A-Za-z0-9_]+)\s*:\s*\[([\s\S]*?)\]/g)) {
        const sc = byCode.get(bm[1].toUpperCase());
        if (!sc) continue;
        for (const tm of bm[2].matchAll(/\[\s*([\d.]+)\s*,\s*['"]([^'"]{1,24})/g)) {
          const gt = +(sc.clipFrom + Number(tm[1])).toFixed(3);
          if (gt < totalDur) rawCues.push({ time: gt, dur: 0.45, label: 'Ketik Teks', prio: 2, scene: sc.code });
        }
      }
    }
    const truckMatch = /const\s+LATERAL_TRUCK_MOVES\s*=\s*\{([\s\S]*?)\n  \};/.exec(txt);
    if (truckMatch) {
      for (const bm of truckMatch[1].matchAll(/\b([A-Za-z0-9_]+)\s*:\s*\[([\s\S]*?)\]/g)) {
        const sc = byCode.get(bm[1].toUpperCase());
        if (!sc) continue;
        for (const tm of bm[2].matchAll(/\[\s*([\d.]+)\s*,\s*([\d.]+)\s*\]/g)) {
          const gt = +(sc.clipFrom + Number(tm[1])).toFixed(3);
          const dur = Math.max(0.25, Math.min(0.8, Number(tm[2]) - Number(tm[1])));
          if (gt < totalDur) rawCues.push({ time: gt, dur: +dur.toFixed(2), label: 'Whoosh Kamera', prio: 3, scene: sc.code });
        }
      }
    }
    if (rawCues.length) break;
  }

  rawCues.sort((a, b) => a.time - b.time || b.prio - a.prio);
  const deduped = [];
  for (const c of rawCues) {
    const prev = deduped[deduped.length - 1];
    if (prev && c.time - prev.time < 0.16) {
      if (c.prio > prev.prio) deduped[deduped.length - 1] = c;
      continue;
    }
    deduped.push(c);
  }
  return deduped.map(({ prio, ...rest }) => rest);
}

function discoverAudioStems(root, idx, mp4, info, voOffsetSec) {
  if (!info.hasAudio) return [];
  const masterUrl = `__virtual_audio.m4a?v=${idx}`;
  const candidates = [];
  for (const sub of ['', 'vo', 'audio', 'render']) {
    const dir = sub ? join(root, sub) : root;
    if (!existsSync(dir)) continue;
    let list; try { list = readdirSync(dir); } catch { continue; }
    for (const f of list) {
      if (!/\.(wav|m4a|mp3)$/i.test(f) || f.startsWith('.')) continue;
      const abs = join(dir, f);
      let st; try { st = statSync(abs); } catch { continue; }
      if (st.size < 45_000) continue;
      candidates.push({ rel: sub ? `${sub}/${f}` : f, name: f, abs, size: st.size });
    }
  }

  const cleanVo = candidates.find(c => /^vo_master_unbroken\.wav$/i.test(c.name))
    || candidates.find(c => /^Master_VO_Clean\.wav$/i.test(c.name))
    || candidates.find(c => /^vo_master(?:[_-][a-z0-9_]+)?\.(wav|m4a|mp3)$/i.test(c.name))
    || candidates.find(c => /^vo\.wav$/i.test(c.name))
    || candidates.find(c => /^VO_Full.*\.(wav|mp3)$/i.test(c.name))
    || candidates.find(c => /^vo_horror_\d+s\.wav$/i.test(c.name));

  const dedicatedBgm = candidates.find(c => /bgm|musik/i.test(c.name));
  const dedicatedSfx = candidates.find(c => /(?:^|_)sfx_(?:ducked|raw|bed|stem|master|track)/i.test(c.name));

  let voTrack = null;
  if (cleanVo) {
    const voProbe = probeMp4Fast(cleanVo.abs);
    if (voProbe && voProbe.duration > 2 && voProbe.duration <= info.duration * 1.25 + 15) {
      const voStart = Math.abs(voProbe.duration - info.duration) <= 1.6 ? 0 : (voOffsetSec || 0);
      voTrack = { file: `__virtual_audio.m4a?stem=${encodeURIComponent(cleanVo.rel)}`, label: 'Voice Over (Narator)', role: 'vo', start: +voStart.toFixed(3), volume: 1 };
    }
  }
  if (!voTrack) {
    voTrack = { file: masterUrl, virtualSplit: 'vo', label: 'Voice Over / Vokal Utama', role: 'vo', start: 0, volume: 1 };
  }

  let musicTrack = null;
  if (dedicatedBgm) {
    const bp = probeMp4Fast(dedicatedBgm.abs);
    if (bp && bp.duration > 2) {
      musicTrack = { file: `__virtual_audio.m4a?stem=${encodeURIComponent(dedicatedBgm.rel)}`, label: 'Musik & Ambience', role: 'music', start: 0, volume: 0.85 };
    }
  }

  let sfxTrack = null;
  if (dedicatedSfx) {
    const sp = probeMp4Fast(dedicatedSfx.abs);
    if (sp && sp.duration > 2) {
      const sfxUrl = `__virtual_audio.m4a?stem=${encodeURIComponent(dedicatedSfx.rel)}`;
      const shareNonVoSplit = !musicTrack;
      sfxTrack = {
        file: sfxUrl,
        ...(shareNonVoSplit ? { virtualSplit: 'sfx', cleanNonVoStem: true } : {}),
        label: 'SFX & Foley',
        role: 'sfx',
        start: 0,
        volume: 1,
      };
      if (shareNonVoSplit) {
        musicTrack = {
          file: sfxUrl,
          virtualSplit: 'music',
          cleanNonVoStem: true,
          label: 'Musik & Ambience',
          role: 'music',
          start: 0,
          volume: 1,
        };
      }
    }
  }
  if (!musicTrack) {
    musicTrack = { file: masterUrl, virtualSplit: 'music', label: 'Musik & Ambience', role: 'music', start: 0, volume: 1 };
  }
  if (!sfxTrack) {
    sfxTrack = { file: masterUrl, virtualSplit: 'sfx', label: 'SFX & Foley', role: 'sfx', start: 0, volume: 1 };
  }

  return [voTrack, musicTrack, sfxTrack];
}

const virtualDataCache = new Map();
const VIRTUAL_CACHE_MAX = 40;
export function buildVirtualProjectData(root, idx, mp4, info, sogtm) {
  let extraMtime = 0;
  try {
    for (const f of readdirSync(root)) {
      if (/^(timeline.*manifest|VO_.*)\.json$/i.test(f)) {
        const mt = statSync(join(root, f)).mtimeMs || 0;
        if (mt > extraMtime) extraMtime = mt;
      }
    }
  } catch {}
  const cacheKey = `${root}|${idx}|${mp4.rel}|${Math.round(mp4.mtimeMs)}|${Math.round(extraMtime)}`;
  if (virtualDataCache.has(cacheKey)) {
    const hit = virtualDataCache.get(cacheKey);
    virtualDataCache.delete(cacheKey);
    virtualDataCache.set(cacheKey, hit);
    return { ...hit, sogtm };
  }
  const fps = info.fps || 30;
  const totalDur = Math.max(1 / fps, Math.round(info.duration * fps) / fps);
  const sceneFile = `__virtual_scene.html?v=${idx}`;

  const fromManifest = parseManifestBlocks(root);
  const fromSb = !fromManifest ? parseStoryboardHtmlBlocks(root) : null;
  const fromScript = (!fromManifest && !fromSb) ? parseRenderScriptBlocks(root) : null;
  const scriptOffset = fromScript?.voOffsetSec || parseRenderScriptBlocks(root)?.voOffsetSec || 0;
  const voOffsetSec = fromManifest?.voOffsetSec || fromSb?.voOffsetSec || scriptOffset || 0;

  let rawBlocks = fromManifest?.blocks || fromSb?.blocks || fromScript?.blocks || null;
  let fallbackTranscript = null;
  if (!rawBlocks) {
    fallbackTranscript = readTranscriptClausesFallback(root, voOffsetSec, totalDur);
    if (fallbackTranscript.segments.length >= 2) {
      // Group transcript segments into ~10-16s natural scene blocks
      const grouped = [];
      let gStart = 0, gTexts = [];
      for (let i = 0; i < fallbackTranscript.segments.length; i++) {
        const seg = fallbackTranscript.segments[i];
        gTexts.push(seg.text);
        const gEnd = i === fallbackTranscript.segments.length - 1 ? totalDur : seg.end;
        if (gEnd - gStart >= 10 || i === fallbackTranscript.segments.length - 1) {
          grouped.push({
            code: `S${String(grouped.length + 1).padStart(2, '0')}`,
            title: cleanShortTitle(gTexts[0], `Scene ${grouped.length + 1}`),
            start: gStart,
            end: Math.min(totalDur, gEnd),
            voStart: gStart,
            voEnd: Math.min(totalDur, gEnd),
            vo: gTexts.join(' '),
          });
          gStart = Math.min(totalDur, gEnd);
          gTexts = [];
        }
      }
      if (grouped.length >= 2) rawBlocks = grouped;
    }
  }
  if (!rawBlocks && totalDur > 20) {
    const step = totalDur <= 90 ? 15 : 20;
    const n = Math.max(2, Math.round(totalDur / step));
    rawBlocks = Array.from({ length: n }, (_, i) => ({
      code: `P${String(i + 1).padStart(2, '0')}`,
      title: `Bagian ${i + 1}`,
      start: (i / n) * totalDur,
      end: ((i + 1) / n) * totalDur,
      vo: '',
    }));
  }

  // Normalize blocks into contiguous, frame-exact scenes with zero drift
  let scenes;
  if (rawBlocks && rawBlocks.length >= 2) {
    scenes = [];
    let cursor = 0;
    for (let i = 0; i < rawBlocks.length; i++) {
      const b = rawBlocks[i];
      if (cursor >= totalDur - 0.2) break;
      const targetEnd = i === rawBlocks.length - 1 ? totalDur : Math.min(totalDur, Math.max(cursor + 0.5, b.end));
      const clipDur = Math.max(1 / fps, Math.round((targetEnd - cursor) * fps) / fps);
      const codeStr = b.code || `S${String(i + 1).padStart(2, '0')}`;
      const rawTtl = String(b.title || `Scene ${i + 1}`);
      const dedupTtl = codeStr ? rawTtl.replace(new RegExp(`^${codeStr.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')}\\s*[·•—:-]\\s*`, 'i'), '') : rawTtl;
      scenes.push({
        file: sceneFile,
        clipFrom: +cursor.toFixed(4),
        clipDur: +clipDur.toFixed(4),
        code: codeStr,
        label: `${codeStr} · ${dedupTtl}`,
        ...(b.thumbUrl ? { thumbUrl: b.thumbUrl } : {}),
      });
      cursor = +(cursor + clipDur).toFixed(4);
    }
    if (scenes.length) {
      const last = scenes[scenes.length - 1];
      const rem = +(totalDur - (last.clipFrom + last.clipDur)).toFixed(4);
      if (Math.abs(rem) > 0.001 && last.clipDur + rem >= 1 / fps) {
        last.clipDur = +(last.clipDur + rem).toFixed(4);
      }
    }
  } else {
    scenes = [{ file: sceneFile, clipFrom: 0, clipDur: totalDur, code: 'S01', label: basename(mp4.rel, '.mp4') }];
  }

  const captions = rawBlocks
    ? buildCaptionsFromBlocks(rawBlocks, root, voOffsetSec, totalDur)
    : (fallbackTranscript?.clauses || []);
  const audio = discoverAudioStems(root, idx, mp4, info, voOffsetSec);
  const sfxCues = extractProjectSfxCues(root, scenes, totalDur);
  const voWords = countVoWords(root);

  const payload = {
    fps,
    virtual: true,
    masterMp4: mp4.rel,
    masterAudioUrl: info.hasAudio ? `__virtual_audio.m4a?v=${idx}` : null,
    voWords,
    scenes,
    audio,
    captions,
    sfxCues,
  };
  if (virtualDataCache.size >= VIRTUAL_CACHE_MAX) {
    const oldest = virtualDataCache.keys().next().value;
    if (oldest !== undefined) virtualDataCache.delete(oldest);
  }
  virtualDataCache.set(cacheKey, payload);
  return { ...payload, sogtm };
}

export function buildCapCutAss(captions, width = 1920, height = 1080) {
  const k = height / 1080;
  const fontSize = Math.round(30 * k);
  const marginV = Math.round((height - height * 0.8653) - 18 * k);
  const fmtAss = sec => {
    const s = Math.max(0, sec);
    const hh = Math.floor(s / 3600);
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const ss = String(Math.floor(s % 60)).padStart(2, '0');
    const cs = String(Math.floor((s % 1) * 100)).padStart(2, '0');
    return `${hh}:${mm}:${ss}.${cs}`;
  };
  const header = [
    '[Script Info]',
    'ScriptType: v4.00+',
    `PlayResX: ${width}`,
    `PlayResY: ${height}`,
    'ScaledBorderAndShadow: yes',
    '',
    '[V4+ Styles]',
    'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
    // &H737C7A05 = BGR for #057A7C at ~55% opacity (alpha 0x73 = 115/255 -> 55% opaque)
    `Style: CapCutSOGTM,Poppins SemiBold,${fontSize},&H00FFFFFF,&H00FFFFFF,&H737C7A05,&H737C7A05,0,0,0,0,100,100,0,0,3,${Math.round(18 * k)},0,2,${Math.round(192 * k)},${Math.round(192 * k)},${marginV},1`,
    '',
    '[Events]',
    'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text',
  ];
  const events = (captions || []).map(c => {
    const txt = String(c.text || '').replace(/\r?\n/g, ' ').replace(/[{}]/g, '');
    return `Dialogue: 0,${fmtAss(c.start)},${fmtAss(c.end)},CapCutSOGTM,,0,0,0,,  ${txt}  `;
  });
  return [...header, ...events, ''].join('\n');
}

export function virtualSceneHtml(relVideo, info, mtimeMs = 0) {
  const w = info?.width || 1920, h = info?.height || 1080, dur = info?.duration || 10;
  const bustRel = mtimeMs ? `${relVideo}${relVideo.includes('?') ? '&' : '?'}m=${Math.round(mtimeMs)}` : relVideo;
  return `<!doctype html><html><head><meta charset="utf-8"><title>${basename(relVideo)}</title></head>
<body style="margin:0;background:#000"><canvas id="c"></canvas>
<script type="module">
const S = Number(new URLSearchParams(location.search).get('scale') || 1);
const W = ${w}, H = ${h};
const canvas = document.getElementById('c');
canvas.width = Math.round(W * S); canvas.height = Math.round(H * S);
const ctx = canvas.getContext('2d', { alpha: false });
window.TOTAL = ${dur.toFixed(4)};

const vid = document.createElement('video');
vid.muted = true;
vid.playsInline = true;
vid.preload = 'auto';
vid.src = ${JSON.stringify(bustRel)};

window.ready = new Promise((resolve) => {
  let settled = false;
  const done = () => {
    if (settled) return;
    settled = true;
    if (Number.isFinite(vid.duration) && vid.duration > 0.1) window.TOTAL = vid.duration;
    try { if (vid.readyState >= 2) ctx.drawImage(vid, 0, 0, canvas.width, canvas.height); } catch {}
    resolve();
  };
  vid.addEventListener('loadeddata', done, { once: true });
  vid.addEventListener('canplay', done, { once: true });
  vid.addEventListener('error', done, { once: true });
  setTimeout(done, 3500);
  vid.load();
});

let qChain = Promise.resolve();
window.renderAt = (t) => {
  const run = async () => {
    await window.ready;
    const maxT = Math.max(0, (Number.isFinite(vid.duration) && vid.duration > 0.1 ? vid.duration : window.TOTAL) - 0.02);
    const clamped = Math.max(0, Math.min(maxT, Number(t) || 0));
    if (Math.abs(vid.currentTime - clamped) > 0.008 || vid.readyState < 2) {
      await new Promise((res) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          vid.removeEventListener('seeked', finish);
          res();
        };
        vid.addEventListener('seeked', finish, { once: true });
        setTimeout(finish, 320);
        try { vid.currentTime = clamped; } catch { finish(); }
      });
    }
    try {
      if (vid.readyState >= 2) ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
    } catch {}
  };
  qChain = qChain.then(run, run);
  return qChain;
};
const q = new URLSearchParams(location.search);
if (q.has('t')) window.ready.then(() => window.renderAt(Number(q.get('t'))));
</script></body></html>`;
}

export function discoverWorkspaceLearningUnits(workspace) {
  const found = [];
  let entries; try { entries = readdirSync(workspace, { withFileTypes: true }); } catch { return found; }
  for (const e of entries) {
    if (!e.isDirectory() || e.name.startsWith('.') || SKIP_TOP_DIRS.has(e.name)) continue;
    const dir = join(workspace, e.name);
    if (existsSync(join(dir, 'project.json'))) continue;
    const mp4s = findMasterMp4s(dir);
    if (mp4s.length) {
      found.push({ root: dir, mp4s });
      continue;
    }
    // Check 1 level deeper for competency parent folders (e.g., TC032_L3/KB1_LU1)
    let subEntries; try { subEntries = readdirSync(dir, { withFileTypes: true }); } catch { continue; }
    for (const sub of subEntries) {
      if (!sub.isDirectory() || sub.name.startsWith('.') || SKIP_TOP_DIRS.has(sub.name)) continue;
      const subDir = join(dir, sub.name);
      if (existsSync(join(subDir, 'project.json'))) continue;
      const subMp4s = findMasterMp4s(subDir);
      if (subMp4s.length) found.push({ root: subDir, mp4s: subMp4s });
    }
  }
  return found;
}

export function resolveUnitMeta(root, projectJsonFile, portfolioState) {
  const key = canonicalUnitKey(root);
  const shortKey = basename(root);
  const inferred = inferUnitFromFolder(shortKey, root);
  let fromProj = {};
  if (projectJsonFile && existsSync(projectJsonFile)) {
    try { fromProj = JSON.parse(readFileSync(projectJsonFile, 'utf8')).sogtm || {}; } catch {}
  }
  let saved = portfolioState?.units?.[key];
  if (!saved && key !== shortKey) {
    const legacy = portfolioState?.units?.[shortKey];
    if (legacy && (!legacy.tc || !inferred.tc || legacy.tc === inferred.tc) && (!legacy.level || !inferred.level || legacy.level === inferred.level)) {
      saved = legacy;
    }
  }
  saved = saved || {};
  const hasFinalMp4 = findMasterMp4s(root).length > 0;
  const status = saved.status || fromProj.status || (hasFinalMp4 ? 'review' : 'draft');
  return {
    tc: saved.tc ?? fromProj.tc ?? inferred.tc ?? '',
    level: saved.level ?? fromProj.level ?? inferred.level ?? '',
    kb: saved.kb ?? fromProj.kb ?? inferred.kb ?? '',
    lu: saved.lu ?? fromProj.lu ?? inferred.lu ?? '',
    quarter: saved.quarter ?? fromProj.quarter ?? inferred.quarter ?? 'Q4',
    status: ['draft', 'review', 'revision', 'approved'].includes(status) ? status : 'draft',
    lo: saved.lo || fromProj.lo || inferred.lo || '',
    pic: saved.pic || fromProj.pic || inferred.pic || '',
    title: saved.title || fromProj.title || inferred.title || key,
  };
}

export function readOpenNotesCount(root, slug) {
  for (const f of [join(root, 'selection.json'), join(SELECTIONS_DIR, `${slug}.json`)]) {
    if (!existsSync(f)) continue;
    try {
      const m = JSON.parse(readFileSync(f, 'utf8')).marks || [];
      return m.filter(x => x && !x.done).length;
    } catch {}
  }
  return 0;
}

export function buildHandoverMarkdown({ name, root, unit, width, height, fps, duration, voWords, scenes, openMarks }) {
  const statusLabel = { draft: 'Draft Produksi', review: 'Menunggu Review Manager/SME', revision: 'Dalam Revisi', approved: 'Approved — Siap Unggah LMS' }[unit.status] || unit.status;
  const wpm = voWords && duration > 1 ? Math.round((voWords / duration) * 60) : null;
  const mm = Math.floor(duration / 60), ss = (duration % 60).toFixed(1).padStart(4, '0');
  return [
    `# Dokumen Spesifikasi & Handover Learning Video — ${name}`,
    '',
    '## 1. Identitas Kurikulum (Divisi Learning Development)',
    `- **Kode Kompetensi (TC)**: ${unit.tc || '-'}`,
    `- **Level Kemahiran**: ${unit.level || '-'}`,
    `- **Knowledge Block / Learning Unit**: ${[unit.kb, unit.lu].filter(Boolean).join(' · ') || '-'}`,
    `- **Target Periode**: ${unit.quarter || '-'}`,
    `- **Judul Materi**: ${unit.title || name}`,
    `- **PIC / Instructional Designer**: ${unit.pic || '-'}`,
    `- **Learning Objective (LO)**: ${unit.lo || '(Belum diisi)'}`,
    `- **Status Tahap L&D**: **${statusLabel}**`,
    '',
    '## 2. Spesifikasi Teknis & Standar Kualitas LMS',
    `- **Resolusi & Frame Rate**: ${width}×${height} px (Genap) · ${fps} fps`,
    `- **Durasi Total**: ${mm}m ${ss}s (${duration.toFixed(2)} detik — ${duration <= 360 ? 'Ideal Microlearning <= 6 menit' : 'Durasi Panjang'})`,
    `- **Narasi Voice Over**: ${voWords ? `${voWords} kata aktual (${wpm} kata/menit)` : `Estimasi kapasitas ~${Math.round(duration * 2.15)} kata (@130 kpm)`}`,
    `- **Standar Kenyaringan Audio**: -14.0 LUFS / -1.0 dBTP (EBU R128 Stereo 48 kHz)`,
    `- **Batas Aman Visual**: 10% LMS Title-Safe & Zona Subtitle CapCut (#057A7C 55%)`,
    `- **Catatan Revisi Terbuka**: ${openMarks === 0 ? '0 terbuka (Lulus Verifikasi)' : `${openMarks} catatan menunggu perbaikan`}`,
    '',
    '## 3. Struktur Scene / Modul Video',
    ...scenes.map((s, i) => {
      const t0 = typeof s.clipFrom === 'number' ? `${String(Math.floor(s.clipFrom / 60)).padStart(2, '0')}:${(s.clipFrom % 60).toFixed(2).padStart(5, '0')}` : null;
      const t1 = typeof s.clipFrom === 'number' && s.clipDur ? `${String(Math.floor((s.clipFrom + s.clipDur) / 60)).padStart(2, '0')}:${((s.clipFrom + s.clipDur) % 60).toFixed(2).padStart(5, '0')}` : null;
      return `${i + 1}. ${s.code ? `**[${s.code}]** ` : ''}\`${s.label || s.file}\`${t0 && t1 ? ` — ${t0} s.d. ${t1}` : ''}${s.clipDur ? ` (${s.clipDur.toFixed(2)}s)` : ''}${s.transition ? ` · Transisi: ${s.transition.type} ${s.transition.duration}s` : ''}`;
    }),
    '',
    `> Digenerate otomatis oleh **SOGTM Studio Development** pada ${new Date().toISOString()} (${relative(dirname(root), root) || name}).`,
    '',
  ].join('\n');
}

export function buildPortfolioCsv(items) {
  const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const head = [
    'Quarter', 'Kode TC', 'Level', 'KB', 'LU', 'Nama Folder', 'Judul Materi',
    'Tipe Proyek', 'Status L&D', 'Durasi (detik)', 'Resolusi', 'Kata VO', 'Catatan Revisi Terbuka', 'PIC', 'Learning Objective',
  ].map(esc).join(',');
  const statusMap = { draft: 'Draft', review: 'In Review', revision: 'Revisi', approved: 'Approved LMS' };
  const rows = items.map(it => [
    it.sogtm.quarter, it.sogtm.tc, it.sogtm.level, it.sogtm.kb, it.sogtm.lu,
    it.name, it.sogtm.title, it.kind === 'canvas' ? 'Canvas Kode' : 'Master MP4',
    statusMap[it.sogtm.status] || it.sogtm.status,
    it.duration ? it.duration.toFixed(1) : '',
    it.resolution || '',
    it.voWords ?? '',
    it.openNotes ?? 0,
    it.sogtm.pic,
    it.sogtm.lo,
  ].map(esc).join(','));
  return '\uFEFF' + [head, ...rows].join('\r\n') + '\r\n';
}
