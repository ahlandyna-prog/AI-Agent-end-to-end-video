import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { doctor } from './doctor.js';
import { runConnectCli } from './connect.js';
import { runTtsSynthesize, runVoicesCli } from './voices.js';
import { startEditor } from './editor.js';
import { renderProject } from './project.js';
import { dumpEvents, renderStills, renderVideo } from './render.js';
import { uninstall } from './uninstall.js';
import { update } from './update.js';
import { openInViewer, restartViewer, startViewer, stopViewer } from './viewer.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const USAGE = `sogtm-studio: SOGTM Studio Development — Learning Video Engine, Frame-Box Review & L&D Portfolio Studio.

  sogtm-studio init   <folder> [--tc TC-002] [--level L3] [--kb KB1] [--lu LU1] [--quarter Q4] [--lo "Tujuan belajar"]
                                                           scaffold a new Learning Development unit project with brand kit
  sogtm-studio render <project> [out.mp4] [--scale 1]      all scenes and audio in project.json (-14 LUFS LMS norm)
  sogtm-studio start                                       start SOGTM Studio Development in background at http://127.0.0.1:4173
  sogtm-studio edit   [project]                            open a project or Learning Unit folder in Studio and print its URL
  sogtm-studio watch-dispatch                              listen for 1-click "Kirim ke Agent" in Studio and wake up Agent immediately
  sogtm-studio dispatch-status <working|done|idle> [slug] [msg]  push live Agent revision progress to open Studio tabs
  sogtm-studio stop | restart                              stop or restart the background studio viewer
  sogtm-studio stills <page.html> <outDir> <t1> <t2> ...   [--scale 1] [--format png|jpg]
  sogtm-studio video  <page.html> <out.mp4> [--fps 30] [--scale 1] [--audio file] [--encoder auto|hw|sw] [--workers N]
  sogtm-studio events <page.html> <out.json>
  sogtm-studio doctor                                      check Node, Chrome, ffmpeg, Metal GPU & Python packages
  sogtm-studio update [--dry-run]                          sync engine & copy skills to installed agent folders
  sogtm-studio uninstall [--dry-run] [--yes]               remove command, skills, ~/.sogtm-studio and encoder cache

  --fps       frames per second (default 30 for projects, 24 for single page)
  --scale     passed to the page as ?scale=; 1 = 1080p, 2 = 4K on a 1920x1080 canvas
  --no-lufs   skip -14.0 LUFS EBU R128 broadcast loudness normalization during project render
  --encoder   auto | hw | sw (default auto: Apple Metal constant QP hardware encoder)
  --codec     auto | h264 | hevc
  --workers   split frames across N Chrome processes (default 1)
  --qp        constant QP (default 18 for H.264, 20 for HEVC)

Engine folder: ${ROOT}  (README.md, sogtm-demo/, src/page/footage.js)`;

const oneOf = (name, v, list) => { if (v !== undefined && !list.includes(v)) throw new Error(`--${name} must be one of: ${list.join(', ')}`); return v; };
const num = (name, v, { min = 0, int = false } = {}) => {
  if (v !== undefined) {
    const n = Number(v);
    if (!Number.isFinite(n) || n < min || (int && !Number.isInteger(n))) throw new Error(`--${name}: "${v}" is not a valid value`);
    return n;
  }
  return undefined;
};

function initUnitProject(dir, meta) {
  const target = resolve(dir);
  if (existsSync(join(target, 'project.json'))) throw new Error(`${target}/project.json already exists`);
  for (const sub of ['scenes', 'audio', 'assets', 'footage', 'out']) mkdirSync(join(target, sub), { recursive: true });
  const demoLib = join(ROOT, 'sogtm-demo', 'scenes', 'lib.js');
  if (existsSync(demoLib)) copyFileSync(demoLib, join(target, 'scenes', 'lib.js'));
  const kineticLib = join(ROOT, 'src', 'page', 'kinetic-text.js');
  if (existsSync(kineticLib)) copyFileSync(kineticLib, join(target, 'scenes', 'sogtm_kinetic_text.js'));
  const sogtm = {
    tc: meta.tc || 'TC-002',
    level: meta.level || 'L3',
    kb: meta.kb || 'KB1',
    lu: meta.lu || 'LU1',
    quarter: meta.quarter || 'Q4',
    status: 'draft',
    pic: meta.pic || '',
    lo: meta.lo || '',
    title: meta.title || basename(target),
  };
  writeFileSync(join(target, 'scenes', '01-pembuka.html'), `<!doctype html><html><head><meta charset="utf-8"><title>01 pembuka</title></head><body style="margin:0"><canvas id="c"></canvas>
