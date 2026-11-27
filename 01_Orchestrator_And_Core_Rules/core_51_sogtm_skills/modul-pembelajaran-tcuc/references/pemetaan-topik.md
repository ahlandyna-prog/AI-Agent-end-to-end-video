# Menentukan judul dan memetakan topik

Bagian ini adalah pekerjaan yang paling menentukan mutu modul, dan satu-satunya
bagian yang **wajib dikonfirmasi ke pengguna sebelum konversi dijalankan**.
Membangun 25 slide dari peta topik yang salah jauh lebih mahal daripada bertanya
sekali.

## 1. Baca dulu semuanya, jangan langsung memotong

Ekstrak seluruh materi referensi lebih dulu:

```bash
python3 scripts/baca_referensi.py bahan1.pptx bahan2.docx bahan3.pdf
```

Untuk gambar, screenshot, foto papan tulis, atau PDF hasil pindai - buka
file-nya langsung dengan tool Read supaya isinya benar-benar dilihat, bukan
ditebak dari nama file. Gambar yang tertanam di dalam dokumen bisa dikeluarkan:

```bash
python3 scripts/baca_referensi.py --gambar bahan.pptx --keluar /tmp/gambar
```

Kalau ada bagian materi yang tidak terbaca (gambar buram, tabel rusak, halaman
hilang), katakan apa adanya. Jangan mengisi celahnya dengan pengetahuan umum
lalu menyajikannya seolah berasal dari materi pengguna.

## 2. Tentukan judul modul

Judul diturunkan dari **kompetensi yang hendak dicapai**, bukan dari nama file
atau judul deck sumber. Aturannya:

- mencerminkan kompetensi, tegas, lugas, selaras isi
- generik - tidak menyebut unit, divisi, atau angkatan peserta tertentu
- kalau modul berseri, boleh diberi nomor urutan

Sajikan 2–3 alternatif judul ke pengguna, dengan alasan singkat tiap pilihan.
Pengguna yang memutuskan.

## 3. Petakan kandidat topik

Kelompokkan materi jadi kandidat topik berdasarkan **kesamaan tujuan belajar**,
bukan urutan halaman sumber. Materi referensi biasanya tersusun untuk
dipresentasikan, bukan untuk dipelajari mandiri - urutannya sering perlu diubah.

Untuk tiap kandidat topik catat: judul, satu kalimat ringkasan, dan perkiraan
jumlah slide.

## 4. Terapkan batas 3 topik per modul

Batas ini mutlak. Kalau kandidat topik lebih dari 3, ada dua jalan, dan
**pengguna yang memilih**:

**Pecah jadi beberapa modul.** Dipakai kalau tiap kelompok topik punya tujuan
belajar sendiri yang berdiri sendiri. Tiap modul hasil pecahan butuh judul dan
ELO sendiri, dan harus tetap bisa dipahami tanpa modul lainnya.

**Gabungkan topik kecil.** Dipakai kalau beberapa kandidat sebenarnya aspek dari
satu ide yang sama, dan digabung tidak membuat topiknya jadi dua ELO.

Sajikan pilihannya konkret, misalnya:

> 7 kandidat topik. Dua opsi:
> - **A - 3 modul:** Modul 1 (topik 1–3), Modul 2 (topik 4–6), Modul 3 (topik 7,
>   digabung dengan pendalaman topik 6)
> - **B - 2 modul:** gabungkan topik 2+3 dan 5+6, jadi Modul 1 (3 topik),
>   Modul 2 (2 topik)
>
> A menjaga tiap topik utuh tapi Modul 3 jadi tipis. B lebih seimbang tapi
> topik 2 dan 3 harus dipaksa satu tujuan belajar.

Jangan memilih sendiri lalu memberi tahu setelahnya.

## 5. Rumuskan ELO, lalu uji ulang peta topiknya

Satu modul = satu ELO. Tulis ELO dari kompetensi dan levelnya (lihat tabel kata
kerja di `aturan-modul.md`), lalu uji:

- Apakah **setiap** topik menjawab ELO ini? Topik yang tidak menjawab ELO harus
  dikeluarkan atau ELO-nya yang salah.
- Apakah ELO-nya tetap satu tujuan? Kalau ELO-nya berbunyi "mampu menjelaskan X
  **dan** mendesain Y", itu dua modul.

Untuk modul level Fundamental, topik pertama biasanya perlu jadi *bridging*:
pengertian konsep dan urgensinya, sebelum masuk inti.

## 6. Ajukan untuk konfirmasi

Yang disodorkan ke pengguna, dalam satu kali tampil:

- judul modul (beserta alternatifnya)
- level kompetensi dan ELO
- daftar topik final beserta ringkasan satu kalimat
- kalau materi dipecah: pembagian modulnya
- perkiraan jumlah slide dan durasi waktu ajar
- daftar hal yang belum bisa ditentukan dari materi (metadata, sumber, angka)

Baru setelah pengguna setuju, susun JSON dan jalankan
`scripts/bangun_modul.py`.

Kalau memang tidak ada kesempatan bertanya - dijalankan terjadwal, atau pengguna
sudah pergi - pilih opsi yang paling menjaga keutuhan tiap topik, tulis dengan
jelas di ringkasan akhir bahwa pembagian itu asumsi, dan sebutkan opsi lain yang
tersedia.
