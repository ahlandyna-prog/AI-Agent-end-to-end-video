import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const manifestPath = path.join(__dirname, 'timeline_tc002_kb1_lu2_manifest.json');
const wavPath = path.join(__dirname, 'vo_master_313s_unbroken.wav');
const envOutPath = path.join(__dirname, '_vo_env_60hz_lu2.json');

// 1. Update manifest with slotIdx (0..17) and Kurzgesagt x Kok Bisa 2D Visual Storytelling metadata
const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const META_UPDATES = {
  B01: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Jalur Alpen Fajar · Fisika Ransel, Morphing Sepatu & Kompas Daya Saing-Tren',
    label: 'Bekal Cukup ✓ · Sepatu Kuat ✓ · Daya Saing (Dalam) & Tren (Depan) · 6 Langkah',
    camDesc: 'camNull Linear Track: Fokus Pendaki & Ransel -> Kompas Morphing & 6 Pijakan',
    visual: 'Fajar Alpen 2.5D bercahaya volumetrik: Raka mengangkat ransel besar (squash-stretch + lutut gemetar + manpu ? kontekstual), sepatu usang berasap poof berubah bentuk (morph) menjadi sepatu tangguh ✓, lalu kompas tengah bermorfosis menjadi Perisai Daya Saing (ke dalam) dan Panah Tren (ke depan) menuju 6 batu pijakan mandiri.'
  },
  B02: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Pusat Komando NusaNet · Misi Atasan & 5 Stasiun Data Hidup (+ Komedi Chat 18%)',
    label: '80 Agen · Riwayat Terpusat · 24 Jam · Kontak Pertama 62% · 18% Chat Daring ✕',
    camDesc: 'camNull Linear Truck (cy=525): Misi Atasan -> 5 Stasiun Operasional NusaNet',
    visual: 'Atasan menyerahkan Orb Misi NusaNet yang bermorfosis dari Perisai Daya Saing menjadi 3 Bintang Tren. Kamera bergeser mulus melewati 5 stasiun hidup: 80 Agen, Inti Riwayat Terpusat, Jam Orbit 24 Jam, Meter 62%, dan komedi visual Agen CS kewalahan tertimbun gelembung chat beruap pada meja 18% Percakapan Daring.'
  },
  B03: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Langkah 1 · Peti Sumber Daya (Dimiliki) Bermorfosis ke Aksi Kapabilitas (Dilakukan)',
    label: 'Sumber Daya (Dimiliki) · Kapabilitas (Dilakukan) · ~5 Butir + Angka & Sumber ✓',
    camDesc: 'camNull Split-Focus Track: Zona Emas Sumber Daya -> Zona Sian Kapabilitas & 5 Kristal',
    visual: 'Peti inventaris membal terbuka (squash-bounce) melontarkan ikon Karyawan, Peralatan, dan Koin Kas di sisi kiri; percikan energi melengkung (arc) dan bermorfosis menjadi aksi nyata Agen CS menenangkan pelanggan di tengah, lalu mengunci ke papan kristal ~5 Butir lengkap angka & segel sumber data.'
  },
  B04: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Langkah 2 · Lompatan Bola Energi Menembus 4 Gerbang VRIO ke Mahkota Keunggulan',
    label: '[V] Bernilai · [R] Jarang · [I] Sulit Ditiru · [O] Siap -> Dasar Keunggulan ✓',
    camDesc: 'camNull Linear Truck (cy=520) mengikuti Bola Energi melintasi Gerbang V-R-I-O',
    visual: 'Bola energi kapabilitas melakukan ancang-ancang (anticipation) dan melompat melengkung menembus 4 gerbang hidup ([V] Bernilai, [R] Jarang, [I] Sulit Ditiru, [O] Organisasi Siap) dengan efek splash energi, lalu di puncak kanan bermorfosis menjadi Mahkota Emas Dasar Keunggulan.'
  },
  B05: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Arena Balap 2 Jalur VRIO · 80 Agen Lulus Emas vs Komedi Kembar Setara Pesaing',
    label: '80 Agen: Lulus VRIO ✓ · Riwayat & 24 Jam: Setara Pesaing',
    camDesc: 'camNull Steady Two-Lane Framing + Dolly-In ke Benturan Setara Pesaing',
    visual: 'Jalur atas: lencana 80 Agen melesat mulus menembus V-R-I-O menuju podium emas (✓). Jalur bawah (visual gag): orb Riwayat & 24 Jam berlari percaya diri lalu terpantul membal (squash + percikan listrik) bertatapan dengan klon robot pesaing identik di Gerbang R (Setara Pesaing).'
  },
  B06: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Krisis Gerbang O · Mesin Pencatatan Macet Berasap Bermorfosis Jadi Sistem Terpadu',
    label: 'V-R-I Lolos ✓ · Tertahan Sistem Pencatatan ✕ -> Perbaikan Organisasi ✓',
    camDesc: 'camNull Push-In ke Benturan Gerbang O -> Geser Halus ke Transformasi Organisasi',
    visual: 'Kontak Pertama melompati V, R, dan I dengan gagah namun terpental penyok (squash-stretch) menabrak Gerbang O merah karena mesin pencatatan tua batuk mengeluarkan kepulan asap poof; Raka & Nadia mengubah mesin macet itu menjadi hub alur organisasi modern (✓) dan mencoret megafon Perekrutan (✕).'
  },
  B07: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Langkah 3 · Pipa Cahaya Rantai Nilai, Ekspresi Pelanggan & Sinapsis Pendukung',
    label: 'Penilaian Pelanggan (Baik ✓ / Buruk ✕) · Aktivitas Pendukung · Hubungan ✓',
    camDesc: 'camNull Wide-to-Mid Fokus Rantai Utama -> Pull-Back Sinapsis Aktivitas Pendukung',
    visual: 'Pulsa layanan mengalir di pipa rantai nilai tempat wajah pelanggan bermorfosis antara Senyum Puas (✓) vs Awan Kecewa (✕), ditopang tiga pilar hidrolik Aktivitas Pendukung di bawah yang menembakkan busur cahaya sinaptik Hubungan Antaraktivitas.'
  },
  B08: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Investigasi Bottleneck · Estafet Cepat CS vs Tumpukan 3 Hari Operasi & Lensa Kasus',
    label: 'Agen Sigap ✓ · Tiket Operasi Menunggu 3 Hari ✕ · Telusuri 1 Kasus Awal–Akhir ✓',
    camDesc: 'camNull Whip-Track dari Meja Agen CS -> Tumpukan 3 Hari Operasi -> Lensa Pelacak',
    visual: 'Babak 1: Agen CS sigap mengirim tiket dalam sekejap (✓), namun tiket menghantam gunung antrean di meja Operasi yang santai menyeruput kopi beruap saat kalender berputar cepat HARI 1-2-3 (✕). Babak 2: Lensa pembesar bercahaya melacak 1 kasus nyata dari awal hingga titik sumbatan.'
  },
  B09: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Langkah 4 · Reaktor Kompas SWOT (Asap Tebakan -> Mikroskop Analisis) & S/W Internal',
    label: 'Hasil Analisis ✓ (Bukan Kesan ✕) · S: 80 Agen ✓ · W: 18% Chat Daring ✕',
    camDesc: 'camNull Fokus Kompas Pusat -> Dolly-In ke Ruang Internal Kekuatan & Kelemahan',
    visual: 'Kompas 4-kuadran SWOT memisahkan Dalam vs Luar; awan merah muda "Kesan/Tebakan" meletup poof bermorfosis menjadi segel Mikroskop Analisis (✓), diikuti kontras ruang internal: Perisai 80 Agen (S) vs konsol chat 18% yang kewalahan (W).'
  },
  B10: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'SWOT Eksternal (Pesawat Chat UKM & Kios Robot Pesaing) + Jembatan Reassurance Hangat',
    label: 'O: Aplikasi Pesan UKM ✓ · T: Layanan Mandiri Pesaing ! · Kesenjangan ≠ Kesalahan ✓',
    camDesc: 'camNull Fokus Eksternal O & T -> Transisi Cahaya Emas Hangat ke Jembatan Kapabilitas',
    visual: 'Babak 1 menampilkan UKM menerbangkan pesawat kertas chat hijau (Peluang ✓) vs kios robot mandiri pesaing berpetir (Ancaman !). Babak 2 mengubah pencahayaan menjadi emas-toska hangat saat Raka & Nadia memasang jembatan cetak biru untuk menenangkan Agen CS (Kesenjangan ≠ Kesalahan ✓).'
  },
  B11: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Langkah 5 · Observatorium Malam: 1 Kunang-Kunang Sinyal vs Komet Tren & 4 Lensa Saring',
    label: '1 Sinyal Awal vs Pola Tren Searah ✓ · Lingkup -> Pindai -> Saring -> Prioritaskan',
    camDesc: 'camNull Langit Observatorium Sinyal-Tren -> Tilt Halus ke 4 Lensa Penyaring',
    visual: 'Di langit observatorium malam berbintang, 1 titik sinyal berkedip sendirian di kiri, sedangkan 5 titik sinyal di kanan meluncur melengkung menyatu dan bermorfosis menjadi Komet Panah Tren menyala; di bawahnya 4 lensa optik menyaring sinyal mentah menjadi 3 berkas prioritas.'
  },
  B12: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Fusi Sinyal Digital/Biaya & Komedi Batu Raksasa "Tren Global" di Timbangan Neraca',
    label: 'Pergeseran Saluran ✓ · Sensitivitas Biaya ✓ · Timbang Relevansi Fungsi ✓',
    camDesc: 'camNull Fokus 2 Fusi Tren -> Center Framing Komedi Timbangan Neraca Relevansi',
    visual: 'Babak 1 melebur 3 sinyal digital menjadi Tren Pergeseran Saluran dan lonjakan tagihan menjadi Tren Sensitivitas Biaya. Babak 2 (visual gag): batu meteor raksasa "TREN GLOBAL" menghantam timbangan neraca hingga miring ekstrem sebelum berasap poof berubah menjadi kristal Relevansi Fungsi yang seimbang (✓).'
  },
  B13: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Langkah 6 · Arena Gravitasi Matriks 2×2: Kuadran Atas (Roket Digital & Perisai Cadangan)',
    label: 'Tinggi×Tinggi: Rancang Sekarang (Digital ✓) · Tinggi×Rendah: Cadangan & Pantau',
    camDesc: 'camNull Establish Arena Matriks -> Fokus Kuadran Kanan-Atas lalu Kiri-Atas',
    visual: 'Arena matriks Dampak × Kemungkinan bercahaya: kuadran Tinggi×Tinggi menyalakan peluncuran hub Saluran Digital (Rancang Sekarang ✓), sedangkan kuadran Tinggi×Rendah mengaktifkan perisai darurat dan periskop radar pemantau.'
  },
  B14: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Penyelesaian Matriks 2×2 Bawah + Stempel Alasan & Cincin Orbit Kuartal Q1–Q4',
    label: 'Pekerjaan Rutin · Catat & Tinjau · Tulis Alasan & Tinjau Kuartal ✓',
    camDesc: 'camNull Fokus Kuadran Bawah -> Pull-Back Utuh Cincin Orbit Q1–Q4',
    visual: 'Kuadran bawah menggerakkan roda gigi konveyor Pekerjaan Rutin dan kapsul arsip Catat & Tinjau, lalu kamera mundur saat segel Alasan Tertulis mendarat dan cincin orbit Q1–Q4 berputar mengelilingi matriks.'
  },
  B15: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: '5 Babak Komedi Myth-Buster Masalah Umum (Cermin Pesaing, Jangkar Bukti, Saringan 3 Permata)',
    label: 'Cek Pesaing · Rujuk Bukti · Sinyal Lemah · Ubah/Singkirkan · Maks 3 Prioritas ✓',
    camDesc: 'camNull Dinamis 5-Beat Fokus Panggung Tengah dengan Transisi Morph & Poof',
    visual: 'Lima adegan komedi visual beruntun di panggung utama: (1) tumpukan piala "Semua Lulus" menciut di depan Cermin Pesaing Nyata, (2) awan SWOT kabur diikat jangkar bukti, (3) antena kecil diperkuat parabola & label Sinyal Lemah, (4) balok kotak Tren Global bermorfosis jadi lensa tanda tanya/saluran buang, dan (5) tumpukan 8 alarm merah disaring menjadi 3 Permata Prioritas Emas ✓.'
  },
  B16: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Perakitan Cetak Biru Template 1 Lembar & Serah Terima Fisik Map Binder (Rule 6)',
    label: 'Template 1 Lembar (5 Komponen) · Prioritas: Chat Daring & Alur Tiket ✓',
    camDesc: 'camNull Fokus Papan Perakitan 5 Simpul -> Dolly-In Serah Terima Map Raka ke Nadia',
    visual: 'Lima lencana bercahaya terbang melengkung mengunci ke papan Template 1 Lembar (VRIO 5, Rantai Nilai, SWOT 1-2, Maks 3 Tren, serta kesimpulan mendesak Chat Daring & Alur Tiket ✓), lalu papan terlipat bermorfosis menjadi map fisik yang diserahkan Raka ke Nadia di hadapan Atasan dengan genggaman jari di atas bezel (Rule 6).'
  },
  B17: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Jembatan Jurang Sintesis · Pilar Daya Saing + Pilar Tren Menuju Gerbang Kesenjangan',
    label: 'Daya Saing (Analisis) + Prioritas Tren -> Menemukan Kesenjangan ✓',
    camDesc: 'camNull Wide Horizon Canyon Track mengikuti Langkah Raka & Nadia di Atas Jembatan',
    visual: 'Dua pilar raksasa bercahaya (Daya Saing Berbasis Analisis & Prioritas Tren) mengunci dengan membal (squash-settle) membentangkan jembatan cahaya di atas jurang; Raka & Nadia berjalan menyeberang menuju gerbang mercusuar Menemukan Kesenjangan ✓.'
  },
  B18: {
    type: 'Full Animasi 2D Visual Storytelling (Kurzgesagt × Kok Bisa)',
    envName: 'Teras Senja Hangat Studio · Lambaian Karakter & Kapsul Solid Sampai Jumpa!',
    label: 'Sampai Jumpa!',
    camDesc: 'camNull Gentle Pull-Back (1.03 -> 1.00) Fokus Karakter Hangat (0 SFX Kamera)',
    visual: 'Di teras senja keemasan berbintang kunang-kunang bokeh, Atasan, Raka, dan Nadia tersenyum melambaikan tangan dengan gerak overlapping alami berdampingan dengan satu kapsul solid bersih Sampai Jumpa! tanpa distraksi.'
  }
};

