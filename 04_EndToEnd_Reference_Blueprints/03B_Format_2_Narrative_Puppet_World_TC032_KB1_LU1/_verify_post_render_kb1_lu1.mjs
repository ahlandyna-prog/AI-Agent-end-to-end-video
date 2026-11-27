import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const dir = '/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC032_L3/KB1_LU1';
const mp4 = path.join(dir, 'Video_Final_TC032_L3_KB1_LU1_1080p.mp4');
const qcDir = path.join(dir, '_qc_mp4_frames');
fs.mkdirSync(qcDir, { recursive: true });

const probeOut = execFileSync('ffprobe', [
  '-v', 'error',
  '-show_entries', 'format=duration,size',
  '-show_entries', 'stream=codec_name,width,height,r_frame_rate,nb_frames',
  '-of', 'json',
  mp4
], { encoding: 'utf8' });
console.log('=== FFPROBE ===\n' + probeOut);

try {
  const eburOut = execFileSync('ffmpeg', [
    '-hide_banner',
    '-i', mp4,
    '-af', 'ebur128=peak=true',
    '-f', 'null', '-'
  ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  console.log(eburOut);
} catch (e) {
  console.log(e.stderr || e.message);
}

// Note: ffmpeg writes ebur128 to stderr even on exit 0
import { spawnSync } from 'node:child_process';
const res = spawnSync('ffmpeg', ['-hide_banner', '-i', mp4, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' });
const lines = (res.stderr || '').split('\n');
console.log('=== EBUR128 SUMMARY ===');
console.log(lines.slice(-14).join('\n'));

const samples = [
  { t: '8.20', name: 'trans_1a_1b_8s20.jpg' },
  { t: '16.55', name: 'wipe_sc1_sc2_16s55.jpg' },
  { t: '61.95', name: 'wipe_sc4_sc5_61s95.jpg' },
  { t: '148.85', name: 'wipe_sc7_sc8_148s85.jpg' },
  { t: '155.00', name: 'peak_sc8a_topdown_155s.jpg' },
  { t: '219.20', name: 'outro_sc10d_219s20.jpg' }
];
for (const s of samples) {
  execFileSync('ffmpeg', [
    '-y', '-hide_banner', '-loglevel', 'error',
    '-ss', s.t, '-i', mp4,
    '-frames:v', '1',
    path.join(qcDir, s.name)
  ]);
}
console.log('Extracted 6 sample frames from rendered MP4.');
