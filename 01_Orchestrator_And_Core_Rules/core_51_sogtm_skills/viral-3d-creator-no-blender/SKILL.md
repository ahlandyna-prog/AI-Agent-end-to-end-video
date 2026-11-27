---
name: viral-3d-creator-no-blender
description: "Pembuat video animasi 3D viral (Zack D. cutaway, Fern dark 3D, Pixar AI, 3D glass orbit) 9:16 & 16:9 tanpa Blender."
---

# Viral 3D Content Creator Studio — Tanpa Blender (`viral-3d-creator-no-blender`)

Gunakan skill ini setiap kali pengguna meminta pembuatan **video 3D**, **animasi 3D viral**, **3D Reels / TikTok / YouTube Shorts**, **3D explainer ala Zack D. Films**, **3D dokumenter gelap ala Fern / Lemmino / Imperial**, **3D Pixar / CoComelon storytelling**, atau **3D Product / SaaS Launch** **TANPA menggunakan Blender sama sekali**.

---

## 1. Mengapa Tanpa Blender Justru Lebih Cepat untuk Konten Kreator?
Konten kreator modern memproduksi video 3D berjuta *views* dalam hitungan menit menggunakan kombinasi **Real-Time WebGL / Three.js PBR + `gl3d.js` + Shader GPU + AI 3D Video (`Google Flow` opsional)** yang dirender deterministik frame-demi-frame langsung ke `.mp4` oleh **`SOGTM Studio Development` (`sogtm-studio video` / `render`)** di atas GPU Chrome WebCodecs:
- **Zero Instalasi 3D Berat**: Tidak perlu menginstal Blender 5 GB, tidak perlu *UV unwrapping*, *weight painting*, atau render Cycles berjam-jam.
- **100% Gratis (`Rp0`) dengan Three.js + WebGL PBR**: Cahaya *three-point studio*, *clearcoat/glass transmission*, bayangan halus (`PCFSoftShadowMap`), potongan melintang 3D (*clipping plane cutaway*), partikel fluida, dan pergerakan kamera sinematik 60fps dirender instan di GPU!
- **Mendukung Rasio `9:16` (`1080x1920` Shorts/Reels/TikTok) & `16:9` (`1920x1080` YouTube/LMS)**.

---

## 2. Empat Gaya Utama Video 3D Viral Kreator (Pilih atau Kombinasikan)

Saat pengguna meminta "video 3D viral", tawarkan 4 gaya kreator populer ini (atau pilih otomatis sesuai topik):

### Gaya A — *Zack D. Films* Style: 3D Cross-Section & Simulasi Mekanisme (`9:16` / `16:9`, 100% Gratis WebGL)
Cocok untuk: *fakta sains/medis unik, "bagaimana cara kerja X", bedah mesin/anatomi/benda sehari-hari, eksperimen "apa yang terjadi jika..."*.
- **Resep Visual Three.js**:
  - Bangun geometri 3D berlapis menggunakan `THREE.LatheGeometry`, `THREE.ExtrudeGeometry`, `THREE.TubeGeometry`, `THREE.CapsuleGeometry`, dan `THREE.SphereGeometry` dengan material `THREE.MeshPhysicalMaterial({ roughness: 0.28, metalness: 0.15, clearcoat: 0.6 })`.
  - Aktifkan **`renderer.localClippingEnabled = true`** dengan `new THREE.Plane(new THREE.Vector3(0, 0, -1), clipOffset)` yang dianimasikan mulus (`easeInOutCubic`) untuk **membelah objek secara 3D (*live 3D cross-section cutaway*)** tepat saat narator mengucapkan kata kunci bagian dalam!
  - Tambahkan **panah 3D bercahaya (`emissive`)**, aliran partikel (`THREE.InstancedMesh` 200–600 bola mikro mengikuti kurva `CatmullRomCurve3`), dan *camera dolly-in* dramatis (`fov: 38 -> 28`) langsung ke titik aksi.
  - Padukan dengan **Viral Pop-In Word Captions** (2–3 kata besar tebal di tengah-bawah aman `y = 72%`, *highlight* kuning `#FFD43B` / cyan `#5CE1E6` tepat sesuai timestamp kata VO) + *punchy foley SFX* (`whoosh`, `pop`, `mechanical click`, `sub-bass impact`).

