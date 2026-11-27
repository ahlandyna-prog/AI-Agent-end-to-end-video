# Aturan ASSESSMENT format baru (template kompetensi) — WAJIB dibaca penuh

Panduan resmi per level ada di folder `panduan-level/` (`l1.py`, `l2.py`, `l3.py`; `l4.py`/`l5.py` untuk level 4–5 bila kelak dibutuhkan).
Baca file level yang sesuai SELURUHNYA dan ikuti logika tipe soal, aturan pengecoh, dan validasinya — DENGAN PENYESUAIAN dari Dony di bawah
(penyesuaian ini MENGALAHKAN panduan bila bertentangan). Abaikan bagian panduan tentang ekstraksi file Key Behaviour dengan pandas,
STATE/RESUME, dan format ekspor JSON.

## Penyesuaian dari Dony (prioritas tertinggi)
1. **Konteks Telkom OPSIONAL dan DIBATASI: maksimal 3 dari 15 soal** (≤20%) boleh menyebut nama/produk/unit Telkom
   (Telkom, Telkomsel, IndiHome, IndiBiz, Neucentrix, STO, EBIS, Kominfo/Komdigi, dll.). Soal lain memakai konteks organisasi
   atau industri yang netral ("sebuah perusahaan telekomunikasi", "tim data sebuah penyedia layanan", "Perusahaan A", dsb.).
2. **L3 (Intermediate) — soal Apply TIDAK wajib berbentuk mengurutkan langkah.** Prinsipnya: soal Intermediate harus lebih sulit
   daripada Developing — menuntut penalaran lebih dalam, menimbang beberapa faktor/kendala, dan pemahaman kasus yang spesifik.
   Soal urutan boleh dipakai sesekali, bukan keharusan.

## Struktur (hard gate)
- L1 Fundamental: 1–5 **Recall**, 6–10 **Understand**, 11–15 **Identify**.
- L2 Developing: 1–5 **Apply**, 6–10 **Operate**, 11–15 **Modify** (Modify: stem memuat proses bercacat ≥4 langkah bernomor
  "1. …" di ID & EN; pengecoh = perbaikan parsial).
- L3 Intermediate: 1–5 **Apply**, 6–10 **Compare** (≥2 kandidat solusi dengan trade-off + kendala eksplisit; tiap pengecoh gagal
  satu kendala), 11–15 **Complete** (status pekerjaan + kendala eksplisit + praktik baik tersirat; pilih langkah pelengkap terbaik).
- Nilai kolom `type` persis salah satu istilah di atas (bahasa Inggris, huruf besar di awal).

## Sumber & cakupan
- Sumber materi = artikel, kuis sumber, dan EXAM LP tersebut (pengganti "Key Behaviour"). Setiap course harus terwakili seimbang
  (3 course → ±5 soal per course; 2 course → 7–8), dan tiap section/modul sebisa mungkin muncul ≥1 kali.
- JANGAN menyalin/memparafrase-dekat stem EXAM, ASSESSMENT lama, atau kuis sumber. Tulis situasi/pertanyaan baru.
- Jawaban benar harus benar menurut artikel/praktik baku; jangan mengarang fitur produk/standar.

## Explanation (ID & EN)
Nyatakan mengapa opsi benar itu benar, lalu satu alasan singkat tiap pengecoh, SELALU menyebut hurufnya:
- ID: "Opsi B benar karena … Opsi A kurang tepat karena …; Opsi C …; Opsi D …"
- EN: "Option B is correct because … Option A is wrong because …; Option C …; Option D …"
±2–4 kalimat, khas tiap soal, akurat.

## Mutu opsi & bahasa (aturan internal, tetap berlaku)
- Indonesia baku ragam profesional; Inggris baku dan sepadan. Stem ID & EN diakhiri "..." atau "?".
- Pengecoh serinci opsi benar; opsi benar tidak lebih panjang >20 karakter dari pengecoh terpanjang; rentang panjang opsi ≤45
  karakter; opsi benar jadi yang terpanjang maks 6 dari 15 (ID & EN). Tanpa "semua/tidak ada di atas".
- Sebaran kunci: huruf sama maks 2 berturut-turut; tanpa pola berulang periode ≤4 (ABAB, ABCABC, …); tiap huruf 2–5 kali.
  Tetapkan urutan kunci SEBELUM menulis.

## Format output
File `<prefix>_as2.py` di direktori kerja berisi `A` = list 15 dict berurutan:
{"type": "...", "ans": "B", "qid": "...", "oid": [4 opsi ID], "eid": "Opsi B benar karena ...",
 "qen": "...", "oen": [4 opsi EN], "een": "Option B is correct because ..."}
Stem boleh multi-baris ("\n").

## Verifikasi (wajib, ulangi sampai bersih)
`python3 scripts/chk_as.py <prefix>_as2 <level 1|2|3>` (dijalankan dari direktori kerja) → `TOTAL MASALAH: 0` (memeriksa tipe per blok, akhiran stem, panjang opsi,
penyebutan Opsi/Option A–D, langkah Modify, sebaran kunci, dan batas konteks Telkom ≤3). Lalu tinjau sendiri validasi Section 7 panduan.
Skrip bantu taruh di `tmp_<prefix>/`. Jangan ubah skrip bersama (chk_as.py, dll.).

## Laporan akhir (singkat)
Output chk_as.py, pemetaan soal → course/section, dan temuan janggal pada sumber (hanya yang benar-benar terlihat di file).
