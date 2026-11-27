# Norma biaya learning — cara memakainya

Sumber: **Petunjuk Pelaksanaan Tata Kelola Pembiayaan Learning Berbasis Norma
Biaya versi 3.0**, Telkom Corporate University Center, ditetapkan di Bandung
14 Maret 2025 oleh SGM TCUC. Tabelnya tersimpan di `assets/norma-biaya.json`.

Juklak ini mengatur **penyelenggaraan learning event** — konsumsi, akomodasi,
training kit, perlengkapan kelas. Ia **tidak** mengatur perjalanan dinas, honor
expert, maupun produksi konten; semuanya pedoman terpisah yang belum ada di
skill ini.

---

## Empat hal yang mudah salah

**1. Ini rentang, bukan tarif.** Setiap komponen punya min dan max. Angka yang
dipakai dipilih di dalam rentang itu "disesuaikan dengan jumlah peserta dan band
posisi peserta" (Pasal 6 ayat 4). Jangan otomatis memakai max — Pasal 11 ayat 4
menegaskan hasil perhitungan adalah **batas maksimal**, bukan angka yang harus
dipakai, dan Pasal 6 ayat 6 memerintahkan memakai harga sebenarnya bila
realisasinya lebih rendah.

**2. Rentangnya berbeda menurut band peserta.** Bukan menurut jenis kegiatan.

| Kelompok | Peserta |
|---|---|
| **R1** | Parent band posisi VI–III; Subsidiaries non-manajerial |
| **R2** | Parent band posisi II & I; Subsidiaries manajerial |
| **L1** | Leadership, band VI–III → maksimal **80% dari R2** (di luar PD & Honor) |
| **L2** | Leadership, band II & I → maksimal **120% dari R2** (di luar PD & Honor) |

Jadi menentukan harga konsumsi butuh satu informasi yang tidak pernah disebut
pengguna sendiri: **band posisi pesertanya**. Tanyakan.

Sebagian komponen juga membedakan Parent dan Subsidiaries/Afiliasi pada batas
bawahnya — Subsidiaries sekitar separuh Parent.

**3. Indeks lokasi hanya untuk akomodasi dan konsumsi.** Semarang = 100% jadi
acuan; Bandung 128%, Jakarta 151%, Sumatera 131%, Surabaya/Bali/Nusa Tenggara
145%, Kalimantan 125%, Sulawesi/Maluku/Papua 149%.

Jangan mengalikan training kit, goody bag, perlengkapan kelas, atau dokumentasi
dengan indeks — Pasal 11 ayat 1 membatasinya pada paket akomodasi dan konsumsi.
Dan pengalian ini tidak wajib: kalau tarif dasar sudah cukup, tidak perlu
dikalikan (Pasal 11 ayat 3a).

**4. Perjalanan dinas dan honor tidak ada di sini.** Tarif transport, biaya
harian, dan taksi yang muncul di FK/JK SPPD berasal dari *Aturan Perjalanan
Dinas* — dokumen tersendiri yang belum dimasukkan ke skill ini. Jadi untuk
preset `pelatihan-sppd-fk`, angkanya **tetap memakai penanda**
`[harga — lihat Aturan Perjalanan Dinas]`, bukan ditebak dari juklak ini.

## Cara menghitung, dan kewajiban menunjukkannya

```
tarif = pilih dalam rentang [min, max] kelompok program
        × indeks lokasi (hanya akomodasi & konsumsi)
```

Selalu **tampilkan perhitungannya** ke pengguna sebelum dokumen dibuat, bukan
hanya hasilnya:

> Konsumsi peserta, R2, Bandung: Rp150.000–180.000 × 128% = Rp192.000–230.400
> per orang per hari. Saya pakai Rp230.400 (batas atas). Setuju, atau ada angka
> riil dari vendor yang lebih rendah?

Alasannya: pemilihan angka di dalam rentang adalah keputusan yang berkonsekuensi
anggaran, dan band peserta serta lokasi sering tidak disebut di permintaan awal.
Menampilkan hitungannya membuat salah asumsi ketahuan sebelum dokumen beredar,
bukan sesudah.

