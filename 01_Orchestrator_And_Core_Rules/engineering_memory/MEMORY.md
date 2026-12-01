# SOGTM Agent Persistent Memory (`MEMORY.md`)

Memori jangka panjang terkurasi otomatis oleh siklus pembelajaran mandiri Studio SOGTM (*SOGTM Self-Learning Loop*). Setiap entri di bawah ini otomatis masuk ke sesi baru dan tampil sebagai simpul di Peta Otak Obsidian.

## Entries

### [MEM-001] MotionClone macOS Homebrew FFmpeg HDR Fallback
- **Category**: `fix`
- **Updated**: `2026-11-19`
- **Summary**: Pada macOS (`arm64`), FFmpeg bawaan Homebrew tidak menyertakan filter `zscale` (`zimg`). Untuk mengimpor video referensi HDR (`smpte2084` / `arib-std-b67`), gunakan deteksi `b' zscale ' in ffmpeg -filters` dengan fallback `format=gbrpf32le,tonemap=tonemap=mobius:desat=0,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709`.

### [MEM-002] Ekstraksi DNA Kamera Referensi via MotionClone (`camNull`)
- **Category**: `camera`
- **Updated**: `2026-11-19`
- **Summary**: Proyek di `MotionClone/data/<job_id>/` menyimpan pergerakan kamera sebagai skala & translasi `group` akar (`x, y, w, h` terhadap waktu `t`). Gunakan `extract_motionclone_dna.py` untuk mengonversinya langsung menjadi 3-keyframe `camNull` (`z, cx, cy` @ `1920x1080`) dan rasio parallax multiplane.

### [MEM-003] SOGTM Precedence Lock terhadap Aturan Desain Eksternal
- **Category**: `anti-slop`
- **Updated**: `2026-11-19`
- **Summary**: Saat menyerap ilmu *taste* eksternal (`video-design` / `motion-craft`), aturan identitas SOGTM (`Poppins` positive tracking `+0.032em..+0.048em`, karakter Chibi Lineless `0% stroke`, CapCut `#057A7C 55%`, Watermark Telkom CorpU `[WM]`, dan muara akhir `SOGTM Studio :4173`) selalu menang mutlak sambil memblokir 14 pola *AI Slop* generik.

### [MEM-004] TC002_L3_KB1_LU3 Final Sign-Off: Single-Rig Kinematics, Clipped Partition Wipe & -12.1 dBFS SFX Sweet Spot
- **Category**: `audio`
- **Updated**: `2026-11-19`
- **Summary**: Standar final LU3 disetujui penuh: 1-rig dokter kontinu (g ∈ [-1,+1] 3/4 head-turn + foot-locked sit-down), transisi partisi <clipPath> 0% double-exposure + cache N+1, akting kolaboratif aktif Nadia, dan kalibrasi SFX -12.1..-16.5 dBFS dengan Dual Vocal-Pocket EQ (-3.2dB@620Hz, -2.0dB@2.15kHz, +1.2dB@6.5kHz) di -14.0 LUFS.

### [MEM-005] Studio 4173 Full Playback vs Range-Note Loop Trap
- **Category**: `fix`
- **Updated**: `2026-11-19`
- **Summary**: Clear noteOwnedRange on closeNote(), clear range when scrubbing/clicking scenes outside range, never restore stale top-level range on page boot, and use UrlSource parallelism:1 + -g 45 keyframes so multi-scene WebCodecs MP4 previews play B01..B12 seamlessly.

### [MEM-006] Sidecar Reload & Antigravity Log Directory Guard
- **Category**: `fix`
- **Updated**: `2026-11-19`
- **Summary**: Jangan pernah memanggil lsof -ti :<port> tanpa -sTCP:LISTEN karena menangkap soket klien proses utama Antigravity; pastikan ~/Library/Logs/Antigravity/language_server.log selalu tersedia.

### [MEM-007] Backsound Dual-Gain, Forensic SQLite Cost Rollup & Living Crew Bus
- **Category**: `studio-architecture`
- **Updated**: `2026-11-19`
- **Summary**: Studio :4173 memakai fallback synthesizer lokal music.py (Rp0) + WebAudio duckGain->levelGain terpisah agar slider -21dB bebas clash + postMessage->sidecar.agent.sendMessage bridge; SOGTM Office menghitung token API eksak + subagent child rollup via node:sqlite dan Crew Handoff Bus 8 Job Roles.

### [MEM-008] Full 2D SOGTM Visual Director Show Dont Tell Grammar (KB3 LU2 & LU3)
- **Category**: `anti-slop`
- **Updated**: `2026-11-19`
- **Summary**: Dalam mode 100% Full 2D Animation SOGTM Style tanpa Talking Head & tanpa Stock Footage, jangan pernah kembali ke pola kartu teks mengambang dengan 1 karakter statis di kiri. Terapkan staging sutradara KB3_LU1/LU2/LU3: situasi ruang kerja nyata ber-meja lantai penuh, detail sensorik (hujan kaca, jam berdetak, kopi dingin vs teh mengepul, sorot lampu amber), ekspresi 5 wajah sesuai subteks, meja kayu 90 derajat overhead drawTopDownActor, gedung kaca cutaway multi-lantai/ruang, 6-panel kanvas geser aksi masalah->solusi, 3 vignette kesalahan karakter Hindari, dan penutup senja hangat bebas teks.

### [MEM-009] DNA 7 Referensi Kinetic Text Modern (KT01-KT12 Contextual Library)
- **Category**: `anti-slop`
- **Updated**: `2026-11-19`
- **Summary**: Diekstrak dari 7 video referensi (11971627, 58682308, 62999763, 63163854, 65165559, 65207560, 65576445) menjadi skill sogtm-kinetic-text-pack dan modul kits/sogtm-brand/sogtm_kinetic_text.js: gunakan directional optical blur(14->0px) sweep, spotlight dimming 36% pada kata yang sudah diucapkan, stepped cascade + rail 01-02-03 untuk SOP, Sans-to-Italic-Serif swap untuk key takeaway, tabular odometer + slider untuk KPI, volumetric slash untuk bab baru, dan alternasi polaritas Dark/Light dengan maksimal 2-6 kata per beat.

### [MEM-010] Kalibrasi MotionClone 60fps Silk Kinetic Typography (11.183 Frame)
- **Category**: `camera`
- **Updated**: `2026-11-19`
- **Summary**: Hasil scan MotionClone (mc_textref_11971627..65576445) membuktikan kehalusan animasi teks referensi berasal dari head-to-tail velocity ratio 6.9x-22.4x (easeSilk quintic-expo hybrid), per-character stagger 20ms dengan quadratic blur decay 15*(1-p)^2.35 pada 60fps, feathered offscreen alpha-mask (destination-in), roda angka gulir vertikal untuk odometer, dual-layer optical cross-morph 0.48s untuk Sans->Serif, dan C2 Quintic container interpolation agar 0% lompatan layout.

### [MEM-011] Google Flow Veo 3.1 Inward-Door Optical Occlusion & WHO Scale Framing
- **Category**: `fix`
- **Updated**: `2026-11-19`
- **Summary**: To prevent Veo 3.1 from swinging exterior double doors outward on Start->End interpolation, place a solid dark-oak raised threshold beam and recessed colored doorframe visibly IN FRONT OF (occluding) the white doors with Start already at 35 deg inward -> 80 deg inward, and crop 300cm ceilings out of 75-85mm medium shots so 159.5cm teachers stay ~45cm below 210cm doorframes.

### [MEM-012] 12 Template Tipografi Minimalis 63163854 (T63_01-T63_12 MotionClone 60fps)
- **Category**: `camera`
- **Updated**: `2026-11-19`
- **Summary**: Seluruh 12 urutan animasi teks di 63163854.mp4 (0.00s-21.63s, 4K 60fps) telah direkonstruksi penuh via MotionClone (mc_textref_63163854) dan disimpan sebagai template T63_01..T63_12 di kits/sogtm-brand/sogtm_kinetic_text.js v3.0 serta references/kinetic-text-templates-63163854.md: Macro Pull+Push (T63_01), Baseline Step-Rise (T63_02), Top-Slit Curtain (T63_03/04), Dual-Beat Pair (T63_05), 2-Line Editorial Stack (T63_06), Comma Triplet (T63_07), Bokeh Defocus (T63_08), Guided Reading Color Wave (T63_09), Hero Streak (T63_10), Mid-Word Bloom (T63_11), dan Dual-Caret Portal Typewriter (T63_12).

### [MEM-013] DNA Akustik & 6 Arketipe SFX Kinetic Text (KT01-12 & T63_01-12)
- **Category**: `audio`
- **Updated**: `2026-11-19`
- **Summary**: Diekstrak dari analisis FFT & transien RMS 7 video referensi (11971627 32dB dynRange, 63163854 warm felt 930-2138Hz, 65576445 36.3dB dynRange) menjadi kits/sogtm-brand/sogtm_kinetic_sfx_map.json & sogtm_kinetic_sfx.py (28/28 sampel katalog terverifikasi): gunakan 2-tier frekuensi yang melompati pita vokal 250Hz-3kHz (bantalan sub-velvet 73-98Hz + kilau/klik mikro 3.2-8.6kHz untuk SaaS, atau felt pop hangat 472-1919Hz untuk gaya minimalis 63163854), trim onset 0.0ms, Dual Vocal-Pocket EQ Carve (-3.2dB@620Hz, -2.0dB@2150Hz), dan master -14.0 LUFS.

