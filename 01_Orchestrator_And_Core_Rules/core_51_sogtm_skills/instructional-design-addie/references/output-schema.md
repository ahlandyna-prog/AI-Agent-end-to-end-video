# Skema design JSON (input untuk scripts/build_xlsx.py)

Contoh lengkap: `assets/example-design.json`.

```jsonc
{
  "meta": {
    "title": "Instructional Design (ADDIE) — TC-113 Data Analytics L1–L2",   // opsional
    "competency_code": "TC-113",            // wajib, persis dari direktori
    "competency_name": "Data Analytics",    // wajib, persis dari direktori
    "competency_type": "Technical/Functional",
    "source": "Playbook Direktori Kompetensi Edisi 11 (2024)",
    "page": 263,
    "definition": "... (verbatim direktori)",
    "target_audience": "Karyawan yang ... (dari pengguna, atau asumsi yang ditandai)",
    "delivery_context": "Program HPL, self-paced",
    "prepared_by": "Nama / AI draft",
    "date": "2026-09-28",
    "status": "DRAFT — perlu validasi SME",
    "assumptions": ["...", "..."]
  },
  "levels": [
    {
      "level": 1,
      "entry_assumption": "Peserta belum memiliki kompetensi ini di level 1 ...",
      "exit_profile": "Setelah lulus level 1, peserta mampu ...",
      "courses": [
        {
          "course_code": "TC113-L1-C01",     // format: <kode tanpa strip>-L<level>-C<nomor KB 2 digit>
          "key_behaviour": "... (verbatim, urutan sama dengan direktori)",
          "course_title": "...",
          "elo": "Setelah mengikuti course ini, peserta mampu ...",
          "bloom": "Understand",
          "method": "Self-paced: video explainer + artikel + kuis",
          "prerequisite": "Tidak ada" ,       // atau kode course sebelumnya
          "delivery_mode": "Self-paced HPL",  // opsional
          "duration_minutes": 40,
          "performance_context": "Situasi kerja di mana perilaku ini dipakai",
          "topics": [
            {
              "topic_no": 1,
              "title": "...",
              "tlo": "Peserta mampu ...",
              "core_information": "120–250 kata ...",
              "key_points": ["...", "..."],
              "key_terms": ["...", "..."],
              "example_context": "... (data ilustratif)",
              "reference_suggestion": "Jenis referensi — perlu dicari & diverifikasi",
              "formats": ["Video explainer 5 mnt", "Artikel 800 kata"],
              "duration_minutes": 12,
              "development_notes": "...",
              "developer": "Internal / Vendor / SME",
              "sme_notes": "..."
            }
            // tepat 3 topik
          ],
          "assessment": {
            "type": "Pilihan ganda",
            "item_count": 5,
            "cognitive_level": "Pemahaman konsep",
            "sample_item": "...",
            "passing_criteria": "≥ 70% (usulan)",
            "on_the_job_indicator": "... diturunkan dari key behaviour"
          }
        }
      ]
    }
  ],
  "implementation": {
    "delivery_mode": "...", "sequence_note": "...", "gating": "...",
    "platform": "...", "facilitation": "...", "notes": "..."
  },
  "evaluation": { "kirkpatrick": { "L1": "...", "L2": "...", "L3": "...", "L4": "..." } },
  "verification": [ { "item": "...", "reason": "...", "owner": "SME" } ]
}
```

Aturan yang divalidasi script: kode & nama kompetensi sesuai direktori; jumlah course per level = jumlah key behaviour;
key behaviour verbatim & berurutan; tepat 3 topik per course; ELO terisi. Core information < 60 kata memunculkan peringatan.
