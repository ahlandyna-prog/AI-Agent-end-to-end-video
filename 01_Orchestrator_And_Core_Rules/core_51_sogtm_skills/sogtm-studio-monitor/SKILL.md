---
name: sogtm-studio-monitor
description: "Protokol telemetri terisolasi, monitoring DAG 7-Subagent Pra-Produksi s.d."
---

# SOGTM Studio Monitor & FilmCraft/CapCut Timeline Bridge (`sogtm-studio-monitor`)

Skill ini menghubungkan [`sogtm-orchestrator-learning-video`](../sogtm-orchestrator-learning-video/SKILL.md) dan skuad subagent paralelnya dengan aplikasi pemantau lokal **`SOGTM_Studio_Control_Room`** (`http://127.0.0.1:4877`).

---

## 1. Hukum Isolasi Sesi Multi-Agent (`Zero Cross-Session Mixing`)

Karena di workspace `/Users/macbookpro/Downloads/Programatic Video - SOGTM` sering berjalan beberapa sesi Antigravity secara bersamaan:

1. **Kunci Namespace Sesi Unik (`SESSION_KEY`)**:
   - Setiap sesi produksi **WAJIB** memakai kunci unik `<conversation_id_8char>__<project_slug>` (contoh: `c1a6fc02__TC271_L3_KB1_LU1`).
   - Seluruh telemetri, log perintah timeline, dan revisi draf NLE disimpan **hanya** di dalam `/Users/macbookpro/Downloads/Programatic Video - SOGTM/SOGTM_Studio_Control_Room/sessions/<SESSION_KEY>/session.json`.
2. **Mode Pengamat `100% Read-Only` pada Folder Proyek**:
   - Server `SOGTM_Studio_Control_Room/server.py` memindai folder proyek di workspace secara **100% Read-Only** (tidak pernah menulis atau mengubah file di dalam folder proyek mana pun).
   - Folder proyek yang terdeteksi baru dimodifikasi oleh sesi agent lain tanpa `SESSION_KEY` aktif kita otomatis diberi pelindung **`EXTERNAL ACTIVE SESSION — READ-ONLY SHIELD`** dan dikunci dari penulisan silang.
3. **Kepemilikan Irisan File Eksklusif (*Strict File-Slice Sharding*)**:
   - Dua subagent di dalam satu sesi pun **DILARANG** mengedit file `.js`/`.mjs`/`.wav` yang sama secara bersamaan. Bagi per irisan blok (misal `animator-1` menulis `_scenes_part1.js` untuk `B01..B08`, `animator-2` menulis `_scenes_part2.js` untuk `B09..B16`, lalu `agent-caption-assembler` merakitnya setelah keduanya selesai).

---

## 2. Menyalakan / Memastikan Server Control Room Aktif

Sebelum memulai produksi multi-agent (atau saat pengguna meminta memantau pekerjaan agent), cek apakah `http://127.0.0.1:4877/api/health` sudah hidup. Jika belum aktif, jalankan server latar belakang (`IsDaemon: true`) pada port khusus `4877`:

