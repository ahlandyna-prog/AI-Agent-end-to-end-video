---
name: route-llm
description: "Smart LLM Credit Router untuk menghemat kuota/kredit secara otomatis di setiap sesi chat dengan."
---

# Smart LLM Credit Router (`/route-llm`)

Skill ini mengatur **Penghemat Kredit Otomatis (*Smart Tiered Subagent Router*)** yang tersimpan lintas sesi di `.agents/memory/router_state.json` dan bekerja sama dengan Lifecycle Hook `.agents/hooks.json`.

## Cara Kerja saat `/route-llm` Dipanggil

1. **Jika pengguna mengetik `/route-llm on` (atau meminta diaktifkan)**:
   - Jalankan:
     ```bash
     python3 "/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/memory/sogtm_brain.py" router on
     ```
   - Konfirmasikan secara singkat bahwa **Smart LLM Credit Router: AKTIF (`ON`)** di seluruh sesi chat.

2. **Jika pengguna mengetik `/route-llm off` (atau meminta dimatikan)**:
   - Jalankan:
     ```bash
     python3 "/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/memory/sogtm_brain.py" router off
     ```
   - Konfirmasikan secara singkat bahwa **Smart LLM Credit Router: NONAKTIF (`OFF`)** (kembali memakai model penuh `'inherit'`).

3. **Jika pengguna hanya mengetik `/route-llm` saja (tanpa `on` / `off`)**:
   - Cek status saat ini dengan `python3 "/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/memory/sogtm_brain.py" router status`.
   - Tampilkan status saat ini secara singkat dan panggil `ask_question` dengan 2 opsi sederhana:
     - `(Recommended) Aktifkan Smart LLM Credit Router (ON — Hemat 60–85% kredit otomatis)`
     - `Matikan Smart LLM Credit Router (OFF — Gunakan model utama penuh)`
   - Lalu jalankan `router on` atau `router off` sesuai pilihan pengguna.

---

## Aturan Delegasi Model Saat Router `ON`

Ketika `router_state.json` bernilai `"enabled": true`:
- Jaga respons di jendela Koordinator tetap ringkas dan hemat token.
- Delegasikan pekerjaan teknis melalui `invoke_subagent` dengan parameter `Model` sesuai tingkat kesulitan:
  - **`Model: "flash_lite"` (~85% lebih hemat)**: Scan direktori, baca/ekstrak JSON & timestamp `VO_*.json`, pencarian katalog `9.866` SFX, rekap daftar file, atau pengecekan status cepat.
  - **`Model: "flash"` (~60% lebih hemat)**: Navigasi `browser`, penulisan kode *scene* B-Roll rutin dari Storyboard yang sudah disetujui, pemotongan FFmpeg, dan ekstraksi frame QC standar.
  - **`Model: "pro"` (Kualitas Maksimal)**: Perancangan konsep kreatif, *Art-Director Taste*, penulisan naskah storytelling, *13-Pass Juror Critique*, dan *debugging* fisika/arsitektur kompleks.

## Smart Quota Balancing Lintas Kantong (`swarm` — Tugas Paralel Besar atau Kuota Gemini `< 55%`)

Antigravity menyediakan 2 kantong kuota terpisah di paket langganan Anda:
- **Kantong 1 (Keluarga Gemini)**: `Orchestrator (Carbon)`, `Orchestrator (Argon)`, `Gemini 4 Carbon / Argon / Hydrogen`, `Gemini 3.8 Flash`.
- **Kantong 2 (Keluarga Claude & GPT-OSS)**: `Claude Opus 5.5`, `Claude Sonnet 5.5`, `GPT-OSS 120B (Medium)`.

Saat mengerjakan produksi/revisi paralel besar (>= 3 pekerja paralel) **ATAU** saat `swarm(action="models", all=true)` menunjukkan sisa kuota (`quota_remaining`) Kantong 1 (Gemini) **turun di bawah `55%`** sementara Kantong 2 masih lebih longgar:
- Pin pekerja koding HTML/SVG/CSS/JS, UI, & *scene* paralel ke **`Claude Sonnet 5.5 (Medium)`** (`claude-sonnet-5-5-medium`).
- Pin pekerja riset/audit/verifikasi teks cepat ke **`GPT-OSS 120B (Medium)`** (`gpt-oss-120b-medium`).
- Pin pekerja konsep kreatif / *Storyboard* / *debugging* berat ke **`Claude Opus 5.5 (Medium)`** (`claude-opus-5-5-medium`) bila Kantong 1 `< 55%`.
- Saat pekerja `waiting` kehabisan kuota di satu kantong, pindahkan menggunakan `swarm(action="model", ...)` (jangan `kill` + `add`) agar konteks kerjanya tetap utuh.
