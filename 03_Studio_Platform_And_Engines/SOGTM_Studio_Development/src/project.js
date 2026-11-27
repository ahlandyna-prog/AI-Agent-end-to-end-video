// Project renderer for SOGTM Frame: renders all scenes + shader transitions + mixed audio (-14.0 LUFS LMS standard).
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { finalize, run } from './ffmpeg.js';
import { buildCapCutAss } from './ld.js';
import { findTransition, transitionProgress } from './page/transitions.js';
import { renderVideo } from './render.js';

export function projectScenes(p) {
  return p.scenes.map((s, i) => {
    const scene = typeof s === 'string' ? { file: s } : { ...s };
    if (!scene.file) throw new Error(`scene ${i + 1} has no "file"`);
    const tr = scene.transition;
    if (tr && i === 0) throw new Error(`scene 1 (${scene.file}) has a transition, but there is no scene before it`);
    if (tr) {
      scene.transition = { ease: 'inOutCubic', params: {}, ...tr, n: Math.max(1, Math.round((Number(tr.duration) || 0) * p.fps)) };
      try { scene.transition.type = findTransition(tr.type).name; transitionProgress(0, 1, scene.transition.ease); }
      catch (e) { throw new Error(`scene ${i + 1} (${scene.file}): ${e.message}`); }
    }
    return scene;
  });
}

export function projectPaths(target) {
  const t = resolve(target), isFile = t.toLowerCase().endsWith('.json'), root = isFile ? dirname(t) : t;
  const file = isFile ? t : join(root, 'project.json'), stem = basename(file).replace(/\.json$/i, '');
  if (!existsSync(file)) throw new Error(`no project file at ${file}`);
  return { root, file, name: stem === 'project' ? basename(root) : `${basename(root)}-${stem.replace(/^project-/, '')}` };
}

export async function renderProject({ dir, out, scale, lufs14 = true, captions = true, log = console.log, signal }) {
  const { root, file, name } = projectPaths(dir);
  dir = root; out = resolve(out || join(dir, 'out', name + '.mp4'));
  const p = JSON.parse(readFileSync(file, 'utf8')), tmp = mkdtempSync(join(tmpdir(), 'sogtm-frame-project-')), partial = out + '.part';
  const ccQuery = captions === false ? 'cc=0' : '';
  try {
    const parts = [], scenes = projectScenes(p), same = () => parts[0] && { encoder: parts[0].hw ? 'hw' : 'sw', codec: parts[0].codec };
    for (const [i, scene] of scenes.entries()) {
      const into = scene.transition, next = scenes[i + 1]?.transition;
      signal?.throwIfAborted();
      log(`\nScene ${i + 1}/${scenes.length}: ${scene.file}`);
      const part = await renderVideo({ page: join(dir, scene.file), root: dir, out: join(tmp, `${parts.length}.mp4`), fps: p.fps, scale, query: ccQuery, log, signal,
        head: into?.n, tail: next?.n, ...same() });
      if (parts[0] && (part.width !== parts[0].width || part.height !== parts[0].height))
        throw new Error(`${scene.file} is ${part.width}x${part.height} but ${scenes[0].file} is ${parts[0].width}x${parts[0].height}. All scenes in a project must have the same canvas size`);
      parts.push(part);
      if (!next) continue;
      log(`\nTransition ${i + 1} to ${i + 2}: ${next.type}, ${next.n} frames`);
      const query = new URLSearchParams({ from: scene.file, to: scenes[i + 1].file, offset: (part.pageFrames - next.n) / p.fps, frames: next.n,
        fps: p.fps, type: next.type, ease: next.ease, params: JSON.stringify(next.params), ...(captions === false ? { cc: '0' } : {}) });
      parts.push(await renderVideo({ url: '__sogtm/transition.html', query: String(query), root: dir, out: join(tmp, `${parts.length}.mp4`),
        fps: p.fps, scale, log, signal, ...same() }));
    }
    const duration = parts.reduce((sum, s) => sum + s.duration, 0);

    let audio;
    if (p.audio?.length) {
      const rawMix = join(tmp, 'mix-raw.wav');
      const mono = a => spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=channels', '-of', 'csv=p=0', join(dir, a.file)], { encoding: 'utf8' }).stdout.trim() === '1';
      const chains = p.audio.map((a, i) => `[${i}:a]${mono(a) ? 'pan=stereo|c0=c0|c1=c0,' : ''}adelay=${Math.round((a.start || 0) * 1000)}:all=1,volume=${a.volume ?? 1}[a${i}]`);
      await run('ffmpeg', ['-y', '-loglevel', 'error', ...p.audio.flatMap(a => [...(a.from ? ['-ss', String(a.from)] : []), ...(a.duration ? ['-t', String(a.duration)] : []), '-i', join(dir, a.file)]), '-filter_complex',
        `${chains.join(';')};${p.audio.map((_, i) => `[a${i}]`).join('')}amix=inputs=${p.audio.length}:normalize=0[mix]`,
        '-map', '[mix]', '-ar', '48000', '-ac', '2', '-t', duration.toFixed(6), rawMix], signal);
      if (lufs14) {
        audio = join(tmp, 'mix.wav');
        try {
          await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', rawMix, '-af', 'loudnorm=I=-14:TP=-1.0:LRA=11', '-ar', '48000', '-ac', '2', audio], signal);
          log('Audio: normalized to SoGTM LMS broadcast standard (-14.0 LUFS / -1.0 dBTP)');
        } catch {
          audio = rawMix;
        }
      } else {
        audio = rawMix;
      }
    }

    signal?.throwIfAborted();
    mkdirSync(dirname(out), { recursive: true });
    if (parts.some(s => s.fullRange !== parts[0].fullRange)) throw new Error('the scenes were encoded with different colour ranges');
    await finalize({ inputs: parts.map(s => s.out), codec: parts[0].codec, fps: p.fps, audio, out: partial, duration, tmp, signal, fullRange: parts[0].fullRange });
    if (captions !== false && Array.isArray(p.captions) && p.captions.length) {
      const assFile = join(tmp, 'captions.ass'), subtitled = join(tmp, 'subtitled.mp4');
      writeFileSync(assFile, buildCapCutAss(p.captions, parts[0].width, parts[0].height));
      try {
        await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', partial, '-vf', `ass=${assFile.replace(/:/g, '\\:')}`, '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-c:a', 'copy', subtitled], signal);
        renameSync(subtitled, partial);
      } catch {}
    }
    rmSync(out, { force: true }); renameSync(partial, out);
    log(`\nSAVED ${out} (${scenes.length} scenes${parts.length > scenes.length ? `, ${parts.length - scenes.length} transitions` : ''}, ${duration.toFixed(3)} s${audio ? `, ${p.audio.length} audio files` : ''})`);
  } finally { rmSync(partial, { force: true }); rmSync(tmp, { recursive: true, force: true }); }
}
