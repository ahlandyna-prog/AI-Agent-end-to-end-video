# Standar mutu visual dan kedalaman isi

Angka di bawah diukur langsung dari modul yang sudah lolos review - *Level 1
Digital Forensics* dan *Digital Forensics Level 2* - dan dipakai sebagai target
oleh `scripts/periksa_modul.py`.

| Ukuran | Modul acuan | Batas peringatan |
|---|---|---|
| Kata per slide isi | 72–75 | < 60 |
| Slide yang memakai tata letak bervisual | 87–88% | < 70% |
| Slide dengan ≥3 bentuk grafis | 69–81% | - |
| Verbatim | paragraf 40–80 kata | < 25 atau > 95 kata |

Modul yang gagal review biasanya berada jauh di bawah ini: 50 kata per slide dan
hanya 8% slide bervisual. Hasilnya terbaca sebagai daftar poin di sepertiga atas
slide dengan dua pertiga sisanya kosong.

## Anatomi slide isi

Setiap slide isi punya tiga lapis, dan ketiganya wajib ada:

**1. Judul slide.** Rata tengah, 40 pt, tebal. Istilah asing dimiringkan dengan
`*…*` sehingga terbaca dua warna seperti modul acuan: bagian Indonesia tegak,
istilah asingnya miring.

**2. Verbatim - paragraf, bukan satu kalimat.** Inilah beda terbesar antara
modul yang bagus dan yang dangkal. Verbatim di modul acuan adalah paragraf rata
kiri-kanan 40–80 kata yang:

- menyambung dari slide sebelumnya (*conjunction*), lalu
- menyatakan inti slide ini secara utuh, dengan
- frasa kunci ditebalkan `**…**`.

Pembaca yang hanya membaca verbatim seharusnya sudah menangkap maksud slide.
Blok visual di bawahnya memperjelas, bukan menggantikan.

Contoh dari modul acuan:

> *Digital forensics* memiliki **cakupan yang sangat luas** seiring perkembangan
> teknologi. Berikut adalah **lima ruang lingkup utama** dalam *digital
> forensics* yang perlu dipahami, mulai dari **analisis pada perangkat** komputer
> dan seluler, hingga **investigasi** pada lalu lintas jaringan, infrastruktur
> *cloud*, dan perangkat **IoT**.

**3. Blok visual.** Satu tata letak dari pustaka di bawah, mengisi area
x 2,6–48,2 cm dan y 9,4–25,9 cm. Semuanya digambar sebagai bentuk asli
PowerPoint memakai palet ITDRI, jadi tidak ada tangkapan layar yang ditempel.

## Pustaka tata letak

Pilih berdasarkan **bentuk isinya**, bukan berdasarkan variasi demi variasi.
Tapi hindari juga memakai satu tata letak berturut-turut di tiga slide - modul
jadi monoton.

| Tata letak | Bentuk isi yang cocok | Jumlah item |
|---|---|---|
| `ikon-kartu` | kategori sejajar yang setara, tiap kategori punya penjelasan | 2–5 |
| `nomor-chip` | daftar berurutan yang perlu ditandai nomor besar | 2–5 |
| `daftar-badge` | poin bernomor dengan penjelasan panjang | 2–8 |
| `panel-daftar` | daftar panjang, mis. 10 langkah, dalam panel navy | 4–10 |
| `timeline` | tahapan yang berurutan dalam waktu atau kematangan | 3–5 |
| `proses` | alur proses dengan panah antar tahap | 3–6 |
| `banding` | perbandingan 2–4 hal dengan baris yang setara | 2–4 |
| `blok` | kartu berjudul untuk komponen atau pilar | 2–6 |
| `sorotan` | definisi atau poin kunci yang perlu ditonjolkan besar | 1–3 |
| `teks` | penjelasan naratif yang tidak bisa dipecah jadi item | - |
| `gambar` | foto, ilustrasi, atau grafik data yang tidak bisa digambar ulang | - |

`teks` dan `gambar` tidak dihitung sebagai slide bervisual oleh pemeriksa.
Pakai `teks` seperlunya saja; kalau lebih dari 30% slide memakai `teks`,
biasanya isinya belum dipecah dengan benar.

**Tiap item wajib punya `teks` penjelasan** (10–25 kata), kecuali pada `proses`
dan `blok` yang boleh berisi label saja. Item tanpa penjelasan adalah penyebab
paling sering slide terlihat kosong.

## Ikon

`assets/ikon/` berisi ikon garis putih transparan yang dipasang di dalam
lingkaran berwarna. Daftar lengkapnya:

```bash
python3 scripts/bangun_modul.py --tata-letak
```

Ikon bersifat opsional - tanpa ikon, lingkarannya diisi nomor. Ikon dipanen dari
modul Digital Forensics yang sudah beredar, jadi gayanya konsisten dengan modul
acuan; kalau modul akan diedarkan ke luar organisasi, ada baiknya lisensinya
dipastikan dulu ke pembuat modul aslinya.

Ikon yang tersedia condong ke ranah keamanan siber dan pengelolaan data. Untuk
materi di luar ranah itu, **lebih baik tidak memakai ikon sama sekali** daripada
memaksakan ikon yang maknanya tidak nyambung - lingkaran bernomor selalu aman.

## Palet dan tipografi

Sudah terpasang di template, tidak perlu diubah:

| | Kode | Dipakai untuk |
|---|---|---|
| Navy | `#1F2851` | panel utama, judul, blok ganjil |
| Teal | `#2696A3` | aksen, blok genap, chip aktif |
| Abu | `#888B8C` | elemen non-aktif, panah |
| Abu muda | `#E7E6E6` | latar panel sekunder |

Font Calibri. Judul slide 40 pt, verbatim 20–24 pt, teks blok 12–20 pt
(dihitung otomatis agar muat). Ukuran huruf tidak perlu ditentukan manual -
`scripts/tata_letak.py` menghitungnya dari lebar kotak dan panjang teks.

## Yang membuat slide terlihat kosong

Empat penyebab, semuanya bisa dicegah saat menulis JSON:

1. **Verbatim satu kalimat.** Perbaikannya menulis paragraf, bukan menambah
   hiasan.
2. **Item tanpa penjelasan.** Label sendirian menyisakan ruang kosong besar di
   bawahnya.
3. **Terlalu banyak layout `teks`.** Isi yang sebenarnya berupa daftar
   dibiarkan jadi paragraf.
4. **Item terlalu sedikit.** Dua kartu di area selebar 45 cm akan terlihat
   melompong; kalau memang hanya dua hal, pakai `sorotan` yang memang didesain
   untuk blok besar.
