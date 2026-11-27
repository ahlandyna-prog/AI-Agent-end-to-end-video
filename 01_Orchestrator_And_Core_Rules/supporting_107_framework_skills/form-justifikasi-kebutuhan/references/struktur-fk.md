# Form Kebutuhan (FK) — struktur & cara mengisi

Dasar: Lampiran VIII Peraturan Direktur Keuangan dan Manajemen Risiko
PT Telkom Indonesia Tbk No. PR.324.00/r.00/HK240/COP-K0E00000/2025,
4 Agustus 2025, perihal Pedoman Pelaksanaan Pengadaan.

Judul di dokumen: **KEBUTUHAN BARANG/JASA (Pembelian Langsung)**.

Ada dua template FK: `template-fk.docx` (tabel 7 kolom, dipakai untuk sebagian
besar kebutuhan) dan `template-fk-sppd.docx` (tabel 8 kolom, untuk SPPD dan
penyelenggaraan pelatihan). Isi file ini berlaku untuk keduanya kecuali bagian
tabel; perbedaan tabelnya dijelaskan di `references/placeholder.md`.
Dipakai untuk kebutuhan **sampai dengan Rp100.000.000**.

FK bukan dokumen argumentatif. Isinya padat, satu halaman, dan seluruh
pembenaran diringkas dalam satu paragraf pendek di field *Dasar Penggunaan*.
Kalau tergoda menulis panjang di FK, itu tanda kebutuhannya sebenarnya perlu JK
— cek lagi nilainya.

---

## Blok identitas

Urutan field pada format baru (Lampiran VIII):

| Field | Isi |
|---|---|
| Unit Kerja | School of Go-To-Market |
| Nomor Akun | satu baris utuh: `T752E25/51505001/<code activity>` — FK tidak memisahkan ketiganya seperti JK, jadi rangkai sendiri stringnya |
| Nama Kegiatan | nama kegiatan, sama dengan judul tabel Data Kebutuhan |
| Total Nilai Anggaran | `Rp18.000.000,- (Delapan Belas Juta Rupiah)` — pakai `scripts/terbilang.py` |
| Saat Penggunaan | mis. `Triwulan 2 2026` |
| Dasar Penggunaan | paragraf pendek, lihat kalimat baku di `data-tetap.md` |

Contoh *Dasar Penggunaan* dari dokumen yang disetujui:

> Untuk memenuhi tugas dan peran SoGTM sebagai salah satu penanggung jawab
> terhadap tercapainya proses learning di Telkom, maka kami membutuhkan support
> untuk kegiatan Pembuatan Video Learning Data Management & Analytic di SoGTM.

Satu kalimat, menyebut nama kegiatan, ditutup "di SoGTM". Tidak perlu lebih.

## Data Kebutuhan

Judul tabel = nama kegiatan. Kolom pada format baru:

`No | Nama Barang/Jasa | Satuan | Frekuensi | Kuantitas | Harga Satuan | Total Harga`

lalu baris **Total** di paling bawah.

Catatan pengisian:

- **Frekuensi** adalah berapa kali kebutuhan itu terjadi (mis. konsumsi untuk
  kegiatan 3 hari → frekuensi 3); **Kuantitas** adalah jumlah per kejadian
  (15 porsi). Total Harga = Frekuensi × Kuantitas × Harga Satuan.

> **Ini berlaku untuk tabel 7 kolom saja.** Varian SPPD (`template-fk-sppd.docx`,
> 8 kolom) punya dua kolom satuan, dan di sana `Freq` justru menampung dimensi
> durasi — "8 peserta × 3 hari" — sementara "berapa kali"-nya diwakili
> `satuan_freq: event`. Jangan memindahkan aturan di bawah ini ke varian itu
> mentah-mentah; dokumentasinya ada di `references/placeholder.md`.

