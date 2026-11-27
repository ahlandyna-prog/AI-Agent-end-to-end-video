# Preset kebutuhan — mengenali jenis dan isinya

Tanpa preset, setiap FK/JK harus diisi dari nol walaupun jenis kegiatannya itu-itu
juga. Preset menyimpan **komposisi item baku** tiap jenis kebutuhan, beserta rumus
kuantitasnya, sehingga pengguna cukup menyebut jenis kegiatan plus beberapa angka
— jumlah hari, jumlah peserta, jumlah video — dan sisanya sudah diketahui.

Katalognya ada di `assets/preset-kebutuhan.json`. File ini menjelaskan cara
memakainya dan, yang lebih penting, batasnya.

---

## Alur pemakaian

1. **Kenali jenisnya** dari kata kunci di `pemicu`. "Bikin FK untuk bangmat" →
   preset `konsumsi-event`. "JK video HPL" → `video-learning-jk`.
2. **Sebutkan tebakanmu ke pengguna sebelum mengisi.** Satu baris cukup:
   *"Saya pakai preset konsumsi event — snack pagi, makan siang, snack sore,
   plus goodie bag. Benar?"* Preset yang salah pilih menghasilkan dokumen yang
   rapi tapi isinya bukan yang diminta, dan itu lebih sulit dilihat daripada
   dokumen yang jelas-jelas kosong.
3. **Tanyakan parameternya sekaligus**, sesuai daftar `parameter`.
4. **Isi harganya** — lihat bagian berikut, ini yang paling perlu kehati-hatian.
5. Lanjutkan ke alur biasa di `SKILL.md`: hitung, isi template, verifikasi.

Kalau tidak ada preset yang cocok, kerjakan seperti biasa dari `struktur-fk.md` /
`struktur-jk.md`. Preset itu pintasan, bukan satu-satunya jalan — memaksakan
preset yang hampir cocok lebih berbahaya daripada mengisi manual.

## Soal harga

Setiap item punya `harga_satuan: null`, dan diisi lewat salah satu dari tiga
jalur — periksa berurutan:

**1. Pengguna menyebut angkanya.** Pakai angka itu. Kalau angkanya di atas norma,
sampaikan sekali bahwa itu melampaui dan tanyakan dasarnya; jangan menolak dan
jangan diam saja.

**2. Item punya field `norma`.** Hitung dari `assets/norma-biaya.json` sesuai
`references/norma-biaya.md` — pilih angka dalam rentang kelompok program
(R1/R2/L1/L2 menurut band posisi peserta), kalikan indeks lokasi khusus untuk
akomodasi dan konsumsi. **Tampilkan hitungannya**, bukan hanya hasilnya:

> Konsumsi peserta, R2, Bandung: Rp150.000–180.000 × 128% = Rp192.000–230.400
> per orang per hari. Saya pakai batas atasnya. Setuju?

Dua informasi yang dibutuhkan norma hampir tidak pernah disebut di permintaan
awal: **band posisi peserta** dan **lokasi kegiatan**. Tanyakan keduanya.

**3. Item bertanda `norma: "pedoman_terpisah"`** — perjalanan dinas dan honor
expert diatur dokumen lain yang belum ada di skill ini. Pakai penanda baku, dan
jangan menebaknya dari dokumen lama.

### Penanda saat harga belum bisa ditentukan

| Tempat | Isi |
|---|---|
| Kolom Harga Satuan | `[harga — lihat norma biaya]`, atau `[harga — lihat Aturan Perjalanan Dinas]` untuk komponen SPPD |
| Kolom Total Harga tiap baris | dikosongkan |
| Baris Total tabel (`total_angka`) | `[belum dapat dihitung]` |
| Total Nilai Anggaran / Estimasi Jumlah Anggaran | `[Total Nilai Anggaran — belum dapat dihitung, lengkapi harga satuan dari norma biaya]` |

