import fs from 'fs';
import path from 'path';

const dir = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB3_LU3';
const backupLines = fs.readFileSync(path.join(dir, 'scenes_kb3_lu3_opsi1_studio_backup.js'), 'utf8').split('\n');
const coreRigHeader = backupLines.slice(0, 1849).join('\n');
const part1 = fs.readFileSync(path.join(dir, '_fresh_mg_part1.js'), 'utf8');
const part2 = fs.readFileSync(path.join(dir, '_fresh_mg_part2.js'), 'utf8');

const finalCode = coreRigHeader + '\n\n' + part1 + '\n\n' + part2;
fs.writeFileSync(path.join(dir, 'scenes_kb3_lu3_recommendation.js'), finalCode, 'utf8');
console.log('Assembled fresh motion graphics scenes_kb3_lu3_recommendation.js (' + finalCode.split('\n').length + ' lines)');
