# Panduan Instalasi & Konfigurasi Lengkap — SOGTM End-to-End Learning Video Studio

Dokumen ini memandu **Unit Programmer / Tim Engineering** untuk menginstal, mengonfigurasi, dan menjalankan seluruh ekosistem **SOGTM Learning Video Studio (`/sogtm-orchestrator-learning-video` + Live Editor `:4173` + MCP Servers)** dari nol di **macOS, Linux, maupun Windows**.

---

## 1. Prasyarat Sistem (*System Requirements*)

Sebelum menjalankan installer otomatis, pastikan perangkat memiliki 4 komponen dasar berikut:

| Komponen | Versi Minimum | Fungsi di Pipeline End-to-End | Perintah Instalasi Cepat (macOS Homebrew) |
| :--- | :--- | :--- | :--- |
| **Node.js** | `>= 20.x` *(rekomen `22` / `24` LTS)* | Runtime `SOGTM Studio (:4173)`, `puppeteer-core`, `hyperframes`, & MCP | `brew install node` |
| **Python** | `>= 3.10` + `numpy`, `scipy`, `soundfile` | Pemrosesan DSP audio organik (`resample_poly`, *Vocal-Pocket EQ*, `-14.0 LUFS`) | `brew install python && pip3 install numpy scipy soundfile pillow` |
| **FFmpeg** | `>= 6.0` *(dengan `loudnorm` & `ebur128`)* | Muxing video `60fps`, ekstraksi frame QC, *sidechain ducking*, & mastering audio | `brew install ffmpeg` |
| **Google Chrome** | Versi terbaru | Deterministic Canvas/SVG `60fps` & WebCodecs GPU rendering (`152 fps`) | `brew install --cask google-chrome` |
| **`whisper-cli`** *(Opsional)* | `whisper-cpp` | Ekstraksi *word-level timestamp* lokal (`Δt = 0.00s` *Triangle Lock*) | `brew install whisper-cpp` |

> [!TIP]
> **Pengguna Windows 11 / Ubuntu Linux**:
> - **Windows (`winget`)**: `winget install OpenJS.NodeJS.LTS Python.Python.3.12 Gyan.FFmpeg Google.Chrome`
> - **Ubuntu/Debian (`apt`)**: `sudo apt update && sudo apt install -y nodejs npm python3 python3-pip ffmpeg && pip3 install numpy scipy soundfile pillow`

---

## 2. Instalasi Otomatis 1-Perintah (*Recommended — Cross-Platform*)

Kami menyediakan installer universal berbasis Node.js murni (**`setup_sogtm_dev.mjs`**) yang aman 100% dari *false-positive* antivirus cloud dan berjalan identik di macOS, Linux, maupun Windows.

### Langkah Eksekusi:

```bash
# 1. Clone repositori handover
git clone https://github.com/ahlandyna-prog/AI-Agent-end-to-end-video.git
cd AI-Agent-end-to-end-video

# 2. Jalankan installer otomatis (membuat folder kerja siap pakai ./SOGTM_Active_Workspace)
node setup_sogtm_dev.mjs
```

### Apa yang Otomatis Dikerjakan oleh `setup_sogtm_dev.mjs`?
1. **Audit Prasyarat (`1/6`)**: Memeriksa kesiapan Node.js, Python DSP (`numpy`, `scipy`, `soundfile`), FFmpeg, `whisper-cli`, dan Chrome.
2. **Instalasi Paket Engine (`2/6`)**: Menjalankan `npm install` pada `SOGTM_Studio_Development` dan server MCP lokal.
3. **Registrasi CLI `sogtm-studio` (`3/6`)**: Mendaftarkan perintah `sogtm-studio` ke `~/.local/bin/sogtm-studio` (tanpa menimpa instalasi yang sudah ada).
4. **Provisioning Workspace AI Agent (`4/6`)**: Membangun folder kerja bersih (`./SOGTM_Active_Workspace`, atau lokasi pilihan via `--workspace <path>`) yang berisi:
   - `AGENTS.md` (*10 Standar Emas Studio & 4-Gate Pipeline*)
   - `.agents/rules/` (*17 Pilar Animator Motion Engine Memory*)
   - `.agents/skills/` (`159` skill lengkap: `51` skill inti SOGTM + `107` skill *motion framework* non-Blender)
   - `.agents/memory/` (`sogtm_brain.py`, `MEMORY.md` s.d. `MEM-067`, & `Otak_Agent_SOGTM_Obsidian_Graph.html`)
   - Symlink hemat-disk ke `kits/sogtm-brand`, `character_master_vectors`, `SFX_OneShots_Studio_SOGTM`, dan `Narrative_2D_Engine_Kit_Latest`.
