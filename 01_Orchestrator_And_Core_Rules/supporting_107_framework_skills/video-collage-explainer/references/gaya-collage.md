# Gaya collage (disetujui pengguna, Okt 2026)

Acuan: video TikTok collage animation (latar biru elektrik, potongan foto vintage, tangan menunjuk, tempelan hijau limau), diterjemahkan ke palet pengguna. Tone: profesional, crisp, sederhana. Bukan gaya HPL putih-teal.

## Palet (dari `palet-default.md`, Soft Summer). Hanya warna ini.
| Peran | Warna |
|---|---|
| Latar | slate blue `#4A5E78` + grain overlay + vinyet tipis |
| Kertas, pinggiran stiker, teks di latar | gading `#EFE9DD` (jangan putih murni) |
| Kertas sekunder | abu muda `#D9D8D3`, manila `#C9BFA9` (map) |
| Teks di kertas | off-black `#1F2124`; label kecil gunmetal `#5A5E62` |
| Tempelan sobek / blok | sage `#8A9A85` |
| Aksen (SATU per adegan) | berry kusam `#8E4A62` |
| Kartu gelap | off-black `#1F2124` dengan teks gading |
Hindari oranye, mustard, kuning, putih murni, neon.

## Teks
- Font **Inter** untuk semua teks (variabel, `assets/fonts/InterVar.woff2`). Judul besar 800-850, letter-spacing −.05em, line-height ≥1.0 bila ada blok warna di belakang kata.
- **Subtitle:** Inter 28px weight 500, kotak persegi (tanpa radius) off-black, teks gading, padding `15px 24px 11px` (teks turun ke tengah). Posisi bawah 56px.
- **Tanpa judul slide/kicker di pojok kiri atas** (diminta dihapus).
- Bahasa Indonesia, tanpa em-dash.

## Bahasa visual
- **Potongan foto** hitam-putih kontras + grain, pinggiran stiker gading 9px. Orang = **tanpa wajah** (blur).
- **Kertas (.p)** miring −3°..3°, bayangan keras `5px 7px 0`, selotip (`.tape`) di atas.
- **Sobekan warna** (`.torn`, `.torn2`) di belakang karakter/tangan sebagai panggung.
- **Bingkai foto/screenshot** (`.shot`, `.photo`) kertas gading + selotip; footage di dalam bingkai sobek.
- **Garis putus-putus** gading (stroke-dasharray `2 10`, round) untuk hubungan/alur.
- **Tangan menunjuk** menggerakkan perhatian ke elemen yang sedang disebut VO.

## Gerak
- Masuk: `stamp` (ditempel, overshoot + rotasi), `slide` (judul/cutout), `pop` (sobekan/bingkai), `wipe` (tirai), `draw` (garis).
- Keluar: `out` cepat 0,3 detik sebelum adegan baru.
- `boilAll`: semua `.boil` bergetar ±1,5px pada 7,5 fps + grain bergeser. Ini yang membuat terasa "dianimasikan tangan".
- Transisi besar: berurutan, jangan bersamaan. Elemen lama keluar → latar/foto baru masuk → jeda ±0,4 detik → teks. (Masukan pengguna: perpindahan simultan terasa "nyangkut".)
- Tidak ada bumper.
