#!/usr/bin/env node
/**
 * SOGTM Portable Offline Tesseract OCR CLI (`tesseract` / `sogtm-ocr`)
 * Powered by tesseract.js WASM + bundled offline Indonesian (ind) & English (eng) traineddata.
 * Compatible with standard Tesseract CLI usage:
 *   tesseract <image> <outputbase|stdout> [-l eng|ind|ind+eng] [--psm N]
 *   tesseract --version | -v | --list-langs
 */
import { existsSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);

if (!args.length || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: tesseract imagename outputbase|stdout [-l lang] [--version] [--list-langs]');
  process.exit(0);
}

if (args.includes('--version') || args.includes('-v')) {
  console.log('tesseract 5.5.0 (SOGTM Portable WASM OCR · offline eng+ind)');
  console.log(' leptonica-1.84.1');
  process.exit(0);
}

const tessdataCandidates = [
  process.env.TESSDATA_PREFIX,
  join(homedir(), '.sogtm-studio', 'tessdata'),
  join(__dirname, '..', 'assets', 'tessdata'),
].filter(Boolean);
const langPath = tessdataCandidates.find((d) => existsSync(join(d, 'eng.traineddata.gz')) || existsSync(join(d, 'eng.traineddata'))) || undefined;

if (args.includes('--list-langs')) {
  console.log(`List of available languages in "${langPath || 'default'}" (2):\neng\nind`);
  process.exit(0);
}

let lang = 'eng+ind';
const positional = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '-l' && args[i + 1]) {
    lang = args[++i];
  } else if ((a === '--psm' || a === '--oem' || a === '--dpi' || a === '-c') && args[i + 1]) {
    i++;
  } else if (!a.startsWith('-')) {
    positional.push(a);
  }
}

const imgInput = positional[0];
const outBase = positional[1] || 'stdout';
if (!imgInput || !existsSync(resolve(imgInput))) {
  console.error(`Error: image file not found: ${imgInput || '(missing)'}`);
  process.exit(1);
}

const { createWorker } = await import('tesseract.js');
const worker = await createWorker(lang.split('+'), 1, {
  ...(langPath ? { langPath, gzip: existsSync(join(langPath, 'eng.traineddata.gz')) } : {}),
  cachePath: join(homedir(), '.sogtm-studio', 'tessdata'),
});
try {
  const { data } = await worker.recognize(resolve(imgInput));
  const text = data?.text || '';
  if (outBase === 'stdout' || outBase === '-') {
    process.stdout.write(text);
  } else {
    const outFile = outBase.endsWith('.txt') ? resolve(outBase) : `${resolve(outBase)}.txt`;
    writeFileSync(outFile, text, 'utf8');
  }
} finally {
  await worker.terminate();
}