Jangan mengosongkan sel begitu saja: dokumen jadi terlihat lupa diisi, bukan
sengaja ditahan. Dan jangan menjalankan `terbilang.py` — tidak ada angka untuk
dieja.

### Kenapa `harga_terakhir` tidak boleh dipakai langsung

`harga_terakhir` adalah rekaman angka dari satu dokumen tertentu, bukan tarif
berlaku. Uji silang terhadap norma menunjukkan angka-angka itu tidak selalu
patuh: konsumsi pada FK B2B ICTCo (Rp300.000/orang/hari di Bandung) melampaui
batas norma tertinggi (Rp230.400) sekitar 30%. Rinciannya di
`references/norma-biaya.md`.

Boleh menyebutnya sebagai bahan konfirmasi — *"terakhir dipakai Rp150.000 per
porsi, tapi norma untuk R2 Bandung maksimal Rp230.400 untuk makan + 2 snack
sehari"* — tapi jangan memakainya diam-diam sebagai angka final. Dokumen ini
ditandatangani di bawah sumpah jabatan.

### Menentukan FK atau JK saat harga belum ada

Batas Rp100 juta butuh nilai total, dan nilai total butuh harga — jadi aturan
pokok skill ini seolah buntu. Jalan keluarnya: **field `dokumen` pada preset
adalah penentu jalur yang sah.** Preset dibuat dari dokumen nyata yang jalurnya
sudah terbukti, jadi `konsumsi-event` memang FK dan `video-learning-jk` memang JK.

Pakai `dokumen` sebagai keputusan, lalu periksa kewajarannya dengan
`harga_terakhir` dan `contoh_nyata` — *"FK TOGAF 5 peserta 4,5 hari bernilai
Rp14,75 juta; permintaan ini 8 peserta 3 hari, jadi masih jauh di bawah batas"*.
Kalau perkiraan kasar itu justru melewati batas, sampaikan ke pengguna bahwa
jalurnya mungkin berpindah dan minta kepastian harga lebih dulu.

## Penandatangan

`penandatangan` di katalog berisi dua profil unit:

- **learning-devt** — dokumen konten pembelajaran (video, modul, bangmat)
- **planning-support** — dokumen pelatihan, SPPD, program pengembangan

Tiap preset menunjuk salah satunya lewat field `unit`. Pakai itu sebagai
default, sebutkan di ringkasan siapa yang dipakai, dan ganti kalau pengguna
menyebut nama lain.

Dua hal yang perlu diperhatikan:

- Jabatan pada JK ditulis lebih singkat daripada pada FK (`OFF 1 LEARNING DEVT
  PRODUCT & SERVICE` vs `OFFICER 1 LEARNING DEVELOPMENT PRODUCT & SERVICE`).
  Field `jk_jabatan_singkat` menyimpan versi JK-nya.
- Posisi SM pernah dijabat PGS (Akas Triono Hadi) dan Manager Planning & Support
  pernah PGS (Kartika) maupun definitif (Denny). Kalau dokumennya untuk unit
  Planning & Support, konfirmasi siapa yang menjabat saat ini — ini berubah dan
  skill tidak punya cara mengetahuinya sendiri.

## Menambah preset baru

Satu preset layak dibuat kalau jenis kegiatan itu **berulang** dan komposisi
itemnya **stabil**. Kalau baru sekali terjadi, biarkan manual.

Bahan minimumnya: satu dokumen FK/JK yang sudah ditandatangani untuk jenis itu.
Dari situ diambil daftar item, satuan, apa yang menjadi pengali (hari? peserta?
batch?), pola kalimat Dasar Penggunaan atau Latar Belakang, dan unit
penandatangannya. Isi `harga_satuan` tetap `null`, dan catat `harga_terakhir`
berikut `sumber` persis seperti preset yang sudah ada — supaya siapa pun yang
membacanya nanti tahu angka itu datang dari mana dan sejak kapan.
