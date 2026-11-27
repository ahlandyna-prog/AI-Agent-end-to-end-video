#!/usr/bin/env python3
"""
style_recipes.py
Defines bespoke, style-specific interactive inputs, creative direction ("Arahan Kunci"),
anti-patterns ("Hindari"), and readiness checklists for all 24 Studio Styles (excluding 3D,
which is handled by the dedicated Google Flow 3D Automation Pipeline).
"""
from __future__ import annotations

STYLE_RECIPES: dict[str, dict] = {
    "sogtm_level3": {
        "headline": "Kebutuhan Khusus · SOGTM Level 3 (Hybrid Presenter + Bukti Editorial)",
        "direction": "Padukan presenter bicara 1.000x (CleanTH tanpa teks menutupi wajah) dengan cutaway dokumen berstabilo kuning dan kartu komparasi kontras saat membahas inti konflik studi kasus.",
        "avoid": "Jangan menaruh teks motion di atas wajah presenter dan jangan memotong VO di tengah kata.",
        "recommended_inputs": ["Video Presenter MP4 (opsional, atau karakter presenter studio)", "1 Kutipan Bukti Dokumen / Angka Klaim", "2 Opsi Keputusan yang Dibandingkan"],
        "fields": [
            {"key": "presenter_mode", "label": "Mode Presenter Pembuka", "type": "select", "options": ["Video Rekaman Presenter (CleanTH 1.000x)", "Presenter Studio Ilustrasi + Cutaway Editorial"], "default": "Video Rekaman Presenter (CleanTH 1.000x)"},
            {"key": "evidence_quote", "label": "Kutipan Bukti Dokumen (Disorot Stabilo Kuning)", "type": "text", "placeholder": "Mis: Klaim pesaing aktivasi 24 jam vs kapasitas riil 6 hari", "default": "Klaim Pesaing: Aktivasi Layanan 24 Jam"},
            {"key": "contrast_pair", "label": "Komparasi 2 Keputusan (Kiri vs Kanan)", "type": "text", "placeholder": "Mis: Reaksi Tanpa Data vs Uji Bukti Fungsi", "default": "Reaksi Tanpa Data vs Uji Bukti Fungsi"},
        ],
    },
    "flat2d_story": {
        "headline": "Kebutuhan Khusus · Flat 2D Karakter Storytelling (Ruang Kerja 2.5D)",
        "direction": "Terjemahkan narasi lewat akting karakter (Raka & Nadia) di ruang kerja 2.5D bebas garis tepi (0% stroke) dengan serah-terima objek fisik dan maksimal 2–3 kapsul label singkat.",
        "avoid": "Hindari dinding teks panjang atau roda gigi abstrak; tampilkan aktivitas nyata karakter.",
        "recommended_inputs": ["Nama/Peran 2 Karakter", "Setting Ruangan 2.5D", "Objek Prop yang Digenggam (Rule 6 Z-Order)"],
        "fields": [
            {"key": "characters", "label": "Pemeran Karakter Utama", "type": "select", "options": ["Raka & Nadia (Tim Layanan/Operasional)", "Manajer & Spesialis Analitik", "Agen CS & Pelanggan"], "default": "Raka & Nadia (Tim Layanan/Operasional)"},
            {"key": "room_setting", "label": "Setting Ruangan 2.5D", "type": "select", "options": ["Ruang Kerja Operasional 2.5D", "Ruang Rapat Presentasi Monitor (OTS)", "Meja Layanan Pelanggan"], "default": "Ruang Kerja Operasional 2.5D"},
            {"key": "hand_prop", "label": "Prop Fisik di Tangan Karakter", "type": "select", "options": ["Map Laporan Garis Dasar", "Tablet Dashboard Kinerja", "Smartphone Chat Pelanggan"], "default": "Map Laporan Garis Dasar"},
        ],
    },
    "lemo_lighttable": {
        "headline": "Kebutuhan Khusus · Meja Investigasi (Root Cause & Saringan Bukti)",
        "direction": "Susun 3–4 kartu bukti di atas meja cahaya gelap yang dihubungkan benang merah menuju satu simpulan akar masalah atau saringan keputusan.",
        "avoid": "Jangan memasukkan lebih dari 4 kartu bukti dalam satu layar agar alur benang merah tetap fokus.",
        "recommended_inputs": ["1 Fokus Masalah Utama di Tengah", "4 Kartu Saringan / Bukti Kunci"],
        "fields": [
            {"key": "central_case", "label": "Kasus / Saringan Utama di Tengah Meja", "type": "text", "placeholder": "Mis: Saringan Tren NusaNet", "default": "SARINGAN TREN NUSANET"},
            {"key": "evidence_cards", "label": "4 Pertanyaan / Bukti Investigasi (pisahkan koma)", "type": "text", "placeholder": "Mis: Ukuran Fungsi?, Bukti Kredibel?, Dampak Besar?, Waktu Dekat?", "default": "1. Ukuran Fungsi?, 2. Bukti Kredibel?, 3. Dampak Besar?, 4. Waktu Dekat?"},
        ],
    },
    "lemo_watercolor": {
        "headline": "Kebutuhan Khusus · Cat Air Reflektif (Analogi Humanis & Empati)",
        "direction": "Gunakan analogi kehidupan yang tenang (seperti petani membaca langit atau mendengarkan keluhan dengan empati) dengan sapuan cat air lembut dan ruang kosong lega.",
        "avoid": "Hindari tabel angka padat atau transisi cepat yang merusak suasana reflektif.",
        "recommended_inputs": ["Analogi Humanis / Alam", "Pesan Reflektif Inti (3–5 kata)"],
        "fields": [
            {"key": "analogy_scene", "label": "Analogi Reflektif Utama", "type": "text", "placeholder": "Mis: Petani merawat pematang & membaca arah langit", "default": "Merawat Pematang & Membaca Arah Langit"},
            {"key": "core_reflection", "label": "Kalimat Inti Refleksi", "type": "text", "placeholder": "Mis: 5 Langkah Menuju Garis Dasar", "default": "RAWAT PEMATANG · BACA LANGIT"},
        ],
    },
    "chat_scenario": {
        "headline": "Kebutuhan Khusus · Skenario Chat Pelanggan / Tim",
        "direction": "Masukkan percakapan singkat bergantian (2–4 gelembung pesan) lengkap dengan indikator mengetik dan status centang penyelesaian.",
        "avoid": "Jangan menulis satu balon chat lebih dari 2 kalimat agar nyaman dibaca dalam 3 detik.",
        "recommended_inputs": ["Peran Pengirim Kiri & Kanan", "3 Baris Percakapan Inti"],
        "fields": [
            {"key": "chat_channel", "label": "Tampilan Kanal Percakapan", "type": "select", "options": ["WhatsApp Layanan Pelanggan", "Diskusi Internal Tim Onboarding", "LiveChat Helpdesk CRM"], "default": "Diskusi Internal Tim Onboarding"},
            {"key": "bubble_1", "label": "Pesan 1 (Kiri — Pemicu/Pertanyaan)", "type": "text", "placeholder": "Pesan pembuka...", "default": "Sisi Organisasi kita pantau lewat Skor Kepuasan (70/100)."},
            {"key": "bubble_2", "label": "Pesan 2 (Kanan — Respons/Tindakan)", "type": "text", "placeholder": "Balasan solusi...", "default": "Siap! Sisi Operasional kita kunci di Waktu Aktivasi (6 hari kerja)."},
        ],
    },
    "kokbisa_metaphor": {
        "headline": "Kebutuhan Khusus · 2D Animation (Kok Bisa Style — SOP 5-Babak)",
        "direction": "Buka dengan Hook paradoks dramatis 3 detik pertama, gunakan metafora fisik konkret (Gunung Es / Panci Presto), karakter Chibi 1:2 tanpa garis tepi, dan kedalaman 3-plane parallax DoF.",
        "avoid": "Dilarang membuka video dengan definisi kamus yang datar atau menampilkan grafik tanpa analogi fisik.",
        "recommended_inputs": ["Pertanyaan Hook Paradoks", "Metafora Fisik Utama", "3 Akar Masalah di Bawah Permukaan"],
        "fields": [
            {"key": "hook_question", "label": "Hook Paradoks Pembuka (0–3 Detik)", "type": "text", "placeholder": "Mis: 88% pakai AI, kok cuma 39% yang berdampak ke laba?", "default": "88% Pakai AI vs Hanya 39% Berdampak Laba"},
            {"key": "metaphor_object", "label": "Objek Metafora Fisik Utama", "type": "select", "options": ["Gunung Es (Gejala Permukaan vs Akar Masalah)", "Panci Presto (Tekanan Menumpuk & Katup Solusi)", "Jembatan Solusi di Atas Jurang Kritis", "Timbangan Neraca Kecepatan vs Kualitas"], "default": "Gunung Es (Gejala Permukaan vs Akar Masalah)"},
            {"key": "root_causes", "label": "3 Faktor Akar di Bawah Permukaan (pisahkan koma)", "type": "text", "placeholder": "Mis: 55% Rombak Alur, 20% Engagement, 40% Stres", "default": "55% Rombak Alur Kerja, 20% Engagement, 40% Stres Kerja"},
        ],
    },
    "halftone_collage": {
        "headline": "Kebutuhan Khusus · Kolase Halftone Stop-Motion (12fps Editorial)",
        "direction": "Rangkai potongan foto hitam-putih bertekstur titik halftone dengan garis tepi krem (cream keyline) yang tersusun bertahap dari kanvas kertas kosong.",
        "avoid": "Jangan memakai gradien neon modern; pertahankan palet kertas hangat, merah editorial, dan biru tinta.",
        "recommended_inputs": ["Subjek Potongan Foto Utama", "Angka / Kutipan Sorotan Dokumenter"],
        "fields": [
            {"key": "cutout_subject", "label": "Subjek Foto Halftone Utama", "type": "text", "placeholder": "Mis: Potret Pekerja & Kondisi Beban Kerja Global", "default": "Kondisi Keterlibatan & Stres Karyawan Global"},
            {"key": "editorial_stat", "label": "Sorotan Fakta / Angka Kertas Sobek", "type": "text", "placeholder": "Mis: Engagement 20% · Stres Kerja 40%", "default": "ENGAGEMENT 20% · STRES KERJA 40%"},
            {"key": "stopmo_fps", "label": "Ritme Gerak Stop-Motion", "type": "select", "options": ["12 fps Taktil Klasik (Direkomendasikan)", "15 fps Editorial Cepat"], "default": "12 fps Taktil Klasik (Direkomendasikan)"},
        ],
    },
    "gsap_kinetic": {
        "headline": "Kebutuhan Khusus · Kinetic Typography & Garis Alir SVG",
        "direction": "Fokuskan layar pada 1–3 kata kunci tegas yang muncul tepat di ketukan suara narator, ditemani 3 pil status keputusan di bawahnya.",
        "avoid": "Jangan menampilkan kalimat panjang lebih dari 4 kata pada tipografi utama tengah layar.",
        "recommended_inputs": ["Kata Kunci Utama (1–3 Kata Kapital)", "3 Pil Sub-Keputusan"],
        "fields": [
            {"key": "hero_words", "label": "Kata Kunci Utama (Tampil Besar per Ketukan)", "type": "text", "placeholder": "Mis: AKTIVASI CEPAT", "default": "AKTIVASI CEPAT"},
            {"key": "sub_pills", "label": "3 Pil Aksi Pendamping (pisahkan koma)", "type": "text", "placeholder": "Mis: TERUSKAN, CARI BUKTI, PANTAU AI", "default": "TERUSKAN, CARI BUKTI, PANTAU AI"},
        ],
    },
    "lemo_risograph": {
        "headline": "Kebutuhan Khusus · Editorial Risograph & Grid Prinsip Swiss",
        "direction": "Bagi kanvas menjadi 3 kolom grid presisi Swiss untuk merangkum 3 prinsip kerja atau perbandingan kebiasaan Lakukan vs Hindari.",
        "avoid": "Hindari foto ramai; gunakan ikon geometris tegas dan teks maksimal 3 kata per kolom.",
        "recommended_inputs": ["Mode Grid (3 Prinsip / Lakukan vs Hindari)", "3 Judul Kolom"],
        "fields": [
            {"key": "grid_mode", "label": "Struktur Grid Swiss", "type": "select", "options": ["3 Pilar Prinsip Sejajar", "Kontras Kebiasaan: Lakukan vs Hindari"], "default": "3 Pilar Prinsip Sejajar"},
            {"key": "columns_text", "label": "Isi 3 Kolom Utama (pisahkan koma)", "type": "text", "placeholder": "Mis: 3 SISI KINERJA, SARING BUKTI, GARIS DASAR", "default": "3 SISI KINERJA, SARING BUKTI, GARIS DASAR"},
        ],
    },
    "whiteboard_doodle": {
        "headline": "Kebutuhan Khusus · Whiteboard Sketsa Tangan (Draw-On)",
        "direction": "Gambarkan alur kerangka berpikir dari kiri ke kanan dengan panah penghubung bertahap seolah sedang ditulis langsung di papan putih.",
        "avoid": "Jangan menaruh latar gelap; biarkan kanvas putih bersih dengan maksimal 1 warna aksen spidol.",
        "recommended_inputs": ["3–6 Tahap Kerangka Peta Konsep", "Warna Spidol Penegas"],
        "fields": [
            {"key": "sketch_steps", "label": "Urutan Kotak Kerangka Konsep (pisahkan panah ->)", "type": "text", "placeholder": "Mis: 1. Fungsi & Batas -> 2. Tren Lolos -> 3. Garis Dasar", "default": "1. Fungsi & Batas -> 2. Tren Lolos -> 3. Garis Dasar"},
            {"key": "marker_accent", "label": "Warna Spidol Penegas", "type": "select", "options": ["Teal Korporat (#0F766E)", "Oranye Fokus (#EA580C)", "Biru Akademik (#1D4ED8)"], "default": "Teal Korporat (#0F766E)"},
        ],
    },
    "hpl_teal": {
        "headline": "Kebutuhan Khusus · Clean Teal Storytelling (Standar HPL / TCUC)",
        "direction": "Tampilkan 3 kartu putih-teal yang bersih dan terstruktur dengan jeda napas tenang antar-kalimat serta subtitle pill teal standar CorpU.",
        "avoid": "Hindari efek transisi berputar atau warna latar gelap pekat.",
        "recommended_inputs": ["3 Kartu Poin Materi", "Gambar Ilustrasi Pendamping (opsional)"],
        "fields": [
            {"key": "teal_cards", "label": "3 Kartu Materi Utama (pisahkan koma)", "type": "text", "placeholder": "Mis: 39% Skill Berubah, 63% Skill Gap, Ubah Jadi Pertanyaan", "default": "39% Skill Berubah, 63% Skill Gap, Ubah Jadi Pertanyaan"},
            {"key": "breathing_pause", "label": "Jeda Napas Antar-Adegan", "type": "select", "options": ["Standar HPL (0.45 detik)", "Tenang Reflektif (0.75 detik)"], "default": "Standar HPL (0.45 detik)"},
        ],
    },
    "chalkboard": {
        "headline": "Kebutuhan Khusus · Papan Kapur Kelas (Chalkboard Framework)",
        "direction": "Susun rangkuman 3 pilar konsep dasar di papan hijau klasik menggunakan garis kapur putih dan sorotan kapur kuning pada simpulan inti.",
        "avoid": "Hindari font tipis kecil; gunakan blok diagram kapur yang tegas.",
        "recommended_inputs": ["Judul Kerangka Atas", "3 Pilar Konsep Dasar"],
        "fields": [
            {"key": "board_header", "label": "Judul Kerangka di Puncak Papan", "type": "text", "placeholder": "Mis: 3 Langkah Pijakan Perbaikan", "default": "3 LANGKAH PIJAKAN PERBAIKAN"},
            {"key": "chalk_pillars", "label": "3 Pilar Kapur (pisahkan koma)", "type": "text", "placeholder": "Mis: 1. BACA 3 SISI, 2. SARING BUKTI, 3. GARIS DASAR", "default": "1. BACA 3 SISI, 2. SARING BUKTI, 3. GARIS DASAR"},
        ],
    },
    "ui_walkthrough_4x": {
        "headline": "Kebutuhan Khusus · Tutorial UI 4x Tajam (PageCam & Kursor)",
        "direction": "Tampilkan jendela aplikasi/dashboard yang tajam (4x anti-blur), gerakkan kamera dulu ke area fokus, berhenti, lalu gerakkan kursor melakukan klik.",
        "avoid": "Jangan menggerakkan kamera dan kursor secara bersamaan agar mata penonton tidak pusing.",
        "recommended_inputs": ["Nama Modul / Judul Layar Aplikasi", "3 Baris Menu / Field yang Diklik Kursor", "Screenshot UI (opsional)"],
        "fields": [
            {"key": "app_window_title", "label": "Judul Jendela Aplikasi / Sistem", "type": "text", "placeholder": "Mis: NusaNet Performance Baseline · Log Tren", "default": "NusaNet Performance Baseline · Log Tren"},
            {"key": "ui_rows", "label": "3 Item / Tombol yang Disorot Kursor (pisahkan koma)", "type": "text", "placeholder": "Mis: Aktivasi Cepat (Lolos), Asisten Virtual (Pantau), Biaya Hidup (Arsip)", "default": "Aktivasi Cepat (Lolos Uji), Asisten Virtual AI (Dipantau), Biaya Hidup (Dicatat)"},
            {"key": "zoom_level", "label": "Tingkat Zoom Fokus Tombol", "type": "select", "options": ["2.5x Fokus Area Form", "4.0x Crisp Detail Field"], "default": "4.0x Crisp Detail Field"},
        ],
    },
    "onetake_carry": {
        "headline": "Kebutuhan Khusus · One-Take Proses Mengalir (Continuous Carry)",
        "direction": "Hubungkan Tahap 1 -> Tahap 2 -> Tahap 3 dalam satu lintasan kamera mendatar tanpa putus (objek penghubung mengalir dari adegan sebelumnya).",
        "avoid": "Hindari hard-cut mendadak antar-tahap; pastikan ada satu benang alur yang terus terbawa.",
        "recommended_inputs": ["3 Tahap Alur End-to-End", "Objek Penghubung (Carry Element)"],
        "fields": [
            {"key": "flow_stages", "label": "3 Tahap Berkesinambungan (pisahkan ->)", "type": "text", "placeholder": "Mis: 1. Semua Terasa Penting -> 2. Terapkan 4 Filter -> 3. Cek Data 3 Bulan", "default": "1. Semua Penting? -> 2. Terapkan 4 Filter -> 3. Cek Data 3 Bulan"},
            {"key": "carry_token", "label": "Objek Penghubung Lintas-Tahap", "type": "select", "options": ["Kartu Tiket / Berkas Berjalan", "Bola Data Bercahaya", "Garis Pita Alur Kerja"], "default": "Garis Pita Alur Kerja"},
        ],
    },
    "lemo_blueprint": {
        "headline": "Kebutuhan Khusus · Blueprint Teknis & Skema CAD",
        "direction": "Gambar skema rancangan prosedur atau alur kerja di atas kertas biru teknik lengkap dengan garis kisi milimeter dan ukuran parameter.",
        "avoid": "Jangan menuliskan nama merek software semata; tulis sebagai komponen alur kerja & ukuran teknis.",
        "recommended_inputs": ["Nama Skema Rancang Bangun", "3 Blok Spesifikasi Teknis"],
        "fields": [
            {"key": "blueprint_code", "label": "Kode / Nama Skema Blueprint", "type": "text", "placeholder": "Mis: BLUEPRINT ALUR AKTIVASI · TARGET SLA", "default": "BLUEPRINT ALUR KERJA · NUSANET SLA"},
            {"key": "cad_blocks", "label": "3 Blok Komponen Skema (pisahkan koma)", "type": "text", "placeholder": "Mis: UKURAN DASAR, TARGET ATASAN, PEMBANDING SAH", "default": "UKURAN DASAR, TARGET ATASAN, PEMBANDING SAH"},
        ],
    },
    "lemo_papercut": {
        "headline": "Kebutuhan Khusus · Diorama Kertas Berlapis (Customer Journey)",
        "direction": "Visualisasikan perjalanan pelanggan dari kondisi awal (Baseline) menuju target pengalaman baru melalui panggung lipatan kertas 2.5D hangat.",
        "avoid": "Hindari teks padat di latar belakang; cukup pasang 3 pin tonggak perjalanan (Touchpoints).",
        "recommended_inputs": ["3 Tonggak Perjalanan Pelanggan (Touchpoints)", "Suasana Pencahayaan Diorama"],
        "fields": [
            {"key": "journey_pins", "label": "3 Pin Perjalanan Pelanggan (pisahkan koma)", "type": "text", "placeholder": "Mis: 1. Daftar Hari-1, 2. Baseline 6 Hari, 3. Target 3 Hari", "default": "1. Daftar Hari-1, 2. Baseline 6 Hari, 3. Target 3 Hari"},
            {"key": "paper_mood", "label": "Nuansa Panggung Kertas", "type": "select", "options": ["Senja Hangat (Oranye-Ungu)", "Pagi Cerah (Teal-Krem)"], "default": "Senja Hangat (Oranye-Ungu)"},
        ],
    },
    "lemo_satellite": {
        "headline": "Kebutuhan Khusus · Peta Taktis, Geospasial & Radar Kapasitas",
        "direction": "Tampilkan peta wilayah/jaringan dengan sapuan radar taktis dan 3 titik koordinat kapasitas atau lonjakan permintaan wilayah.",
        "avoid": "Jangan membiarkan titik peta tanpa label metrik kapasitas yang jelas.",
        "recommended_inputs": ["Cakupan Wilayah Peta", "3 Titik Node Wilayah & Angka Kapasitas"],
        "fields": [
            {"key": "map_region", "label": "Wilayah / Cakupan Jaringan", "type": "text", "placeholder": "Mis: Jaringan Regional NusaNet · Akses Digital +60%", "default": "NUSANET TELEMETRY · AKSES DIGITAL +60%"},
            {"key": "geo_nodes", "label": "3 Titik Node Peta (pisahkan koma)", "type": "text", "placeholder": "Mis: ZONA BARAT +60%, HUB NUSANET, ZONA TIMUR SLA", "default": "ZONA BARAT +60%, HUB NUSANET, ZONA TIMUR SLA"},
        ],
    },
    "lemo_teardown": {
        "headline": "Kebutuhan Khusus · Bedah Komponen Berlapis (Exploded View)",
        "direction": "Uraikan suatu sistem, produk, atau garis dasar kinerja menjadi 3 lempeng isometrik terpisah lengkap dengan garis penunjuk (callout) ke tiap lapisan.",
        "avoid": "Jangan menumpuk lempeng terlalu rapat agar garis callout tiap lapisan terbaca jernih.",
        "recommended_inputs": ["Nama Sistem/Perangkat yang Dibedah", "Label Lapisan Atas, Tengah, & Bawah"],
        "fields": [
            {"key": "layer_top", "label": "Lapisan 1 (Atas — Hasil/Organisasi)", "type": "text", "placeholder": "Mis: Organisasi: Kepuasan 70 -> Target 80", "default": "Organisasi: Kepuasan 70 -> Target 80"},
            {"key": "layer_mid", "label": "Lapisan 2 (Tengah — Proses/Operasional)", "type": "text", "placeholder": "Mis: Operasional: Aktivasi 6 -> Target 3 Hari", "default": "Operasional: Aktivasi 6 -> Target 3 Hari"},
            {"key": "layer_bot", "label": "Lapisan 3 (Bawah — Pondasi/Karyawan)", "type": "text", "placeholder": "Mis: Karyawan: Pelatihan 3 -> 10 Jam/Kuartal", "default": "Karyawan: Pelatihan 3 -> 10 Jam/Kuartal"},
        ],
    },
    "isometric_tech": {
        "headline": "Kebutuhan Khusus · Isometrik 2.5D Cloud & Arsitektur Aliran Data",
        "direction": "Gambarkan 1 hub inti di tengah yang terhubung dengan 3 modul isometrik di sekelilingnya disertai aliran paket data bercahaya.",
        "avoid": "Jangan melupakan arah aliran data dari input menuju hub inti hingga output layanan.",
        "recommended_inputs": ["Nama Hub Sistem Inti", "3 Node Modul Terhubung"],
        "fields": [
            {"key": "core_hub", "label": "Hub Sistem Inti (Tengah)", "type": "text", "placeholder": "Mis: ALUR ONBOARDING", "default": "ALUR ONBOARDING"},
            {"key": "connected_nodes", "label": "3 Node Terhubung (Kiri, Kanan, Bawah — pisahkan koma)", "type": "text", "placeholder": "Mis: OTOMASI 58%, CEK BUKTI DATA, TARGET 3 HARI", "default": "OTOMASI 58%, CEK BUKTI DATA, TARGET 3 HARI"},
        ],
    },
    "manim_science": {
        "headline": "Kebutuhan Khusus · Grafik Kuantitatif & Rumus Presisi (Manim Style)",
        "direction": "Lukis kurva pertumbuhan atau penurunan KPI di atas bidang koordinat gelap lengkap dengan rumus/target kuantitatif di sudut atas.",
        "avoid": "Jangan menampilkan kurva tanpa satuan sumbu dan angka pembanding (Baseline -> Target).",
        "recommended_inputs": ["Persamaan / Target Kuantitatif", "Nilai Awal (Baseline) -> Nilai Target"],
        "fields": [
            {"key": "formula_text", "label": "Rumus / Persamaan Target KPI", "type": "text", "placeholder": "Mis: CSAT: 70 -> Target 80 (+10 Poin)", "default": "Organisasi: CSAT 70 -> Target 80 (+10 Poin)"},
            {"key": "baseline_target", "label": "Rincian Baseline ke Target Lainnya", "type": "text", "placeholder": "Mis: SLA 6->3 Hari · Jam Latih 3->10 Jam", "default": "SLA 6 -> 3 Hari | Pelatihan 3 -> 10 Jam"},
        ],
    },
    "data_infographic": {
        "headline": "Kebutuhan Khusus · Dashboard Infografis Data (KPI, Bar & Donut)",
        "direction": "Kombinasikan 1 angka persentase utama di kiri, grafik batang perbandingan 4 metrik di tengah, dan cincin persentase (donut) di kanan.",
        "avoid": "Batasi maksimal 4 batang data dalam satu grafik agar perbandingan tinggi langsung terlihat.",
        "recommended_inputs": ["Angka KPI Utama (%)", "4 Nilai Batang Data", "Angka Donut Kanan (%)"],
        "fields": [
            {"key": "hero_kpi", "label": "Angka Sorotan Kiri + Sumber", "type": "text", "placeholder": "Mis: 86% — AI Mengubah Bisnis 2030", "default": "86% — AI Mengubah Bisnis 2030"},
            {"key": "bar_items", "label": "4 Batang Perbandingan (Label:Angka, pisahkan koma)", "type": "text", "placeholder": "Mis: AI:86, Digital:60, Otomasi:58, Biaya:50", "default": "AI:86, Digital:60, Otomasi:58, Biaya:50"},
            {"key": "donut_kpi", "label": "Angka Cincin Kanan (Donut %)", "type": "text", "placeholder": "Mis: 63% Hambatan Skill Gap", "default": "63% Hambatan Skill Gap"},
        ],
    },
    "motionmaxxing_keynote": {
        "headline": "Kebutuhan Khusus · Keynote Eksekutif (Dark Brand Minimalist)",
        "direction": "Tampilkan hanya SATU pernyataan strategis per babak dengan tipografi bersih, ruang gelap lega, dan deselerasi kamera halus berwibawa.",
        "avoid": "Dilarang menaruh banyak kartu kecil atau ikon ramai di panggung keynote direksi.",
        "recommended_inputs": ["Label Kecil Konteks Atas", "1 Pernyataan Utama Tegas", "1 Kalimat Penjelas di Bawah"],
        "fields": [
            {"key": "eyebrow_tag", "label": "Label Konteks Kecil di Atas", "type": "text", "placeholder": "Mis: PRINSIP EKSEKUTIF · NUSANET", "default": "KEYNOTE EKSEKUTIF · PRINSIP DATA NUSANET"},
            {"key": "keynote_headline", "label": "Pernyataan Utama (2–3 Kata Besar)", "type": "text", "placeholder": "Mis: PERTANYAAN AWAL", "default": "PERTANYAAN AWAL"},
            {"key": "keynote_sub", "label": "Kalimat Penegas di Bawah", "type": "text", "placeholder": "Mis: Angka survei global bukan kesimpulan otomatis bagi fungsi kita.", "default": "Angka survei global bukan kesimpulan otomatis bagi fungsi kita."},
        ],
    },
    "openmontage_doc": {
        "headline": "Kebutuhan Khusus · Dokumenter Real Footage + Clean Broadcast HUD",
        "direction": "Gunakan rekaman video lapangan nyata (atau stok sinematik) dengan bingkai viewfinder tipis, indikator REC/timecode, dan lower-third informasi observasi.",
        "avoid": "Jangan menutupi tengah footage dengan kotak infografis besar; biarkan visual lapangan berbicara.",
        "recommended_inputs": ["Folder Rekaman Footage / Kata Kunci Lokasi", "Judul Lower-Third Observasi", "Sub-teks Temuan Lapangan"],
        "fields": [
            {"key": "hud_location", "label": "Tag Lokasi / Kamera Atas", "type": "text", "placeholder": "Mis: OBSERVASI AKTIVASI NUSANET · 4K 30", "default": "OBSERVASI AKTIVASI NUSANET · 4K 30"},
            {"key": "lower_third_title", "label": "Judul Lower-Third Utama", "type": "text", "placeholder": "Mis: BASELINE AKTIVASI 6 HARI KERJA", "default": "OBSERVASI AKTIVASI NUSANET · BASELINE 6 HARI"},
            {"key": "lower_third_sub", "label": "Baris Penjelas Lower-Third", "type": "text", "placeholder": "Mis: Verifikasi titik hambat instalasi dari data internal fungsi", "default": "Verifikasi titik hambat instalasi dari data internal fungsi"},
        ],
    },
    "vertical_shorts": {
        "headline": "Kebutuhan Khusus · Micro-Learning Vertikal 9:16 (Reels / Shorts / TikTok)",
        "direction": "Kunci perhatian di 3 detik pertama lewat kalimat Hook kontras, jaga seluruh elemen penting di zona aman tengah 9:16, dan tutup dengan rangkuman padat.",
        "avoid": "Jangan menaruh teks di tepi bawah atau kanan bawah karena akan tertutup tombol UI TikTok/Reels.",
        "recommended_inputs": ["Kalimat Hook 3 Detik Pertama", "Poin Inti Cepat", "Platform Target 9:16"],
        "fields": [
            {"key": "short_hook", "label": "Kalimat Hook 3 Detik Pertama", "type": "text", "placeholder": "Mis: Pesaing klaim 24 jam, haruskah langsung ikut?", "default": "JANGAN ASAL IKUT PESAING!"},
            {"key": "short_takeaway", "label": "Ringkasan Padat Tengah Layar", "type": "text", "placeholder": "Mis: Cek 3 Sisi + 4 Saringan + Garis Dasar", "default": "3 SISI · 4 SARINGAN · GARIS DASAR"},
            {"key": "short_platform", "label": "Safe-Zone Platform Vertikal", "type": "select", "options": ["Universal 9:16 (Reels + TikTok + Shorts)", "LMS Mobile Micro-Learning"], "default": "Universal 9:16 (Reels + TikTok + Shorts)"},
        ],
    },
}

