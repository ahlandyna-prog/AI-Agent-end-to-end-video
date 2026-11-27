---
name: video-script-builder
description: "Menyusun video plan dan script video pembelajaran dari materi referensi (modul, PDF, PPT, dokumen) - alur."
---

> **Lokasi Folder Skill Lokal (`$SKILL`)**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/video-script-builder`
> Seluruh script, referensi, template, dan aset pendukung untuk skill ini tersimpan langsung di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/video-script-builder` (gunakan path relatif terhadap direktori `SKILL.md` ini; di macOS tambahkan `/opt/homebrew/bin:/usr/local/bin` ke `PATH` bila menjalankan `ffmpeg`, `node`, atau `npx`).

# Video Script Builder

Mengubah materi pembelajaran menjadi **video plan + script produksi + naskah VO siap TTS**.
Prinsip utama: **tanya dulu, konfirmasi alur, baru tulis script.** Jangan pernah menulis script sebelum pengguna menyetujui alur tiap video.

## Aturan kejujuran (berlaku di seluruh proses)

- Semua fakta, angka, dan istilah teknis dalam script harus berasal dari materi sumber. Jangan menambah statistik, studi, atau kutipan yang tidak ada di sumber.
- Tokoh, nama perusahaan, dan dialog adalah fiksi — tandai jelas sebagai fiksi. Nama perusahaan memakai pola alfabetis (Perusahaan A, B, C) kecuali pengguna menentukan lain. Jangan memakai nama merek atau perusahaan nyata.
- Bila Anda menghitung atau menyimpulkan sesuatu yang tidak tertulis eksplisit di sumber (mis. selisih waktu), sebutkan itu di laporan akhir sebagai interpretasi.
- Durasi selalu disebut **estimasi** sampai VO benar-benar direkam.

## Langkah 1 — Baca materi dan tentukan level

1. Baca seluruh materi sumber (docx → `pandoc -t plain`, PDF → ekstrak teks, PPT → ekstrak teks per slide). Jangan berhenti di potongan awal; pastikan semua topik, studi kasus, dan angka terbaca.
2. Petakan: judul modul, level, ELO/tujuan, daftar topik, studi kasus, angka kunci, dan kesalahan umum yang dibahas.
3. Tentukan **level materi** dari dokumen (mis. "Level: Intermediate"). Bila tidak tertulis, tanyakan.
4. Terapkan model video sesuai level — lihat `references/level-criteria.md`:

| Level | Model video | Isi utama |
|---|---|---|
| Fundamental | Penjelasan teori dan/atau konsep | Apa, mengapa, bagaimana konsep bekerja |
| Developing | Langkah kerja / how-to | Urutan langkah melakukan sesuatu, titik rawan, hasil yang diharapkan |
| Intermediate | Studi kasus bertokoh | Tokoh tertentu mengalami/melakukan sesuatu; konflik → keputusan → refleksi |

Level lain (mis. advanced/expert) atau level yang tidak jelas: jelaskan ke pengguna dan minta ia memilih model terdekat.

## Langkah 2 — Konfirmasi detail (WAJIB, sebelum menulis apa pun)

Ajukan pertanyaan dalam 1–2 putaran (maks. 4 pertanyaan per putaran bila memakai tool pilihan ganda). Yang **wajib** dikonfirmasi:

1. **Model video sesuai level** — sampaikan model yang berlaku (tabel di atas) dan minta konfirmasi.
2. **Gaya penyampaian: explanatory atau storytelling** — WAJIB ditanyakan untuk semua level, walau pengguna sudah menyiratkannya. Jelaskan singkat bedanya (lihat `references/level-criteria.md`).
3. Jumlah video dan durasi maksimal per video (default: 1 video per topik).
4. Sudut pandang: orang pertama, orang ketiga (narator), atau campuran.
5. Tokoh (khusus storytelling/intermediate): satu tokoh untuk semua video (mini-series) atau berbeda; nama, peran, pengalaman.
6. Format visual: voice over + stock footage/motion graphic, animasi 2D, live action, avatar AI (HeyGen, dsb.), AI-generated video.
7. Tone: tenang-reflektif, tegang, santai-relatable, formal, dsb.
8. Cara menutup video: refleksi + pelajaran kunci, open ending + pertanyaan, before–after, ringkasan poin.
9. Format output: tabel scene (docx/md), naskah VO terpisah (dengan/tanpa tag TTS), format lain.
10. Bahasa dan istilah teknis (dibiarkan bahasa Inggris atau diterjemahkan), branding, dan penamaan perusahaan.