for (let i = 0; i < raw.length; i++) {
  raw[i].slotIdx = i;
  raw[i].engine = 'kurz_kokbisa_2d';
  const up = META_UPDATES[raw[i].code];
  if (up) Object.assign(raw[i], up);
}
fs.writeFileSync(manifestPath, JSON.stringify(raw, null, 2), 'utf8');
console.log('Updated timeline_tc002_kb1_lu2_manifest.json with slotIdx 0..17 and Kurzgesagt x Kok Bisa descriptions.');

// 2. Extract 60Hz mouth envelope from vo_master_313s_unbroken.wav
const buf = fs.readFileSync(wavPath);
// Find 'data' chunk
let dataOffset = 44;
for (let i = 12; i < Math.min(buf.length - 8, 512); i++) {
  if (buf[i] === 0x64 && buf[i + 1] === 0x61 && buf[i + 2] === 0x74 && buf[i + 3] === 0x61) {
    dataOffset = i + 8;
    break;
  }
}
const sampleRate = buf.readUInt32LE(24);
const channels = buf.readUInt16LE(22);
const bytesPerSample = buf.readUInt16LE(34) / 8;
const frameStride = channels * bytesPerSample;
const totalPcmFrames = Math.floor((buf.length - dataOffset) / frameStride);
const durSec = totalPcmFrames / sampleRate;
const envFps = 60;
const totalEnvSteps = Math.ceil(durSec * envFps);
const LUT = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

