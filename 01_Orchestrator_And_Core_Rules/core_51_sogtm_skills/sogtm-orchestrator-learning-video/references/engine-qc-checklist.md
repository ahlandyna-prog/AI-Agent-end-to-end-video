# Golden Engine Patterns & Post-Render QC Checklist (SOGTM)

Dokumen ini merangkum pola kode wajib dari `TC271_L3_KB1_LU1/scenes_tahap2_lu1.js` dan `render_lu1_final_mp4.mjs` yang harus dipertahankan di setiap produksi video baru.

---

## 1. Arsitektur Slot Real-Time `15.0s` (1:1 VO Word-Level Sync)
Jangan pernah memampatkan atau merentangkan durasi *scene* (`10s` ke durasi blok VO). Alokasikan `15.0s` untuk setiap slot B-Roll dan petakan `engineT` secara `1:1`:

```js
// Di dalam engine HTML/JS:
const SLOT_DUR = 15.0;
const DUR = TOTAL_SLOTS * SLOT_DUR; // contoh: 17 * 15.0 = 255.0

// Di dalam render_*_final_mp4.mjs:
for (let f = 0; f < totalFrames; f++) {
  const localSec = f / FPS; // 1:1 real-time seconds matching VO audio!
  const engineT = blk.slotIdx * 15.0 + localSec;
  await page.evaluate((t) => window.seekTo(t), engineT);
  // capture frame...
}
```

---

## 2. Kamera Sinematik Stabil (`KEYS` + `camNull` + Linear Spatial + Easy-Ease Temporal)
Maksimal `2–3` keyframe per *scene*, gunakan `lerp` linear untuk posisi `(cx, cy, z)` dan `easeInOutCubic` untuk waktu:

```js
function camAt(id, t) {
  const ks = KEYS[id];
  if (!ks || !ks.length) return { cx: 960, cy: 540, z: 1 };
  if (t <= ks[0].t) return ks[0];
  if (t >= ks[ks.length - 1].t) return ks[ks.length - 1];
  for (let i = 0; i < ks.length - 1; i++) {
    const a = ks[i], b = ks[i + 1];
    if (t >= a.t && t <= b.t) {
      const u = easeInOutCubic((t - a.t) / Math.max(0.0001, b.t - a.t));
      return {
        cx: lerp(a.cx, b.cx, u), // Linear spatial interpolation
        cy: lerp(a.cy, b.cy, u), // Kunci cy konstan untuk horizontal Truck!
        z:  lerp(a.z,  b.z,  u)
      };
    }
  }
  return ks[ks.length - 1];
}
```

---

## 3. Zero-Skew Reveal (`revApply`) & `revealOneByOne` (`data-self-tf="1"`)
Pastikan seluruh kemunculan objek menggunakan **Uniform Scale (`scale(U)`)** (100% bebas *skew/shear*) dan menghormati ikon yang menganimasikan `transform`-nya sendiri:

```js
// Di dalam drawAnimCheck, drawAnimCheckbox, drawAnimCross, drawAnimClockIcon:
const g = el('g', {
  opacity: '0',
  'data-self-tf': '1', // WAJIB agar revealOneByOne tidak menimpa scale() ikon!
  transform: `translate(${cx}, ${cy}) scale(0.01)`
}, parent);

// Di dalam revealOneByOne(groupEl, t, tStart, spanSec):
if (ch.getAttribute('data-self-tf') === '1') {
  ch.setAttribute('opacity', op.toFixed(3));
  continue; // Jangan sentuh atribut transform milik ikon beranimasi mandiri!
}
```

---

## 4. Layering / Z-Order Objek yang Digenggam Tangan Karakter
Saat karakter memegang *smartphone*, tablet, atau dokumen:
1. Sembunyikan `fingerRig` / `thumbG` standar yang menyebar (`display: 'none'`).
2. Tempatkan grup objek (`phoneG`) sebagai *child* langsung dari `ch.Larm` / `ch.Rarm` **setelah** `ch.Lhand.el` / `ch.Rhand.el` sehingga objek berada **di atas telapak tangan**.
3. Gambar ibu jari dan 4 ujung jari pembungkus *bezel* di akhir `phoneG` agar menggenggam pinggiran layar secara realistis.