GOOGLE_FLOW_3D_AUTOMATION_SPEC: dict = {
    "id": "google_flow_3d_auto",
    "name": "Otomasi Produksi Animasi 3D Google Flow (Veo 3.1 · Native 4K)",
    "collection_url": "https://flow.google.com/project/c89e8aad-4a8b-4f84-b6b6-bcc42d8d2118/collection/58aab6dd-ffd6-4143-8fda-258686ae6391",
    "skill_path": ".agents/skills/produksi-3d-google-flow/SKILL.md",
    "note": "Style 3D dipisahkan dari galeri template lokal dan dijalankan otomatis via pipeline Google Flow AI Ultra (Nano Banana 2.1 + Veo 3.1 - Quality 4K) agar 100% bebas local morphing dan konsisten dengan Asset Master.",
    "pillars": [
        "1. Character Registration Terpisah: Portrait (1:1 #D5D9E0) + Body (16:9 3-Angle Turnaround) + Voice Lock",
        "2. Empty Master Location Plate 4 Sudut Kamera (LOC_01_A..D) + Orthographic Floor (SURF_01)",
        "3. Master Decorations & Props Terisolasi (DEC_01..XX, PROP_XX) — Zero Free-Improvisation",
        "4. Strict Start/End Frame Conditioning (ImagePaths wajib menyertakan Master Assets asli)",
        "5. Generate Murni Veo 3.1 - Quality + Download Native 4K + Smooth Cosine Audio Crossfade (-14.0 LUFS)",
    ],
}


def get_recipe_for_style(style_id: str) -> dict:
    return STYLE_RECIPES.get(style_id) or STYLE_RECIPES["sogtm_level3"]
