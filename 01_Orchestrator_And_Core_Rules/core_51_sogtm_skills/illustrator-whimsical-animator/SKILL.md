---
name: illustrator-whimsical-animator
description: "Standar ilustrasi Whimsical Children's Book (Lineless Gouache/Watercolor), struktur 7-layer rigging sendi tumpang-tindih di Adobe Illustrator via MCP/ExtendScript, ekspor PNG 3x transparan, dan animasi jalan multi-arah (Depan, 3/4, Samping, Belakang, Turnaround) ala Kok Bisa di OpenMotion / Remotion / SOGTM Studio."
---

# Illustrator Whimsical Animator (`illustrator-whimsical-animator`)

Skill ini menjadi panduan wajib saat membuat ilustrasi karakter maupun *environment* bergaya **Whimsical Children's Book (Lineless Gouache / Watercolor)** menggunakan **Adobe Illustrator MCP (`illustrator`)** / ExtendScript (maupun kompilasi kanvas/SVG setara), menyiapkan struktur *rigging* 7-layer bebas celah sendi, mengekspor aset PNG transparan `3x`, hingga menganimasikan *walk cycle* multi-sudut (`Depan 0°`, `3/4 ±42°`, `Samping ±90°`, `Belakang 180°`, dan *Turnaround*) secara organik dan luwes.

---

## 1. Teknik Menggambar Gaya *Whimsical Children's Book (Lineless)* di Adobe Illustrator

### 1.1 Larangan Bentuk Datar Polos & Garis Tepi (`Zero Flat Block, Zero Stroke`)
- **Wajib `stroked = false` (`stroke: none`)**: Seluruh objek karakter dan elemen latar dilarang memiliki garis tepi hitam/warna solid kaku. Pemisahan antar-bidang (mis. lengan di depan badan, dagu di atas leher, atap di atas dinding) wajib dicapai melalui **kontras nilai pencahayaan (*value contrast*), gradien hangat-dingin, dan bayangan lembut (*soft inner/cast shadow*)**.
- **Dilarang Warna Solid Tunggal (*No Single Flat Fill*)**: Setiap permukaan utama (wajah, jaket, celana, dinding bangunan, genteng atap, tajuk pohon, permukaan jalan) wajib memiliki kedalaman cahaya dan tekstur organik.

### 1.2 Tiga Lapisan Material Gouache / Cat Air via Illustrator MCP (ExtendScript JSX)
Setiap bagian tubuh atau objek *environment* dibangun dengan 3 komponen visual:
1. **Multi-Stop Linear / Radial Gradients (Pencahayaan Hangat & Kedalaman Tonal)**:
   - Gunakan minimal **3 *gradient stops***: *Warm Key Highlight* (sisi terkena cahaya matahari/lampu hangat) $\rightarrow$ *Rich Midtone* $\rightarrow$ *Cool/Deep Core Shadow* + pantulan cahaya tipis (*bounce light*) di tepi bayangan.
2. **Soft Inner Shading via Clip-Group + Gaussian Blur / Feathering**:
   - Untuk pipi merona, lipatan kain di siku/lutut, bayangan bawah kerah/dagu, dan bayangan tritisan atap bangunan: buat bentuk bayangan di dalam **Clipping Mask (`clipped = true`)** kontur induknya, lalu terapkan *Live Effect* **Gaussian Blur (`6–18 pt`)** atau **Feather (`8–20 pt`)** dengan *Blending Mode* `Multiply` (`opacity 18–38%`) dan *Screen/Soft Light* untuk pantulan hangat (`opacity 15–28%`).
3. **Tekstur Lukisan Gouache / Cat Air (*Subtle Grain & Brush Edge*)**:
   - Terapkan lapisan *Grain / Sponge / Dry Brush* berintensitas halus (`opacity 6–14%`, `BlendingModes.OVERLAY` atau `SOFTLIGHT`) di dalam *clipping mask* objek agar permukaan tidak licin seperti plastik/blok vektor mentah, melainkan bertekstur hangat seperti kertas buku cerita anak bergambar.

### 1.3 Perspektif 2.5D & Kurva Bezier Organik
- **Karakter 2.5D (`Serong 3/4` atau `Samping` Default)**: Gambar siluet kepala, pipi, bahu, dada, dan tungkai menggunakan **kurva Bezier bertangkai mulus (`smooth Bezier handles`)** dengan sedikit asimetri alami (pipi sisi jauh sedikit membulat keluar pada sudut `3/4`, kerah jaket melengkung membungkus silinder leher, ujung lengan baju dan celana sedikit menggembung lembut sebelum manset/sepatu).
- **Environment Tidak Kaku**: Pohon dibangun dari batang melengkung bertangkai dan belasan rumpun daun Bezier berlapis cahaya (bukan lingkaran di atas kotak); bangunan memiliki detail kusen, ambang jendela, susunan genteng, bayangan tritisan, pot tanaman teras, dan tekstur plester dinding/aspal dengan skala metrik dunia nyata (`Horizon Eye-Level 152 cm`).

