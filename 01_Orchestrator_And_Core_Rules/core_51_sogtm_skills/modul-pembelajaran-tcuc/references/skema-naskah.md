# Skema naskah modul (input `scripts/bangun_naskah.py`)

Naskah adalah **satu sumber isi** untuk modul versi .docx dan .md. Versi .pptx
dibangun dari JSON lain (`skema-data.md`), tetapi isinya **wajib diturunkan dari
naskah ini** supaya ketiga format konsisten. Aset turunan (script video, audio,
artikel, quiz) juga membaca versi .md.

Contoh lengkap: `assets/contoh-naskah.json` (diturunkan dari contoh modul docx
TCUC Level 3, TC-119 Database Management, Course 3 Modul 1).

```jsonc
{
  "meta": {
    "kode_kompetensi": "TC-119",                 // persis dari direktori
    "nama_kompetensi": "Database Management",
    "level": 3,                                  // 1–5
    "level_nama": "Intermediate",                // opsional, otomatis dari level
    "course_no": 3,                              // urutan key behaviour
    "course_judul": "...",
    "modul_no": 1,
    "modul_judul": "...",
    "prasyarat": "...",                          // opsional
    "sasaran_bloom": "Apply (C3) dan Analyze (C4) - ...",
    "durasi_menit": 90,                          // opsional
    "definisi_kompetensi": "... (verbatim direktori)",
    "key_behaviour": ["... (verbatim direktori)"],
    "versi": "1.1.1",
    "riset": {                                   // wajib untuk alur riset
      "dokumen": "riset-TC119-L3-C03-M1.md",
      "status": "disetujui",                     // L3–L5 wajib "disetujui"; L1–L2: "tanpa review (L1–L2)"
      "reviewer": "Nama",
      "tanggal_review": "2026-09-29"
    }
  },
  "fokus": "1 paragraf: apa yang dikuasai peserta dan pada situasi kerja apa",
  "elo": "Peserta mampu ... (tepat satu ELO, kata kerja sesuai level)",
  "deskripsi_course": "...",
  "topik": [                                     // tepat 3 untuk HPL
    {
      "judul": "...",
      "fokus_pembelajaran": "...",               // untuk tabel Peta Topik
      "situasi_kerja": "...",
      "output_peserta": "...",

      "judul_konsep": "Konsep dan Konteks Penerapan",   // opsional
      "konsep": ["paragraf", "paragraf", "..."],        // ±290–350 kata total; **tebal**, *miring* didukung
      "subbagian": [ { "judul": "...", "paragraf": ["..."], "poin": ["..."] } ],   // opsional, bebas
      "pertimbangan": [ { "judul": "Ketika ... .", "isi": "..." } ],               // "judul" tampil tebal
      "elemen_praktik": [ ["Elemen", "Pertanyaan kunci", "Contoh konteks telco", "Konsekuensi jika diabaikan"] ],
      "matriks": [ ["Situasi lapangan", "Risiko", "Keputusan/kontrol", "Bukti yang dicatat"] ],
      "batas_praktik": { "pengantar": "...", "poin": ["..."] },
      "studi_kasus": { "narasi": "...", "tugas": ["..."] },
      "langkah_kerja": [ { "panduan": "...", "bukti": "..." } ],
      "catatan_supervisor": "...",
      "soal": [
        { "stem": "...", "opsi": { "A": "...", "B": "...", "C": "...", "D": "..." }, "kunci": "C",
          "pembahasan": "opsional" }
      ]
    }
  ],
  "rangkuman": ["tepat 2 poin per topik"],
  "referensi": [
    { "sitasi": "Harvard lengkap", "jenis": "Jurnal / Buku / Dokumentasi Platform / Standar / Artikel",
      "relevansi": "Topik 1 - ...", "tahun": 2024, "url": "https://...", "diakses": "29 September 2026",
      "pengecualian": "isi hanya bila lebih tua dari 5 tahun atau blog vendor, beserta alasannya" }
  ],
  "pengantar_soal": "Total soal ... | Level ... | ranah Bloom ...",
  "perlu_dilengkapi": ["hal yang masih harus dicek pengguna"]
}
```

## Bagian per level

Contoh docx yang tersedia baru **Level 3**. Pola untuk level lain di bawah ini
adalah **usulan yang belum dikonfirmasi** Learning Development; pakai sebagai
titik awal dan sebutkan ke pengguna bahwa ini asumsi.

| Bagian | L1 | L2 | L3 (contoh) | L4 | L5 |
|---|---|---|---|---|---|
| Konsep dan Konteks | wajib, bridging di topik 1 | wajib | wajib | wajib | wajib |
| Pertimbangan Situasional | – | opsional | wajib | wajib | wajib |
| Elemen Praktik | opsional (sederhana) | wajib | wajib | wajib | wajib |
| Matriks Situasi–Risiko–Kontrol–Bukti | – | opsional | wajib | wajib, fokus evaluasi | wajib, fokus kebijakan |
| Batas Praktik & Eskalasi | – | opsional | wajib | wajib | wajib |
| Studi Kasus & Latihan | latihan pemahaman | latihan terpandu | wajib | evaluasi skenario | keputusan strategis |
| Langkah Kerja | opsional | wajib | wajib | kerangka evaluasi | kerangka kebijakan |
| Catatan Supervisor | – | opsional | wajib | wajib | wajib |

Bagian yang tidak diisi tidak ditampilkan; huruf A, B, C, … dihitung ulang
otomatis. `subbagian` dipakai untuk bentuk isi yang tidak cocok dengan bagian
baku (mis. "Contoh Penerapan" pada L1).

## Soal

- Minimal 5 soal pilihan ganda per topik, 4 opsi (A–D), satu kunci.
- Kompleksitas mengikuti level (lihat `references/aturan-modul.md` dan skill
  review): L1 pemahaman konsep, L3 analisis situasi, L4 evaluasi skenario,
  L5 keputusan strategis.
- Distraktor harus masuk akal. Opsi yang jelas tidak berhubungan dengan topik
  membuat soal bisa dijawab tanpa belajar.
- Variasikan posisi kunci jawaban.