const rmsArr = new Float32Array(totalEnvSteps);
let peakRms = 0.001;
const winSamples = Math.floor(sampleRate / envFps);

for (let k = 0; k < totalEnvSteps; k++) {
  const s0 = k * winSamples;
  const s1 = Math.min(totalPcmFrames, s0 + winSamples);
  let sumSq = 0;
  let cnt = 0;
  for (let s = s0; s < s1; s += 2) {
    const pos = dataOffset + s * frameStride;
    if (pos + 2 <= buf.length) {
      const v = buf.readInt16LE(pos) / 32768.0;
      sumSq += v * v;
      cnt++;
    }
  }
  const rms = cnt > 0 ? Math.sqrt(sumSq / cnt) : 0;
  rmsArr[k] = rms;
  if (rms > peakRms) peakRms = rms;
}

let envStr = '';
for (let k = 0; k < totalEnvSteps; k++) {
  const norm = Math.min(1, Math.pow(rmsArr[k] / (peakRms * 0.72), 0.78));
  const idx = Math.max(0, Math.min(61, Math.round(norm * 61)));
  envStr += LUT[idx];
}

const slotVStart = raw.map((b) => Number(b.vStart.toFixed(4)));
fs.writeFileSync(envOutPath, JSON.stringify({ durSec: Number(durSec.toFixed(3)), slotVStart, envStr }), 'utf8');
console.log(`Extracted 60Hz VO envelope: ${envStr.length} frames (${durSec.toFixed(2)}s), peakRms=${peakRms.toFixed(4)}`);