### Contoh Pola ExtendScript (JSX) untuk Illustrator MCP
```javascript
// Membuat multi-stop warm linear gradient tanpa stroke di Adobe Illustrator
function createWarmLinelessFill(doc, name, rgbStops, ratios) {
  var grad;
  try { grad = doc.gradients.getByName(name); }
  catch (e) { grad = doc.gradients.add(); grad.name = name; }
  grad.type = GradientType.LINEAR;
  while (grad.gradientStops.length < rgbStops.length) grad.gradientStops.add();
  while (grad.gradientStops.length > rgbStops.length) grad.gradientStops[grad.gradientStops.length - 1].remove();
  for (var i = 0; i < rgbStops.length; i++) {
    var c = new RGBColor();
    c.red = rgbStops[i][0]; c.green = rgbStops[i][1]; c.blue = rgbStops[i][2];
    grad.gradientStops[i].color = c;
    grad.gradientStops[i].rampPoint = ratios[i];
  }
  var gc = new GradientColor();
  gc.gradient = grad;
  return gc;
}

// Menerapkan Live Gaussian Blur (bayangan lembut) & Grain (tekstur gouache) via LiveEffectXML
function applySoftShadowBlur(item, radiusPt, opacityPct) {
  item.stroked = false;
  item.opacity = opacityPct;
  item.blendingMode = BlendingModes.MULTIPLY;
  var xml = '<LiveEffect name="Adobe Gaussian Blur"><Dict data="R blur ' + radiusPt + ' "/></LiveEffect>';
  item.applyEffect(xml);
}

function applyGouacheGrain(item, intensity, contrast, opacityPct) {
  item.stroked = false;
  item.opacity = opacityPct;
  item.blendingMode = BlendingModes.SOFTLIGHT;
  var xml = '<LiveEffect name="Adobe Grain"><Dict data="I grnt 4 I intn ' + intensity + ' I cntr ' + contrast + ' "/></LiveEffect>';
  item.applyEffect(xml);
}
```

---

## 2. Standar Struktur 7-Layer Induk untuk Rigging Animasi

Dokumen Illustrator **WAJIB** disusun dari atas ke bawah (*top-to-bottom Z-order*) dalam **7 Layer Induk** bernama persis sebagai berikut:

| Urutan Z (Atas → Bawah) | Nama Layer Wajib | Isi Sub-Grup & Aturan Anatomi Sendi |
| :---: | :--- | :--- |
| **1 (Paling Depan)** | `arm_front` | `upper_arm_front`, `forearm_front`, `hand_front` (lengan yang lebih dekat ke kamera). |
| **2** | `head` | `hair_front`, `face_features` (alis, mata, pipi rona, mulut), `head_base`, `neck`, `hair_back`. |
| **3** | `torso` | `jacket_front`, `collar_lapel`, `shirt_inner`, `pelvis_base` (keliman jaket menutup pangkal paha). |
| **4** | `leg_front` | `thigh_front`, `shin_front`, `foot_front` (kaki sisi dekat kamera + detail sol sepatu). |
| **5** | `leg_back` | `thigh_back`, `shin_back`, `foot_back` (diberi *tint* bayangan `10–14%` lebih teduh agar kontras kedalaman jelas terhadap `leg_front`). |
| **6** | `arm_back` | `upper_arm_back`, `forearm_back`, `hand_back` (`10–14%` lebih teduh di belakang badan). |
| **7 (Paling Belakang)** | `background` | Lapisan *environment* (`fg_framing`, `mid_architecture`, `far_sky_foliage`) pada skala metrik dunia nyata. |

### Hukum Sendi Bulat Tumpang-Tindih (*Rounded Overlapping Ball-and-Socket Joints*)
- **Dilarang memotong rata (`flat butt-joint`)** pangkal lengan atau pangkal paha!
- Pangkal atas `upper_arm` dan `forearm`, serta pangkal atas `thigh` dan `shin`, **wajib diakhiri setengah lingkaran penuh (*semicircular cap* berjari-jari `R = 0.5 × lebar tungkai`)** yang masuk menumpuk (`overlap = 1.0 × R`) ke dalam bahu/siku/pinggul/lutut.
- Titik poros rotasi (*pivot / anchor point*) diletakkan tepat di **titik pusat lingkaran sendi** tersebut sehingga saat sendi berputar `±55°`, siluet tetap bulat mulus **`0.0px` celah atau patahan siku!**

---

## 3. Pipeline Ekspor PNG Transparan `3x` & Animasi Walk Cycle Multi-Sudut (`/openmotion-production` / Remotion / Kok Bisa)

