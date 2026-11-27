# Skill: Form Kebutuhan & Justifikasi Kebutuhan (Telkom)

Membuat dokumen **FK** (Form Kebutuhan, Lampiran VIII) dan **JK** (Justifikasi
Kebutuhan, Lampiran III) pengadaan barang/jasa sesuai PR.324.00/r.00/HK240/
COP-K0E00000/2025, dalam format `.docx` yang formatnya persis mengikuti template
resmi — kop Telkom, blok tanda tangan, tautan aset, dan gambar contoh ikut utuh.
Template JK juga membawa footer "Halaman x dari y"; FK footernya hanya pita
grafis Telkom tanpa nomor halaman, sebagaimana dokumen aslinya.

Pemilihan jenis dokumen otomatis mengikuti nilainya: **≤ Rp100 juta → FK**,
**> Rp100 juta → JK**.

Skill juga mengenali jenis kegiatan yang berulang lewat katalog preset — sebut
"FK untuk bangmat" atau "JK video HPL" dan komposisi itemnya sudah diketahui,
tinggal mengisi jumlah hari, peserta, atau judul video. Harga dihitung dari norma biaya
learning resmi (Juklak v3.0, Maret 2025) — bukan disalin dari dokumen lama —
dengan memperhitungkan band posisi peserta dan indeks lokasi, dan hitungannya
selalu ditampilkan untuk dikonfirmasi.

---

## Isi paket

```
form-justifikasi-kebutuhan/
├── SKILL.md                     instruksi utama (dibaca agent)
├── README.md                    file ini
├── assets/
│   ├── template-fk.docx         Lampiran VIII, tabel 7 kolom
│   ├── template-fk-sppd.docx    Lampiran VIII, tabel 8 kolom (SPPD/pelatihan)
│   ├── template-jk.docx         Lampiran III
│   ├── preset-kebutuhan.json    komposisi item baku per jenis kegiatan
│   ├── norma-biaya.json         tabel norma biaya learning v3.0 (2025)
│   ├── contoh-data-fk.json      contoh data siap jalan
│   ├── contoh-data-fk-sppd.json
│   └── contoh-data-jk.json
├── references/
│   ├── preset.md                cara kerja preset & aturan harga
│   ├── norma-biaya.md           cara membaca & memakai norma biaya
│   ├── struktur-fk.md           cara mengisi tiap bagian FK
│   ├── struktur-jk.md           cara mengisi bagian I–XI JK
│   ├── data-tetap.md            kode anggaran, penandatangan, kalimat baku
│   └── placeholder.md           daftar isian & bentuk data JSON
└── scripts/
    ├── docx_util.py             pembaca/penulis .docx (pustaka bawaan saja)
    ├── isi_template.py          mengisi template dari data JSON
    ├── atur_kolom.py            menambah/mengurangi kolom tabel
    └── terbilang.py             angka → terbilang bahasa Indonesia
```

## Kebutuhan sistem

**Python 3.8 atau lebih baru. Itu saja.**

Tidak ada paket yang perlu dipasang — tidak `python-docx`, tidak apa pun.
Seluruh pengolahan `.docx` memakai `zipfile` dan `xml.etree.ElementTree` yang
sudah termasuk dalam Python. Ini disengaja: standar Agent Skills tidak
menyediakan cara mendeklarasikan paket Python, dan banyak lingkungan agent tidak
punya akses internet untuk memasangnya sendiri.

Uji cepat apakah lingkungannya sanggup:

```bash
python3 scripts/terbilang.py 262500000
# Rp262.500.000,- (Dua Ratus Enam Puluh Dua Juta Lima Ratus Ribu Rupiah)

python3 scripts/isi_template.py assets/template-jk.docx --list-placeholders
# menampilkan daftar isian
```

Kalau keduanya jalan, seluruh skill bisa dipakai di lingkungan itu.

---

## Pemasangan

Format `SKILL.md` mengikuti standar terbuka Agent Skills, jadi paket ini bisa
dipasang di beberapa agent. Cara pemasangannya yang berbeda-beda, bukan isinya.

### Claude (Cowork / aplikasi desktop)