5. **Generasi Konfigurasi MCP Lokal (`5/6`)**: Membuat file **`SOGTM_Active_Workspace/mcp_config.generated.json`** dengan *absolute path* komputer developer masing-masing + template `.env.example` bersih.
6. **Health Check (`6/6`)**: Menjalankan `sogtm-studio doctor` untuk memastikan akselerasi GPU, Chrome, dan FFmpeg siap 100%.

*(Opsi tambahan: jalankan `node setup_sogtm_dev.mjs --check-only` untuk sekadar mengecek prasyarat, atau `node setup_sogtm_dev.mjs --start` untuk langsung menyalakan server `:4173`.)*

---

## 3. Menghubungkan MCP Servers & Plugin ke AI IDE (Antigravity / Claude Code / Cursor)

Buka file **`SOGTM_Active_Workspace/mcp_config.generated.json`** hasil langkah ke-2, lalu salin blok `mcpServers` ke pengaturan MCP di AI IDE Anda (misalnya `~/.gemini/antigravity/mcp_config.json`):

```json
{
  "mcpServers": {
    "flow": {
      "command": "node",
      "args": ["/path/absolut/03_Studio_Platform_And_Engines/plugins_and_mcp_servers/flow-mcp/dist/index.js"]
    },
    "woven-sfx": {
      "command": "node",
      "args": ["/path/absolut/03_Studio_Platform_And_Engines/plugins_and_mcp_servers/woven-sfx-mcp/bundled_server/dist/bundle.js"],
      "env": {
        "WOVEN_SFX_LIBRARY": "/path/absolut/02_Brand_Kits_Characters_And_SFX/sfx_library/Woven_SFX"
      }
    },
    "illustrator": {
      "command": "npx",
      "args": ["-y", "illustrator-mcp-server@latest"]
    }
  }
}
```

### Opsional: Mengaktifkan Plugin UI Pendamping (`sogtm-agent-office` & `route-llm`)
Jika menggunakan **Google Antigravity**, salin folder plugin pendamping dari `03_Studio_Platform_And_Engines/plugins_and_mcp_servers/`:
- `sogtm-agent-office` $\rightarrow$ menampilkan panel kanan **3D Agent Office `60fps`**, **Otak Obsidian**, & **Kalkulator HPP**.
- `route-llm` $\rightarrow$ mengaktifkan *Smart LLM Credit Router* otomatis di setiap giliran chat.

---

## 4. Konfigurasi Voice Over / TTS (Mode Gratis `Rp0` vs API Key)

Paket ini **100% berjalan tanpa API key berbayar** pada **Mode Gratis (`Rp0`)**, atau dapat dihubungkan ke kredensial tim Anda sendiri:

