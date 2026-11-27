import fs from 'fs';

const core = fs.readFileSync('/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB3_LU3/_core_char_rig.js', 'utf8');
const p1 = fs.readFileSync('/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB3_LU3/_interactive_scenes_01_to_09.js', 'utf8');
const p2 = fs.readFileSync('/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB3_LU3/_interactive_scenes_10_to_18.js', 'utf8');

const combined = [core, p1, p2].join('\n\n');
fs.writeFileSync('/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC271_L3_KB3_LU3/scenes_kb3_lu3_recommendation.js', combined, 'utf8');
console.log('Assembled scenes_kb3_lu3_recommendation.js (' + combined.length + ' bytes)');