Kirim file `form-justifikasi-kebutuhan.skill` ke percakapan, lalu klik tombol
**Save skill** pada kartu file. Setelah tersimpan, skill aktif otomatis setiap
kali Anda menyebut justifikasi kebutuhan, juskeb, form kebutuhan, atau minta
dibuatkan pengajuan anggaran.

Kalau tombolnya tidak muncul, kemungkinan pembuatan skill dibatasi oleh
administrator organisasi.

### Claude Code

Ekstrak isinya ke folder skill:

```bash
unzip form-justifikasi-kebutuhan.skill -d ~/.claude/skills/
```

Untuk dipakai satu proyek saja, ekstrak ke `.claude/skills/` di dalam folder
proyek. Jalankan `/skills` untuk memastikan sudah terbaca.

### ChatGPT / Codex (OpenAI)

OpenAI menyatakan Skills mereka kompatibel dengan standar Agent Skills, dan
arsip ini sudah memenuhi bentuk yang diminta: satu folder induk berisi
`SKILL.md`, 20 file, 1,5 MB (batasnya 500 file dan 25 MB).

1. Ganti nama `form-justifikasi-kebutuhan.skill` menjadi
   `form-justifikasi-kebutuhan.zip` — isinya memang arsip zip biasa.
2. Unggah lewat antarmuka Skills.
3. **Uji dulu sebelum dipakai serius:** minta ChatGPT menjalankan
   `python3 scripts/terbilang.py 262500000`. Kalau terbilangnya keluar, berarti
   script benar-benar dieksekusi, bukan sekadar dibaca. Lanjutkan dengan
   `isi_template.py --list-placeholders`.

Yang belum saya uji sendiri: apakah ChatGPT benar-benar mengeksekusi script di
folder `scripts/`, dan apakah file `.docx` hasilnya bisa diunduh dari sana.
Dokumentasi OpenAI menyebut `scripts/` berisi "executable code", tapi
perilakunya bisa berbeda antara ChatGPT dan Codex. Dua perintah uji di atas akan
menjawabnya dalam satu menit.

Kalau ternyata script tidak dieksekusi, skill ini masih berguna sebagai panduan
— seluruh struktur dokumen, kalimat baku, dan kode anggaran ada di
`references/` — hanya saja pengisian templatenya jadi manual.

### Agent lain

Cursor, Gemini CLI, dan GitHub Copilot dilaporkan mendukung format ini, tapi
saya belum memverifikasinya langsung. Polanya sama: tempatkan folder skill di
direktori skill milik agent tersebut, lalu jalankan dua perintah uji di atas.

---

## Sebelum dipakai — tiga hal yang perlu dipastikan

1. **Code Activity.** Tidak ada nilai default. `58192F` dan `6817BI` sama-sama
   dipakai pada 2026 dan bedanya belum diketahui. Skill akan bertanya; kalau
   tidak bisa bertanya, ia menulis `[Code Activity — mohon dilengkapi]` di
   dokumen.
2. **Ejaan nama.** Dokumen yang sudah ditandatangani sendiri tidak konsisten —
   FK menulis "IRMA RACHMAWATI HARIRI", JK menulis "IRMA R. HARRIRI".
3. **Rujukan strategis.** Yang tersimpan baru periode CSS 2025–2027 dan
   2026–2028. Untuk tahun anggaran di luar itu skill akan bertanya, bukan
   memakai daftar lama.

Detailnya ada di `references/data-tetap.md`.

## Yang berbeda dari dokumen sumber

Empat penyesuaian disengaja, semuanya tercatat di `references/placeholder.md`:
penomoran romawi JK diluruskan jadi I–XI (aslinya melompat IX ke XI), baris
tabel tidak lagi boleh terbelah antar halaman, butir Catatan dibuat rata kiri,
dan tabel spesifikasi teknik video learning dipertahankan utuh sebagai isi
bawaan berikut tautan serta gambarnya.

Satu hal yang **tidak** diubah: kolom "No" pada tabel spesifikasi teknik
melompat dari 3 ke 5 seperti dokumen aslinya.