### Memilih angka di dalam rentang

Urutannya:

1. **Ada harga riil** dari vendor atau katering → pakai itu. Pasal 6 ayat 6
   mewajibkan memakai yang lebih rendah bila realisasinya di bawah tabel.
2. **Pengguna menyebut angka** → pakai, sambil menyebutkan posisinya terhadap
   rentang norma.
3. **Tidak ada keduanya** → pakai **batas atas** sebagai plafon anggaran, tandai
   terbuka bahwa itu plafon, dan sebutkan juga nilai dokumen bila memakai batas
   bawah supaya pengguna bisa memilih.

Jalur 3 tidak bertentangan dengan Pasal 11 ayat 4. Pasal itu melarang
memperlakukan hasil perhitungan sebagai tarif yang pasti; FK/JK sendiri adalah
dokumen *pengajuan* anggaran, sehingga plafon memang bentuk yang wajar — selama
disebut sebagai plafon, bukan sebagai harga.

## Uji silang dengan dokumen yang sudah ditandatangani

Dua dokumen dicocokkan terhadap tabel ini. Hasilnya tidak seragam, dan ini perlu
diketahui sebelum menganggap norma bisa dipakai otomatis.

**JK SAM Development (Jakarta, Feb 2026) — cocok.**
Konsumsi peserta Rp273.600/orang/hari. Norma R2 max Rp180.000 × 152% =
Rp273.600. Persis, memakai indeks 152% (tabel menulis 151% untuk Jakarta).
Artinya metode "R2 × indeks lokasi" memang yang dipakai di lapangan.

Tapi konsumsi pemateri di dokumen yang sama Rp456.000/orang/hari, sementara
norma fasilitator R2 max Rp200.000 × 151% = Rp302.000. Selisihnya besar dan
belum ada penjelasannya.

**FK Pengembangan Materi B2B ICTCo (Bandung, Sep 2026) — melampaui.**
Snack pagi 75.000 + makan siang 150.000 + snack sore 75.000 =
**Rp300.000/orang/hari**. Norma konsumsi (makan 1x, snack 2x) R2 max
Rp180.000 × 128% = **Rp230.400**. Lebih tinggi sekitar 30%, dan itu sudah
memakai kelompok termahal (R2) serta indeks penuh.

Ada beberapa kemungkinan yang semuanya masuk akal dan tidak bisa dibedakan dari
dokumennya saja: kegiatan itu memakai *adjustment* Pasal 9 ayat 4 untuk event
yang tidak tertampung paket biaya; atau tergolong peminjaman fasilitas (Pasal 4
ayat 2) yang memang di luar skema ini; atau memang melampaui norma.

Komponen lain pada FK yang sama juga di atas norma: goody bag Rp200.000 adalah
batas atas **R2**, sementara untuk peserta R1 plafonnya Rp150.000. Jadi dokumen
itu melampaui di dua komponen, bukan satu.

### Satu keraguan yang belum terjawab

Juklak ini mengatur **penyelenggaraan learning event**. Bangmat adalah sesi kerja
penyusunan materi — pesertanya penyusun, bukan pembelajar. Belum jelas apakah
`peserta.konsumsi` memang pasal yang tepat untuknya, atau justru kasus "event
yang karakteristiknya tidak tertampung paket biaya" (Pasal 9 ayat 4) yang boleh
di-*adjustment*.

Kalau Pasal 9(4) yang berlaku, itu sekaligus menjelaskan kenapa FK bangmat yang
sudah ditandatangani konsisten di atas norma peserta — dan berarti angka hasil
perhitungan norma bisa justru di bawah kebutuhan riil katering. Hitung dari
norma sebagai dasar, tapi sampaikan keraguan ini; jangan diam-diam menganggapnya
sudah selesai.

**Karena itu jangan memakai angka dokumen lama sebagai pembanding yang sah.**
Hitung dari norma, tunjukkan hitungannya, dan kalau pengguna menyebut angka yang
lebih tinggi, sampaikan sekali bahwa angka itu di atas norma dan tanyakan dasar
penyimpangannya — jangan menolak, dan jangan pula diam saja.
