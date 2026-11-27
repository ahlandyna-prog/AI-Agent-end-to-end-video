#!/usr/bin/env node
/**
 * sfx_catalog_tool.mjs — Instant Catalog Search, Path Verifier, & Acoustic Onset/Peak Inspector
 * for Studio SOGTM's Lead Sound Designer (`sogtm-sound-designer`).
 *
 * Reads `/Users/macbookpro/Downloads/Programatic Video - SOGTM/SFX_OneShots_Studio_SOGTM/katalog_sfx.txt`
 * without dumping 754 KB into the LLM context window.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const CATALOG_DIR = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/SFX_OneShots_Studio_SOGTM';
const CATALOG_TXT = path.join(CATALOG_DIR, 'katalog_sfx.txt');
const FFMPEG = '/opt/homebrew/bin/ffmpeg';

const MEME_BLACKLIST_RE = /(anime wow|weird laush|among us|ayeeinn|bruh|enemy spotted|hub intro|illuminati|john cena|nopeee|rizzz|spiderman meme|spongebob|uh huhh|SFX Pack Mini\/Slice Woosh)/i;

function loadCatalogLines() {
  return fs.readFileSync(CATALOG_TXT, 'utf8')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && /\.(wav|mp3|ogg|flac|m4a)$/i.test(l));
}

function inspectAudioFile(relPath) {
  const full = path.join(CATALOG_DIR, relPath);
  if (!fs.existsSync(full)) return { relPath, exists: false };
  try {
    const raw = execFileSync(FFMPEG, [
      '-v', 'error', '-t', '12.0', '-i', full, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'
    ], { maxBuffer: 64 * 1024 * 1024 });
    const flt = new Float32Array(raw.buffer, raw.byteOffset, Math.floor(raw.byteLength / 4));
    let maxAbs = 0, maxIdx = 0;
    for (let i = 0; i < flt.length; i++) {
      const a = Math.abs(flt[i]);
      if (a > maxAbs) { maxAbs = a; maxIdx = i; }
    }
    const thr = Math.max(0.004, maxAbs * 0.04);
    let sIdx = 0, eIdx = flt.length - 1;
    while (sIdx < flt.length && Math.abs(flt[sIdx]) < thr) sIdx++;
    sIdx = Math.max(0, sIdx - 120);
    while (eIdx > sIdx && Math.abs(flt[eIdx]) < thr * 0.35) eIdx--;
    let zc = 0;
    for (let i = sIdx + 1; i <= eIdx; i++) {
      if ((flt[i] >= 0 && flt[i - 1] < 0) || (flt[i] < 0 && flt[i - 1] >= 0)) zc++;
    }
    const zcrHz = Math.round((zc / 2) / Math.max(0.005, (eIdx - sIdx) / 48000));
    const band = zcrHz < 220 ? 'LOW' : (zcrHz < 1800 ? 'MID' : 'HIGH');
    return {
      relPath,
      exists: true,
      totSec: +(flt.length / 48000).toFixed(2),
      onsetMs: +(sIdx / 48).toFixed(1),
      peakAfterOnsetMs: +((maxIdx - sIdx) / 48).toFixed(1),
      activeMs: Math.max(1, Math.round((eIdx - sIdx) / 48)),
      peakDb: +(20 * Math.log10(Math.max(1e-6, maxAbs))).toFixed(1),
      zcrHz,
      band
    };
  } catch (err) {
    return { relPath, exists: true, error: 'corrupt_or_unreadable' };
  }
}

const args = process.argv.slice(2);
const cmd = args[0] || 'help';

if (cmd === 'search') {
  const cleanOnly = args.includes('--clean');
  const limIdx = args.indexOf('--limit');
  const limit = limIdx >= 0 ? Number(args[limIdx + 1] || 30) : 30;
  const terms = args.slice(1).filter((a, i, arr) => !a.startsWith('--') && arr[i - 1] !== '--limit').map((t) => t.toLowerCase());
  const all = loadCatalogLines();
  const hits = all.filter((line) => {
    if (cleanOnly && MEME_BLACKLIST_RE.test(line)) return false;
    const low = line.toLowerCase();
    return terms.some((t) => low.includes(t));
  });
  console.log(`Found ${hits.length} catalog matches (showing up to ${limit}):`);
  hits.slice(0, limit).forEach((h) => console.log('  ' + h));
} else if (cmd === 'inspect') {
  const targets = args.slice(1).filter((a) => !a.startsWith('--'));
  for (const t of targets) {
    const info = inspectAudioFile(t);
    if (!info.exists || info.error) {
      console.log(`${t} -> INVALID (${info.error || 'not_found'})`);
    } else {
      console.log(
        `${info.relPath} | tot=${info.totSec}s | onset=${info.onsetMs}ms | peakAfterOnset=${info.peakAfterOnsetMs}ms | active=${info.activeMs}ms | pk=${info.peakDb}dB | band=${info.band}(~${info.zcrHz}Hz)`
      );
    }
  }
} else if (cmd === 'verify') {
  const set = new Set(loadCatalogLines());
  const targets = args.slice(1).filter((a) => !a.startsWith('--'));
  let ok = 0;
  for (const t of targets) {
    const inCat = set.has(t);
    const onDisk = fs.existsSync(path.join(CATALOG_DIR, t));
    console.log(`${inCat && onDisk ? '[OK]' : '[MISSING]'} ${t}`);
    if (inCat && onDisk) ok++;
  }
  console.log(`Verified ${ok}/${targets.length} paths against katalog_sfx.txt.`);
  if (ok !== targets.length) process.exit(1);
} else {
  console.log('Usage:\n  node sfx_catalog_tool.mjs search <kw1> [kw2...] [--clean] [--limit N]\n  node sfx_catalog_tool.mjs inspect "<Subfolder/File>" ...\n  node sfx_catalog_tool.mjs verify "<Subfolder/File>" ...');
}
