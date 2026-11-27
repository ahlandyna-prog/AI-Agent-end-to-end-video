# Panduan Teknis Karakter Rigged 60fps SOGTM (`0%` Masking Statis)

Folder ini berisi **modul animasi karakter vektor 2D/2.5D yang biasa digunakan langsung oleh `/sogtm-orchestrator-learning-video`** untuk menghasilkan gerakan karakter yang **rapi, lineless (`0% stroke`), dan mulus pada `30/60fps`**.

---

## Mengapa Gerakannya Mulus (Bukan dari Masking Gambar Statis)?

1. **Bukan Potongan/Masking Gambar Statis**:
   - File asli dari desainer grafis (`../02_Legacy_Static_Design_Source_AI_SVG/KARAKTER/SVG/design-01..03.svg`) adalah ilustrasi statis 1-lapis dari Adobe Illustrator. Jika dianimasikan dengan *masking* mentah, sendi akan tampak patah atau kaku.
   - Sebaliknya, engine di folder ini (`sogtm_narrative_character_rig_v5.js`) **mendekomposisi path vektor kepala murni** (`sogtm_head_templates_inline.js`) menjadi **layer anatomi 2.5D terpisah**:
     - `backHair` (bergerak berlawanan arah `-4.8px` dengan *secondary lag*)
     - `vNeckSkin` + `faceBase` (`#FDFEFE` porselen bersih di semua sudut putar)
     - `browL` & `browR` (pivot ekspresi mandiri)
     - `eyeLSocket` & `eyeRSocket` + `catchlights` + `evalBlinkOpen` (lirikan mata & kedip alami)
     - `glassesG` (kacamata 2.5D dengan gagang samping `templeArm` yang muncul otomatis sesuai *foreshortening*)
     - `mouthPath` (interpolasi kurva Bezier untuk *lip-sync* VO `talkOpen` dan ekspresi senyum/fokus/khawatir)
     - `frontBangs` / `hijabShawl` (poni depan `+15.5px` atau kerudung pashmina A-line kontinu untuk karakter berhijab)
2. **1-Piece Filled Quadratic Bezier Limb Ribbons (`filledQuadRibbonD`)**:
   - Seluruh lengan, paha, dan betis digambar per *frame* sebagai **pita kurva Bezier kuadratik tertutup tanpa garis tepi (`0% stroke`)**, lengkap dengan **5 jari artikulasi (`palmPivot`)** dan slot prop tangan (`phone`, `folder`, `guideBook`) di urutan Z-order yang akurat.
3. **1-Rig Kontinu + Floor-Locked IK + 2-Stage Sit Down**:
   - Satu objek rig yang sama menangani transisi mulus dari **Berjalan (`walkAmt`) $\rightarrow$ Berdiri $\rightarrow$ Menoleh `3/4` (`uBodyDir`, `uHeadDir`) $\rightarrow$ Duduk 2-Fase di kursi kerja (`sitAmt`)** tanpa pernah menukar *opacity* gambar kloning (*Zero Clone-Swap*) dan tanpa telapak kaki melayang (`0.0px` foot slip).

---

## Cara Pakai Instan bagi Unit Programmer (3 Baris Kode)

Coba buka langsung **`INTERACTIVE_CHARACTER_RIG_PLAYGROUND_60FPS.html`** di browser untuk menguji seluruh slider secara *real-time*.

Contoh integrasi di aplikasi/renderer produk:

```html
<svg id="stage" viewBox="0 0 1920 1080">
  <defs id="sceneDefs"></defs>
  <g id="charLayer"></g>
</svg>

<script src="sogtm_head_templates_inline.js"></script>
<script src="sogtm_narrative_character_rig_v5.js"></script>
<script>
  const defs = document.getElementById('sceneDefs');
  const layer = document.getElementById('charLayer');

  // 1. Suntikkan <defs> vektor kepala terdekomposisi (#tpl-girl-normal & #tpl-boy-normal)
  window.mountSogtmCharacterDefs(defs);

  // 2. Buat aktor dari 12 profil cast ('rani', 'nadia', 'laras', 'wulan', 'sinta', 'riko', 'darma', 'bram', 'joko', dll.)
  const rani = window.TC032_NARRATIVE.createNarrativeActor(layer, defs, 'rani', 960, 840, 1.15, {
    mode: 'front34' // atau 'rear' untuk jalan tampak belakang 180 derajat
  });

  // 3. Panggil pada setiap frame (t dalam detik, deterministik untuk WebCodecs / Headless Chrome)
  function renderAt(tSec) {
    rani.update({
      t: tSec,
      walkAmt: 0.0,          // 0..1 (siklus jalan mulus)
      sitAmt: 0.0,           // 0..1 (duduk 2-fase + kursi kantor otomatis)
      uBodyDir: 0.28,        // -1 (kiri) .. 0 (depan) .. +1 (kanan)
      uHeadDir: 0.32,        // putaran kepala 2.5D
      uGaze: 0.35,           // arah tatapan mata
      mood: 'smile',         // 'neutral' | 'smile' | 'focused' | 'proud' | 'concerned' | 'frustrated'
      gesture: 'explain',    // 'idle' | 'explain' | 'chinPonder' | 'wave' | 'celebrate' | 'politeRefuse' | 'phoneEar'
      propR: 'folder',       // null | 'phone' | 'folder' | 'guideBook'
      talkOpen: 0.45         // 0..1 amplitudo amplop suara VO untuk lip-sync
    });
  }
</script>
```

---

## Daftar File di Folder Ini

- **`INTERACTIVE_CHARACTER_RIG_PLAYGROUND_60FPS.html`** — Sandbox interaktif `60fps` untuk menguji 12 karakter, putaran 2.5D, jalan, duduk, gestur, ekspresi, dan prop.
- **`sogtm_head_templates_inline.js`** — Auto-injector JS untuk definisi vektor kepala karakter (`0%` dependensi eksternal).
- **`sogtm_head_templates_defs.svg`** — Versi XML `<svg><defs>` murni jika ingin di-*inline* di sisi server/SSR.
- **`sogtm_narrative_character_rig_v5.js`** — Engine utama `TC032_NARRATIVE` v5.0 (`createNarrativeActor`, 12 `CAST_PROFILES`, `filledQuadRibbonD`, `solve2BoneIK2D`, `drawTopDownHandIK`, `drawOtsShoulder`, & 11 arsitektur ruangan kerja).
- **`sogtm_flat2d_chibi_ik_rig.js`** — Engine rig alternatif Chibi `drawChibiChar` + `solvePolePlantIK` (standar `TC002_L3_KB1_LU2`).
- **`sogtm_cast_library_extra.js`** — Pustaka profil karakter tambahan untuk skenario multi-peran.