### 3.1 Skrip Ekspor Terpisah Tiap Layer ke PNG Transparan `3x` (`300%` Scale)
Jalankan melalui Illustrator MCP setelah ketujuh layer selesai diilustrasikan:
```javascript
function exportRigLayersPNG3x(doc, outputFolderPath) {
  var outFolder = new Folder(outputFolderPath);
  if (!outFolder.exists) outFolder.create();

  var targetLayers = ['arm_front', 'head', 'torso', 'leg_front', 'leg_back', 'arm_back', 'background'];
  var savedVis = [];
  for (var i = 0; i < doc.layers.length; i++) savedVis.push(doc.layers[i].visible);

  var opts = new ExportOptionsPNG24();
  opts.antiAliasing = true;
  opts.transparency = true;
  opts.artBoardClipping = true; // Menjaga registrasi koordinat 1:1 antar-layer!
  opts.horizontalScale = 300.0; // Resolusi tinggi 3x
  opts.verticalScale = 300.0;

  for (var t = 0; t < targetLayers.length; t++) {
    var layerName = targetLayers[t];
    var found = false;
    for (var j = 0; j < doc.layers.length; j++) {
      var match = (doc.layers[j].name === layerName);
      doc.layers[j].visible = match;
      if (match) found = true;
    }
    if (found) {
      var outFile = new File(outFolder.fsName + '/' + layerName + '.png');
      doc.exportFile(outFile, ExportType.PNG24, opts);
    }
  }
  for (var k = 0; k < doc.layers.length; k++) doc.layers[k].visible = savedVis[k];
}
```
> **Penting:** Mengaktifkan `artBoardClipping = true` menjamin seluruh file `arm_front.png`, `head.png`, `torso.png`, `leg_front.png`, `leg_back.png`, dan `arm_back.png` memiliki ukuran kanvas identik sehingga titik poros sendi (*pivot*) terkunci presisi saat dirakit di `/openmotion-production` / Remotion / SOGTM Studio.

### 3.2 Standar Biomekanika Jalan Multi-Arah & *Turnaround* Gaya Kok Bisa (Anti-Kaku)
Saat aset dihubungkan ke `/openmotion-production` / Remotion / engine animasi studio:
1. **Jalan Samping (`±90°`) & Serong `3/4` (`±42°`) — 4 Pose Asimetris + *Follow-Through***:
   - Siklus `0.80–0.92s` per 2 langkah (`Contact → Down → Passing → Up`):
     - **Bobbing & Lean**: Pinggul turun `+6..8px` pada fase *Down* (menyerap beban), naik `-5px` pada fase *Up* (dorongan kaki), disertai condong badan maju `2.5°` dan anggukan halus kepala terlambat `0.10` siklus.
     - **Contra-Motion & Phase-Lag (Overlapping Action)**: `arm_front` berayun berlawanan fase dengan `leg_front`; lengan bawah (`forearm`) dan telapak tangan memiliki *follow-through* terlambat `~0.10` siklus (`28°–36° phase lag`) sehingga mengayun luwes, tidak kaku seperti tongkat.
     - **Asimetri Lutut & Engkel**: Lutut hampir lurus saat tumit mendarat di depan (*Contact*), menekuk empuk saat *Down*, lalu menekuk tajam `40°–48°` mengangkat kaki belakang melewati mata kaki tumpu saat *Passing* dengan ujung sepatu mengarah turun (`toe drag +28°`).
2. **Jalan Menghadap Depan (`0°`) — *Z-Depth Foreshortening* (Dilarang Mengangkang ke Samping!)**:
   - Tungkai **tidak** diputar melebar ke kiri-kanan! Gerakan maju-mundur menuju kamera dimainkan lewat:
     - Pemendekan vertikal paha (`scaleY: 0.88..1.00`) + lutut naik (`Δy = -14px`) saat kaki diayun ke depan,
     - **Penampakan Sol Sepatu Bawah (*Sole Reveal*)** saat tumit mendarat mendekati kamera (`scale` sepatu `+6%`), sedangkan kaki belakang menapak sedikit lebih tinggi di layar (`Δy = -8px`, `scale -5%`, *shade* lebih gelap),
     - **Contra-Pelvic & Shoulder Rocking**: Pinggul miring `±3.2°` mengikuti kaki tumpu, bahu miring berlawanan `∓2.8°`, dan lengan mengayun maju-mundur (terlihat sebagai pemendekan lengan bawah & naik-turun tangan di sisi badan).
3. **Jalan Membelakangi Kamera (`180°`) — *Rear-View Depth & Sole Push-Off***:
   - Fitur wajah disembunyikan mulus di balik rambut belakang & kerah belakang jaket; saat kaki mendorong tanah ke belakang (*Push-Off / Passing*), **sol bawah sepatu terangkat menghadap kamera belakang** bergantian kiri-kanan, disertai ayunan bahu berlawanan dan goyangan tas/rambut belakang (*secondary follow-through*).
4. **Turnaround Mulus (`Samping ↔ 3/4 ↔ Depan ↔ Belakang`) — *Head-Lead + Breakdown Dip***:
   - Jangan pernah menukar gambar patah dalam 1 frame! Gunakan **1. Antisipasi tatapan & kepala menoleh lebih dulu (`0.10–0.14s` *head lead*)**, **2. Lutut sedikit menekuk turun (`+5px` *breakdown arc*)** di tengah putaran, dan **3. Pergeseran kontinu posisi fitur wajah/kerah/jarak bahu mengikuti fungsi trigonometri sudut putar `sin(θ)` & `cos(θ)`** di dalam `<clipPath>` siluet kepala.