---

## 5. Tipografi Bebas Tight Kerning, 1-Layer Soft Shadow, & Preset Subtitle CapCut SOGTM (`#057A7C` `55%`)
- Font: `Poppins` (`400` Regular, `600` SemiBold, `400/600` Italic).
- Tracking positif wajib:
  - Teks normal / *Title Pill*: `letter-spacing: 0.036em` – `0.048em`
  - Teks badge *ALL CAPS*: `letter-spacing: 0.065em` – `0.075em`
  - `font-kerning: normal`
- Shadow:
  - Teks di dalam *pill/card*: `text-shadow: none`
  - Teks mengambang di atas video: `text-shadow: 0 2px 6px rgba(14,19,41,0.34)` (maksimal 1 lapis).
- **Preset Subtitle / Caption CapCut SOGTM (`Poppins SemiBold`, `#057A7C` `55%`, Rounded `40%`, Width/Height `28%`, X/Y Offset `50%`)**:
  - **Kanvas `1280×720` (`720p`)**: Font `Poppins SemiBold` `20px` `#FFFFFF` (tanpa shadow/stroke), kotak `rgba(5, 122, 124, 0.55)`, tinggi kotak `56px` (`y = 595..651px`, `cy = 623px`, margin bawah `69px`), *padding* kiri-kanan `16.5px` (`pillWidth = textWidth + 33px`), *padding* atas-bawah `16px`, *corner radius* `11.2px`, tengah horizontal `cx = 640px`.
  - **Kanvas `1920×1080` (`1080p`)**: Font `Poppins SemiBold` `30px` `#FFFFFF` (tanpa shadow/stroke), kotak `rgba(5, 122, 124, 0.55)`, tinggi kotak `84px` (`y = 892.5..976.5px`, `cy = 934.5px`, margin bawah `103.5px`), *padding* kiri-kanan `25px` (`pillWidth = textWidth + 50px`), *padding* atas-bawah `24px`, *corner radius* `16.8px` (`17px`), tengah horizontal `cx = 960px`.
  - **Aturan Baris & Transisi**: Selalu **1 baris tunggal** (`3–7 kata`, maks `~45 karakter`), penulisan klausa huruf kecil (*sentence/clause lowercase* kecuali akronim/nama diri seperti `WhatsApp`, `CRM`, `VIP`), tanpa tanda titik di akhir, muncul & hilang *cut-to-cut* (`0-frame fade`) tepat mengikuti kata pertama dan kata terakhir klausa VO.

---

## 6. Pembuatan Master Preview Storyboard Sheet Keseluruhan (Fokus B-Roll)

Sebelum merender video MP4 penuh, tangkap *keyframe* puncak dari seluruh *scene* B-Roll (`B01..Bxx`) dan susun menjadi **1 Gambar Master Storyboard Sheet Keseluruhan** (grid *contact sheet* dengan label kode blok & waktu VO) menggunakan FFmpeg atau HTML Grid:

```bash
# Contoh penggabungan seluruh frame B-Roll menjadi 1 Master Storyboard Sheet (4 kolom):
ffmpeg -y -pattern_type glob -i "sb_frames/b*.jpg" \
  -vf "scale=640:360,tile=4x5:padding=16:margin=24:color=0x14192E" \
  -q:v 2 Storyboard_Master_Sheet_All_BRoll.jpg
```
Salin `Storyboard_Master_Sheet_All_BRoll.jpg` beserta *frame* individual `b01.jpg..bxx.jpg` ke folder Artifact dan tampilkan di bagian paling atas dokumen Artifact `Storyboard_Preview_<NamaProyek>.md` (`RequestFeedback: true`).

---

## 7. Checklist Perintah Post-Render QC (Wajib Dijalankan)

1. **Verifikasi Durasi & Stream Video/Audio**:
   ```bash
   ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate Final_Output.mp4
   ```
2. **Verifikasi Loudness (`-14 LUFS`, True Peak `<= -1.0 dBTP`)**:
   ```bash
   ffmpeg -nostats -i Final_Output.mp4 -filter_complex ebur128=peak=true -f null - 2>&1 | tail -n 18
   ```
