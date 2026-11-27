---
name: video-collage-explainer
description: "Membuat video explainer/pembelajaran bergaya collage animation (potongan foto hitam-putih bertepi stiker."
---

> **Lokasi Folder Skill Lokal (`$SKILL`)**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/video-collage-explainer`
> Seluruh script, referensi, template, dan aset pendukung untuk skill ini tersimpan langsung di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/video-collage-explainer` (gunakan path relatif terhadap direktori `SKILL.md` ini; di macOS tambahkan `/opt/homebrew/bin:/usr/local/bin` ke `PATH` bila menjalankan `ffmpeg`, `node`, atau `npx`).

# Video collage explainer

Alur: **naskah → VO (ElevenLabs) → rencana adegan ✋ → aset (cutout, footage, rekaman) → body.html → snapshot ✋ → render**.
✋ = berhenti dan minta persetujuan pengguna. Sisanya jalan tanpa bertanya.

`$SKILL` = folder berisi file ini. Kerja di folder video baru `<Nama>/` dengan subfolder `src/`, `vo/`, `hf/` (komposisi HyperFrames), `stock/`. Jangan mengubah file sumber pengguna.

Baca dulu: `references/gaya-collage.md` (bahasa visual + aturan palet/teks) dan `references/pelajaran.md` (kesalahan yang sudah pernah terjadi). Muat skill `hyperframes-core` bila perlu detail kontrak komposisi, serta rujuk `bang-motion` (`../bang-motion/references/anti-ppt.md`, `../bang-motion/references/explainer.md`, `../bang-motion/references/techniques.md`) untuk mengoptimalkan koreografi kamera dan menghindari tampilan statis seperti slide presentasi.

## 1. Naskah dan VO
- Sumber naskah: naskah VO bertag TTS (mis. `video/Naskah_VO_TTS_*.docx`) atau teks polos. Ambil episode yang diminta, buang `[short pause]` (jeda dibuat skrip), pertahankan tag emosi di awal paragraf. Satu paragraf = satu scene.
- Simpan ke `<Nama>/script_enhanced.txt` (baris kosong antarparagraf), lalu:
```bash
python3 "$SKILL/scripts/make_vo.py" --script script_enhanced.txt --out-dir vo
```
  Voice default = Dony (`config.default.json`). Kunci dari env `ELEVENLABS_API_KEY` atau `~/.config/elevenlabs/key`; jangan pernah ditampilkan.
- **Revisi satu kalimat:** ubah kalimatnya di script, hapus `vo/segments/s_<idx>.*` kalimat itu saja, jalankan ulang. Kalimat lain dipakai ulang. Waktu adegan sesudahnya bergeser sebesar selisih durasi: geser semua angka waktu >= akhir kalimat itu.
- Bila ada nama merek tunggal (mis. "Claude"), tawarkan bentuk netral "AI tool, seperti Claude, ChatGPT, dan sejenisnya" (permintaan pemilik skill).

## 2. Rencana adegan ✋
Dari `vo/timing.json` (cue per frasa), susun tabel: waktu · kalimat VO · visual. Setiap poin yang disebut VO harus "ditempel" tepat di kata itu (pakai waktu cue). Satu adegan per paragraf naskah. Untuk adegan berisi aset (rekaman `R..`, screenshot `S..`), cantumkan kodenya. Tunjukkan tabel, tunggu persetujuan (boleh dilewati bila pengguna minta langsung jalan atau sedang uji gaya).

## 3. Aset
- **Karakter/tangan/objek foto** → potongan collage. Wajah diblur otomatis (karakter tanpa wajah adalah keputusan gaya):
```bash
python3 "$SKILL/scripts/collage_cutout.py" foto.jpg hf/img/karakter.png
```
  Periksa hasilnya di atas latar slate. Bila ada sisa orang lain di tepi, potong manual. Tangan menunjuk: `stock`/Pexels "hand pointing finger" lalu cutout.
- **Stock (Pexels dan Pixabay)**: dua sumber dengan perintah yang sama (`search` lalu `download`). Cari di keduanya bila hasil pertama kurang cocok.
  - **Pexels** (`pexels.py`, kind `video|photo`): footage kantor/orang yang realistis.
  - **Pixabay** (`pixabay.py`, kind `photo|cutout|illustration|vector|video`): lebih kaya objek terisolasi dan vintage. `cutout` menambah kata "isolated" sehingga mudah dipotong (tangan, monitor retro, map, telepon lama). `--video-type animation` untuk video animasi.
