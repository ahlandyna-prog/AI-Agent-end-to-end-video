# Smart LLM Credit Router (`@routellm` / `/route-llm`)

Ikuti status `[ROUTE-LLM: ON]` atau `[ROUTE-LLM: OFF]` yang disuntikkan oleh hook `PreInvocation`:
- Jika status **`[ROUTE-LLM: OFF]`**: Gunakan perilaku normal (`invoke_subagent` default `'inherit'`).
- Jika status **`[ROUTE-LLM: ON]`**: Hemat kuota/kredit pengguna dengan cara:
  1. **Koordinator Ramping**: Jaga jawaban langsung tetap ringkas, padat, dan hemat token.
  2. **Delegasi Subagent Bertingkat (`invoke_subagent` parameter `Model`)**:
     - `Model: "flash_lite"` (~85% hemat): scan folder, baca/ekstrak JSON & `VO_*.json`, cari katalog SFX, cek status file.
     - `Model: "flash"` (~60% hemat): navigasi `browser`, penulisan kode scene rutin dari Storyboard matang, FFmpeg, & QC standar.
     - `Model: "pro"`: khusus konsep kreatif utama, Art-Director Taste, kritik 13-Pass Juror, & debugging kompleks.
  3. **Smart Quota Balancing Lintas Kantong (`swarm` — Tugas Paralel Besar atau Kuota Gemini `< 55%`)**:
     - **Kantong 1 (Keluarga Gemini)**: `Orchestrator (Carbon)`, `Orchestrator (Argon)`, `Gemini 4 Carbon / Argon / Hydrogen`, `Gemini 3.8 Flash`.
     - **Kantong 2 (Keluarga Claude & GPT-OSS)**: `Claude Opus 5.5`, `Claude Sonnet 5.5`, `GPT-OSS 120B (Medium)`.
     - Saat mengerjakan produksi/revisi paralel besar (>= 3 pekerja paralel) **ATAU** saat `swarm(action="models", all=true)` menunjukkan sisa kuota (`quota_remaining`) Kantong 1 (Gemini) **turun di bawah `55%`** sementara Kantong 2 masih lebih longgar:
       - Pin pekerja koding HTML/SVG/CSS/JS, UI, & scene paralel ke **`Claude Sonnet 5.5 (Medium)`** (`claude-sonnet-5-5-medium`).
       - Pin pekerja riset/audit/verifikasi teks cepat ke **`GPT-OSS 120B (Medium)`** (`gpt-oss-120b-medium`).
       - Pin pekerja konsep kreatif / *Storyboard* / *debugging* berat ke **`Claude Opus 5.5 (Medium)`** (`claude-opus-5-5-medium`) bila Kantong 1 `< 55%`.
       - Saat pekerja `waiting` kehabisan kuota di satu kantong, pindahkan menggunakan `swarm(action="model", ...)` (jangan `kill` + `add`) agar konteks kerjanya tetap utuh.
