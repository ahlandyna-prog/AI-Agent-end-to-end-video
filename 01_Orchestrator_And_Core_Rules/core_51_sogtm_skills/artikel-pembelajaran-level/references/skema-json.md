# Skema JSON untuk `build_article.py`

```json
{
  "level": 1,
  "unit": "TELKOM CORPORATE UNIVERSITY | SCHOOL OF GO-TO-MARKET (SoGTM)",
  "label": "BAHAN PEMBELAJARAN | ARTIKEL",
  "title": "Siklus Hidup Data: Fondasi Arsitektur Data",
  "subtitle": "opsional - L3: 'Studi Kasus … di Perusahaan A'",
  "context_line": "opsional - L3: 'TC-118 Data Visualization, Level Intermediate, KB-1, Section 1.2'",
  "identity": {"Kompetensi": "TC-114 Data Architecture", "Proficiency": "Fundamental (C2)", "Cakupan": "Modul 1 – Section 1.2"},
  "elo": "Peserta mampu menjelaskan …",
  "blocks": [
    {"type": "paragraph", "text": "Paragraf pembuka … **tebal** didukung."},
    {"type": "heading", "text": "1.2.1 Pengertian …", "level": 1},
    {"type": "heading", "text": "Sub-subjudul", "level": 2},
    {"type": "table", "headers": ["Tahap", "Aktivitas", "Contoh"], "rows": [["…","…","…"]], "caption": "Tabel 1. …"},
    {"type": "image", "path": "diagram.png", "width_cm": 15, "caption": "Gambar 1. …"},
    {"type": "note", "title": "Catatan", "text": "Perusahaan A adalah korporasi fiktif …"},
    {"type": "bullets", "items": ["…", "…"]},
    {"type": "numbered", "items": ["…", "…"]}
  ],
  "references_title": "Referensi",
  "references": ["Reis, J. dan Housley, M. (2022) *Fundamentals of Data Engineering*. Sebastopol: O'Reilly Media."]
}
```

- `unit`, `identity`, `elo`, `subtitle`, `context_line` opsional; blok yang kosong tidak dicetak.
- Untuk L3 script otomatis memakai label "STUDI KASUS PEMBELAJARAN" bila `label` tidak diisi.
- `*miring*` dan `**tebal**` didukung di paragraf, bullet, sel tabel, dan referensi.
- `--count artikel.json` menghitung kata isi (judul, blok; tanpa referensi).