### [MEM-014] Pure Dry Foley SFX Only untuk Animasi Teks (0% Musik Latar & 0% Chime Tonal)
- **Category**: `audio`
- **Updated**: `2026-11-19`
- **Summary**: Sesuai arahan pengguna dan isolasi kantong foley referensi (Ref_Kinetic_Text_Pure_SFX/ di katalog_sfx.txt + sogtm_kinetic_sfx_map.json v2.0), SFX animasi teks wajib 100% kering bebas musik latar dan bebas lonceng tonal: gunakan kt_air_focus_lock, kt_matte_felt_tap_lo/mid/hi, kt_card_friction_slide, kt_shutter_double_latch, kt_watch_detent_tick, kt_tactile_key_thock, kt_mouse_micro_click, dan kt_velvet_sub_settle dengan hening murni (-inf dB) saat teks diam.

### [MEM-015] 100% Telkom CorpU Brand Palette & Controlled HSL Gradients + Setup Bundle Integration
- **Category**: `anti-slop`
- **Updated**: `2026-11-19`
- **Summary**: Seluruh 24 template tipografi kinetik (KT01-12 & T63_01-12 di kits/sogtm-brand/sogtm_kinetic_text.js v3.1) dan tokens.json dikunci pada Brand Identity resmi Telkom CorpU: Deep Navy (#081126, #15254E, #1F2855, #6E8198), Signature Teal-Cyan (#035457, #057A7C, #2796A3, #2EB3C0, #5CE1E6), serta Cool Mist Daylight Bumper (#E3F1F3 -> #F5FAFB -> #DCE6F2). Permainan gradasi & modulasi HSL wajib berada di koridor Hue 178-232 deg (modulateBrandHSL / sampleBrandGradient, 0% ungu #4F46E5/#8B80F9, 0% hijau lumut #E3ECD7, 0% hijau neon #32E89F), dipasangkan dengan Pure Dry Foley SFX (Ref_Kinetic_Text_Pure_SFX/, 0% BGM), dan dibundel penuh ke Paket_Setup_Agent_SOGTM_Offline & Distribusi_Setup_SOGTM.

### [MEM-016] Zero-Glitch Canvas 2D Radial Gradient & Multiplicative Alpha Rule (v3.2)
- **Category**: `fix`
- **Updated**: `2026-11-19`
- **Summary**: Di Chrome/Skia GPU Canvas 2D, createRadialGradient(x0,y0,r0,x1,y1,r1) dengan x0 != x1 (selisih sub-piksel ~0.0003px) memicu singularitas TwoPointConicalGradient yang menghasilkan kilatan kerucut vertikal 1-frame (lighting glitch). Solusi permanen: gunakan linear daylight datar (spatialStd ~3.1) untuk editorial paper63 dan titik pusat konsentris identik (cx,cy,0,cx,cy,R) untuk radial glow, gunakan ctx.globalAlpha *= alpha (bukan overwrite =), kunci baseline 1.000x tanpa zoom swimming, dan pre-allocate buffer kata tetap 1600x340.

### [MEM-017] Eliminate FFmpeg Integer Crop Jitter & Occluded Smartboard Garbles
- **Category**: `anti-slop`
- **Updated**: `2026-11-19`
- **Summary**: Never apply FFmpeg integer-rounded crop=x='...':y='...' pans on static Veo shots (causes visible 1px stair-step camera shake 'getar-getar'); keep locked tripod shots pure Lanczos 1080p. When centering a character in front of a Smartboard, place all board text completely ABOVE the character's hair so head movement never uncovers half-cut letters.

### [MEM-018] Kesinambungan Tema Metafora Awal-ke-Akhir & Wajah Karakter Bersih Bebas Pita Abu-Abu
- **Category**: `anti-slop`
- **Updated**: `2026-11-20`
- **Summary**: 1) Jika video dibuka dengan metafora kapal/laut/nahkoda, pertahankan tema maritim/pelabuhan secara utuh hingga sintesis penutup (mis. pelayaran melewati rambu laut ke mercusuar & dermaga senja) — dilarang tiba-tiba melompat ke adegan mendaki gunung. 2) Pada template kepala design-01/02.svg, ekspresi 'angry' memiliki pita dahi .st7 abu-abu di area mata; gunakan ekspresi 'sad' + mouthGesture frown untuk tampilan cemas/kecewa yang 100% bersih.

### [MEM-019] Articulated Non-Generic Character Expressions, >=0.95s Easy-Ease Pose Blending & Realistic Ship-to-Crew Scale
- **Category**: `anti-slop`
- **Updated**: `2026-11-20`
- **Summary**: Gunakan unified mkDirActor + actDirChar dengan alis artikulasi (browL/browR), hoodG, happyEyeG, phaseOffset unik tiap tokoh, durasi transisi pose >=0.95s easeInOutCubic (0% snap 1-frame), dan proporsi kendaraan/kapal realistis (kapal 600px 2-tingkat vs kru sc=0.20 di atas y<=695 agar >195px aman di atas caption [CC]).

### [MEM-020] Back-View Character Z-Order & Clean Turnaround Clothing
- **Category**: `anti-slop`
- **Updated**: `2026-11-20`
- **Summary**: Saat karakter dilihat dari tampak belakang (rear / 3/4 back view) memegang objek di depannya seperti kemudi kapal, KEDUA lengan wajib dilayer di BELAKANG torso (mengarah ke depan-luar ke sisi kiri & kanan kemudi, dilarang melintang di atas punggung), serta pakaian tampak belakang wajib polos bersih sesuai ref_male_turnaround.jpg tanpa garis bukaan depan, kerah V depan, atau garis lipatan tempurung lutut depan.

### [MEM-021] Woven SFX Organic Foley & T63_12 Single-Caret Zero-Overlap Fix (v3.3.0)
- **Category**: `audio`
- **Updated**: `2026-11-20`
- **Summary**: Fixed T63_12 dual-bar letter slicing (so|gt|m) and KT08 caret overlap by replacing hardcoded dual portal bars with a single leading optical caret | + 8-9px air-gap feathered destination-in mask; verified and installed woven-video/skills add-sfx + woven-sfx-mcp (SkillSpector 7/100 & 6/100 SAFE) into SFX_OneShots_Studio_SOGTM/Woven_SFX with real continuous human keyboard-typing-realistic.wav and polyphase resampling (0% robotic synthesis, 0 duplicates).

### [MEM-022] Zero-Duplicate Antigravity Customizations & <20k Token Budget Optimization
- **Category**: `fix`
- **Updated**: `2026-11-20`
- **Summary**: Uninstalled duplicate global/ancestor agent skill & rule folders (~/.gemini/config/plugins/sogtm-learning-video-studio, ~/.gemini/config/plugins/lumenstick-animation-studio, ~/.gemini/config/skills, ~/.gemini/skills, ~/.agents, ~/.claude/skills, ~/.cursor/skills, ~/.config/opencode/skills) and compacted YAML frontmatter descriptions (0 body bytes altered), reducing Rules from 24,951 (124.8%, 1 demoted) to ~15,430/20,000 (~77%, 0 demoted) and Skills from 71,819 (359.1%, 246 excluded) to ~12,780/20,000 (~64%, 0 excluded), and updated install_universal.mjs to Zero-Duplicate mode.

