import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FFMPEG = '/opt/homebrew/bin/ffmpeg';
const SR = 48000;

const PADS = {
  B01: { pre: 3.50, post: 0.40,
         subSlices: [
           { range: [0.00, 3.28], gapAfter: 1.80 },
           { range: [3.28, 6.79], gapAfter: 1.20 },
           { range: [6.79, 8.40], gapAfter: 1.80 },
           { range: [8.40, 19.80], gapAfter: 0.00 }
         ],
         angle: 'Low-angle pendakian peta jalur (jeda 3,5 detik) -> zoom-in duduk istirahat di batu tebing membuka ransel & mengecek sepatu -> zoom-out geser tebing ke teras puncak & 6 batu pijakan',
         aiPrompt: '2D lineless flat vector illustration in Kurzgesagt and Kok Bisa style, dramatic alpine trail scene where a male hiker in cyan-navy jacket sits briefly on a mossy flat trailside boulder opening his red-and-gold expedition backpack to inspect rations and checking his sturdy crampon hiking boots above a glowing dawn sea of clouds, volumetric golden morning light --ar 16:9',
         sfx: 'Angin gunung lembut & desir peta di jeda pembuka 3,5 detik -> jeda duduk meletakkan ransel (zoom-in kamera 100% hening) -> pop buka tutup ransel & denting bekal -> poof & shimmer sepatu crampon -> tegak berdiri (zoom-out kamera 100% hening) -> desing geser tebing -> 6 nada pendek naik batu pijakan.' },
  B02: { pre: 1.10, post: 0.40, angle: 'Over-the-shoulder meja briefing -> high-angle wide shot aula pusat layanan -> close-up agen percakapan daring 18%',
         aiPrompt: '2D lineless flat vector animation frame, Kurzgesagt style, dramatic high-angle wide establishing shot looking down across a massive multi-row telecom Network Operations Center hall with tiny customer service agents at glowing cyan desks, contrasting one bright coral-red overloaded chat desk in the foreground corner, blurred glass mezzanine railing in foreground, atmospheric lighting --ar 16:9',
         sfx: 'Geser berkas di jeda awal 1,1 detik -> dengung lembut ruang kerja & 4 pop stabil -> nada peringatan rendah dan pop gelembung chat pada close-up 18%.' },
  B03: { pre: 1.00, post: 0.545, angle: 'Three-quarter shot ruang aset -> waist-up medium shot konter layanan & papan 5 butir',
         aiPrompt: '2D flat vector illustration in Kok Bisa and Kurzgesagt style, waist-up medium shot of a friendly customer service agent at an angled 2.5D service counter resolving a smiling customer request while two analysts verify a glowing 5-item data board, blurred foreground potted leaf and counter edge, warm sunlit corporate daylight --ar 16:9',
         sfx: 'Nada stepper batu ke-1 -> pop membal 3 kubus sumber daya -> desing geser halus ke konter layanan -> shimmer kapabilitas & denting hijau papan 5 butir.' },
  B04: { pre: 1.10, post: 0.40, angle: 'Isometrik serong atas 35° jalur berkelok 4 gerbang V-R-I-O & podium mahkota emas',
         aiPrompt: 'Isometric high-angle 2D flat vector illustration in Kurzgesagt style, winding S-curve glowing pathway viewed from diagonal above passing through four monumental 3D isometric scanner gates labeled V, R, I, O leading to a golden crown pedestal, miniature lineless characters guiding a glowing cyan orb along the path, deep navy space-lab background with soft gradients and long shadows --ar 16:9',
         sfx: 'Nada stepper batu ke-2 -> 4 lompatan pegas berurutan yang nadanya makin tinggi melewati V-R-I-O -> shimmer & denting mahkota keunggulan.' },
  B05: { pre: 0.90, post: 0.40, angle: 'Dual-track wide shot -> profile medium close-up tatap muka troli kembar pesaing di gerbang [R]',
         aiPrompt: '2D flat vector split-perspective illustration in Kok Bisa style, tight profile medium close-up face-off between two rival telecom staff stopping nose-to-nose with identical 24h helpdesk carts at gate R, comic spark between them, while an elevated upper track glows emerald green toward a victory podium, blurred foreground cable silhouette --ar 16:9',
         sfx: 'Desing peluncuran 2 jalur -> denting hijau kemenangan jalur atas -> pengereman singkat & poof lembut saat troli kembar berhadapan.' },
  B06: { pre: 1.00, post: 0.40, angle: 'Low-angle menara mesin gerbang [O] & medium shot pemasangan modul organisasi',
         aiPrompt: 'Dramatic low-angle 2D flat vector illustration in Kurzgesagt style, camera near floor looking up at a towering jammed industrial logging machine at Gate O puffing stylized vector coral smoke under a swinging pendant work-lamp, waist-up three-quarter view of two analysts slotting a glowing emerald workflow module into the tower --ar 16:9',
         sfx: '3 denting hijau berurutan (V, R, I) -> poof asap & peringatan rendah di gerbang [O] -> shimmer zamrud & denting hijau saat menara diperbaiki.' },
  B07: { pre: 1.00, post: 0.40, angle: 'Medium shot konter pelanggan lantai atas -> architectural cutaway 2 lantai memperlihatkan 3 ruang kerja backend (Ruang Server IT, Meja Koordinasi Alur SOP, & Ruang Pelatihan Agen)',
         aiPrompt: '2D flat vector architectural cross-section cutaway in Kurzgesagt style, upper floor showing customer service counter with happy vs disappointed customer reactions, lower underground backend floor revealing three busy operational stations: blinking IT CRM server room with engineer, illuminated SOP routing board with coordinator, and agent coaching classroom sending glowing light conduits upward into the service floor --ar 16:9',
         sfx: 'Nada stepper batu ke-3 -> denting hijau Lebih Baik & nada rendah Lebih Buruk -> shimmer lembut saat 3 ruang backend mengalirkan pulsa cahaya ke lantai atas (gerak mundur kamera hening).' },
  B08: { pre: 1.10, post: 0.40, angle: 'Over-the-shoulder beranimasi halus staf Operasi menatap monitor antrean 3 hari -> tampak skema penelusuran 1 kasus utuh awal–akhir',
         aiPrompt: 'Over-the-shoulder 2D flat vector illustration in Kok Bisa and Kurzgesagt style, gently animated studio-style operations staff seen over the shoulder in soft shallow depth of field in foreground left wearing headset and leaning thoughtfully toward a giant angled 2.5D monitor showing stacked red 3 DAYS WAITING ticket notifications beside a steaming mug --ar 16:9',
         sfx: 'Denting sigap agen CS -> peringatan rendah tumpukan 3 hari -> desing geser ke papan kasus & denting verifikasi penelusuran awal–akhir.' },
  B09: { pre: 1.00, post: 0.525, angle: 'Continuous 3-zone suite: papan SWOT 4 kuadran -> portal zoom-in menembus jendela ke ilustrasi Toko UKM (ponsel chat tegak & paket pesanan) dan kios mandiri pesaing -> waist-up medium shot empati meja agen CS',
         aiPrompt: '2D lineless flat vector wide continuous observation suite in Kurzgesagt and Kok Bisa style, analysts at an angled wooden evidence desk verifying analysis folders into a glowing 4-quadrant glass SWOT wall right beside a panoramic sunset window where camera zooms inside to reveal an SME shopkeeper and customer holding upright chat smartphones across a wooden pickup counter with kraft parcels contrasted with a rival 24/7 touchscreen kiosk --ar 16:9',
         sfx: 'Tanpa efek suara pada gerak/zoom kamera; nada stepper batu ke-4, pop lembut tiap kartu bukti & gelembung pesan UKM, poof saat awan kesan buyar, dan denting hangat pada lencana pelatihan.' },
  B10: { pre: 1.10, post: 0.40, angle: 'Medium shot Raka mengamati langsung lewat teleskop observatorium -> tilt & zoom ke Full-Screen Langit Malam berbintang tempat sinyal berbaris jadi komet tren searah -> crane down ke roda optik 4 tahap',
         aiPrompt: 'Cinematic 2D flat vector night observatory sequence in Kurzgesagt style, Shot 1 showing Raka leaning in to peer directly through a brass-and-cyan observatory telescope on deck, tilting up into Shot 2 full-screen deep starry night sky where scattered signal stars align into one blazing cyan comet trail, then craning down to a 4-lens optical filter wheel --ar 16:9',
         sfx: 'Nada stepper batu ke-5 -> ping lembut 1 sinyal di langit penuh -> shimmer penyatuan komet tren searah (tilt/zoom kamera ke langit 100% hening) -> desing geser & 4 klik optik berurutan pada roda lensa.' },
  B11: { pre: 0.90, post: 0.40, angle: 'Medium shot papan pengelompokan sinyal -> low-angle neraca emas penimbang relevansi tren global',
         aiPrompt: 'Low-angle 2D flat vector illustration in Kok Bisa style, a massive rough purple boulder labeled Global Trend slamming down onto a giant golden balance scale beside waist-up surprised analysts, then sculpting with glowing cyan sparks into a sleek balanced diamond gem for Functional Relevance, dark navy studio with amber accents --ar 16:9',
         sfx: 'Shimmer & 2 denting hijau tren NusaNet -> desing geser ke neraca -> dentuman berat & poof batu Global -> shimmer & denting seimbang permata Relevansi Fungsi.' },
  B12: { pre: 1.10, post: 0.40, angle: 'Pure 90° top-down view lantai matriks dampak–kemungkinan (kuadran atas)',
         aiPrompt: 'Pure 90-degree top-down bird-eye view 2D flat vector illustration in Kurzgesagt style, camera looking straight down from ceiling at two characters seen from top of heads and shoulders casting long diagonal shadows while standing directly on giant illuminated 2x2 floor matrix squares, top-right square glowing bright emerald-cyan with a digital channel rocket icon --ar 16:9',
         sfx: 'Nada stepper batu ke-6 -> shimmer & denting hijau kuadran Rancang Sekarang -> desing langkah halus ke kiri-atas & pop perisai Rencana Cadangan.' },
  B13: { pre: 0.90, post: 0.40, angle: 'Elevated 45° isometric arena matriks 2x2 (orientasi terkunci sama dengan B12) & cincin kuartal Q1–Q4',
         aiPrompt: 'Elevated 45-degree isometric 2D flat vector illustration in Kurzgesagt style, giant illuminated 2x2 floor strategy matrix surrounded by a glowing circular Q1-Q2-Q3-Q4 quarterly orbital ring, miniature analysts stamping a bold golden verification seal in the center, deep navy background with neon cyan and gold highlights --ar 16:9',
         sfx: 'Putaran lembut roda gigi Pekerjaan Rutin -> desing geser ke Catat & Tinjau Berkala -> hentakan mantap stempel ALASAN & shimmer cincin kuartal Q1–Q4.' },
  B14: { pre: 1.00, post: 0.40, angle: 'Angled 2.5D meja konveyor kendali mutu dengan kartu seragam Bila -> Maka (1/5 s.d. 5/5) & rak Lolos QC',
         aiPrompt: 'Angled 2.5D quality-control workbench illustration in Kok Bisa and Kurzgesagt style, blurred warm pendant lamp rim in upper foreground, waist-up three-quarter view of two analysts inspecting five glowing diagnostic cards along a perspective conveyor belt, transforming red warning drafts into three prioritized emerald gems --ar 16:9',
         sfx: '5 siklus identik (peringatan merah singkat -> poof -> shimmer -> denting hijau yang nadanya naik bertahap dari 1/5 sampai 5/5).' },
  B15: { pre: 1.00, post: 0.40, angle: 'Over-the-shoulder ruang rapat eksekutif -> tight medium close-up serah terima map laporan ke Atasan',
         aiPrompt: 'Over-the-shoulder perspective executive boardroom in Kurzgesagt style, blurred foreground executive chair silhouettes framing a receding wooden conference table and a glowing 5-section one-page summary wall, cutting to a tight close-up of hands passing a crisp teal executive report folder across the table in warm afternoon sunlight --ar 16:9',
         sfx: 'Denting penuh 6 batu stepper -> 5 pop lembut pengisian baris template -> desing pindah shot & denting hangat serah terima map laporan.' },
  B16: { pre: 1.10, post: 0.40, angle: 'Epic extreme wide shot jembatan gantung di atas 6 batu pijakan bernomor 1–6 menuju gerbang Temukan Kesenjangan',
         aiPrompt: 'Epic extreme wide establishing shot in Kurzgesagt style, two tiny miniature characters walking across a monumental glowing cyan suspension bridge spanning a vast misty dark-navy canyon chasm toward a towering sunlit golden portal, blurred foreground cliff silhouette on edges, breathtaking scale and atmospheric depth --ar 16:9',
         sfx: '6 nada pendek naik saat tiang batu pijakan menopang jembatan -> 3 hentakan lembut bentang jembatan -> shimmer & denting hangat gerbang Temukan Kesenjangan.' },
  B17: { pre: 0.90, post: 3.50, angle: 'Intimate waist-up medium shot teras fajar keemasan dengan bokeh hangat & tarik-mundur kamera hening selama jeda penutup 3,5 detik',
         aiPrompt: 'Warm golden-hour sunset rooftop terrace medium shot in Kok Bisa style, waist-up view of three smiling colleagues waving goodbye in warm amber rim light, lush out-of-focus golden foliage bokeh framing the foreground corners, clean solid navy greeting pill above, cozy optimistic ending --ar 16:9',
         sfx: 'Suasana hangat dan tenang; satu pop lembut saat kapsul "Sampai Jumpa!" muncul; jeda napas penutup 3,5 detik & tarik-mundur kamera 100% hening tanpa efek suara.' }
};