<script src="lib.js"></script>
<script>
scene(4.0, t => {
  const bg = ctx.createLinearGradient(0, 0, W, H); bg.addColorStop(0, NAVY); bg.addColorStop(1, NAVY_MID);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  drawDotGrid(0.08, CYAN, (t / 4.0) * 18);
  drawStepper(1, ease(prog(t, 0.1, 0.5)), false);
  const p = ease(prog(t, 0.2, 0.85));
  ctx.globalAlpha = p; ctx.fillStyle = WHITE; ctx.textAlign = 'center';
  ctx.font = '700 84px ' + FONT; ctx.fillText(${JSON.stringify(`${sogtm.tc} · ${sogtm.level} · ${sogtm.kb} · ${sogtm.lu}`)}, W / 2, 490 + (1 - p) * 28);
  ctx.font = '400 34px ' + FONT; ctx.fillStyle = SLATE; ctx.fillText(${JSON.stringify(sogtm.title)}, W / 2, 565 + (1 - p) * 20);
  drawCapCutSubtitle('selamat datang di unit pembelajaran sogtm', ease(prog(t, 0.4, 0.9)));
});
</script></body></html>\n`);
  writeFileSync(join(target, 'project.json'), JSON.stringify({ fps: 30, sogtm, scenes: ['scenes/01-pembuka.html'], audio: [] }, null, 2) + '\n');
  console.log(`Initialized SOGTM Learning Development Unit at ${target}`);
  console.log(`  Curriculum: ${sogtm.tc} · ${sogtm.level} · ${sogtm.kb} · ${sogtm.lu} (${sogtm.quarter})`);
  console.log(`  Open in Studio: sogtm-studio edit "${target}"`);
}

export async function main(argv) {
  const { values: v, positionals } = parseArgs({ args: argv, allowPositionals: true, options: {
    fps: { type: 'string' }, scale: { type: 'string' }, audio: { type: 'string' }, encoder: { type: 'string' }, codec: { type: 'string' },
    workers: { type: 'string' }, bitrate: { type: 'string' }, qp: { type: 'string' }, mux: { type: 'string' }, root: { type: 'string' }, chrome: { type: 'string' },
    format: { type: 'string' }, tc: { type: 'string' }, level: { type: 'string' }, kb: { type: 'string' }, lu: { type: 'string' }, quarter: { type: 'string' },
    lo: { type: 'string' }, pic: { type: 'string' }, title: { type: 'string' },
    gemini: { type: 'string' }, elevenlabs: { type: 'string' }, openrouter: { type: 'string' }, 'flow-url': { type: 'string' }, brand: { type: 'string' }, aspect: { type: 'string' }, 'free-mode': { type: 'boolean' },
    provider: { type: 'string' }, voice: { type: 'string' }, profile: { type: 'string' }, text: { type: 'string' }, out: { type: 'string' }, json: { type: 'boolean' },
    'no-lufs': { type: 'boolean' }, reprobe: { type: 'boolean' }, 'dry-run': { type: 'boolean' }, yes: { type: 'boolean', short: 'y' }, foreground: { type: 'boolean' }, gpu: { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
  } });
  const [mode, page, out, ...rest] = positionals;
  if (v.help || !mode) { console.log(USAGE); return v.help ? 0 : 1; }
  if (mode === 'doctor') return doctor();
  if (mode === 'connect') {
    return runConnectCli(page || 'status', {
      gemini: v.gemini,
      elevenlabs: v.elevenlabs,
      openrouter: v.openrouter,
      flowUrl: v['flow-url'],
      brand: v.brand,
      aspect: v.aspect,
      freeMode: v['free-mode'],
      workspace: v.root || process.cwd(),
    });
  }
  if (mode === 'voices') {
    return runVoicesCli({ provider: v.provider || page || 'all', jsonOut: !!v.json });
  }
  if (mode === 'tts') {
    return runTtsSynthesize({
      provider: v.provider || 'free',
      voice: v.voice || '',
      profile: v.profile || '',
      text: v.text || '',
      out: v.out || page || '',
    });
  }
  if (mode === 'update') return update({ dryRun: v['dry-run'] });
  if (mode === 'uninstall') return uninstall({ dryRun: v['dry-run'], yes: v.yes });
  if (mode === 'init') {
    if (!page) throw new Error('init needs a target project folder');
    initUnitProject(page, { tc: v.tc, level: v.level, kb: v.kb, lu: v.lu, quarter: v.quarter, lo: v.lo, pic: v.pic, title: v.title });
    return 0;
  }
  if (mode === 'start') return v.foreground ? (await startEditor(page) === 'joined' ? 0 : new Promise(() => {})) : (await startViewer(), 0);
  if (mode === 'edit') { await openInViewer(page); return 0; }
  if (mode === 'stop') { await stopViewer(); return 0; }
  if (mode === 'restart') { await restartViewer(); return 0; }
  if (mode === 'watch-dispatch') {
    const base = 'http://127.0.0.1:4173';
    for (;;) {
      try {
        const r = await fetch(`${base}/dispatch/wait`, { headers: { 'X-SOGTM-Watcher': '1' } });
        if (r.status === 200) {
          const d = await r.json();
          if (d && d.ok && d.prompt) {
            console.log('=== [SOGTM STUDIO DIRECT AGENT DISPATCH] ===');
            console.log(`Jenis: ${d.kind === 'backsound' ? 'Backsound Kontekstual ElevenLabs' : `Revisi Video L&D (${d.count || 1} catatan)`}`);
            console.log(`Proyek: ${d.name || d.slug} (${d.root || ''})`);
            if (d.briefPath) console.log(`Dokumen: ${d.briefPath}`);
            console.log(`Perintah: ${d.prompt}`);
            if (d.briefMarkdown) console.log('\n--- DETAIL INSTRUKSI ---\n' + d.briefMarkdown.trim());
            console.log('\n[PENTING UNTUK AGENT]: Kerjakan revisi di atas sekarang juga. Saat mulai panggil `sogtm-studio dispatch-status working ' + (d.slug || '') + ' "Sedang mengerjakan revisi..."`, saat selesai panggil `sogtm-studio dispatch-status done ' + (d.slug || '') + ' "Revisi selesai diperbarui"` lalu jalankan kembali `sogtm-studio watch-dispatch` di background (`IsDaemon: false`, `WaitMsBeforeAsync: 500`) agar tombol Kirim ke Agent tetap aktif!');
            return 0;
          }
        }
      } catch {}
      await new Promise(r => setTimeout(r, 1200));
    }
  }
  if (mode === 'dispatch-status') {
    const state = page || 'idle', slug = out || '', message = rest.join(' ');
    await fetch('http://127.0.0.1:4173/dispatch/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-SOGTM-Studio': '1' },
      body: JSON.stringify({ state, slug, message }),
    }).catch(() => {});
    return 0;
  }
  if (mode === 'render') {
    if (!page) throw new Error('render needs a project folder or project file');
    await renderProject({ dir: page, out, scale: num('scale', v.scale, { min: 0.01 }), lufs14: !v['no-lufs'] });
    return 0;
  }
  if (!['stills', 'video', 'events'].includes(mode)) throw new Error(`unknown mode "${mode}" (init, render, start, edit, stop, restart, stills, video, events, doctor, update or uninstall)`);
  if (!page || !out) throw new Error(`${mode} needs a page and an output path`);
  const common = { page, root: v.root, chrome: v.chrome };

  if (mode === 'events') { await dumpEvents({ ...common, out }); return 0; }
  if (mode === 'stills') {
    const times = rest.map(t => num('time', t));
    if (!times.length) throw new Error('stills needs at least one time in seconds');
    await renderStills({ ...common, outDir: out, times, scale: num('scale', v.scale, { min: 0.01 }), format: oneOf('format', v.format, ['png', 'jpg']) });
    return 0;
  }
  if (rest.length) throw new Error(`unexpected arguments: ${rest.join(' ')}`);
  const bitrate = num('bitrate', v.bitrate, { min: 0.1 });
  await renderVideo({ ...common, out, audio: v.audio, fps: num('fps', v.fps, { min: 1 }), scale: num('scale', v.scale, { min: 0.01 }),
    workers: num('workers', v.workers, { min: 1, int: true }), bitrate: bitrate && bitrate * 1e6, qp: num('qp', v.qp, { min: 0, int: true }), reprobe: v.reprobe,
    encoder: oneOf('encoder', v.encoder, ['auto', 'hw', 'sw']), codec: oneOf('codec', v.codec, ['auto', 'h264', 'hevc']), mux: oneOf('mux', v.mux, ['auto', 'mediabunny', 'raw']) });
  return 0;
}