### Gaya B — *Fern / Lemmino / Imperial* Style: Dark 3D Documentary & Crime/Tech Reconstruction (`16:9` / `9:16`, 100% Gratis WebGL)
Cocok untuk: *investigasi kasus teknologi, sejarah misteri, bedah insiden pesawat/kapal/gedung, cyber-security, dokumenter bisnis*.
- **Resep Visual Three.js + `mve-pin06-dark-bracket-neon-3d`**:
  - Latar gelap atmosferik (`#070B14` + `THREE.FogExp2(0x070b14, 0.022)`) dengan lantai *blueprint grid* bercahaya tipis (`#1E3A5F`).
  - Bangun arsitektur ruangan/gedung *cutaway* 3D + siluet karakter *frosted glass / matte clay* (`MeshPhysicalMaterial({ color: 0xdbeafe, transmission: 0.55, roughness: 0.25 })`) sehingga tampak sinematik dan tidak pernah terlihat kaku/*uncanny*!
  - Gunakan `THREE.SpotLight` volumetrik dari atas (`angle: 0.42, penumbra: 0.65, castShadow: true`) + pergerakan kamera lambat *orbital fly-through* menembus ruang.
  - Tambahkan *Clean HUD Telemetry Overlay* (jam kejadian `02:14:08 UTC`, koordinat GPS, kotak *target bracket* siku, dan teks bukti *typewriter* dengan SFX ketikan halus).

### Gaya C — *Pixar / Disney / CoComelon* AI 3D Storytelling (`flow-mcp` Google Flow ATAU Stylized 3D Toy WebGL)
Cocok untuk: *cerita karakter beremosi, edukasi anak, kisah inspiratif bisnis, maskot brand*.
- **Jalur 1 (Jika Pengguna Menghubungkan Akun Google Flow — baca juga `produksi-3d-google-flow`)**:
  - Kunci 100% konsistensi wajah, pakaian, dan ruangan karakter terlebih dahulu menggunakan *0-credit Master Sheet* (`Nano Banana` / `flow_agent_images`), lalu generate klip video 3D Pixar (`Veo 3.1`, `4s/6s/8s`, 1 aksi fisik jelas + 1 gerakan kamera per klip) dan rakit dengan VO, musik *auto-ducking*, serta *subtitle* di `SOGTM Studio (:4173)`.
- **Jalur 2 (Jika Pengguna Mode Gratis Rp0 Tanpa Google Flow)**:
  - Bangun karakter **Stylized 3D Vinyl/Clay Toy** menggunakan hierarki `THREE.Group` (kepala *rounded*, mata berkedip ekspresif, tangan/kaki artikulasi kuaternion mulus, pencahayaan hangat *Warm Rim + Key Light*) di atas panggung diorama 3D mini (*miniature 3D stage diorama*).

### Gaya D — *Apple / Linear / Stripe* Viral 3D Product & Tech Reveal (`9:16` / `16:9`, 100% Gratis WebGL + `gl3d.js`)
Cocok untuk: *demo aplikasi/web, peluncuran produk/fitur, portofolio kreatif, infografis 3D modern*.
- Gunakan `gl3d.js` bawaan `SOGTM Studio` serta blok siap pakai (`frost-sequence-camera-orbit`, `glass-shard-title`, `cuboid-carousel`, `orbit-card`, `wireframe-portal-title`) dipadu tipografi kinetik `sogtm-kinetic-text-pack` (`KT01–KT12`).

---

## 3. Kontrak Render Deterministik Three.js di `SOGTM Studio` (Anti-Jank, 60fps Murni)
Saat menulis adegan Three.js untuk dirender `sogtm-studio video` / `sogtm-studio render`:
1. **DILARANG memakai `requestAnimationFrame` bebas berdasarkan `Date.now()` / `performance.now()`** saat mode render! Seluruh posisi kamera, rotasi objek, *clipping plane*, dan partikel **WAJIB murni fungsi deterministik dari waktu `t` (detik)**:
   ```html
   <canvas id="c" width="1080" height="1920"></canvas>
   <script type="module">
     // Gunakan bundle lokal Three.js yang sudah tersedia offline di workspace/plugin!
     import * as THREE from '/__sogtm/three.module.min.js'; // atau salin vendor/three.module.min.js ke folder proyek/assets/
     const W = 1080, H = 1920; // (atau 1920x1080 untuk 16:9)
     window.TOTAL = 12.0; // durasi detik sesuai VO
     const canvas = document.getElementById('c');
     const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
     renderer.setSize(W, H, false);
     renderer.localClippingEnabled = true;
     // ... bangun scene, camera, lights, meshes ...
     window.renderAt = (t) => {
       // Update semua objek & kamera murni berdasarkan t!
       renderer.render(scene, camera);
     };
     window.ready = true;
   </script>
   ```
2. **Hook 2 Detik Pertama (Viral Retention Rule)**:
   - Detik `0.00 – 2.00` wajib langsung menampilkan visual 3D paling mencolok + gerakan kamera *fast push-in* (`easeOutExpo`) + kalimat *hook* penasaran (tanpa intro logo lambat di awal untuk konten vertikal Shorts/Reels/TikTok!).
3. **Pacing Cuts & Beat-Sync (`beat-sync-editing`)**:
   - Ganti sudut pandang kamera 3D (*Wide Establishing -> Macro Cutaway -> Over-Shoulder / Top-Down*) setiap **`2.5 – 4.0 detik`** mengikuti pergantian kalimat Voice Over sehingga retensi penonton terkunci dari detik pertama sampai akhir!
## 4. Alur Interaktif Wajib Pemilihan Voice Over (Gemini vs ElevenLabs $\rightarrow$ Suara & Profile)
Setiap kali pengguna membuat video 3D viral dengan narasi Voice Over:
1. **Tahap 1 — Pilih Engine VO (`ask_question`)**: Tawarkan pilihan antara **ElevenLabs AI**, **Google Gemini TTS**, **Mode Gratis Edge-TTS (`Rp0`)**, atau **File VO Manual**.
2. **Tahap 2 — Pilih Karakter Suara & Voice Profile Spesifik (`ask_question` Lanjutan)**:
   - Jalankan `~/.local/bin/sogtm-studio voices --provider <elevenlabs|gemini> --json` (jika API Key belum terhubung, pandu 1 langkah via `/sogtm-setup-koneksi`).
   - Tampilkan daftar **Karakter Suara (*Voice*)** dari engine tersebut (termasuk suara *Professional / Cloned* akun ElevenLabs pengguna atau 30 suara Google Gemini seperti `Puck`, `Fenrir`, `Charon`, `Leda`, `Kore`, `Aoede`) beserta **Voice Profile**-nya (`viral-fast` / `expressive-story` / `ld-balanced` / `formal-broadcast` pada ElevenLabs, atau `viral-creator` / `documentary-deep` / `storyteller` / `corporate-warm` pada Gemini).
   - Generate audio VO `48 kHz` `-14.0 LUFS` menggunakan `~/.local/bin/sogtm-studio tts` lalu gabungkan dengan *auto-ducking backsound* (`-21 dB`) + *3D Spatial Foley SFX* dan daftarkan ke `SOGTM Studio (:4173)` melalui `sogtm-studio edit "<FolderProyek>"`.
