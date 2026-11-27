# Resep adegan (lihat implementasi di assets/template/example-body.html)

| Kebutuhan VO | Resep |
|---|---|
| Angka besar (target, jumlah) | `.big` 280-330px + `count()`; label kertas per item di bawah, `stamp` tiap kata disebut; tangan menunjuk dari kanan di atas sobekan berry/sage |
| Masalah "satu orang / satu titik" | karakter cutout di atas sobekan sage, garis putus-putus ke label kanan (ujung garis tepat di tengah label), balon pertanyaan = kertas berselotip di kiri, muncul tepat saat disebut; lalu garis memudar, karakter 45%, grup mengecil keluar |
| Pernyataan penutup masalah | foto/footage hitam-putih dalam bingkai sobek muncul dengan `wipe`, jeda, judul `slide`, kata kunci diberi blok berry |
| Definisi "A = B + C" | kertas per suku (A gelap, B gading berselotip dengan subjudul kecil, C sage), tanda = dan + sebagai `.big` dengan `pop` |
| Daftar 3-4 poin | kertas kecil abu muda tersusun acak-rapi, `stamp` per poin pada cue |
| Kumpulan item (skill, modul) | map manila `.fold` grid 3x3 berotasi kecil; tangan menunjuk satu map, map itu naik |
| Struktur berlapis | 3 sobekan `torn2` bertumpuk (sage, gading, manila) + label gelap di kanan (sikap/prosedur/fakta) |
| Tur folder (rekaman layar) | bingkai `.shot` + `<video>` dari `sync_clip.py`, label nomor `stamp` saat folder disebut |
| Isi dokumen (screenshot) | `.shot` + `.win` + `img` dengan `push` pelan; poin-poin kertas di sisi lain |
| Contoh hasil | 3 screenshot sebagai foto tempel berjajar + label jenis di bawah |
| Batasan / peringatan | sticky note `.stick` berjajar, yang terpenting berwarna berry; kesimpulan di kertas sage |
| Peta series / langkah berikut | jalur putus-putus `draw` + kertas bernomor; yang aktif berry, yang lewat memudar |

## Menempatkan `<video>` di dalam bingkai
`<video class="clip">` harus top-level (tidak di dalam section ber-`data-start`). Tulis `inset:auto` **sebelum** left/top/width/height, kalau tidak posisinya kembali ke 0,0:
```html
<video id="v1" class="clip" src="stock/x.mp4" muted data-start="36.9" data-duration="24.8" data-track-index="1"
  style="inset:auto;left:774px;top:144px;width:1012px;height:572px;object-fit:cover"></video>
```
Untuk bingkai sobek: video layar penuh + `clip-path:%%CLIP:torn:x,y,w,h%%` (diisi build.py), lalu kertas `.torn` gading di koordinat sama di dalam section.