```bash
python3 "$SKILL/scripts/pixabay.py" search --query "vintage computer" --kind cutout --out stock/pc.json
python3 "$SKILL/scripts/pixabay.py" download --candidates stock/pc.json --id <id> --dest stock --name pc
python3 "$SKILL/scripts/pexels.py" search --query "team working laptops office" --kind video --out stock/a.json
python3 "$SKILL/scripts/pexels.py" download --candidates stock/a.json --id <id> --dest stock --name team
python3 "$SKILL/scripts/footage_bw.py" stock/team.mp4 hf/stock/team_bw.mp4 --t 8
```
  Kueri dalam bahasa Inggris, pendek. Pencarian Pixabay longgar (kata "isolated" tidak menjamin latar polos), jadi selalu cek lembar thumbnail dan coba 2-3 variasi kueri. Pixabay meng-cache hasil 24 jam di `~/.cache/pixabay`. Lihat lembar thumbnail (`.jpg` di samping JSON) sebelum memilih. Kredit otomatis di `stock/credits.txt`; sebutkan sumbernya di deskripsi video. Foto hasil unduhan lalu diproses `collage_cutout.py` (tambahkan `--keep-face` untuk objek tanpa orang agar tidak membuang waktu deteksi wajah). Bila key belum ada, skrip berhenti dengan pesan; beri tahu pengguna cara memasangnya (lihat `references/api-key.md`), jangan meminta key ditempel di chat.
- **Screenshot** (`aset/S..png`): kecilkan ke JPEG ±1800px di `hf/img/`. Bila teks kecil, tampilkan bagian kiri-atas saja (`img` width 160–180%) dan beri `push` pelan.
- **Rekaman layar** (`aset/R..mp4`): **wajib disinkronkan dengan VO**. Cari titik ganti layar (OCR judul jendela per 0,5 detik), cocokkan dengan cue, lalu:
```bash
python3 "$SKILL/scripts/sync_clip.py" aset/R1-01.mp4 hf/stock/r101.mp4 --crop 1150:650:0:0 --size 1012:572 \
  --seg "0-4.5:9.9" --seg "10.5-14:4.7" --seg "14.5-20:3" --seg "4.5-10.5:2.6" --seg "23.5-29.8:4.2"
```

## 4. Komposisi
- Salin `$SKILL/assets/fonts/InterVar.woff2` ke `hf/fonts/`, `vo/vo.wav` ke `hf/vo/`.
- Tulis `src/body.html` berdasarkan `$SKILL/assets/template/example-body.html` (video step 3 menit, 9 adegan, memakai semua komponen). Komponen CSS ada di `assets/template/head.html`; resep per jenis adegan di `references/resep-adegan.md`.
- **Cara cepat (disarankan untuk video standar):** tulis `src/spec.py` (contoh: `assets/template/example-spec.py`, video 4B 8 adegan) lalu `python3 "$SKILL/scripts/scene_gen.py" src/spec.py src/body.html`. Layout otomatis: judul kiri, bingkai rekaman/screenshot kanan, catatan kertas ditempel pada waktu cue. Tulis body.html manual hanya untuk adegan khusus (diagram, karakter + garis, transisi berurutan).
- Klip rekaman yang lebih pendek dari jendelanya membuat bingkai kosong: tambahkan `tpad=stop_mode=clone` (tahan frame akhir) atau sesuaikan durasi.
- Bangun:
```bash
python3 "$SKILL/scripts/build.py" --body src/body.html --timing vo/timing.json --out hf/index.html
cd hf && npx hyperframes check
```
  Target 0 error. Peringatan `nested_structure_needs_subcomposition` dan `content_overlap` angka besar boleh diabaikan bila snapshot terlihat benar.

## 5. Snapshot ✋ dan render
```bash
npx hyperframes snapshot --no-end --at <satu waktu per adegan, + titik transisi>
```
Lihat `snapshots/contact-sheet*.jpg` sendiri dulu (posisi footage, teks tertimpa, tangan menutupi label), perbaiki, lalu tunjukkan ke pengguna. Setelah setuju:
```bash
npx hyperframes render -o ../<Nama>.mp4 -q delivery --quiet
ffmpeg -i ../<Nama>.mp4 -c:v libx264 -crf 26 -vf scale=1280:-2 -c:a aac -b:a 128k ../<Nama>_preview720.mp4
```
File 1080p besar (grain bergerak, ±1,7 MB/detik); kirim versi 720p untuk ditinjau.

## 6. Serahkan
Laporkan: file MP4 + preview, durasi, loudness (`ffmpeg -af loudnorm=print_format=summary`, target −16…−13 LUFS), aset yang dipakai per adegan, hal yang ditebak/disesuaikan, dan yang belum dicek (videonya belum ditonton utuh oleh Claude). Simpan versi lama bila revisi.
