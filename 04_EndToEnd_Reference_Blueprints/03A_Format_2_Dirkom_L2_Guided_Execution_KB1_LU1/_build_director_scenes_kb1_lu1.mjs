import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const header = fs.readFileSync(path.join(__dirname, '_director_FullHeader.js'), 'utf8');
const part1 = fs.readFileSync(path.join(__dirname, '_dir_part1_b01_b05_kb1_lu1.js'), 'utf8');
const part2 = fs.readFileSync(path.join(__dirname, '_dir_part2_b06_b10_kb1_lu1.js'), 'utf8');

const out = [header, part1, part2].join('\n\n');
fs.writeFileSync(path.join(__dirname, '_scenes_director_kb1_lu1.js'), out, 'utf8');
console.log(`[KB1_LU1 TC-002 Level 3 Director Cut] Built _scenes_director_kb1_lu1.js (${out.split('\n').length} lines)`);