- Direktori aplikasi: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/SOGTM_Studio_Control_Room`
- Perintah daemon: `python3 "/Users/macbookpro/Downloads/Programatic Video - SOGTM/SOGTM_Studio_Control_Room/server.py" --port 4877`

> Jangan pernah membunuh proses pada port lain di komputer pengguna. Jika port `4877` sudah merespons `/api/health` dengan `"app": "sogtm-studio-control-room"`, langsung gunakan server yang sudah berjalan tersebut karena ia mendukung banyak `SESSION_KEY` secara terisolasi.

---

## 3. Mengirim Telemetri Subagent & Timeline (`scripts/emit_telemetry.py`)

Koordinator maupun masing-masing dari **7 Subagent Spesialis** memanggil skrip CLI bebas-dependensi `scripts/emit_telemetry.py` pada setiap transisi tahap penting:

1. **Registrasi Sesi Baru (Oleh Coordinator di Pra-Produksi)**:
   - `python3 ".agents/skills/sogtm-studio-monitor/scripts/emit_telemetry.py" init --session "<conv8>__<ProjectSlug>" --project "<ProjectSlug>" --conversation-id "<full-conv-id>" --format "Hybrid Talking Head + B-Roll"`
2. **Update Status Subagent (`waiting` | `working` | `review` | `done` | `blocked`)**:
   - `python3 ".agents/skills/sogtm-studio-monitor/scripts/emit_telemetry.py" agent --session "<conv8>__<ProjectSlug>" --agent "agent-broll-animator" --phase "production" --status "working" --progress 65 --owned-files "_scenes_part1.js" --skills "gsap-timeline,motionmaxxing,video-shotcraft" --message "Merender B01..B08 (1:1 15.0s slot, scale(U) zero-skew)"`
3. **Sinkronisasi Klip ke Multi-Track Timeline (`C1`, `V3`, `V2`, `V1`, `A1`, `A2`, `A3`)**:
   - `python3 ".agents/skills/sogtm-studio-monitor/scripts/emit_telemetry.py" clip --session "<conv8>__<ProjectSlug>" --track "V2" --id "B04" --label "B04 · Jembatan Solusi CRM" --start 34.01 --end 39.00 --agent "agent-broll-animator" --skill "motionmaxxing"`
4. **Update Skor Gate QC Independen (Oleh `agent-qc-verifier`)**:
   - `python3 ".agents/skills/sogtm-studio-monitor/scripts/emit_telemetry.py" qc --session "<conv8>__<ProjectSlug>" --lufs -14.0 --dbtp -1.0 --sfx-peak -16.4 --carry 0.68 --hot-cuts 0 --skew-violations 0 --status "PASS"`

---

## 4. Anatomi 7 Track NLE Standar SOGTM (FilmCraft × CapCut)

| Kode Track | Nama Track NLE | Agen Pemilik | Spesifikasi Standar Emas SOGTM |
| :--- | :--- | :--- | :--- |
| **`C1`** | **CapCut Subtitle (`#057A7C` `55%`)** | `agent-caption-assembler` | `Poppins SemiBold`, `#FFFFFF`, kotak `rgba(5,122,124,0.55)`, Rounded `40%`, W/H `28%`, X/Y `50%`, Optical `"Hxk"` Center. |
| **`V3`** | **Clean HUD / Callout / OTS Overlay** | `agent-broll-animator` | Kapsul solid `stroke: none`, maksimal `1–3 kata`, `0% overlap` wajah/tangan. |
| **`V2`** | **B-Roll Animasi / Collage / 4x UI** | `agent-broll-animator` | Slot `1:1` (`15.0s`), `camNull` linear + `easeInOutCubic`, `scale(U)` zero-skew, `video-shotcraft` `4x zoom`, `collage-broll`. |
| **`V1`** | **Talking Head Master (`CleanTH` `1.000x`)** | `agent-talkinghead-stage` | Lip-sync `1.000x`, jeda intro `2.0s`, *selective cut-scale* `1.24x` MCU → `1.00x`, *unified Teal-Navy grade*. |
| **`A1`** | **Continuous Unbroken VO Stream** | `agent-intake-script` & `agent-audio-foley` | `0 hot-cut`, titik potong klausa di lembah hening `<= -50 dB` RMS, word-sync `VO_*.json`. |
| **`A2`** | **1:1 UI Pop & Mechanical Keyboard SFX** | `agent-audio-foley` | `Bubble-Marimba Pop` `-18..-15 dB FS` ter-*ducking* `4–5.5 dB`, `-2.5 dB @ 640 Hz` EQ carve, `0` SFX kamera zoom. |
| **`A3`** | **Bumper In/Out & Optional Stem** | `agent-audio-foley` | Cosine crossfade halus; master gabungan Two-Pass `-14.0 LUFS` / `-1.0 dBTP`. |