```bash
# Opsi A — Tanpa API Key (Langsung Aktif Rp0):
# Otomatis memakai Edge-TTS Neural Bahasa Indonesia + Synthesizer Backsound Lokal Rp0 + Canvas/WebGL 60fps.

# Opsi B — Hubungkan Google Gemini TTS (Suara Charon, Leda, Kore, Puck, dll.):
~/.local/bin/sogtm-studio connect set gemini <GEMINI_API_KEY_TIM_ANDA>

# Opsi C — Hubungkan ElevenLabs Multilingual v2 / Flash + AI Backsound:
~/.local/bin/sogtm-studio connect set elevenlabs <ELEVENLABS_API_KEY_TIM_ANDA>

# Cek daftar suara yang tersedia:
~/.local/bin/sogtm-studio voices --provider gemini
```

---

## 5. Menjalankan `SOGTM Studio Live Editor (:4173)` & Uji Coba Pertama

### A. Menyalakan Server Studio & Membuat Proyek Unit Baru
```bash
# 1. Nyalakan daemon SOGTM Studio di latar belakang (http://127.0.0.1:4173)
~/.local/bin/sogtm-studio start

# 2. Buat proyek Learning Unit contoh lengkap dengan Brand Kit Telkom CorpU
cd SOGTM_Active_Workspace/Projects
~/.local/bin/sogtm-studio init Demo_TC002_L3_KB1_LU1 --tc TC-002 --level L3 --kb KB1 --lu LU1 --quarter Q4 --lo "Memetakan kebutuhan solusi secara terukur"

# 3. Render proyek ke MP4 1080p (-14.0 LUFS) & buka di Live Editor (:4173)
~/.local/bin/sogtm-studio render Demo_TC002_L3_KB1_LU1
~/.local/bin/sogtm-studio edit Demo_TC002_L3_KB1_LU1
```

Buka **`http://127.0.0.1:4173`** di browser untuk mencoba langsung:
- **Drag Selection Box** langsung di atas area video untuk memberi catatan revisi visual (`Visual` / `SFX` / `VO` / `Materi` / `Timing`).
- Klik **`● Send Open ↗`** untuk mengirim antrean revisi langsung ke AI Agent (`/dispatch/wait`).
- Uji sakelar 1-klik **`[CC]`** (`#057A7C 55%`), **`[WM]`**, **`[Bumper In/Out]`**, **`+ SFX`** (6 chip aksi cepat), dan **`♪ Backsound & Auto-dB`**.

### B. Memulai Produksi End-to-End via AI Agent
1. Buka folder **`SOGTM_Active_Workspace`** di AI IDE Anda.
2. Ketik perintah berikut di chat:
   ```text
   /sogtm-orchestrator-learning-video buatkan video pembelajaran 2D animation sogtm style dari materi berikut: ...
   ```
3. Agent akan menjalankan **4-Gate Pipeline** secara berurutan:
   - **Gate 1**: Pemilihan Format Visual + Engine/Profil Suara VO + Approval Sampel `10–15s` (`-14 LUFS`).
   - **Gate 2**: Pemilihan Gaya Visual (*2D SOGTM Style*, *Narrative Storytelling*, *Editorial Pin01–Pin08*, *Hybrid CleanTH*, atau *3D Google Flow*).
   - **Gate 3**: Penyusunan & Approval *Storyboard Master Sheet* (`00:00 – Selesai`).
   - **Gate 4**: Render video penuh `1080p`, QC frame & audio `-14.0 LUFS`, serta sinkronisasi otomatis ke **`http://127.0.0.1:4173`**.

---

## 6. Troubleshooting Cepat

- **Perintah `sogtm-studio` belum dikenali di terminal**:
  Tambahkan `~/.local/bin` ke `PATH` shell Anda (`export PATH="$HOME/.local/bin:$PATH"` di `~/.zshrc` atau `~/.bashrc`), atau panggil langsung `node 03_Studio_Platform_And_Engines/SOGTM_Studio_Development/bin/sogtm-studio.js`.
- **Port `4173` sudah terpakai**:
  Jalankan `~/.local/bin/sogtm-studio restart` untuk memuat ulang daemon dengan bersih.
- **Cek diagnostik lengkap kapan saja**:
  Jalankan `~/.local/bin/sogtm-studio doctor`.
