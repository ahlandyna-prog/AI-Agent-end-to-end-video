# Skill: Modul Pembelajaran TCUC (v2)

Menyusun modul pembelajaran Telkom CorpU sesuai *Modular Development Guidance*, dalam format **.docx**, **.md**, dan/atau **.pptx**.

**Yang baru di v2 (29 Sep 2026):**
- **Jalur B: dari course plan + riset sumber sendiri.** Input bisa berupa hasil skill `instructional-design-addie` tanpa material sumber. Skill mencari sumber (buku/jurnal/artikel ≤ 5 tahun, tanpa blog vendor dan Wikipedia) dan menulis **dokumen riset** yang bisa diaudit: setiap poin isi punya sumber dan kutipan bukti.
- **Checkpoint review:** L1–L2 langsung lanjut (dokumen riset tetap disimpan). **L3–L5 wajib berhenti** sampai riset disetujui reviewer. Script pemeriksa menolak naskah L3–L5 yang belum disetujui.
- **Output .docx dan .md** dengan tampilan mengikuti contoh modul docx TCUC Level 3 (TC-119, Course 3 Modul 1). `.md` selalu dibuat supaya bisa dibaca skill turunan (script video, audio, artikel, quiz).
- **Satu naskah JSON** menjadi sumber isi semua format, supaya modul dan aset turunannya konsisten.

Jalur lama (material sumber → .pptx) tetap berjalan seperti sebelumnya.

---

## Isi paket

```
modul-pembelajaran-tcuc/
├── SKILL.md
├── README.md
├── assets/
│   ├── template-modul.pptx        template slide (kop Danantara + Telkom)
│   ├── template-naskah.docx       template gaya docx (dari contoh modul L3)
│   ├── contoh-data-modul.json     contoh data slide
│   ├── contoh-naskah.json         contoh naskah (TC-119 L3, 3 topik, 15 soal)
│   └── ikon/, ikon-gelap/
├── references/
│   ├── aturan-modul.md            rangkuman Modular Development Guidance
│   ├── pemetaan-topik.md
│   ├── riset-sumber.md            BARU: aturan & prosedur riset, format dokumen riset, checkpoint
│   ├── skema-naskah.md            BARU: skema naskah JSON + bagian per level
│   ├── skema-data.md              skema data slide
│   └── standar-visual.md
└── scripts/
    ├── baca_referensi.py
    ├── bangun_naskah.py           BARU: naskah JSON → .docx + .md
    ├── periksa_naskah.py          BARU: cek aturan naskah (soal, rangkuman, usia referensi, status riset)
    ├── bangun_modul.py            data slide → .pptx
    ├── periksa_modul.py
    └── tata_letak.py
```

## Kebutuhan sistem

- Python 3.8+ dengan `python-docx` (untuk .docx) dan `python-pptx` (untuk .pptx).
- Alat pencarian dan pembaca web di agent (untuk jalur B). Tanpa itu, jalur B tidak bisa dipakai dan skill akan meminta material sumber.
- LibreOffice (opsional) untuk melihat hasil cetak.

Uji cepat:

```bash
python3 scripts/periksa_naskah.py assets/contoh-naskah.json      # harus "OK"
python3 scripts/bangun_naskah.py assets/contoh-naskah.json /tmp/uji   # menghasilkan uji.docx + uji.md
```

## Pemasangan

**Claude (aplikasi desktop/web):** kirim `modul-pembelajaran-tcuc.skill` ke percakapan, klik **Save skill**. Versi ini menggantikan versi lama dengan nama yang sama.

**Claude Code:** `unzip modul-pembelajaran-tcuc.skill -d ~/.claude/skills/`

**Agent lain:** pakai `modul-pembelajaran-tcuc.zip`. Belum diuji di luar Claude.

## Cara pakai

- Jalur A: *"Jadikan modul dari materi ini"* + lampirkan file.
- Jalur B: *"Buatkan modul untuk course TC113-L1-C01 dari course plan ini"* + lampirkan hasil skill ADDIE, atau sebut kompetensi, level, key behaviour, dan 3 topik.

## Yang perlu diketahui

- **Struktur docx untuk L1, L2, L4, L5 masih usulan.** Contoh yang tersedia baru Level 3. Tabel bagian per level ada di `references/skema-naskah.md` dan perlu dikonfirmasi Learning Development.
- **Kutipan dari alat baca web bisa berupa ringkasan**, bukan kalimat persis. Skill diminta menandai kutipan yang belum dicek dari teks aslinya. Reviewer L3–L5 sebaiknya membuka minimal beberapa sumber secara acak.
- **Contoh naskah memakai isi modul internal** (TC-119 L3). Jangan dibagikan di luar Telkom.
- Jalur B baru diuji pada tahap pencarian dan verifikasi satu sumber, belum pada satu modul utuh dari course plan sampai docx.
