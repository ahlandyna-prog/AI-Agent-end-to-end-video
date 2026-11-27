# Skema data modul (JSON)

`scripts/bangun_modul.py` menerima satu file JSON dan menyusun seluruh deck dari
situ. Contoh siap pakai: `assets/contoh-data-modul.json`.

Yang **tidak perlu** ditulis karena dihitung otomatis: urutan slide, nomor
halaman, breadcrumb footer, penomoran soal quiz, pembagian soal per slide,
penomoran "TEACHING NOTES (n/n)", rentang Section pada Teaching Notes, dan
ukuran huruf di dalam blok visual.

## Kerangka

```json
{
  "judul_modul": "...",
  "last_update": "2 September 2026",
  "level": "Fundamental | Intermediate | Expert",
  "detail_modul": { ... },
  "lesson": { ... },
  "topik": [ ... ],
  "summary": [ ... ],
  "quiz": { "pg": [ ... ], "esai": [ ... ] },
  "references": [ ... ],
  "key_behavior": { "kode": "...", "definisi": "..." }
}
```

## detail_modul

| Field | Bentuk | Catatan |
|---|---|---|
| `pathway` | teks | mis. `"Cybersecurity"` |
| `sub_pathway` | teks | mis. `"Investigate"` |
| `competency` | teks | kode + nama |
| `key_element` | teks | opsional; kalau diisi, barisnya ditambahkan ke tabel |
| `developer` | daftar teks | `Nama (Institusi)` atau `Nama/NIK/PT Telkom Indonesia` |
| `version` | teks | mulai `1.1.1` |
| `approval` | daftar teks | nama jabatan penandatangan |

Level modul diambil dari `level` di tingkat atas.

## lesson

| Field | Bentuk |
|---|---|
| `deskripsi_modul` | teks lugas, tanpa kalimat default |
| `elo` | satu kalimat, satu tujuan |
| `keywords` | daftar, minimal 5, maksimal 2 kata per keyword |
| `durasi_menit` | angka |

## topik (1–3 item)

```json
{
  "judul": "Konsep dan Tujuan Digital Forensics",
  "ringkasan": "Definisi, ruang lingkup, tujuan, dan manfaatnya bagi organisasi",
  "durasi_menit": 30,
  "slides": [ ... ],
  "exercise": {
    "situasi": "Paragraf kasus nyata yang harus dianalisis peserta.",
    "ekspektasi": "Apa yang harus muncul dalam jawaban peserta.",
    "panduan": ["Pertanyaan pemantik 1", "Pertanyaan pemantik 2"]
  }
}
```

## slides

```json
{
  "judul_slide": "Ruang Lingkup *Digital Forensics*",
  "verbatim": "Paragraf 40-80 kata yang menyambung dari slide sebelumnya lalu menyatakan inti slide ini, dengan **frasa kunci ditebalkan**.",
  "layout": "ikon-kartu",
  "item": [
    {"judul": "Computer Forensics", "teks": "Analisis pada PC dan laptop, mencakup disk, memori, dan log sistem.", "ikon": "monitor-pencarian"}
  ],
  "sumber": "Casey 2011",
  "catatan": "Naskah narasi untuk slide ini.",
  "perlu_dilengkapi": "Angka insiden 2025 belum terverifikasi."
}
```

| Field | Wajib | Keterangan |
|---|---|---|
| `judul_slide` | ya | `*miring*` untuk istilah asing |
| `verbatim` | ya | paragraf 40–80 kata; lihat `standar-visual.md` |
| `layout` | ya | salah satu dari tabel di `standar-visual.md` |
| `item` | untuk layout bervisual | tiap item: `judul`, `teks`, `ikon` (opsional) |
| `isi` | untuk `layout: "teks"` | daftar `{"teks": ..., "level": 0}` |
| `gambar` | untuk `layout: "gambar"` | path berkas |
| `sumber` | opsional | tampil `Source: ...` di kanan bawah |
| `catatan` | opsional | masuk ke *speaker notes* |
| `perlu_dilengkapi` | opsional | masuk ke speaker notes **dan** dilaporkan di akhir |

`perlu_dilengkapi` adalah tempat yang benar untuk penanda seperti "sumber
kutipan belum ada" - jangan pernah menempelkannya ke `sumber`, karena baris
Source sempit dan teksnya akan menabrak hiasan pojok.

### banding

Khusus `layout: "banding"`, tiap item memakai `baris` alih-alih `teks`:

```json
{"judul": "NetOps", "baris": ["Fokus pada operasi jaringan",
                              "Dijalankan tim Network",
                              "Otomatisasi konfigurasi"]}
```

Jumlah `baris` sebaiknya sama untuk semua kolom supaya barisnya sejajar.

## summary

Daftar teks, **tepat 2 poin per topik**, berurutan dari topik pertama.

## quiz

```json
{
  "pg": [{"soal": "...", "opsi": ["a", "b", "c", "d"], "kunci": 1}],
  "esai": [{"soal": "...", "jawaban": "..."}]
}
```

`kunci` adalah indeks jawaban benar mulai dari 0; opsi yang benar dicetak tebal.
Minimal 5 soal pilihan ganda per topik. Script menempatkan **2 soal per slide**
dan menomori slidenya sendiri sebagai `Pre & Post Quiz (n/N)` - soal yang
panjang akan mengecilkan hurufnya otomatis, tapi soal di atas 45 kata sebaiknya
dipersingkat.

## references

Harvard Referencing Style, minimal 2 entri, sumber online mencantumkan tanggal
akses. Lebih dari 8 entri otomatis dipecah jadi beberapa slide
`References (1/2)`, `References (2/2)`.

## Menjalankan

```bash
python3 scripts/bangun_modul.py data-modul.json "Judul Modul.pptx"
python3 scripts/periksa_modul.py data-modul.json "Judul Modul.pptx"
python3 scripts/bangun_modul.py --tata-letak    # daftar tata letak & ikon
python3 scripts/bangun_modul.py --skema         # skema ringkas
```