Jika pengguna sudah menjawab sebagian di permintaan awal, jangan tanyakan ulang — kecuali poin 2 yang tetap harus dikonfirmasi eksplisit.

## Langkah 3 — Tampilkan alur tiap video, minta persetujuan

**Tulis alur di balasan yang terlihat pengguna** (bukan hanya di pikiran/narasi antar-tool) — lalu minta persetujuan. Format per video:

- Judul episode + topik sumber
- Struktur sesuai model (lihat `references/level-criteria.md` bagian "Struktur alur"), mis. untuk studi kasus: Pembuka → Konflik → Titik balik → Refleksi & pelajaran kunci
- Angka/fakta kunci dari sumber yang akan dipakai
- Pelajaran kunci (1 kalimat)

Revisi sampai pengguna menyatakan setuju ("lanjut", "oke", dsb.).

## Langkah 4 — Tulis script produksi

Ikuti `references/output-format.md`. Ringkasnya:

- Tabel per video: **No | Waktu | Voice Over | Arahan Visual | Teks di Layar**.
- **Arahan Visual** memuat dua bagian:
  - *Stock footage*: shot, framing, suasana, aksi.
  - *Motion graphic*: rinci — elemen apa, bagaimana masuk (slide/fade/stagger + durasi), bentuk grafik (bar, timeline, grid, stacked bar), label dan angka yang tampil, warna penanda makna (mis. amber = masalah, hijau = OK), gerak kamera virtual (zoom/pan ke elemen aktif, whip, push-through; rujuk prinsip anti-PPT dan koreografi kamera di skill `bang-motion`), serta transisi ke scene berikutnya.
- **Anggaran kata VO**: tempo narasi ± 110–130 kata/menit. Video 3 menit ≈ 280–330 kata (sisakan ruang jeda). Hitung dengan skrip, jangan kira-kira.
- Storytelling: tunjukkan, jangan ceramah — konsep muncul lewat kejadian, angka, dan keputusan tokoh; pelajaran kunci hanya di akhir.
- Explanatory: satu gagasan per scene, contoh konkret, visual yang menjelaskan mekanisme.
- How-to (developing): satu langkah per scene; tampilkan hasil yang diharapkan dan kesalahan umum per langkah.

## Langkah 5 — Naskah VO + tag TTS (bila diminta)

- Buat file terpisah berisi VO saja, per scene.
- Perkaya dengan tag suara sesuai `references/tts-enhancer-rules.md`: tag hanya di dalam [kurung siku], hanya bersifat vokal, dan **tidak boleh mengubah, menambah, atau menghapus satu kata pun** dari VO asli. Penekanan boleh dengan KAPITAL, "...", "?" atau "!".
- Verifikasi otomatis dengan `python scripts/verify_tts.py script.json` — harus lolos tanpa selisih.

## Langkah 6 — Bangun file dan verifikasi

1. Simpan konten ke JSON sesuai skema di `references/output-format.md` (contoh: `assets/contoh-script.json`).
2. Jalankan `python scripts/build_outputs.py script.json --out <folder> [--split]`:
   - menghasilkan `Script_Video_<seri>.md/.docx` dan `Naskah_VO_TTS_<seri>.md/.docx`
   - `--split` membuat subfolder `SC1`, `SC2`, … (1 per video/topik) berisi versi markdown per episode.
   - Butuh `python-docx`; bila tidak tersedia, markdown tetap dibuat.
3. Buka/render hasil docx dan periksa tabel terbaca. Cek ulang angka di script terhadap sumber.

## Langkah 7 — Laporan akhir

Singkat: file apa yang dibuat dan di mana; estimasi durasi per video; daftar hal yang merupakan interpretasi/tambahan fiksi (bukan dari sumber); catatan yang perlu dites (mis. tag TTS pada suara berbahasa Indonesia). Tawarkan satu langkah lanjut yang relevan (mis. generate VO sampel).