### [MEM-023] Lemo-Opuscar x MotionMaxxing Surreal-Architectural Worldbuilding (Cyanotype + Loupe + X-Ray Floor + 2-City Backlit Map)
- **Category**: `camera`
- **Updated**: `2026-11-20`
- **Summary**: Untuk mencegah visual slide kaku, ikat seluruh blok dalam 1 dunia bercerita (mis. Atelier Cetak Biru Hidup), gunakan tekstur prosedural cyanotype/vellum/arsir 45°, pencahayaan chiaroscuro Key+Rim+Falloff, variasi 6 sudut kamera (tepi jurang, rotunda 30°, perancah diagonal, lantai X-Ray bawah permukaan, meja 90° bird's-eye, selam lensa loupe, dan bookend cetak biru mekar jadi kota cahaya).

### [MEM-024] Kinetic Text In/Out Wajib Mengikuti Klausa Narasi (0% Steady Linger) + Organic Woven SFX Pair
- **Category**: `anti-slop`
- **Updated**: `2026-11-20`
- **Summary**: Seluruh headline/animasi teks (drawAppleKeynoteText & badge stepper) tidak boleh diam (steady) sepanjang durasi scene: wajib masuk (staggered rise+blur IN) tepat pada kata kunci narasi terkait, bertahan singkat (~2.5-4.5s) hanya selama klausa tersebut diucapkan, lalu keluar mulus per-kata (staggered rise+blur OUT) sebelum kartu visual berikutnya berjalan, diiringi pasangan SFX organik Woven_SFX (fast-whoosh + pop-hand saat IN, swish-whoosh-large lembut saat OUT).

### [MEM-025] SOGTM Studio [CC] Captions Require t0/t1 or start/end on timeline_*_manifest.json words
- **Category**: `fix`
- **Updated**: `2026-11-20`
- **Summary**: buildCaptionsFromBlocks in SOGTM_Studio_Development/src/ld.js reads b.words[i].t0 ?? b.words[i].start and t1 ?? end (not ltStart/ltEnd). Always populate word, start, end, t0, t1 in timeline_*_manifest.json so [CC] captions render live in Studio :4173.

### [MEM-026] Top-Down 90° Hand/Forearm Props Wajib Lengan >=1500px Menembus Batas Bawah + Camera Zoom-In Track
- **Category**: `fix`
- **Updated**: `2026-11-23`
- **Summary**: Pada shot Close-Up Top-Down 90° di mana tangan karakter bergerak menuju bagian atas kanvas (mis. y=350), poligon lengan baju wajib >=1500px disertai rotasi pergelangan konvergen ke arah bahu di bawah layar (y>1250) serta gerakan kamera Zoom-In + Track halus (1.15x -> 1.28x) agar pangkal lengan tidak pernah terlihat terputus di dalam frame 1920x1080.

### [MEM-027] Canon Orthographic 2D Character Turnaround Sheet & TTS Cold-Start Warmup Strip
- **Category**: `anti-slop`
- **Updated**: `2026-11-23`
- **Summary**: Untuk Side-Profile (±86°) & Rear-View (180°) karakter SOGTM 2D: turunkan proporsi ortografis 1:1 langsung dari Character Sheet resmi (crown y=-172..-178, eye y=-42, collar y=-142 tanpa leher jerapah, pipi stadium-bowl bulat halus tanpa hidung mancung lancip, tangan chibi 5 jari identik mkInsightChar, dan siluet rambut khas tiap tokoh). Untuk konsistensi VO Gemini TTS di kalimat pembuka metaforis: pasang kalimat pemanasan instruksional di depan VO 1 lalu potong bersih pada lembah hening <= -75 dB tepat sebelum kata pertama naskah + kunci F0 (dF0 <= 3 Hz antar bagian) dan rolling voiced RMS.

### [MEM-028] 6-Family Editorial Motion Text SFX Standard (v3.1.0 — Click, Tick, Swoosh, Camera Shutter, Flash, Typewriting)
- **Category**: `audio`
- **Updated**: `2026-11-23`
- **Summary**: Seluruh 24 template motion text SOGTM (KT01-KT12 & T63_01-T63_12) di sogtm_kinetic_sfx_map.json v3.1.0-woven-6family-editorial-sfx menggunakan 100% 6 keluarga rekaman organik Woven_SFX/*.wav: (1) Click (mouse-click-1/2.wav), (2) Tick (tick-sound.wav), (3) Swoosh (fast-whoosh/swish-whoosh-large/deep-whoosh.wav), (4) Camera Shutter (camera-shutter-1-shot/release/analog.wav), (5) Flash (camera-flash.wav xenon optical bloom 235-650ms, hpf 95-120Hz, fade_out 58-65ms bebas room hum), dan (6) Typewriting (keyboard-typing-realistic.wav & keyboard-typing.wav) — 0% pop-hand/dull-thud, 0% sintetis robotik, 0% BGM.

### [MEM-029] Canon HPL Side-View (+90/-90 deg) & 4-Sheet Master Character Bible Standard
- **Category**: `anti-slop`
- **Updated**: `2026-11-23`
- **Summary**: Side-view characters (mkSideActor) must strictly follow the official HPL turnaround sheet: spherical back hair dome (#1F2855) with crown center-part dip, pointed nape tuft, temple sideburn, large rounded C-shaped porcelain ear nestled seamlessly into hair, subtle 7px rounded button-nose bump, vertical oval eye (rx=5.8, ry=11.8), A-line side torso with centered hanging sleeve, thick rolled wrist cuff (42x18px, rx=7), rounded U-shaped mitten palm with forward-pointing thumb, and seamless wide straight-flared trousers overlapping a forward-pointing rounded-toe shoe. Master generator lives in kits/sogtm-brand/build_sogtm_character_sheet.mjs producing 4 Retina 4K sheets (01 Turnaround, 02 16-Cell Facial Expression Grid, 03 12-Cell Dynamic Action Poses, 04 All-in-One Bible).

### [MEM-030] Zero Text Wiggle, Zero Wave-Modulo Jump, & Per-Act Independent Camera Dissolves
- **Category**: `anti-slop`
- **Updated**: `2026-11-23`
- **Summary**: Untuk mencegah teks bergetar (wiggle) dan cut-to-cut patah pada SVG/Chrome 30fps: (1) wajib pakai text-rendering:geometricPrecision tanpa transform:translate3d(0,0,0) pada <text> serta lepas SVG filter blur saat blurPx < 0.14; (2) pisahkan zoom kamera tiap sub-scene ke grup act masing-masing (applyActCam) dengan constant-alpha cross-dissolve >=0.46s agar scene keluar tidak tersentak kamera; (3) hindari operator modulo (% N) yang tidak kelipatan penuh periode kurva Q/T gelombang laut karena memicu loncatan 1 frame.

### [MEM-031] SOGTM Studio :4173 Instant Load for Long 5-Min MP4s (HTML5 <video> Range + HTTP HEAD + Lazy Audio Split)
- **Category**: `fix`
- **Updated**: `2026-11-23`
- **Summary**: Memperbaiki hang 'Loading Learning Unit...' & freeze Webview pada video panjang (>=5 menit / 85MB) di SOGTM Studio (:4173): (1) sendFile wajib merespons HEAD tanpa body agar HTTP/1.1 keep-alive tidak korup; (2) virtualSceneHtml & bumper-in/out memakai HTML5 <video> range streaming (~30ms loadeddata) alih-alih Mediabunny computeDuration() 85MB; (3) makeSplitBuf pada editor.html dibuat lazy (_ensureSplitBuf) sehingga hemat 230MB RAM & 58 juta iterasi main-thread saat buka proyek.

### [MEM-032] Top-Down Hand Reach: Proporsi Lengan Chibi Tetap (2-Bone IK, Bahu Masuk Frame) — menggantikan MEM-026 lengan >=1500px
- **Category**: `anti-slop`
- **Updated**: `2026-11-23`
- **Summary**: Koreksi user TC032 KB1LU1 s02a: lengan top-down berupa batang panjang dari tepi bawah ke prop terlihat tiba-tiba panjang & tidak proporsional. Standar baru: rig lengan 2 tulang (upper arm + forearm) dengan panjang TETAP dari model chibi (lebar = lengan jaket, cuff kemeja, tangan chibi dengan ibu jari + jari menggenggam prop, 0% stroke, contact shadow). Jangkauan hanya lewat 2-bone IK (siku menekuk) + geser bahu/badan; tampilkan bahu + puncak kepala karakter masuk dari tepi bawah agar skala terbaca; dekatkan prop/zoom kamera agar dalam jangkauan alami. Verifikasi panjang lengan konstan (±1px) pada beberapa sampel t. Berlaku untuk semua shot tangan meraih/memegang prop.

### [MEM-033] Multi-Angle Turn Animation & 5 Konteks Sutradara untuk Side View (±90°)
- **Category**: `camera`
- **Updated**: `2026-11-23`
- **Summary**: Jangan selalu menggunakan Side View (±90°) untuk presentasi umum. Gunakan Turnaround View sebagai keyframe Turn Animation (mkTurnableActor: +90° Side saat berjalan -> berputar ke ±42° 3/4 saat berhenti memaparkan materi), dan gunakan Side View secara kontekstual untuk 5 fungsi sutradara: (1) Two-Shot Profile Dialogue tatap mata sejajar, (2) Perenungan/Antisipasi menatap Lead Room atau keterasingan, (3) Progression/Perjalanan maju (+90° kanan) vs keraguan (-90° kiri), (4) Kejelasan Aksi Mekanis & Siluet (mendorong beban, menarik tuas, komedi fisik), dan (5) Pemindaian Objek di depan wajah dalam 1 frame.

### [MEM-034] Zero-Truncation Customization Architecture (<= 22 KB per Rule & <= 38 KB per SKILL.md)
- **Category**: `fix`
- **Updated**: `2026-11-23`
- **Summary**: Sesuai aturan agy-customizations, setiap berkas rule (AGENTS.md & animator-motion-engine-memory.md) dijaga <= 22 KB di bawah batas keras 24.000 byte per-rule Antigravity (0 byte terpotong di <user_rules>, total Rules ~9.000 / 20.000 token), dan SKILL.md utama sogtm-orchestrator-learning-video dijaga <= 38 KB di bawah batas 46.080 byte read_file (Progressive Disclosure ke references/animator-deep-recipes.md & references/craft-and-style-pillars.md), sehingga Agent saat ini maupun hasil install setup baru selalu membaca 100% aturan Palet HSL Telkom CorpU, 24 Kinetic Text v3.3.0 Single-Caret Silk, dan 6-Family Editorial Woven_SFX v3.1.0 secara utuh.

### [MEM-035] Zero-Snap Sub-Act Camera Curve & smoothUnderOp Layering
- **Category**: `camera`
- **Updated**: `2026-11-23`
- **Summary**: Saat transisi sub-act internal (mis. B02 portal pintu ke lantai operasi), gunakan 1 array applyActCam tunggal tanpa cabang if/else (mencegah lonjakan ty 15px 1-frame) dan padukan backdrop ruangan solid + smoothUnderOp(uUpper) agar act bawah meluruh mulus ke 0 sebelum u=1 tanpa kilatan latar.

### [MEM-036] Kalibrasi Pacing VO 148 WPM Artikulasi / 124 WPM Storytelling + 54 Jeda Napas Visual & J-Cut/L-Cut (TC032 KB1 LU1)
- **Category**: `audio`
- **Updated**: `2026-11-23`
- **Summary**: Gunakan WSOLA atempo=0.90 (~147.8 WPM artikulasi kalimat aktif) dipadu 54 jeda napas visual (0.45s-1.52s) di lembah hening <= -51.5 dB RMS agar storytelling pacing efektif ~124.1 WPM, J-Cut pre-lap (-0.20s..-0.70s ambiens/SFX), L-Cut visual lead (+0.30s..+0.66s), serta 9 Kinetic Text Pack v3.3.0 Telkom CorpU HSL dengan 0% overlap DOM.

### [MEM-037] Hydrodynamic 2D Ocean & World-Space Wake Engine (Zero Glued Hull Stickers)
- **Category**: `anti-slop`
- **Updated**: `2026-11-23`
- **Summary**: Jangan pernah menempelkan poligon wake persegi/trapesium atau elips buih statis sebagai child langsung rig kapal. Gunakan createHydrodynamicOceanRig murni fungsi deterministik lt: deformasi gelombang Kelvin di haluan/lambung/buritan, pelampung hidrostatik 2-titik (heave + pitch mengikuti kemiringan riil ombak), pita prop-wash double-tapered userSpaceOnUse (0px patahan vertikal di buritan & 0.00 opacity di ekor), serta partikel buih & riak arus yang lahir di koordinat laut (world-space) dan tertinggal memudar alami saat kapal melaju.

### [MEM-038] Wajib Suntikkan 6-Pilar Director's Edition (TC002_KB3_LU1) ke Setiap Proyek 2D Bespoke Baru
- **Category**: `anti-slop`
- **Updated**: `2026-11-23`
- **Summary**: Saat membangun dunia 2D baru dari rancangan bespoke (seperti TC-032 Kebun Hubungan), DILARANG hanya membangun latar & rig dasar yang kaku. Koordinator WAJIB mengarahkan Director Subagent untuk mengimpor & menerapkan 6 Pilar Director's Edition dari TC002_L3_KB3_LU1: (1) Multi-Phase Character Acting + 2.5D Head Turnaround (gazeX/gazeY, alis, mengangguk, transisi berlutut/membungkuk -> berdiri), (2) Rear-3/4 Over-The-Shoulder Contemplative Acting & Dynamic 2-Way Rack-Focus (feGaussianBlur foreground <-> background), (3) Apple Keynote Kinetic Typography (drawAppleKeynoteText: riseBlur/irisFocusScale/trackSweep 4.8px->0px + skewX(-6) stabilo sweep) yang terkunci 1:1 ke wordLt() transkrip VO, (4) Kontras Emosi Figuran & Secondary Business (mengetik aktif, memeriksa scanner, membandingkan berkas, uap cangkir kopi, detak jam, angin tanaman, riak air), dan (5) Variasi Shot 90-Degree Top-Down Overhead Desk & MCU <-> Wide Parallax.

### [MEM-039] Wajib Kerahkan 5-Role Film Crew (Director, DoP, Art Director, Designer, Animator) pada Setiap Proyek Bespoke
- **Category**: `anti-slop`
- **Updated**: `2026-11-23`
- **Summary**: Saat keluar dari template visual lama ke dunia cerita baru (seperti TC-032 Kebun Hubungan), WAJIB mengarahkan 5 peran spesialis secara simultan: (1) Art Director: atmosfer multi-stop gradient, tekstur dunia 4-plane (bgFar, bgMid, hero, fgBokeh), furnitur & lanskap kaya detail (0% kotak rata/programmer art); (2) Designer: anatomi prop & aset presisi (bahu/lengan top-down melengkung natural seperti S18, penampang tanah multi-strata menyatu di bumi, petak kebun kayu/batu bertekstur, timbangan kuningan-kayu); (3) Director of Photography (DoP): volumetric sunbeams, warm lamp cones, bokeh foreground framing 1.45x parallax, & dynamic rack-focus; (4) Director: karakter wajib hadir & berinteraksi aktif dengan metafora di setiap shot (0% slide kosong tanpa karakter di 05B, 06A, 10B); (5) Animator: 12 prinsip animasi (anticipation, follow-through, 2-bone IK, 2.5D head turnaround, & living micro-physics).

### [MEM-040] 20 Hukum Anti-Generic AI & Programmatic Animation (Rekalibrasi: 100% Continuous 30/60fps pada Rig 2D SVG/Canvas, Zero 15fps On-Twos Stutter)
- **Category**: `anti-slop`
- **Updated**: `2026-11-24`
- **Summary**: Sintesis 20 Hukum Anti-Generic lintas format: (1) Reusable Style Prefix + filter anti-drift tekstur mikro, (2) Character Turnaround Style-Mother Chain + Hand-Refinement, (3) Visual Target Frame Overrides Text Prompt (100% aksesoris wajib tampak di target keyframe), (4) Kontrak eksplisit = SOURCE OF TRUTH & CAMERA PATH ONLY, (5) Picture-Plane Texture Lock + DISIPLIN CADENCE: pada 2D Programmatic SVG/Canvas (2D Animation SOGTM Style LU2/LU3), seluruh gerak karakter (actDirChar), napas, kepala 2.5D, dan lengan WAJIB diinterpolasi mulus pada 30/60fps penuh dengan easeInOutCubic (0.65-1.05s) — DILARANG KERAS memakai kuantisasi 15fps Math.floor(lt * 15) / 15 (acting on twos) atau 2-frame snap yang membuat animasi patah-patah (on twos hanya untuk generasi video stop-motion/hand-painted eksternal), (6) Kartu Perbandingan Terstruktur bergaya LU2 (B10b/10c Disiplin vs Jebakan, B11 Kendala->Solusi, B07 8 Bagian) 100% DISETUJUI karena memberi kejelasan kognitif tinggi, serta (7) Transisi partisi <clipPath> 100% solid & Diegetic SFX Only (Woven_SFX / katalog_sfx.txt -14.0 LUFS).

### [MEM-041] Hukum Sinematografi Edukasi Tenang (Calm 2-3 Keyframe Camera Drift z=0.98..1.08, Zero Vertigo / Zero Whip Step-Tracking / Zero Dutch Tilt) — Menggantikan Auto Track-In Step-Track Hiperaktif
- **Category**: `camera`
- **Updated**: `2026-11-24`
- **Summary**: Koreksi penting dari evaluasi user pada TC002_L3_KB3_LU3: pergerakan kamera yang terus-menerus zoom-in/out dan melompat step-track antar-kartu (1->2->3) di dalam satu papan membuat audiens pusing (motion sickness) dan menghalangi pembacaan perbandingan kartu secara utuh. Standar baru wajib: (1) Gunakan kurva kamera 2-3 keyframe easeInOutCubic yang sangat tenang dan stabil (z = 0.98..1.08, delta_cx <= 45px, rot = 0.0 deg level horizon) di setiap act/scene (applyActCam & KEYS[st.id]); (2) DILARANG KERAS melakukan Whip Step-Tracking antar-kartu, Crash Zoom, Dutch Tilt (rot != 0), Dolly-Zoom Vertigo, atau Camera Shake pada video edukasi; (3) Biarkan urutan kemunculan kartu satu per satu (popCardUniform + revealSeqChildren) dan arah tunjuk/tatapan karakter (30fps kontinu) yang memandu fokus mata audiens.

### [MEM-042] Variasi Staging Natural & Kartu Perbandingan Terstruktur (Standar Emas LU 2 & LU 3 Tanpa Membuat Penonton Pusing)
- **Category**: `anti-slop`
- **Updated**: `2026-11-24`
- **Summary**: Variasikan panggung antar-babak secara tenang dan kontekstual tanpa mengguncang kamera: (1) Studio/Architectural Wide-to-Medium Stage dengan metafora fisik utama (kanvas arsitek, timbangan kuningan 5 beban, peta 2 kota uji coba), (2) 90 deg Top-Down Architect Drafting Table (drawTopDownActor & 2-Bone IK pointing), (3) 50mm Over-The-Shoulder (OTS) Boardroom, (4) Two-Zone Authority Corridor Split + Magnifying Loupe (B08), (5) Structured 3-Card Comparison & Problem-Solution Bays (B10b/10c Disiplin Lakukan vs Jebakan Hindari & B11 Kendala->Solusi dengan karakter terbingkai rapi di meja masing-masing), serta (6) Natural Neighborhood Medium Shot (gerobak Bakso & Mie Ayam warga) -> Smooth Track-Out (z: 1.92 -> 1.00, 2.45s easeInOutCubic) -> 4 karakter berjalan santai melambai + kapsul 'Sampai Jumpa!' muncul via Vertical Slide-Wipe (<clipPath> di atas garis atap y=216).

### [MEM-043] Kitab Sinematografi Studio SOGTM dengan Guardrail Edukasi Tenang (0% Vertigo / 0% Motion Sickness)
- **Category**: `camera`
- **Updated**: `2026-11-24`
- **Summary**: Kitab Sinematografi (.agents/skills/sogtm-orchestrator-learning-video/references/cinematography-shot-angle-movement-bible.md) wajib selalu menempatkan Guardrail Edukasi Tenang sebagai prioritas #1 pada video pembelajaran 2D: horizon selalu 0.0 deg rata (0% Dutch Tilt), kurva kamera 2-3 keyframe easeInOutCubic tenang (z=0.98..1.08, delta_cx <= 45px), perpindahan sudut hanya lewat constant-alpha cross-dissolve antar-sub-act (applyActCam + smoothUnderOp >= 0.48s) atau 11 mode <clipPath> partisi arsitektural, dan seluruh kartu data/teks/karakter utama dijaga 100% tajam (blur = 0.0px) sepanjang pemaparan materi.

### [MEM-044] 8 Hukum Konsistensi Produksi 3D Blender + Google Flow dari Evaluasi Continue Master 3D Animator Plan (Fun Sun School v7)
- **Category**: `fix`
- **Updated**: `2026-11-24`
- **Summary**: Dari evaluasi percakapan Continue Master 3D Animator Plan (536a9798): (1) Wajib 4 Artefak Sinematografi Pra-Produksi (Shot List 4-Tuple bebas duplikat klip, Floor Plan/Camera Plot FP_*.png sumbu 180 deg & jendela selalu di dinding kiri, Lighting Diagram LD_*.png, Lookbook), (2) Render Animated 3D Video Blocking (Shot_XX_Previs.mp4) + Start/End Keyframe dari 1 file Master Blender tunggal (bukan sekadar still terpisah), (3) Bone-Level Posing & Eyeline Lock (wajib menggerakkan tulang head/neck/spine/arm menghadap target seperti pintu saat guru masuk di SH08, dilarang hanya memutar objek root RIG_CHAR_*), (4) Candid Fourth-Wall Discipline (pada window crab shot dari jendela kiri, murid wajib tetap menghadap depan kelas/guru, 0% menatap ke kamera), (5) Background Cast Persistence pada Close-Up/ECU (saat ECU tangan menyusun balok SH03, murid & meja lain di belakang wajib tetap terlihat dalam bokeh DoF, dilarang latar polos), (6) Audit Oklusi OTS 2D Camera-Space (bahu/kepala OTS foreground <= 20-25% tepi frame & 0% menutupi wajah subjek utama; gunakan Clean Medium Shot bila OTS menghalangi seperti SH07), (7) Verifikasi ketat ID Registry (CHAR_05=Zoya/Red, CHAR_02=Kenji/Blue), serta (8) Wajib @-Tag Karakter/Lokasi di Google Flow + kontrak = SOURCE OF TRUTH & CAMERA PATH ONLY.

### [MEM-045] Master MP4 100% Bebas Burn-In Caption (:4173 Native [CC]) & Animasi Teks Selektif Gaya TC002_L3_KB3_LU3
- **Category**: `anti-slop`
- **Updated**: `2026-11-24`
- **Summary**: 1) DILARANG mengubah pipeline pembuatan/tampilan caption di SOGTM Studio (:4173) dan DILARANG memanggang burn-in SVG caption ke file master Video_Final_*_1080p.mp4 maupun frame Storyboard s*.jpg (master MP4 wajib 0% burned-in subtitle pixels agar tombol [CC] di :4173 merender caption CapCut #057A7C 55% secara native dari VO_*.json). 2) Animasi teks word-by-word gaya TC002_L3_KB3_LU3 (drawAppleKeynoteText riseBlur) hanya dipasang pada konteks yang benar-benar diperlukan untuk mendukung informasi visual, sedangkan label kartu/UI di dalam adegan tampil utuh via popCardUniform tanpa memecah <tspan> per kata.

### [MEM-046] Evaluasi & Rekalibrasi /sogtm-orchestrator-learning-video: Calm Educational Cinematography & 30/60fps Continuous Biomechanical Motion (Zero Vertigo / Zero 15fps On-Twos / LU2 Parity)
- **Category**: `camera`
- **Updated**: `2026-11-24`
- **Summary**: Berdasarkan feedback user pada TC002_L3_KB3_LU3 ('video yang sekarang visual dan movementnya membuat audiens yang menonton pusing, saya mau video yang sebelumnya'): (1) Hapus paksaan Auto Track-In + Whip Step-Track 1->2->3 hiperaktif (delta_z>=0.18/delta_cx>=140px) dan Dutch Tilt (rot!=0), ganti dengan Calm 2-3 Keyframe Camera Drift (z=0.98..1.08, delta_cx<=45px, rot=0.0 deg level horizon, easeInOutCubic); (2) Hapus kuantisasi 15fps Math.floor(lt*15)/15 (acting on twos) dan 2-frame snap pada rig karakter 2D SVG/Canvas, wajib 100% continuous 30/60fps easeInOutCubic (0.65-1.05s); (3) Pertahankan kartu perbandingan terstruktur bergaya LU 2 (B10b/10c Disiplin vs Jebakan, B11 Kendala->Solusi) serta B12 Medium Shot Gerobak Bakso -> Smooth Track-Out -> Slow Stroll Wave -> 'Sampai Jumpa!' Roofline Slide-Wipe (<clipPath>).

### [MEM-047] B01 Act 1a Handheld Brush Tip Orientation & 2-Step Backward Foot Kinematics (0% Jump)
- **Category**: `fix`
- **Updated**: `2026-11-25`
- **Summary**: In Rhand.el (rotated ~-90 deg when extending right toward a canvas), a handheld brush/pen must use rotate(136..144) so its tip points up-right (+X,-Y) toward the canvas while the handle sits inside a Rule 6 thumb/index grip clasp. For stepping backward from a canvas without jumping, use 2-phase foot kinematics (walkEnv: 0): Phase 1 left leg steps back (-X) while right foot stays planted at front (pelvis dips +5.6px); Phase 2 weight shifts to planted back left foot while right foot draws back to close together (kedua kaki merapat) with 3/4 right_monitor gaze.

### [MEM-048] Top-Down Architect Arms Zero Cut-Off Sleeve & Launchd Always-On :4173 Studio
- **Category**: `fix`
- **Updated**: `2026-11-25`
- **Summary**: In 90-degree top-down desk shots (B01 Act 1b), anchor architect arms at lower outer corners with 980px sleeves extending well past y=1080 (never place a short 380px sleeve in the middle of the sheet where its bottom edge becomes visible). Keep SOGTM Studio (:4173) alive via macOS LaunchAgent com.sogtm.studio.viewer.plist (KeepAlive: true) plus a 2s workspace MP4 watcher in editor.js that broadcasts SSE video_updated/project_opened events so open tabs automatically follow any chat session.

### [MEM-049] 9 Dimensi Craft Kok Bisa (xXnlvhn6r_k & -fZjTdzehVQ) & 1-Rig 3/4 Continuous Walk + 2.5D Head-Turn (Zero Profile-to-Front Clone-Swap)
- **Category**: `fix`
- **Updated**: `2026-11-25`
- **Summary**: Hasil bedah 119 frame 2 video Kok Bisa (xXnlvhn6r_k & -fZjTdzehVQ) + evaluasi Screen Recording TC032 KB1 LU1: (1) DILARANG KERAS 1-frame clone-swap di mkTurnableActor antara mkSideActor (profil tipis 36px) dan mkDirActor (depan lebar 138px) karena mengubah proporsi tubuh/kepala/kacamata secara mendadak; wajib gunakan 1 instance rig 3/4 tunggal (mkDirActor) dengan 4-pose sagittal stride + Continuous 2.5D Parametric Head/Gaze Turn (setCharGaze25D) sehingga proporsi 100% konsisten; (2) 5-Layer Character Acting (mata titik/busur/datar, alis dinamis + Dark Forehead Gloom Gradient & keringat saat stres, postur C-curve slouch vs tegak, gestur prop aktif); (3) Variasi sudut kamera (Side/3-4 Walk, Front Walk, Rear-View Walk menuju portal/bangunan, First-Person Hand/Document POV, OTS); (4) Rounded White Comic Bubble Chat (#FFFFFF, 0% stroke, ekor lengkung, 1-4 kata), Depth-Blurred Definition Cards, & 6 Connected Transitions; (5) Sinkronisasi 1:1 cue audio SFX (footstep pada fase Contact, bubble pop, diegetic foley, ambience B2B -14.0 LUFS).

### [MEM-050] Kok Bisa Puppet & Path 3-Pin Curved Walk, Narrative Show-Dont-Tell & Connected Non-Wipe Transitions
- **Category**: `animation`
- **Updated**: `2026-11-25`
- **Summary**: 1) 3-Pin Curved Puppet Walk (https://youtu.be/xUKNbX00_Q8): Gunakan 3 pin (Hip->Knee->Ankle & Shoulder->Elbow->Wrist) dengan kurva Bezier kontinu (Legacy Engine + Expansion 50), siluet langkah menyilang X (hipX=lerp(+-21,+-5*d,wEnv), ankleX=+-27px), angkatan kaki belakang & tekukan lutut saat Passing (ankleY=-24px, shoeDeg=+32deg), ayunan tangan berlawanan fase (menyilang sama kaki) + F9 Easy Ease + pantulan vertikal body pada 1 rig tunggal tanpa clone-swap. 2) Narrative Show Don't Tell: Terjemahkan VO menjadi situasi kerja nyata sehari-hari (meja kerja, meja diskusi, gedung klien 5 meja, bilik pengadaan), dilarang hanya menaruh presenter di samping papan gelap. 3) Connected Transitions: Variasikan transisi non-wipe (Split-Screen Expansion, Rack-Focus Push, Crane-Up, Portal Zoom, Tilt-Up, 2.5D Dolly-Pan).

### [MEM-051] Detailed Real-World Environment, Matrix3d Perspective Wall Signage, & Horizon-Locked Metric Scale (cm)
- **Category**: `anti-slop`
- **Updated**: `2026-11-26`
- **Summary**: 1) Dilarang memakai ruang biru kosong: bangun environment dunia nyata 3-lapis (Exterior jendela, Architectural shell plafon/lantai/kusen/perabot menuju Vanishing Point, Hero props) dengan kontras tonal terukur agar karakter tetap fokus utama. 2) Dilarang menempel teks datar 0 derajat di atas dinding/pintu perspektif samping: gunakan proyeksi homografi 8-DOF CSS matrix3d menuju Titik Lenyap (VP) + ketebalan pelat 3D & bayangan dinding. 3) Dilarang membuat karakter lebih besar dari rumah/jalan/pintu: kunci garis horizon mata (152cm) dan hitung skala tunggal pxPerCm = (groundY - horizonY)/152 untuk manusia (165-170cm), pintu (215cm), mobil (152cm), rumah 1 lt (465cm), jalan 2 lajur (680cm), dan gedung 2 lt (820cm). 4) Jaga proporsi karakter dengan 1 canonical rig dan uniform scale sx===sy mutlak.

### [MEM-052] Kok Bisa Seamless 1-Curve Limbs, Clean Rear Walk (02.13.01), & Side-to-Front Slide Transition without 360 Spin (02.15.16)
- **Category**: `camera`
- **Updated**: `2026-11-26`
- **Summary**: Hasil studi 3 video referensi Kok Bisa: (1) Seluruh lengan dan kaki WAJIB berupa 1 kurva Bezier utuh menyatu (M hip Q knee ankle & M shoulder Q elbow wrist, stroke-linecap round) tanpa garis sambungan siku/lutut/pergelangan/sepatu yang tampak terpotong/patah; (2) Jalan dari belakang (180 deg) dilarang memakai garis belahan rambut kaku—gunakan kubah rambut halus dengan soft rim sheen tipis, lengan melengkung keluar bahu mengayun bergantian, dan kaki 1-kurva mengangkat ujung sepatu membulat; (3) Hindari scene turnaround 360 derajat—gunakan transisi alami Jalan Samping/Serong -> Head-Lead & geser bukaan baju mulus -> Menghadap Depan.

### [MEM-053] 2.5D Decomposed Facial Parallax (Eye-Lead, Gaze, Bangs, Brows, Mouth) & 1/z Rear-vs-Front Perspective Depth Walk
- **Category**: `camera`
- **Updated**: `2026-11-26`
- **Summary**: Saat karakter SOGTM berjalan menyamping/serong dan bertransisi ke menghadap depan: (1) pecah #tpl-girl-normal menjadi layer terpisah (backHair berlawanan arah -8.5px + lag, faceSkin +4.8px, frontBangs +16.5px di-clip langsung ke <path> rambut luar tanpa <g> di dalam <clipPath>, alis kiri-kanan foreshortened, bola mata + catchlight digeser +5.6px searah jalan di dalam kacamata bergagang samping, mulut +23.5px); (2) urutkan timing menoleh dengan Eye-Lead (-0.15s) + micro-blink -> wajah -> poni -> badan -> rambut belakang; (3) pada jalan belakang (180 deg) lantai/semak mundur ke bawah layar sementara karakter mengecil menjauh dengan hukum perspektif 1/z (1.06x -> 0.40x), dan pada jalan menghadap depan (0 deg) lakukan kebalikan mutlaknya (dari kecil 0.40x di kejauhan membesar ke 1.06x mendekati kamera).

### [MEM-054] Unified torsoG Anatomical Lock (Head y=-131, Neck Behind Collar, Shoulder y=-126, Pelvis Yoke -226..-174)
- **Category**: `fix`
- **Updated**: `2026-11-26`
- **Summary**: Agar leher, kepala, bahu, lengan, dan badan karakter SOGTM 100% menyatu dan tidak pernah berubah anatomi saat jalan samping/depan/belakang: (1) tempatkan armBack, neckBridge (di belakang torsoGarment), torsoGarment (A-line ±47 -> ±72), armFront, dan headG (y = -131 sehingga bawah rambut bob -137 menumpuk 7px di atas bahu -144 tanpa celah langit) seluruhnya sebagai child langsung di dalam torsoG (0, -192); (2) gunakan siluet backHairD asli #tpl-girl-normal juga pada mode jalan belakang (180 deg) agar proporsi kepala 1:1 identik; (3) tambahkan pelvisYoke celana (-226..-174) masuk 52px ke dalam bawah kardigan dan manset pergelangan (#18717D) agar tangan putih kontras di atas kemeja dalam.

### [MEM-055] Kanon Leher & Rambut 4 Character Sheet Resmi SOGTM
- **Category**: `fix`
- **Updated**: `2026-11-26`
- **Summary**: Sesuai 4 Character Sheet resmi SOGTM: (1) Tampak depan 0° cewek & cowok: dagu duduk dekat di atas kerah (headY=-130), leher hanya berupa segitiga V-neck putih mungil tanpa leher pipa silinder & tanpa potongan kotak _throatNotch pada rambut bob (unstretched 1.000 backHairD di belakang torsoGarment, tanpa telinga bulat menonjol kiri-kanan di tampak depan cowok); (2) Tampak belakang 180°: tengkuk leher putih pendek bersih (~8px) terlihat jelas di atas kerah melengkung, dengan 2 ujung rambut tengkuk kecil pada cowok.

### [MEM-056] Zero Dark Chin-Strap / Beard pada Karakter SOGTM
- **Category**: `fix`
- **Updated**: `2026-11-26`
- **Summary**: Dilarang menggambar garis gelap #1F2855 di bawah dagu karakter cewek maupun cowok; wajib memotong (clipPath y=-220..-24) busur gelap rahang bawah bawaan #tpl-boy-normal bP[0] dan menarik pangkal poligon leher putih V-neck tinggi ke y=-146 di belakang dagu agar 0% rambut gelap bocor membentuk efek jenggot hitam.

### [MEM-057] TC032_L3 KB1_LU2 16-Note L&D Revision Pattern
- **Category**: `fix`
- **Updated**: `2026-11-26`
- **Summary**: Stationary corridor floor in short 2.7s opening shot (zero escalator flow), full-screen to split-screen call grid with emotional red-to-neutral color tone shift and pop-up chat bubbles, realistic 2.5D angled laptop with inward-thumb ergonomic typing hands, active seated OTS character typing and moving mouse, front-angle doorway exit multi-shot, full-screen CRM typewriter log, high-contrast #102044 KPI cards, and office lobby corridor board with optical DoF rack focus.

### [MEM-058] Zero Thick Dark Sleeve Cuffs + Anatomical OTS/90deg Rigs & y=812 Safe Pill Track
- **Category**: `anti-slop`
- **Updated**: `2026-11-26`
- **Summary**: Mengacu TC-002 KB3 LU2 (B04/B09), dilarang memakai cuffRibbon/cuffDark hitam tebal di ujung lengan karakter (100% lengan satu warna mulus ke tangan putih #FDFEFE + kelepak satu tingkat lebih teduh + pin emas r=3). Pada OTS 50mm, lengan kiri wajib di belakang torsoRigG dan lengan kanan menekuk siku ke bawah (bendSide=+dir) ke meja dekat keyboard (kbX0=458). Pada 90deg Top-Down, jangkar bahu/kursi di tepi bawah frame (y=1018..1054). Seluruh context pill bawah diposisikan di jalur aman y=790..812 (di bawah meja/sepatu, y2<=850).

### [MEM-059] Proporsi Chibi 90° Top-Down (Kepala 78% Bahu & Tangan Mungil) + OTS Mouse-Grip (-25% Keyboard/Mouse, -15% Monitor) + Kursi Hadir 0.00s
- **Category**: `anti-slop`
- **Updated**: `2026-11-27`
- **Summary**: Saat berpindah ke sudut 90° Top-Down, lingkar kepala rambut bob wajib 75-80% lebar bahu (208px vs 268px), lengan pendek ramping (L1=152, L2=162), telapak tangan mungil (scale 0.55 sebanding cangkir kopi), dan papan kerja ringkas menyisakan meja kayu. Pada sudut OTS, perkecil keyboard/mouse -25% dan monitor -15%, posisikan telapak kanan sedikit lebih besar tepat menggenggam mouse putih, serta sediakan kursi kantor sejak t=0.00s sebelum karakter duduk.

### [MEM-060] 90° Top-Down Pemisahan Meja Kayu Bertepi 3D vs Lantai Ubin Ruang Kerja + Penempatan Kapsul Motion Teks di Zona Fokus Pandang Atas (y=92)
- **Category**: `camera`
- **Updated**: `2026-11-27`
- **Summary**: Pada adegan 90° Top-Down meja kerja, jangan pernah memenuhi seluruh kanvas 1920x1080 dengan tekstur kayu meja karena membuat karakter & kursi tampak duduk di atas meja! Gambar slab meja kayu bertepi 3D (x=150..1770, y=84..768) + bayangan jatuh di atas lantai ubin ruang kerja (#DCE8F1, y=768..1080) sehingga kursi & bahu karakter berada 100% di lantai depan meja sementara hanya lengan pendeknya yang melintasi tepi meja ke lembar kerja. Untuk kapsul motion teks pada split-screen (03B), tempatkan di zona fokus pandang atas (y=92 ber-halo putih, size 20px), bukan di bawah dekat kaki/kolong meja.

### [MEM-061] Unified Agentic Studio Panel v6 (60fps 3D A*, SQLite FTS5 CRUD, 3-Metric Cost & Smart Notifications)
- **Category**: `fix`
- **Updated**: `2026-11-27`
- **Summary**: 3D Office memakai shared MeshStandardMaterial, staticGroup matrix freeze, 3 lampu tanpa PointLight, shadowMap throttling, 0 backdrop-filter, synced pan clamp, adaptive DPR guard, & 2D A* + LOS anti-tembus; Knowledge Graph memakai node:sqlite + FTS5 CRUD dengan proteksi Read-Only aturan inti & BroadcastChannel; Biaya memisahkan Modal Langganan, HPP Produksi Murni, & Acuan Komersial dengan pop-over viewport-clamped; Live Editor :4173 memakai BiquadFilter WebAudio non-blocking & auto-suspend; Smart Router terhubung langsung ke state.json PreInvocation & /api/state < 1 ms RAM cache.

### [MEM-062] OTS Zero AI-Slop: Meja Bertepi 3D Berdiri di Lantai Ubin + Z-Order Kursi Putar 3/4-Rear + Jalan Kantor Tenang Tanpa Sprint
- **Category**: `anti-slop`
- **Updated**: `2026-11-27`
- **Summary**: Pada sudut 3/4-Rear Over-The-Shoulder (OTS), dilarang menggambar papan meja cokelat tak berujung hingga y=1080 dan badan kerucut tanpa dudukan! Gambar meja kantor bertepi 3D (y=720..874) berkaki baja di atas lantai ubin, dudukkan karakter di atas bantalan kursi putar beroda 5-bintang (y=924..1060) dengan sandaran punggung + tiang penyangga di foreground belakang punggung karakter. Untuk jalan masuk kantor, batasi kadens <= 0.86 siklus/detik (~1.6 langkah/detik) dengan kurva kecepatan halus agar tidak tampak berlari.

### [MEM-063] MEM-063: Floor-Locked Walk Sole (+4.5) & Two-Phase Seated Foot Lift (#30 & #31)
- **Category**: `fix`
- **Updated**: `2026-11-27`
- **Summary**: Eliminated floating feet during walking (#30 @ 1.60s) and sitting (#31 @ 2.58s) in createNarrativeActor: locked planted ankle Y to groundedAnkleY = -15.5 - bobY (sole +4.5 flush with chair caster wheels & desk floor plane, removing stance-phase sin(p) lift), sloped 5-star swivel chair spider legs, and split sitAmt into 2 biomechanical stages (0.00..0.62 lowers hips onto chair with feet 100% planted on floor; 0.62..1.00 gently lifts chibi feet ~16 units off floor once seated).

### [MEM-064] Subject-Led Camera Blocking, Contextual Foreground Pop-In + DoF Rack Focus, & Stage-0 Character Wardrobe Casting
- **Category**: `camera`
- **Updated**: `2026-11-27`
- **Summary**: Variasikan posisi karakter utama (Center Anchor x=960, Center-to-Thirds Camera-Follow Walk, Mid-Stage Two-Shot Desk, Right-Third Counter-Lead, serta Contextual Foreground Pop-In dari bawah/diagonal frame + 3-Phase Optical DoF Rack Focus secara selektif 1-2x per video sesuai konteks pivot/pertanyaan kritis). Wajib memetakan Stage-0 Character Casting Sheet (role, wardrobe, prop, wajah) di awal analisis skrip: staf kantor memakai kemeja kerja + ID lanyard (noHelmet: true), topi teknisi + manifold gauge khusus untuk teknisi servis AC di adegan fisik.

### [MEM-065] Triangle Lock VO==Anim==SFX (0.00s Drift), 2.5D Foreground-vs-Background Character DoF, Contextual Highlight Track-In, & Story-Bookend Jimmy Jib Out Finale
- **Category**: `camera`
- **Updated**: `2026-11-27`
- **Summary**: 1) Kunci segitiga 1:1 antara timestamp kata kunci VO (lt_s), kemunculan animasi (t0 popCardUniform/uTo*), dan pemicu SFX (SCENE_SFX_EVENTS, |lt_sfx - t0| <= 0.04s). 2) Pisahkan karakter utama di Foreground (y=850..890, tajam 0px) dan karakter pendamping+meja di Background/Midground (y=748..785, soft DoF bokeh 1.6..2.8px) agar tidak pernah berdempetan datar. 3) Gunakan Contextual Highlight Camera Zoom/Track-In (z: 1.00 -> 1.32) ke pusat bukti visual saat VO membahas detailnya. 4) Tutup video dengan Story-Bookend Callback Finale & Jimmy Jib Out (mis. Tukang AC memperbaiki Outdoor AC di tangga luar gedung kantor lalu menengok kaget ke kamera dan melambaikan tangan).

### [MEM-066] MEM-064: Ergonomic 3/4 OTS Workstation & Plump 1-Curve Chibi Arm
- **Category**: `anti-slop`
- **Updated**: `2026-11-27`
- **Summary**: Seat OTS character inside desk kneehole (chairSeatX~488, 3/4 yaw ~30 deg toward monitor), unbroken Character Sheet #2 bob dome with white cheek + glasses + side eye looking at screen (0% bezel overlap), keyboard in front of chest, mouse beside keyboard (~120px reach) bridged by working notes, and plump 1-curve chibi sleeve (54->41px diameter, 0% elbow V-kink, 0% exposed wrist stick) cupping white mouse.

### [MEM-067] MEM-065: Direct Context-Driven Camera (z=1.00<->1.22..1.36) & Mandatory 3-Phase Split-Screen In/Out
- **Category**: `camera`
- **Updated**: `2026-11-27`
- **Summary**: Replaced passive z=0.98..1.08 wide idle floats with Direct Context-Driven Camera Movements (Direct Push-In to evidence/expression, Character-First Medium->Pull-Back Reveal, Guided Pan-Reframe + 0.8-1.2s purposeful hold) and enforced 3-Phase Animated Split-Screens (Full-Screen Establish -> Motivated Split-In + Auto-Recenter -> Split-Out Resolution to 100% full screen before cut).

### [MEM-068] Context-Adaptive Outro Subject & Solo Story-Bookend Callback (Zero Mandatory 4-Character Foreground Lineup)
- **Category**: `camera`
- **Updated**: `2026-11-27`
- **Summary**: Barisan 4 karakter melambai di foreground (fgTeamWaveG) tidak harus selalu ada di setiap outro video. Sesuaikan siapa yang melambaikan tangan dengan konteks cerita penutup: bila menggunakan Story-Bookend Callback (seperti Teknisi AC di atas tangga memperbaiki Outdoor AC pada fasad Gedung Kantor), jadikan Teknisi AC tersebut satu-satunya karakter yang melambai (100% tajam 0.0px blur sepanjang Jimmy Jib Out z: 2.54 -> 1.00, tanpa fgTeamWaveG dan tanpa mem-blur gedung kantor).

### [MEM-069] Director Visual QC, Joint-Angle Gesture Smoothing & Contiguous Pre-Roll
- **Category**: `anti-slop`
- **Updated**: `2026-11-28`
- **Summary**: Interpolasi sudut sendi (th1, th2) pakai lerpAngleRad eksponensial + contiguous 240-frame worker chunk dengan 16-frame pre-roll agar gesture tidak patah 1-frame; wajib 10+ mood kontekstual (angry/startled/concerned/empathetic/relieved/curious/determined/proud), dilarang papan/monitor kosong >1.5s, dan wajib audit OVERLAY<->OVERLAY + BUBBLE<->BOARD + inspeksi visual 44 frame MP4 sebagai Director.

### [MEM-070] Zero Finite Tint Rects on Split-Out & Zero Overhead-vs-Front Laptop Perspective Clash
- **Category**: `anti-slop`
- **Updated**: `2026-11-29`
- **Summary**: 1) Never place finite-width color tint rects inside split-screen panels that pan to full-screen on Split-Out (causes visible translucent vertical box seams); span [-1200..4800] and fade tint to 0 on Split-Out, and always place desk laptops on the opposite side from the character's phone ear. 2) Never mix 90-deg top-down desks with front-facing laptops and stretched vertical arms; use a 2-shot sequence (Medium 3/4 Desk Action -> 3/4 Ergonomic OTS Workstation with two-hand keyboard typing gliding to mouse click).

### [MEM-071] Zero ZCR Sibilant Scrubbing & Zero Per-Sentence WSOLA Chopping in Gemini TTS VO
- **Category**: `audio`
- **Updated**: `2026-11-29`
- **Summary**: Jangan pernah men-zero-kan segmen high-ZCR (scrub_high_zcr_static_bursts) atau memotong per kalimat untuk atempo/WSOLA karena memotong konsonan s/t/k di tengah kata (30-160ms dropout); proses tiap Part TTS sebagai 1 stream kontinu utuh dan potong antar-blok hanya di tengah pulau hening <= -48 dB.

### [MEM-072] Show Don't Tell Real Vehicles/Environments & Bespoke Video-Specific B10a/B10b Finale
- **Category**: `anti-slop`
- **Updated**: `2026-11-29`
- **Summary**: Gambarkan analogi sesuai kondisi fisik nyata (mis. persimpangan jalan raya nyata dengan 4 mobil sedan/SUV/van beroda, kaca kabin, lampu & zebra cross; meja dapur nyata; 2 ruang kerja SDM vs Operasi) dan pastikan B10a-B10b unik sesuai cerita video tersebut (dilarang menyalin adegan Tukang AC dari Video 1 ke Video 2).

### [MEM-073] 3-Layer 3D Canal Water Occlusion & Zero Top-Down Insect Arms Across KB1
- **Category**: `fix`
- **Updated**: `2026-11-29`
- **Summary**: Untuk adegan saluran air/irigasi (LU3 01A), pisahkan menjadi 3 layer oklusi: (1) upstream reservoir clip di belakang daun pintu baja, (2) downstream trough clip tepat di sepanjang garis air dinding belakang s.d. bibir dalam kanal dengan permukaan gelombang sinusoidal + tinggi busa depan sesuai tinggi air aktual yFrontSurf (0% busa mencuat ke udara kering), dan (3) daun pintu air baja + pilar batu depan + bibir beton + dek putih di depan air agar air biru-teal terlihat mengalir nyata di kolong pintu yang terangkat. Selalu ganti topdown_desk berlengan terpisah (drawTopDownHandIK) dengan sekuens ruang kerja 3/4 atau OTS 2-tangan mengetik ke mouse.

### [MEM-074] Zero Non-Protagonist Lip-Sync & 100% Situational Acting Over Text Boards
- **Category**: `anti-slop`
- **Updated**: `2026-11-30`
- **Summary**: Pada video narasi suara perempuan tunggal (Lani/Kore): (1) DILARANG KERAS memberi isSpeaking:true atau talkOpen>0 pada karakter pria (joko, darma, riko, bram, hendra) maupun karakter pendamping/klien (wulan, sinta, nadia, laras) karena memicu lip-sync salah gender & tidak realistis; selama beraktivitas di adegan situasi nyata, karakter berakting lewat ekspresi emosi + gestur fisik (isSpeaking:false), dan lip-sync hanya boleh dipakai selektif pada protagonis perempuan (rani) saat menyapa langsung ke kamera. (2) DILARANG menyampaikan materi dengan papan teks paragraf panjang (Tell); wajib 100% adegan aktivitas/kondisi nyata yang diperankan karakter (Show) dengan label diegetik maksimal 1-3 kata.

### [MEM-075] Zero Chair-Over-Chest Z-Order & Zero 3D Room Opacity Ghosting
- **Category**: `fix`
- **Updated**: `2026-11-30`
- **Summary**: Saat createNarrativeActor duduk di belakang drawMetricDesk, wajib panggil createNarrativeActor SEBELUM drawMetricDesk DAN set prePlacedChair: false pada drawMetricDesk (karena actor sudah merender chairBackG di belakang tubuh). Selain itu, dilarang cross-dissolve opacity antar 2 ruangan 3D berbeda; wajib gunakan <clipPath> partition wipe agar 0% double-exposure ghosting.

### [MEM-076] 7-Gate Fail-Fast Director Linter (sogtm_director_gate.mjs) & Show Don't Tell Anti-PPT
- **Category**: `anti-slop`
- **Updated**: `2026-11-30`
- **Summary**: Wajib menjalankan scripts/sogtm_director_gate.mjs (exit 1 sebelum render) untuk mengunci 7 gerbang otomatis: (1) Side-Parking <=25% & 0 berturut-turut (Pure Story World Full-Bleed tanpa presenter pinggir), (2) Shot Diversity >=3 pola, (3) Seated-Desk Z-Order (Actor -> Desk -> Props -> Front-Panel Nameplate), (4) Viewport-Safe Camera (charX+-95 dalam cx+-960/z), (5) Natural Tapered Wrist & Curved-Finger Hand Rig (0% manset kotak 42px & 0% lateral splay +42deg), (6) Individualized Acting Diversity (anti-clone kecuali synchronized:true), dan (7) Show Don't Tell Anti-PPT (blokir dinding kartu teks infografis, wajib >=70% ilustrasi adegan nyata).

### [MEM-077] Natural Tapered Wrist & Curved Bezier Hand Rig + Unified Vehicle Plane
- **Category**: `fix`
- **Updated**: `2026-11-30`
- **Summary**: Hapus manset kotak R(-21,41,42,14), bola pergelangan CI(0,0,11.5), jari garis lurus, dan formula lateral splay ang=26+ci*42; ganti dengan tapered cuff-to-wrist neck, jari kurva Bezier Q dengan sudut rileks -4..+10deg, ibu jari 16..36deg, bayangan lembut telapak, dan perspektif kendaraan 100% seragam bidang kamera (90deg top-down vs side-elevation) searah jalur kiri Indonesia.

### [MEM-078] Zero Flamingo Mid-Air Sit & Mandatory Context-Driven Detail Shots (z=1.34..1.48)
- **Category**: `camera`
- **Updated**: `2026-11-30`
- **Summary**: 1) Dilarang memberi sitAmt > 0 pada karakter di ruang terbuka jauh dari meja (menyebabkan paha miring satu sisi / flamingo leg) atau menaruh prop penting seperti ponsel bergetar di armBackSlot belakang pinggul; dudukkan tepat di belakang meja dengan showChair: true (dan prePlacedChair: false pada meja) lalu berdirikan mulus (sitAmt 1->0) dengan abs(uBodyDir) < 0.20 agar kedua tangan berada di armFrontSlot depan tubuh. 2) Jangan membiarkan seluruh video tertahan pada Wide Shot z=1.00..1.14; kombinasikan Wide Establish (1.00..1.08), Medium Close-Up (1.28..1.38), dan Detail Shot (1.38..1.50) langsung ke objek/ekspresi yang di-highlight VO.

### [MEM-079] Single-Master Live Editor Full Package (:4173) & Signature Intro Materi Title Overlay
- **Category**: `anti-slop`
- **Updated**: `2026-11-30`
- **Summary**: 1) DILARANG membuat 2 varian duplikat MP4 (_CleanMaster & _FullPackage) di disk: simpan hanya 1 file Video_Final_<Unit>_1080p.mp4 per unit dan set watermark:true, bumperIn:true, bumperOut:true di ~/.sogtm-studio/studio-media/<slug>/config.json agar Full Package (Bumper In/Out + Stinger + WM + CC #057A7C 55%) langsung aktif di Live Preview & Export :4173. 2) Pasang Signature Intro Materi Overlay ('Video' Teal #2EB3C0 tengah -> geser ke x=176 + Judul 2 Baris Bold/Light #FDFEFE feathered wipe di atas Optical Rack-Focus Blur 14px + Scrim rgba(8,17,38,0.46)) tepat pada kalimat akhir OPENING menjembatani masuk ke NARASI UTAMA.

### [MEM-080] Anti-Duplikasi Metadata, Canonical Slug/Title, Multi-Conversation Isolation & Anti-Lag Studio Engine
- **Category**: `fix`
- **Updated**: `2026-11-30`
- **Summary**: Patch SOGTM_Studio_Development/src/ld.js & src/editor.js dengan canonicalUnitKey(root) (TC002_L2_KB1_LU2), format judul kanonik 'TC-XXX - Level Y - KB Z - LU N <Judul>', isolasi penuh selections/dispatch antar-chat paralel, throttle pollWorkspaceVideos (30s discovery + 5s statSync + LRU 40 entri), dan 1 sumber manifest tunggal (timeline_final_manifest.json) + verifikasi live /project.json sebelum kirim link.

### [MEM-081] Exact 5 Rules of Signature Intro Materi Motion-Text Overlay
- **Category**: `anti-slop`
- **Updated**: `2026-11-30`
- **Summary**: 1) Transisi In/Out overlay & pergantian scene di bawahnya WAJIB murni Fade-In / Fade-Out (smoothCrossFade, DILARANG wipe glass / glassMullionPan / partisi kolom 44px!). 2) Kata 'Video' muncul dengan animasi Pop-Up (backOut scale 0.25->1.08->1.00) tepat di tengah (960,540). 3) Judul menggunakan animasi per-karakter (each character stagger) berurutan. 4) Seluruh gabungan [Video + Gap + Blok Judul] WAJIB dihitung dinamis agar 100% CENTER di (960,540) (margin kiri == margin kanan, dilarang hardcode x=176!). 5) Judul inti tetap 1 baris Bold utama (54px); baris kedua Subtitle Regular lebih kecil (35px) HANYA dipakai bila judul terlalu panjang untuk 1 baris Bold, dipotong sesuai konteks keterangan.

### [MEM-082] Single-Master Full Package + Default CC (:4173) & <=5s Easy-Ease Intro Overlay
- **Category**: `fix`
- **Updated**: `2026-11-30`
- **Summary**: Store only 1 Video_Final_<Unit>_1080p.mp4 per unit; set config.json {captions:true, watermark:true, bumperIn:true, bumperOut:true} in :4173; enforce <=5.00s Smooth Easy-Ease centered Intro Materi Overlay + 6-family Woven_SFX.

### [MEM-083] Director Action-Storyline Choreography, <=45% Presenter, & 6 Non-Glass Transitions
- **Category**: `camera`
- **Updated**: `2026-11-30`
- **Summary**: Require Stage-0 Action-Storyline Sheet (approach -> physical contact/loupe scan/220-300px handover -> Detail focus z=1.38..1.58); cap passive presenter <=45% sub-acts; ban glassMullionPan & 44px partWipe_ in favor of 6 varied transitions (cameraDollyPan, cameraPushThrough, cameraCraneDrift, objectFolderPass, characterWalkPass, opticalRackDissolve); enforce via sogtm_director_gate.mjs on scenes_narrative_*.js.