3. **Ekstraksi Frame Tiap Scene & Inspeksi Visual (`read_file`)**:
   ```bash
   ffmpeg -y -ss <timestamp_detik> -i Final_Output.mp4 -frames:v 1 -q:v 2 qc_scene.jpg
   ```
   Buka setiap `qc_scene.jpg` dengan `read_file` untuk memastikan 0% *overlapping text*, 0% *skew*, *layering* tangan/prop rapi, dan 100% sinkron dengan kata VO pada detik tersebut.

---

## 8. Zero Hot-Cut VO Splicing, Continuous PCM Buffer, & `10 fps` Lip-Sync Audit

1. **Continuous Multi-Block PCM Slicing (`1600` sampel/frame @ `48 kHz`, `30 FPS`)**:
   - Untuk kalimat VO yang menyeberangi beberapa blok visual (`TH -> CB -> B-Roll`), render kalimat penuh dari lembah hening awal (`<= -55 dB`) ke lembah hening akhir (`<= -65 dB`) dalam satu `Float32Array`, lalu bagi per blok sebesar `numFrames * (48000 / 30)` sampel agar bebas klik/potongan kata.
2. **Audit Bibir `10 fps` pada Kalimat Penutup / Terekspos Penuh**:
   ```bash
   ffmpeg -y -ss <t_awal> -t <dur> -i seg_outro.mp4 \
     -vf "fps=10,crop=640:360:640:90,scale=320:180,tile=5x6" -frames:v 1 -update 1 lips_10fps.jpg
   ```
   Inspeksi `lips_10fps.jpg` dengan `read_file` untuk memetakan detik tepat bibir membuka, mengatup (`-mp-`), tersenyum diam, dan membuka kembali sebelum menetapkan `atSec` klausa VO.
3. **Audit Otomatis `0 Hot-Cut` & Transkripsi Balik Whisper**:
   - Verifikasi seluruh batas non-kontinu di `vo_master.wav` memiliki RMS `< -42 dB` pada jendela `±25 ms`, dan jalankan `whisper-cli` pada segmen kritis untuk memastikan tidak ada suku kata yang hilang atau terduplikasi.

---

## 9. Proteksi Cache Referensi `1.00x` Saat Sumber Footage Berada di Drive Eksternal (`/Volumes/...`)

- Saat membaca raw footage Talking Head dari drive eksternal (`/Volumes/...`), simpan salinan referensi lokal **`1.00x` uncropped (`1920x1080`, `30 FPS`, `CRF 15`)** secara terpisah dari segmen hasil *crop/cut-scale* (`1.15x` / `1.24x`), dan validasi jumlah frame (`ffprobe nb_frames === expectedFrames`) sebelum melakukan *remux* offline agar revisi *framing* tetap dapat dilakukan kapan saja tanpa kehilangan area gambar tepi maupun sinkronisasi timeline.

---

## 10. Resep Kalibrasi SFX Sinematik Organik (`Woven_SFX` + `katalog_sfx.txt` — `0%` Sintetis Robotik), Zero Zoom SFX, & Fast Audio Remux

