# Skill: Review Konten Pembelajaran TCUC/HPL

Mereview konten pembelajaran Telkom CorpU (modul PPT, video, audio, artikel, infografis, quiz/exam) dengan standar yang sama untuk semua anggota tim. Review dilakukan dua lapis: **formatif** (format, level, bahasa, kelengkapan) dan **kebenaran isi** (definisi, rumus, referensi). Hasilnya berupa tabel temuan wajib diperbaiki dan saran, bagian yang sudah bagus, serta daftar hal yang tidak dapat dicek.

Disusun dari standar review Dony (Learning Development CorpU) dan diuji pada satu modul vendor (TC-212 Level 4), September 2026.

---

## Isi paket

```
review-konten-pembelajaran-tcuc/
├── SKILL.md                         instruksi utama (dibaca agent)
├── README.md                        file ini
└── references/
    └── level-kompetensi.md          5 level, pemetaan label lama, acuan kompleksitas soal
```

Tidak ada script dan tidak ada paket yang perlu dipasang.

## Yang perlu disiapkan pengguna

1. **Playbook direktori kompetensi** (Playbook 2024 dan Edisi 11.1) tidak disertakan di paket, karena ukurannya besar dan merupakan dokumen internal. Lampirkan ke percakapan atau Project, atau cukup tempelkan key behaviour level target saat meminta review.
2. **File konten yang direview.** Untuk modul PPT, agent akan merender slide supaya visual ikut dicek. Ini butuh LibreOffice di lingkungan agent. Tanpa LibreOffice, review visual ditandai "tidak dapat dicek".
3. **Video/audio:** butuh ffmpeg dan transkripsi. Hasilnya hanya penyaringan awal. Review akhir tetap ditonton/didengar manusia.

---

## Pemasangan

### Claude (aplikasi desktop / web)

Kirim file `review-konten-pembelajaran-tcuc.skill` ke percakapan, lalu klik **Save skill** pada kartu file. Setelah tersimpan, skill aktif otomatis saat Anda meminta review, QC, cek kualitas, atau memeriksa hasil vendor/tim.

Kalau tombolnya tidak muncul, kemungkinan pembuatan skill dibatasi oleh administrator organisasi.

### Claude Code

```bash
unzip review-konten-pembelajaran-tcuc.skill -d ~/.claude/skills/
```

Jalankan `/skills` untuk memastikan sudah terbaca.

### ChatGPT / agent lain

Gunakan `review-konten-pembelajaran-tcuc.zip` (isinya sama dengan file `.skill`) dan unggah lewat antarmuka Skills. Formatnya mengikuti standar Agent Skills, tapi pemasangan di luar Claude belum saya uji.

---

## Cara pakai

Contoh permintaan:

> Tolong review modul ini. Kompetensi TC-212 Security Operations & Monitoring, Level 4. Hasil review untuk dikirim ke vendor.

Kalau kompetensi, level, atau penerima tidak disebut, agent akan bertanya dulu.

## Batasan

- Hasil review adalah **rekomendasi**, bukan keputusan akhir.
- Temuan kebenaran isi bisa keliru di bidang yang sangat spesifik. Karena itu temuan yang belum pasti ditandai "perlu konfirmasi SME".
- Acuan kompleksitas soal per level adalah pola yang disimpulkan dari playbook, bukan standar resmi CorpU.
