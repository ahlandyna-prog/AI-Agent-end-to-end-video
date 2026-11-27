import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const header = fs.readFileSync(path.join(__dirname, '_engine_header_kb3_lu3.js'), 'utf8');
const part1 = fs.readFileSync(path.join(__dirname, '_part1_b01_b06_kb3_lu3.js'), 'utf8');
const part2 = fs.readFileSync(path.join(__dirname, '_part2_b07_b12_kb3_lu3.js'), 'utf8');

fs.writeFileSync(
  path.join(__dirname, '_scenes_kurz_kokbisa_kb3_lu3.js'),
  header + '\n\n' + part1 + '\n\n' + part2 + '\n',
  'utf8'
);
console.log('Assembled _scenes_kurz_kokbisa_kb3_lu3.js successfully!');