1. **Larangan Total SFX Kamera Zoom & Larangan Mutlak Osilator Sintetis (`100%` Rekaman Mikropon Nyata)**:
   - Jangan pernah memasang SFX pada `zoomIn`, `zoomOut`, atau `portalIn`.
   - **DILARANG KERAS** membuat SFX dengan osilator matematika `Math.sin(...)` atau mengulang 1 sampel pendek secara metronomik (*machine-gun effect*)! Gunakan rekaman `.wav` organik nyata dari `SFX_OneShots_Studio_SOGTM/Woven_SFX/` (`.agents/skills/add-sfx/SKILL.md` / MCP `woven-sfx`) dan `katalog_sfx.txt` yang dipangkas `onsetMs` presisi + `scipy.signal.resample_poly` + *Stereo Panning* (`-0.28 .. +0.28`) sesuai posisi X aset di layar:
     - **Kartu / Panel / Stasiun Utama (`pops`)**: Lapisi `Woven_SFX/dull-thud.wav` (`trim_ms: 20, lpf_hz: 4400`, body tipis) + `Woven_SFX/pop-hand.wav` (`trim_ms: 14`, `peakDb = -12.6 dB`)
     - **Sub-Kartu / Header Kolom / Simpul Anak (`subPops`)**: Rotasi *Round-Robin* `Woven_SFX/pop-hand.wav` (`0.96x–1.04x`) $\leftrightarrow$ `Woven_SFX/message-pop-reply.wav` (`trim_ms: 33`) $\leftrightarrow$ `SFX Pack Mini/Pop @adobebasics.mp3` (`peakDb = -14.8 dB`)
     - **Ketikan Teks / UI / Prompt (`typing`)**: Frasa ketikan jari manusia asli kontinu `Woven_SFX/keyboard-typing-realistic.wav` (`trim_ms: 74` / `1166`, `peakDb = -14.2 dB`) + klik fisik `Woven_SFX/mouse-click-2.wav` / `mouse-click-1.wav`
     - **Transisi Sapuan / Flip / Kunci Mekanik (`transitions`)**: `Woven_SFX/swish-whoosh-large.wav`, `Woven_SFX/fast-whoosh.wav`, `Woven_SFX/deep-whoosh.wav`, `Woven_SFX/camera-analog.wav`, & `Woven_SFX/camera-shutter-release.wav`
2. **Rantai FFmpeg Anti-Masking (`Vocal-Pocket EQ Carve` + `4.0–5.5 dB` Musical Sidechain Ducking)**:
   - Jangan memakai `threshold` terlalu rendah (`0.018` / `-35 dB`) dengan `ratio` tinggi (`5.5`) pada vokal `-2 dB FS` karena akan membungkam SFX hingga `-27 dB`! Gunakan kalibrasi yang terbukti jernih berikut:
   ```text
   [1:a]aformat=sample_rates=48000:channel_layouts=stereo,equalizer=f=640:t=q:w=1.2:g=-2.5[sfx_raw];
   [sfx_raw][vo_sc]sidechaincompress=threshold=0.075:ratio=2.3:attack=16:release=185:makeup=1.0[sfx_ducked];
   [vo_main][sfx_ducked]amix=inputs=2:duration=first:dropout_transition=0:weights=1.0 1.0:normalize=0[amixed]
   ```
    dilanjutkan Two-Pass `loudnorm=I=-14:TP=-1.0:LRA=11:linear=true`.
3. **Audit Pengukuran Keterdengaran SFX vs VO (`volumedetect`) & `--audio-only` Fast Remux**:
   - Saat hanya memperbarui audio tanpa perubahan visual, gunakan `-c:v copy -c:a aac -b:a 192k -movflags +faststart` (`--audio-only`) untuk menjaga kualitas H.264 100% *bit-exact* dalam hitungan detik.
   - Verifikasi segmen pop-up saat VO aktif menggunakan `volumedetect`: puncak `[sfx_ducked]` wajib berada di **`-18.0` s.d. `-15.0 dB FS`** saat puncak `[vo_main]` di `-2.0 dB FS`.

---

## 11. Stabilitas Rig Karakter Kustom Bebas Bergetar/Patah & Konsistensi Proporsi Kepala

- Pada rig karakter kustom (*News Anchor* duduk di meja studio atau *Field Reporter*):
  1. Set `ch.customRig = true` agar loop global `evaluateCharAt` tidak mengevaluasi ulang atau menggoyang kursi/tubuh karakter.
  2. Hapus filter SVG `feOffset/feComposite` (`ch.place.removeAttribute('filter')`) pada karakter berlengan putar untuk mencegah efek tangga piksel (*1px raster shimmer*).
  3. Evaluasi sudut sendi & vektor 5 jari murni sebagai fungsi deterministik dari waktu `t` (tanpa *state* `lastT` lintas *worker* paralel) menggunakan *biomechanical overlapping action* (`bahu → lengan bawah +6% → pergelangan/jari +12%`).
  4. Kunci ekspresi dasar pada proporsi kepala `'normal'` (`scale 0.255`) yang konsisten di sepanjang adegan agar ukuran kepala/rambut tidak melompat `+6%` saat berganti ekspresi dan kelopak kedip (`_canBlink`) selalu sejajar mata.
