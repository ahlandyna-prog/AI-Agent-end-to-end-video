# Format Output

## 1. Script produksi (per video)

Header per video: judul episode, topik sumber, estimasi durasi, pelajaran kunci.

| No | Waktu | Voice Over | Arahan Visual | Teks di Layar |
|---|---|---|---|---|
| 1 | 0:00–0:15 | Narasi scene | **Stock footage:** … <br> **Motion graphic:** … | Teks/lower-third |

### Standar detail motion graphic
Setiap deskripsi motion graphic menjawab:
1. **Elemen** — bar chart, timeline, kartu, grid, ikon, diagram, checklist, lower-third.
2. **Isi** — label, angka (harus dari sumber), satuan.
3. **Gerak** — cara masuk/keluar (slide-in, fade, stagger 0,2 dtk, grow, draw-on), freeze, push-in kamera virtual.
4. **Makna warna** — konsisten satu seri (mis. hijau = OK, amber = masalah/peringatan, abu-abu = nonaktif).
5. **Transisi** — bagaimana berpindah ke scene berikutnya.

Contoh: "Bar chart ukuran berkas harian (14–20 batang) tumbuh dari bawah berurutan, tinggi stabil ~410 GB. Satu batang jatuh ke 240 GB, di-highlight amber dengan callout '≈ −40%'. Badge 'SUCCESS' hijau tetap menyala di atas setiap batang. Slow push-in ke batang tersebut."

### Stock footage
Deskripsikan shot (close-up/wide), subjek generik (tanpa merek/logo nyata), aksi, pencahayaan/suasana.

## 2. Naskah VO
Per video: "Scene n (waktu)" lalu teks VO (versi tag TTS bila diminta). Header menjelaskan bahwa [tag] tidak dibacakan.

## 3. Skema JSON untuk `scripts/build_outputs.py`

```json
{
  "series": "Seri_Dinda",
  "title": "Script Video Pembelajaran — Seri \"Dinda\"",
  "meta": {
    "Sumber materi": "…",
    "Format": "…",
    "Tokoh": "…",
    "Tone": "…"
  },
  "note": "Durasi per scene adalah estimasi …",
  "tts_note": "Tag dalam [kurung siku] adalah arahan suara …",
  "episodes": [
    {
      "no": 1,
      "judul": "Status: Berhasil",
      "topik": "Topik 1 — …",
      "durasi": "± 2:55",
      "pelajaran": "…",
      "scenes": [
        {"t": "0:00–0:15", "vo": "…", "sf": "…", "mg": "…", "tx": "…", "vo_tts": "… (opsional)"}
      ]
    }
  ]
}
```

- `sf` = stock footage, `mg` = motion graphic, `tx` = teks di layar, `vo_tts` = VO berisi tag TTS (opsional; bila kosong, naskah VO memakai `vo`).
- Output: `Script_Video_<series>.md/.docx`, `Naskah_VO_TTS_<series>.md/.docx`; dengan `--split`: `SC<n>/Script_Video_SC<n>_<series>.md` dan `SC<n>/Naskah_VO_TTS_SC<n>_<series>.md`.
