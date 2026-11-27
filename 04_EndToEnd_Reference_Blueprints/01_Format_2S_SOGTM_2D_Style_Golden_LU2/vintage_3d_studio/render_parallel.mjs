import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.join(__dirname, 'web');
const STILLS_DIR = path.join(__dirname, 'stills_qc');
const OUT_BLOCKS_DIR = path.resolve(__dirname, '..', '_blocks_kb1_lu2_1080p');

const BLOCK_JOBS = [
  { seg: 'seg_01_B01.mp4', code: 'B01', a: 0,    b: 662,  snapA: 260,  snapB: 585 },
  { seg: 'seg_02_B02.mp4', code: 'B02', a: 663,  b: 1532, snapA: 820,  snapB: 1500 },
  { seg: 'seg_03_B03.mp4', code: 'B03', a: 1533, b: 2201, snapA: 1815, snapB: 2145 },
  { seg: 'seg_04_B04.mp4', code: 'B04', a: 2202, b: 2698, snapA: 2495, snapB: 2665 },
  { seg: 'seg_05_B05.mp4', code: 'B05', a: 2699, b: 2969, snapA: 2770, snapB: 2925 },
  { seg: 'seg_06_B06.mp4', code: 'B06', a: 2970, b: 3370, snapA: 3130, snapB: 3325 },
  { seg: 'seg_16_B16.mp4', code: 'B16', a: 3371, b: 4095, snapA: 3860, snapB: 4045 },
  { seg: 'seg_17_B17.mp4', code: 'B17', a: 4096, b: 4491, snapA: 4235, snapB: 4440 },
  { seg: 'seg_18_B18.mp4', code: 'B18', a: 4492, b: 4617, snapA: 4530, snapB: 4595 },
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

function startServer() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const u = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = u === '/' ? '/index.html' : u;
      const fp = path.join(WEB_DIR, rel);
      if (!fp.startsWith(WEB_DIR) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
        res.writeHead(404); res.end('Not found'); return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
      fs.createReadStream(fp).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve({ srv, port: srv.address().port }));
  });
}

function encodeSegment(outPath, framesProvider) {
  return new Promise((resolve, reject) => {
    const ff = spawn('ffmpeg', [
      '-y', '-v', 'error',
      '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', '30', '-i', '-',
      '-c:v', 'libx264', '-preset', 'fast', '-crf', '16', '-pix_fmt', 'yuv420p',
      '-r', '30', outPath,
    ]);
    let errTxt = '';
    ff.stderr.on('data', (d) => { errTxt += d.toString(); });
    ff.on('error', reject);
    ff.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited ${code}: ${errTxt}`));
    });
    framesProvider(ff.stdin).then(() => ff.stdin.end()).catch((e) => { ff.kill(); reject(e); });
  });
}

async function main() {
  const modeStills = process.argv.includes('--stills');
  const modeBlocks = process.argv.includes('--blocks');
  fs.mkdirSync(STILLS_DIR, { recursive: true });
  fs.mkdirSync(OUT_BLOCKS_DIR, { recursive: true });

  const { srv, port } = await startServer();
  const url = `http://127.0.0.1:${port}/index.html`;
  const browser = await chromium.launch({
    headless: true,
    args: ['--use-gl=angle', '--enable-gpu-rasterization', '--ignore-gpu-blocklist'],
  });

  try {
    if (modeStills) {
      const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      page.on('pageerror', (err) => console.error('[PAGEERROR]', err));
      page.on('console', (msg) => { if (msg.type() === 'error') console.error('[CONSOLE]', msg.text()); });
      await page.goto(url, { waitUntil: 'networkidle' });
      await page.waitForFunction(() => window.ready === true, null, { timeout: 20000 });

      for (const job of BLOCK_JOBS) {
        await page.evaluate((f) => window.renderFrame(f), job.snapA);
        await page.screenshot({ path: path.join(STILLS_DIR, `${job.code.toLowerCase()}_a.jpg`), type: 'jpeg', quality: 92 });
        await page.evaluate((f) => window.renderFrame(f), job.snapB);
        await page.screenshot({ path: path.join(STILLS_DIR, `${job.code.toLowerCase()}_b.jpg`), type: 'jpeg', quality: 92 });
        console.log(`[STILL OK] ${job.code} (frames ${job.snapA}, ${job.snapB})`);
      }
      await ctx.close();
    }

    if (modeBlocks) {
      const queue = [...BLOCK_JOBS];
      const workers = Math.min(5, queue.length);
      await Promise.all(Array.from({ length: workers }, async (_, wi) => {
        const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
        const page = await ctx.newPage();
        await page.goto(url, { waitUntil: 'networkidle' });
        await page.waitForFunction(() => window.ready === true, null, { timeout: 20000 });
        while (queue.length > 0) {
          const job = queue.shift();
          if (!job) break;
          const outPath = path.join(OUT_BLOCKS_DIR, job.seg);
          const t0 = Date.now();
          await encodeSegment(outPath, async (stdin) => {
            for (let f = job.a; f <= job.b; f++) {
              const b64 = await page.evaluate((fr) => {
                window.renderFrame(fr);
                const cv = document.querySelector('canvas');
                return cv.toDataURL('image/jpeg', 0.96).slice(23);
              }, f);
              const buf = Buffer.from(b64, 'base64');
              if (!stdin.write(buf)) await new Promise((r) => stdin.once('drain', r));
            }
          });
          const sec = ((Date.now() - t0) / 1000).toFixed(1);
          console.log(`[W${wi}] Encoded ${job.seg} (${job.b - job.a + 1}f) in ${sec}s`);
        }
        await ctx.close();
      }));
    }
  } finally {
    await browser.close();
    srv.close();
  }
}

main().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });
