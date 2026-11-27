# Aturan QUIZ (template kompetensi, explanation per opsi) - WAJIB dibaca penuh

QUIZ mengikuti **mutu dan tipe soal yang sama dengan ASSESSMENT** (`ATURAN-ASSESSMENT.md` + panduan level
`l1.py`/`l2.py`/`l3.py`, beserta seluruh penyesuaian Dony). Bacalah kedua dokumen itu dulu. Yang berbeda hanya
cakupan, jumlah soal, sebaran tipe, dan **format explanation**. Perbedaannya dirinci di bawah.

## Cakupan & penamaan
- **1 file per Section, 10 soal**, disimpan di **folder Section** tersebut.
- Template: `templates/Quiz_Template_Competency_Level.xlsx`.
- Sheet `Bundle Details`: B1 = Bundle Title = **judul Section**, B2 = Competency Code (harus ada di sheet
  MASTER Competencies), B3 = Competency Level (angka 1/2/3). B4/B5 (Case Study IDN/EN) **dikosongkan**.
- Sheet lain selain `Multiple Choice Single Answer` dibiarkan kosong.
- Nama file: `Quiz_Video_<TC tanpa strip>_LVL<level>_V1_<Judul_Section_pakai_underscore>.xlsx`
  contoh: `Quiz_Video_TC118_LVL3_V1_Kebutuhan_Bisnis_ke_Desain_Visual.xlsx`. Angka di depan nama file contoh
  (`10_...`) hanya urutan proses pekerjaan lain dan tidak dipakai. Judul boleh dipersingkat mengikuti pola nama
  konten di folder yang sama.
- Catatan: file contoh dibuat sebelum ada aturan panjang opsi (opsi benar terpanjang 6/10). Pakai sebagai acuan format
  dan gaya explanation saja. Batas panjang opsi di bawah tetap berlaku, tidak dilonggarkan.

## Sebaran tipe soal (hard gate, pola 4-3-3)
Template tidak punya kolom Question Type; tipe hanya dicatat di modul kerja (`type`) untuk verifikasi.

| Level | Soal 1–4 | Soal 5–7 | Soal 8–10 |
|---|---|---|---|
| 1 Fundamental | Recall | Understand | Identify |
| 2 Developing | Apply | Operate | Modify |
| 3 Intermediate | Apply | Compare | Complete |

## Sumber
- Utama: artikel/modul **section tersebut** dan kuis sumber section itu (bila ada). Semua soal harus berada dalam
  lingkup materi section.
- **Bukan salinan/parafrase-dekat** stem kuis sumber, EXAM section yang sama, maupun ASSESSMENT LP.
  Bandingkan dengan `asm/exam_<p>.txt` dari `prep.py`.

## Kolom sheet `Multiple Choice Single Answer` (A–X)
Score(100) | Question (IND) | Answer | Option A–E (ID) | Question (EN) | Option A–E (EN) |
Explanation A–E (ID) | Explanation A–E (EN). Option E dan Explanation E dikosongkan.

## Explanation PER OPSI (beda dari ASSESSMENT)
Setiap opsi A–D punya explanation sendiri, di ID dan EN:
- Opsi benar diawali **`BENAR.`** / **`CORRECT.`**; pengecoh diawali **`SALAH.`** / **`INCORRECT.`**
- 2 kalimat setelah label, ±150–260 karakter (batas pemeriksa: 100–400). Isinya:
  - opsi benar: prinsip/alasan mengapa tindakan itu tepat dalam konteks soal;
  - pengecoh: **nama kekeliruannya** (mis. "Penyaringan diserahkan kepada pemohon tanpa dasar penilaian apa pun.")
    lalu **akibatnya** dalam konteks soal. Jangan sekadar "opsi ini salah karena tidak tepat".
- Tidak menyebut huruf opsi (karena explanation sudah melekat pada opsinya) dan tidak bergantung pada urutan opsi.
- Empat explanation dalam satu soal harus berbeda isi; EN sepadan dengan ID.

Contoh (dari file contoh Dony, L3 Apply):
- Stem: "Seorang kepala unit meminta laporan visual yang mencakup seluruh indikator operasional menjelang rapat
  tahunan. Tindakan pertama yang paling tepat adalah ..."
- C (benar): "menelusuri keputusan apa yang akan diambil dalam rapat tersebut sebelum menentukan indikator mana
  yang ditampilkan." → "BENAR. Keputusan yang hendak didukung adalah dasar untuk menilai indikator mana yang
  relevan. Tanpa itu, pemilihan indikator hanya menebak, ..."
- B (pengecoh): "menyiapkan tampilan berisi seluruh indikator dan melengkapinya dengan fitur pencarian ..." →
  "SALAH. Fitur pencarian menyelesaikan persoalan navigasi, bukan persoalan relevansi. Indikator yang tidak
  menjawab keputusan apa pun tetap tidak berguna meskipun mudah ditemukan oleh pembaca."

## Mutu opsi & kunci (versi 10 soal)
- Semua aturan opsi ASSESSMENT berlaku: pengecoh serinci opsi benar; opsi benar ≤20 karakter lebih panjang dari
  pengecoh terpanjang; rentang ≤45 karakter; opsi benar jadi terpanjang **maks 4 dari 10** (ID & EN).
- Kunci: tiap huruf **1–4 kali**; huruf sama maks 2 berturut-turut; tanpa pola berulang periode ≤4.
  Tetapkan urutan kunci SEBELUM menulis.
- Konteks Telkom **maks 2 dari 10**.

## Format modul kerja
`<prefix>_qz_c<C>s<S>.py` di direktori kerja berisi `Q` = list 10 dict berurutan:
```python
{"type": "Apply", "ans": "C",
 "qid": "...", "oid": [4 opsi ID], "xid": ["SALAH. ...", "SALAH. ...", "BENAR. ...", "SALAH. ..."],
 "qen": "...", "oen": [4 opsi EN], "xen": ["INCORRECT. ...", "INCORRECT. ...", "CORRECT. ...", "INCORRECT. ..."]}
```

## Verifikasi (wajib, ulangi sampai bersih)
`python3 chk_qz.py <modul> <level>` → `TOTAL MASALAH: 0` (memeriksa jumlah, tipe per blok 4-3-3, akhiran stem,
panjang opsi, label BENAR/SALAH sesuai kunci, panjang & keunikan explanation, langkah Modify, sebaran kunci,
batas Telkom). Lalu tinjau sendiri checklist Section 7 panduan level.

## Bangun
`python3 build_qz.py <modul> "<judul Section>" <TC-xxx> <level> out_qNN/<nama file>.xlsx`
(skrip menolak kode kompetensi yang tidak ada di MASTER Competencies).
