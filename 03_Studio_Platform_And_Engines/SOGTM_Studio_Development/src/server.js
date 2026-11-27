// Static server for SOGTM Frame projects + private endpoints for in-page WebCodecs bitstreams.
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { open } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { pipeline } from 'node:stream';
import { createRequire } from 'node:module';
import { dirname, extname, join, resolve, sep } from 'node:path';

export const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf', '.otf': 'font/otf', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.mov': 'video/quicktime', '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.m4a': 'audio/mp4',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.wasm': 'application/wasm', '.txt': 'text/plain',
};

function mediabunnyBundle() {
  let dir = dirname(createRequire(import.meta.url).resolve('mediabunny'));
  while (!existsSync(join(dir, 'dist', 'bundles', 'mediabunny.min.mjs'))) { const up = dirname(dir); if (up === dir) throw new Error('mediabunny bundle not found'); dir = up; }
  return join(dir, 'dist', 'bundles', 'mediabunny.min.mjs');
}

const pageFile = file => () => new URL(`./page/${file}`, import.meta.url);
const LIB_MAP = {
  'footage.js': pageFile('footage.js'),
  'motion.js': pageFile('motion.js'),
  'transitions.js': pageFile('transitions.js'),
  'cuts.js': pageFile('cuts.js'),
  'kinetic-text.js': pageFile('kinetic-text.js'),
  'sogtm_kinetic_text.js': pageFile('kinetic-text.js'),
  'transition.html': pageFile('transition.html'),
  'three.module.min.js': pageFile('three.module.min.js'),
  'mediabunny.mjs': mediabunnyBundle,
};
// Serves /__sogtm/* as native namespace, with /__motlab/* compatibility alias so legacy templates continue working seamlessly.
export const pageLib = pathname => {
  for (const pre of ['/__sogtm/', '/__motlab/']) {
    if (pathname.startsWith(pre)) return LIB_MAP[pathname.slice(pre.length)]?.();
  }
  return undefined;
};

const stream = (res, path, range) => pipeline(createReadStream(path, range), res, () => {});
export function sendFile(req, res, path) {
  const size = statSync(path).size, type = TYPES[extname(String(path)).toLowerCase()] || 'application/octet-stream';
  const isHead = req.method === 'HEAD';
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  const head = {
    'Content-Type': type,
    'Cache-Control': 'no-store',
    'Accept-Ranges': 'bytes',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges',
  };
  if (m && (m[1] || m[2])) {
    const start = m[1] ? +m[1] : Math.max(0, size - +m[2]), end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
    if (start >= size || start > end) { res.writeHead(416, { 'Content-Range': `bytes */${size}` }); return res.end(); }
    res.writeHead(206, { ...head, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
    return isHead ? res.end() : stream(res, path, { start, end });
  }
  res.writeHead(200, { ...head, 'Content-Length': size });
  if (isHead) return res.end();
  stream(res, path);
}

const readBody = req => new Promise((ok, no) => { const parts = []; req.on('data', d => parts.push(d)); req.on('end', () => ok(Buffer.concat(parts))); req.on('error', no); });

export async function startServer({ root }) {
  const ROOT = resolve(root), prefix = `/__sogtm/${randomBytes(8).toString('hex')}`;
  const sinks = new Map(); let nextSink = 0;

  const server = createServer(async (req, res) => {
    try {
      const u = new URL(req.url, 'http://x');
      if (u.pathname.startsWith(prefix + '/')) {
        const route = u.pathname.slice(prefix.length + 1);
        if (req.method === 'GET' && route === 'mediabunny.mjs') return sendFile(req, res, mediabunnyBundle());
        if (req.method === 'GET' && route === 'blank.html') { res.writeHead(200, { 'Content-Type': 'text/html' }); return res.end('<!doctype html><meta charset="utf-8"><title>SOGTM Frame</title>'); }
        const sink = sinks.get(u.searchParams.get('id'));
        if (req.method === 'POST' && sink && (route === 'write' || route === 'append')) {
          const body = await readBody(req);
          if (route === 'write') await sink.fh.write(body, 0, body.length, Number(u.searchParams.get('pos')));
          else await (sink.tail = sink.tail.then(async () => { await sink.fh.write(body, 0, body.length, sink.size); sink.size += body.length; }));
          res.writeHead(204); return res.end();
        }
        res.writeHead(404); return res.end();
      }
      const lib = pageLib(u.pathname);
      if (lib) return sendFile(req, res, lib);
      const path = join(ROOT, decodeURIComponent(u.pathname));
      if ((path !== ROOT && !path.startsWith(ROOT + sep)) || !existsSync(path) || statSync(path).isDirectory()) { res.writeHead(404); return res.end(); }
      sendFile(req, res, path);
    } catch (e) { res.writeHead(500); res.end(String(e && e.message)); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const origin = `http://127.0.0.1:${server.address().port}`;

  return {
    origin, base: origin + prefix,
    async createSink(path) {
      const id = String(++nextSink), sink = { fh: await open(path, 'w'), size: 0, tail: Promise.resolve() };
      sinks.set(id, sink);
      return { id, path, close: async () => { sinks.delete(id); await sink.tail.catch(() => {}); await sink.fh.close(); } };
    },
    close: () => new Promise(r => { server.closeAllConnections(); server.close(r); }),
  };
}
