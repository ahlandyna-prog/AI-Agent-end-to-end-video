---
name: sogtm-setup-koneksi
description: "Panduan interaktif chat untuk koneksi API Key (Gemini, ElevenLabs, Google Flow) atau Mode Gratis 100% Tanpa API Key (Rp0)."
---

# Panduan Interaktif Setup Koneksi & Onboarding Pengguna Baru (`sogtm-setup-koneksi`)

Gunakan skill ini saat:
- Pengguna baru selesai menginstal paket SOGTM lewat kolom chat atau installer,
- Pengguna memanggil `/sogtm-setup-koneksi`, mengetik *"setup koneksi"*, *"cara pasang API key"*, *"koneksikan ElevenLabs / Gemini / Google Flow"*, atau
- Saat `sogtm-studio connect status` menunjukkan `Onboarded=No` pada percakapan pertama pengguna baru.

## Prinsip Utama
1. **100% Ramah Non-Teknis & Interaktif di Chat**: Jangan menyuruh pengguna mengedit file `.env` atau folder tersembunyi secara manual. Pandu mereka langkah demi langkah menggunakan pilihan ganda (`ask_question` bila tersedia, atau opsi bernomor `1 / 2 / 3` di chat).
2. **Tetap Jalan 100% Walau Tanpa API Key Berbayar (`Mode Gratis Rp0`)**: Tekankan sejak awal bahwa **API Key bersifat opsional** — pengguna tetap bisa langsung membuat video 2D, Motion Graphics, maupun Video 3D Viral menggunakan **Edge-TTS Neural Bahasa Indonesia/Inggris + Synthesizer Backsound Lokal Rp0 + Three.js/WebGL 3D GPU** tanpa biaya sepeser pun!
3. **100% Aman & Lokal (`chmod 600`)**: Simpan kunci menggunakan perintah resmi `sogtm-studio connect set ...` sehingga kunci hanya tersimpan di komputer pengguna tersebut sendiri (`~/.config/gemini/key`, `~/.config/elevenlabs/key`, `~/.sogtm-studio/connections.json`) dan tidak pernah dibagikan ke siapa pun.

---

## Alur Eksekusi Interaktif (3 Langkah Cepat)

### Langkah 1 — Cek Status Koneksi Saat Ini
Jalankan di latar belakang:
```bash
~/.local/bin/sogtm-studio connect status
```

### Langkah 2 — Tampilkan Menu Pilihan Interaktif kepada Pengguna
Gunakan tool `ask_question` (atau tanyakan langsung secara ringkas jika di AI tool tanpa `ask_question`) dengan 3 pertanyaan berikut:

1. **Pilihan Mesin Suara (Voice Over) & Musik Backsound**:
   - `(Recommended) Mode Gratis 100% Tanpa API Key (Edge-TTS Neural + Backsound Lokal Rp0 — Langsung Jalan)`
   - `Hubungkan Google Gemini API Key (Gemini 3.1 Flash TTS + Google AI Music)`
   - `Hubungkan ElevenLabs API Key (Suara Presenter Ultra-Natural + AI Backsound ElevenLabs)`
   - `Hubungkan Keduanya (Google Gemini + ElevenLabs)`
2. **Pilihan Mode Pembuatan Video 3D Viral / AI Visual**:
   - `(Recommended) 3D Viral WebGL / Three.js Tanpa Blender & Tanpa Kredit Berbayar (Gaya Zack D. Films, Fern, & 3D Tech Orbit)`
   - `Hubungkan juga Akun Google Flow Saya (Veo 3.1 + Nano Banana untuk 3D Pixar / Realistis Sinematik)`
3. **Format Rasio Video Utama Anda**:
   - `16:9 Landscape (YouTube, LMS Pembelajaran, Presentasi)`
   - `9:16 Vertical (TikTok, Instagram Reels, YouTube Shorts)`
   - `Hybrid Keduanya (16:9 & 9:16)`

### Langkah 3 — Pandu & Simpan Otomatis Sesuai Pilihan Pengguna
- **Jika memilih Mode Gratis Rp0**:
  Langsung jalankan:
  ```bash
  ~/.local/bin/sogtm-studio connect set --free-mode --aspect "<rasio>"
  ```
  Lalu konfirmasi bahwa Studio siap 100% digunakan sekarang juga!

- **Jika memilih Google Gemini API Key**:
  1. Berikan panduan 2 klik:
     - Buka **https://aistudio.google.com/apikey** -> klik **Create API Key** -> salin kodenya (`AIza...`).
     - Pengguna boleh menempelkannya langsung di chat (Agent akan menyimpannya otomatis), **atau** jika ingin 100% privat tanpa lewat chat, berikan perintah 1 baris yang tinggal mereka tempel di terminal:
       `~/.local/bin/sogtm-studio connect set --gemini "TEMPEL_KEY_DISINI"`
  2. Jika pengguna menempelkan key di chat, segera jalankan `~/.local/bin/sogtm-studio connect set --gemini "<KEY>"` dan tampilkan hanya versi tersensor (`AIza...xxxx`).

- **Jika memilih ElevenLabs API Key**:
  1. Berikan panduan 2 klik:
     - Buka **https://elevenlabs.io/app/settings/api-keys** -> klik **Create API Key** -> salin kodenya (`sk_...`).
     - Tempel di chat atau jalankan `~/.local/bin/sogtm-studio connect set --elevenlabs "TEMPEL_KEY_DISINI"`.
  2. Simpan dengan `~/.local/bin/sogtm-studio connect set --elevenlabs "<KEY>"`.

- **Jika memilih Koneksi Google Flow (`flow.google.com`)**:
  1. Jalankan perintah pembuka login resmi:
     ```bash
     ~/.local/bin/sogtm-studio connect flow-login
     ```
     *(Jendela Chrome khusus akan terbuka agar pengguna login sendiri ke akun Google mereka secara aman tanpa pernah memberikan password ke AI.)*
  2. Tanyakan opsional URL proyek Google Flow mereka (`https://flow.google.com/project/...`), lalu simpan dengan:
     ```bash
     ~/.local/bin/sogtm-studio connect set --flow-url "<URL_PROYEK>"
     ```

Akhiri dengan menjalankan `~/.local/bin/sogtm-studio connect status` dan mengajak pengguna langsung membuat video pertama mereka!