const manifestPath = path.join(__dirname, 'timeline_tc002_kb1_lu2_manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

function decodeWavFloatStereo(wavPath) {
  const raw = execFileSync(FFMPEG, [
    '-v', 'error',
    '-i', wavPath,
    '-f', 's16le',
    '-ac', '2',
    '-ar', String(SR),
    '-'
  ], { maxBuffer: 120 * 1024 * 1024 });
  const nFrames = Math.floor(raw.length / 4);
  const L = new Float32Array(nFrames);
  const R = new Float32Array(nFrames);
  for (let i = 0; i < nFrames; i++) {
    L[i] = raw.readInt16LE(i * 4) / 32768.0;
    R[i] = raw.readInt16LE(i * 4 + 2) / 32768.0;
  }
  return { L, R, nFrames };
}

const voSources = {
  VO_1: decodeWavFloatStereo(path.join(__dirname, 'vo', 'VO 1.wav')),
  VO_2: decodeWavFloatStereo(path.join(__dirname, 'vo', 'VO 2.wav')),
  VO_3: decodeWavFloatStereo(path.join(__dirname, 'vo', 'VO 3.wav'))
};

let curStart = 0.0;
for (const blk of manifest) {
  const cfg = PADS[blk.code];
  const [s0, s1] = blk.voSlice;
  let voSpanDur = Number((s1 - s0).toFixed(4));
  if (cfg.subSlices && cfg.subSlices.length > 0) {
    voSpanDur = Number(cfg.subSlices.reduce((acc, sc) => acc + (sc.range[1] - sc.range[0]) + (sc.gapAfter || 0), 0).toFixed(4));
  }
  const prePadSec = cfg.pre;
  const postPadSec = cfg.post;
  const dur = Number((prePadSec + voSpanDur + postPadSec).toFixed(3));
  const frames = Math.round(dur * 30);
  blk.prePadSec = prePadSec;
  blk.postPadSec = postPadSec;
  blk.voStartLocal = prePadSec;
  blk.voEndLocal = Number((prePadSec + voSpanDur).toFixed(3));
  blk.vStart = Number(curStart.toFixed(3));
  blk.dur = Number((frames / 30).toFixed(3));
  blk.vEnd = Number((blk.vStart + blk.dur).toFixed(3));
  blk.frames = frames;
  blk.camAngleShot = cfg.angle;
  blk.aiPromptEn = cfg.aiPrompt;
  blk.soundDesign = cfg.sfx;
  curStart = blk.vEnd;
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');
console.log(`Updated manifest: ${manifest.length} blocks, total duration = ${curStart.toFixed(3)}s (${manifest.reduce((s, b) => s + b.frames, 0)} frames)`);

// Assemble clean unbroken-phrase master VO with silent inter-narration B-Roll windows + 18ms raised-cosine edge de-click
const totalSamples = Math.ceil(curStart * SR);
const outL = new Float32Array(totalSamples);
const outR = new Float32Array(totalSamples);
const fadeSamples = Math.floor(0.018 * SR);

for (const blk of manifest) {
  const cfg = PADS[blk.code];
  const src = voSources[blk.voPart];
  const slices = (cfg && cfg.subSlices && cfg.subSlices.length > 0)
    ? cfg.subSlices
    : [{ range: blk.voSlice, gapAfter: 0 }];

  let curLocalOffset = blk.prePadSec;
  for (const sl of slices) {
    const [s0, s1] = sl.range;
    const i0 = Math.max(0, Math.floor(s0 * SR));
    const i1 = Math.min(src.nFrames, Math.floor(s1 * SR));
    const len = Math.max(0, i1 - i0);
    const dst0 = Math.floor((blk.vStart + curLocalOffset) * SR);

    for (let k = 0; k < len && dst0 + k < totalSamples; k++) {
      let gain = 1.0;
      if (k < fadeSamples) {
        gain = 0.5 - 0.5 * Math.cos((Math.PI * k) / fadeSamples);
      } else if (len - 1 - k < fadeSamples) {
        gain = 0.5 - 0.5 * Math.cos((Math.PI * (len - 1 - k)) / fadeSamples);
      }
      outL[dst0 + k] += src.L[i0 + k] * gain;
      outR[dst0 + k] += src.R[i0 + k] * gain;
    }
    curLocalOffset += (s1 - s0) + (sl.gapAfter || 0);
  }
}

// Write raw stitched WAV then run loudnorm to -14.0 LUFS into vo_master_unbroken.wav
const tmpRawWav = path.join(__dirname, '_tmp_vo_paced_raw.wav');
const masterVoWav = path.join(__dirname, 'vo_master_unbroken.wav');
{
  const dataBytes = totalSamples * 4;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);
  for (let i = 0; i < totalSamples; i++) {
    const l = Math.max(-0.99, Math.min(0.99, outL[i]));
    const r = Math.max(-0.99, Math.min(0.99, outR[i]));
    buf.writeInt16LE(Math.round(l * 32767), 44 + i * 4);
    buf.writeInt16LE(Math.round(r * 32767), 44 + i * 4 + 2);
  }
  fs.writeFileSync(tmpRawWav, buf);
}

execFileSync(FFMPEG, [
  '-y',
  '-i', tmpRawWav,
  '-af', `highpass=f=75,loudnorm=I=-14.0:TP=-1.5:LRA=11,apad=whole_dur=${curStart.toFixed(3)}`,
  '-ar', String(SR),
  '-ac', '2',
  '-c:a', 'pcm_s16le',
  masterVoWav
], { stdio: 'ignore' });
try { fs.unlinkSync(tmpRawWav); } catch {}

// Recompute _vo_env_60hz_lu2.json directly from vo_master_unbroken.wav so Raka's lip-sync is 100.0% sample-locked!
const normVo = decodeWavFloatStereo(masterVoWav);
const ENV_HZ = 60;
const nSteps = Math.ceil(curStart * ENV_HZ);
const LUT = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const winSamples = Math.floor(SR / ENV_HZ);
const rmsArr = new Float32Array(nSteps);
let peakRms = 0;
for (let s = 0; s < nSteps; s++) {
  const st = s * winSamples;
  const en = Math.min(normVo.nFrames, st + winSamples);
  let sumSq = 0;
  let cnt = 0;
  for (let i = st; i < en; i++) {
    const m = 0.5 * (normVo.L[i] + normVo.R[i]);
    sumSq += m * m;
    cnt++;
  }
  const rms = cnt > 0 ? Math.sqrt(sumSq / cnt) : 0;
  rmsArr[s] = rms;
  if (rms > peakRms) peakRms = rms;
}

const scaleRef = Math.max(0.08, peakRms * 0.82);
let envStr = '';
for (let s = 0; s < nSteps; s++) {
  const norm = Math.max(0, Math.min(1, rmsArr[s] / scaleRef));
  const shaped = Math.pow(norm, 0.78);
  const q = Math.max(0, Math.min(61, Math.round(shaped * 61)));
  envStr += LUT[q];
}

const envJson = {
  durSec: Number(curStart.toFixed(3)),
  hz: ENV_HZ,
  slotVStart: manifest.map((b) => b.vStart),
  slotPrePad: manifest.map((b) => b.prePadSec),
  envStr
};
fs.writeFileSync(path.join(__dirname, '_vo_env_60hz_lu2.json'), JSON.stringify(envJson, null, 2) + '\n');
console.log(`Generated vo_master_unbroken.wav & _vo_env_60hz_lu2.json (${envStr.length} steps @ 60Hz, peakRms=${peakRms.toFixed(4)})`);