- Untuk pengadaan paket yang dibeli sekali, Frekuensi = 1 dan Kuantitas =
  jumlah paket. Jadi 2 paket ditulis Frekuensi 1, Kuantitas 2 — bukan Frekuensi
  2, Kuantitas 1. Frekuensi menjawab "berapa kali", bukan "berapa banyak".
- Paket dengan isi yang berbeda-beda ditulis sebagai baris terpisah, bukan
  digabung jadi satu baris berkuantitas banyak, supaya isinya tetap terlihat.
- Isi paket dijelaskan dalam kurung menyambung nama barang/jasa, bukan di kolom
  terpisah: `Pembuatan Video Learning Data Management & Analytic (1 Paket
  terdiri dari 36 Video Learning)`. Di dokumen tercetak Word akan melipatnya
  sendiri ke baris berikutnya karena selnya sempit.
- Angka pada FK format baru ditulis dengan pemisah **koma** (`18,000,000`),
  berbeda dari template lama yang memakai titik. Ikuti template yang dipakai
  dan konsisten dalam satu dokumen.
- Baris Total harus sama dengan Total Nilai Anggaran di blok identitas.

## Kota, tanggal, dan blok tanda tangan

Baris kota+tanggal di atas blok tanda tangan: `Bandung, 2 Juni 2026`.

Tiga blok, tata letaknya: dua berdampingan di atas, satu di tengah bawah.

| Posisi | Peran | Jabatan pada dokumen |
|---|---|---|
| kiri atas | Diajukan oleh | OFFICER 1 LEARNING DEVELOPMENT PRODUCT & SERVICE |
| kanan atas | Diproses oleh | MANAGER LEARNING DEVELOPMENT PRODUCT & SERVICE |
| tengah bawah | Disetujui oleh | SM SCHOOL OF GO-TO-MARKET (GTM) |

Tiap blok berisi jabatan (kapital), baris `Nama/NIK`, lalu `Tanda tangan :` dan
garis. Nama default ada di `data-tetap.md`.

Template bawaannya sendiri tidak seragam, dan itu memang begitu di dokumen
aslinya: dua blok atas menulis `Nama/NIK: NAMA / NIK.930224` (memakai titik) di
bawah judul berakhiran titik dua, sedangkan blok bawah menulis
`Nama/NIK     : NAMA / NIK: 720284` (memakai titik dua) di bawah judul
`Disetujui oleh` tanpa titik dua. Karena bagian itu teks statis template, bukan
placeholder, dokumen hasil mewarisinya apa adanya dan `--list-placeholders`
tidak akan menandainya. Kalau memang mau diseragamkan, perbaikannya di file
template, bukan di data JSON — dan sebaiknya dikonfirmasi dulu, karena bentuk
inilah yang selama ini ditandatangani.

Pada template lama (Lampiran – 6) urutannya berbeda: **Diajukan oleh** dan
**Diproses oleh** di kolom kiri (atas–bawah), **Disetujui oleh** di kolom kanan,
dan tiap blok mencantumkan baris `Jabatan :` terpisah. Kalau template yang
dipakai masih yang lama, ikuti tata letak itu — tapi beri tahu pengguna bahwa
dasar peraturannya sudah diganti PR.324.00/2025.

## Perbedaan cepat FK lama vs FK baru

| | Lampiran – 6 (PR.301.08/2023) | Lampiran VIII (PR.324.00/2025) |
|---|---|---|
| Field pembenaran | tidak ada; narasi ditaruh di bawah judul "Data Kebutuhan" | ada, field **Dasar Penggunaan** |
| Kolom tabel | No, Uraian, Satuan, Qt, Harga Satuan, Total | No, Nama Barang/Jasa, Satuan, **Frekuensi**, Kuantitas, Harga Satuan, Total Harga |
| Baris Terbilang di tabel | ada pada sebagian dokumen | tidak ada |
| Blok tanda tangan | 2 kolom, ada baris Jabatan | 2 atas + 1 bawah, jabatan jadi judul blok |
