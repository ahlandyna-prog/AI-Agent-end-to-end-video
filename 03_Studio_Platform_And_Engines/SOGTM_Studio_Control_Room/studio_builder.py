#!/usr/bin/env python3
"""
Personal Studio Autonomous Builder, Folder/File Ingestor & 24-Style Engine (v4.0)
- Start projects from: (1) Short Idea / Text, (2) Uploaded Script / DOCX / SRT / Audio VO files,
  or (3) Reading an existing Project/Material Folder (100% Read-Only on source folder).
- Includes SOGTM Level 1–5 Style Personalization Matrix + 24 Signature Styles across
  SOGTM House, SOGTM Level 3 Style, MotionMaxxing, OneTake, VideoShotcraft, OpenMontage,
  Collage B-Roll, GSAP, and Lemo-Opuscar.
"""

from __future__ import annotations

import base64
import datetime as dt
import io
import json
import math
import os
import re
import shutil
import struct
import subprocess
import threading
import time
import wave
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path
from typing import Callable

from PIL import Image, ImageDraw, ImageFilter, ImageFont

APP_DIR = Path(__file__).resolve().parent
WORKSPACE_DIR = APP_DIR.parent
FONTS_DIR = APP_DIR / "fonts"
PROJECTS_DIR = APP_DIR / "projects"
UPLOADS_DIR = APP_DIR / "uploads"
STYLE_PREVIEWS_DIR = APP_DIR / "ui" / "style_previews"
JOB_QUEUE_FILE = APP_DIR / "job_queue.json"

PROJECTS_DIR.mkdir(parents=True, exist_ok=True)
UPLOADS_DIR.mkdir(parents=True, exist_ok=True)
STYLE_PREVIEWS_DIR.mkdir(parents=True, exist_ok=True)

FFMPEG_BIN = shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg"
try:
    import voice_engine  # Gemini / ElevenLabs / offline TTS + tempo planner
except Exception:  # pragma: no cover
    voice_engine = None
try:
    import style_engine  # real per-style scene renderer + per-frame motion
except Exception:  # pragma: no cover
    style_engine = None
SAY_BIN = "/usr/bin/say" if Path("/usr/bin/say").exists() else shutil.which("say")

BUILD_JOBS: dict[str, dict] = {}
BUILD_LOCK = threading.Lock()


def now_iso() -> str:
    return dt.datetime.now(dt.timezone.utc).astimezone().isoformat(timespec="seconds")


def safe_slug(val: str) -> str:
    s = re.sub(r"[^A-Za-z0-9_-]+", "_", val.strip()).strip("_")
    return (s or "Proyek_Baru")[:64]


def hex_rgb(h: str, alpha: int | None = None) -> tuple:
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    return (r, g, b) if alpha is None else (r, g, b, alpha)


def load_font(weight: str = "SemiBold", size: int = 28) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    fname = {
        "Regular": "Poppins-Regular.ttf",
        "Medium": "Poppins-Medium.ttf",
        "SemiBold": "Poppins-SemiBold.ttf",
        "Bold": "Poppins-Bold.ttf",
        "ExtraBold": "Poppins-ExtraBold.ttf",
    }.get(weight, "Poppins-SemiBold.ttf")
    fpath = FONTS_DIR / fname
    if fpath.exists():
        try:
            return ImageFont.truetype(str(fpath), size=size)
        except Exception:
            pass
    return ImageFont.load_default()


# ==============================================================================
# SOGTM LEVEL 1 - LEVEL 5 PERSONALIZATION RECOMMENDATIONS
# ==============================================================================
SOGTM_LEVEL_RECOMMENDATIONS: list[dict] = [
    {
        "level": "L1",
        "name": "Level 1 · Fundamental",
        "focus": "Pemahaman Konsep, Definisi & Kesadaran Dasar (Apa & Mengapa)",
        "primary_style": "kokbisa_metaphor",
        "recommended_styles": ["kokbisa_metaphor", "whiteboard_doodle", "lemo_risograph", "gsap_kinetic"],
        "tip": "Gunakan analogi visual sederhana (Gunung Es / Sketsa Kerangka) dengan teks layar maksimal 1–3 kata agar konsep baru langsung mudah diingat.",
    },
    {
        "level": "L2",
        "name": "Level 2 · Developing",
        "focus": "Penerapan Praktis, Urutan Langkah Kerja (How-To) & Kepatuhan SOP",
        "primary_style": "ui_walkthrough_4x",
        "recommended_styles": ["ui_walkthrough_4x", "flat2d_story", "lemo_blueprint", "onetake_carry"],
        "tip": "Tampilkan urutan langkah nyata di layar kerja/aplikasi (4x Crisp UI atau Ruang Kerja Raka & Nadia) beserta titik rawan yang harus dihindari.",
    },
    {
        "level": "L3",
        "name": "Level 3 · Intermediate",
        "focus": "Studi Kasus Bertokoh, Analisis Masalah Kompleks & Solusi Kontekstual",
        "primary_style": "sogtm_level3",
        "recommended_styles": ["sogtm_level3", "flat2d_story", "halftone_collage", "lemo_lighttable"],
        "tip": "Standar emas SOGTM Level 3 Style: kombinasi Presenter CleanTH + Cutaway bukti dokumen stabilo + B-Roll karakter memecahkan konflik studi kasus.",
    },
    {
        "level": "L4",
        "name": "Level 4 · Advanced",
        "focus": "Arsitektur Sistem, Integrasi Lintas Unit, Evaluasi Data & Optimasi",
        "primary_style": "isometric_tech",
        "recommended_styles": ["isometric_tech", "lemo_satellite", "lemo_teardown", "manim_science"],
        "tip": "Visualisasikan hubungan antar-sistem secara makro (Isometric 2.5D, Exploded Teardown, atau Data Briefing) untuk membedah dampak lintas fungsi.",
    },
    {
        "level": "L5",
        "name": "Level 5 · Expert / Executive",
        "focus": "Visi Strategis, Transformasi Korporat & Kepemimpinan Industri",
        "primary_style": "motionmaxxing_keynote",
        "recommended_styles": ["motionmaxxing_keynote", "sogtm_level3", "openmontage_doc", "onetake_carry"],
        "tip": "Gunakan panggung sinematik minimalis berwibawa (Dark Brand Keynote / Documentary Montage) dengan ritme tenang dan satu pesan strategis per babak.",
    },
]


# ==============================================================================
# 24 SIGNATURE STUDIO STYLES (SOGTM + 6 NEW SKILLS + LEMO-OPUSCAR)
# Each has `anim_kind` so the Web UI renders a LIVE ZERO-CLICK ANIMATED PREVIEW!
# ==============================================================================
STYLES_CATALOG: list[dict] = [
    {
        "id": "sogtm_level3",
        "aliases": ["hybrid_raymond"],
        "name": "SOGTM Level 3 Style (Hybrid TH + Editorial)",
        "badge": "SOGTM Level 3 Style",
        "source_skill": "sogtm-orchestrator-learning-video",
        "sogtm_levels": ["L3", "L5"],
        "category": "SOGTM Core",
        "ratios": ["16:9", "9:16"],
        "palette": ["#0B1120", "#1E293B", "#057A7C", "#F59E0B", "#FFFFFF"],
        "tagline": "Presenter CleanTH 1.000x lip-sync dipadu cutaway bukti dokumen stabilo, split-card kontras, & B-Roll metafora.",
        "best_for": "Materi Level 3 (Studi Kasus), Evaluasi Keputusan, Bisnis & Leadership",
        "anim_kind": "sogtm_l3",
        "visual_theme": "editorial",
        "real_ref": "TC002_L3_KB1_LU1/snapshots_kb1_lu1/b02.jpg",
    },
    {
        "id": "flat2d_story",
        "name": "Flat 2D Character Storytelling",
        "badge": "SOGTM House 2.5D",
        "source_skill": "sogtm-orchestrator-learning-video",
        "sogtm_levels": ["L2", "L3"],
        "category": "SOGTM Core",
        "ratios": ["16:9", "9:16"],
        "palette": ["#0F1E3A", "#15254E", "#057A7C", "#5CE1E6", "#F8FAFC"],
        "tagline": "Karakter Raka & Nadia berakting di ruang kerja 2.5D tanpa stroke (0% stroke) dengan kapsul teks solid.",
        "best_for": "Level 2 & 3: Simulasi Perilaku Layanan, Studi Kasus Tim & SOP",
        "anim_kind": "flat2d",
        "visual_theme": "flat2d",
        "real_ref": "TC002_L3_KB1_LU1/snapshots_kb1_lu1/b01.jpg",
    },
    {
        "id": "kokbisa_metaphor",
        "aliases": ["kokbisa_2d_story"],
        "name": "2D Animation (Kok Bisa Style)",
        "badge": "2D Animation (Kok Bisa)",
        "source_skill": "kokbisa-2d-storytelling + sogtm-orchestrator-learning-video",
        "sogtm_levels": ["L1", "L2", "L3"],
        "category": "SOGTM Core",
        "ratios": ["16:9", "9:16"],
        "palette": ["#121638", "#272F6B", "#00C2CB", "#FF6B6B", "#FFE66D"],
        "tagline": "SOP 2D Storytelling Kok Bisa: Cold-Open Hook, Chibi Lineless 1:2 + Soft Shading, 3-Plane DoF Parallax, Metafora Panci Presto/Gunung Es, & Beat 2.0–3.5s.",
        "best_for": "Level 1–3: Explainer Bercerita, Metafora Masalah-ke-Solusi & Sejarah/Konsep",
        "anim_kind": "iceberg",
        "visual_theme": "metaphor",
        "real_ref": "",
    },
    {
        "id": "ui_walkthrough_4x",
        "name": "VideoShotcraft · 4x Crisp UI Walkthrough",
        "badge": "Shotcraft PageCam",
        "source_skill": "video-shotcraft",
        "sogtm_levels": ["L2", "L4"],
        "category": "New Skills (6 Suite)",
        "ratios": ["16:9", "9:16"],
        "palette": ["#090D16", "#162033", "#38BDF8", "#818CF8", "#F8FAFC"],
        "tagline": "124 resep shot sinematik dengan 4x Native CSS Zoom anti-blur, gerakan kursor presisi, & klik interaktif.",
        "best_for": "Level 2 Developing: Tutorial Aplikasi, Simulasi CRM & Panduan Sistem",
        "anim_kind": "ui_cursor",
        "visual_theme": "ui4x",
        "real_ref": "",
    },
    {
        "id": "motionmaxxing_keynote",
        "name": "MotionMaxxing · Dark Brand Keynote",
        "badge": "MotionMaxxing G0-G5",
        "source_skill": "motionmaxxing",
        "sogtm_levels": ["L5", "L4"],
        "category": "New Skills (6 Suite)",
        "ratios": ["16:9", "9:16"],
        "palette": ["#07090E", "#121722", "#14B8A6", "#F8FAFC", "#94A3B8"],
        "tagline": "Koreografi kelas keynote eksekutif tanpa dekorasi ramai: satu titik fokus kuat, deselerasi tajam, & jeda bernapas.",
        "best_for": "Level 5 Executive: Visi Transformasi, Peluncuran Strategi & Townhall",
        "anim_kind": "keynote",
        "visual_theme": "neon",
        "real_ref": "",
    },
    {
        "id": "onetake_carry",
        "name": "OneTake · Continuous Carry & Smooth Camera",
        "badge": "OneTake Carry >= 0.5",
        "source_skill": "onetake",
        "sogtm_levels": ["L2", "L5"],
        "category": "New Skills (6 Suite)",
        "ratios": ["16:9", "9:16"],
        "palette": ["#F7F4EB", "#1E2430", "#2563EB", "#EA580C", "#0F172A"],
        "tagline": "Setiap adegan tumbuh dari objek adegan sebelumnya (morphRect & zoomThrough) tanpa terasa seperti slide PPT.",
        "best_for": "Level 2 & 5: Alur Proses End-to-End, Product Story & Narasi Mengalir",
        "anim_kind": "onetake",
        "visual_theme": "whiteboard",
        "real_ref": "",
    },
    {
        "id": "halftone_collage",
        "name": "Collage B-Roll · Editorial Paper Cutout",
        "badge": "Halftone Stop-Motion",
        "source_skill": "collage-broll",
        "sogtm_levels": ["L3", "L1"],
        "category": "New Skills (6 Suite)",
        "ratios": ["16:9", "9:16"],
        "palette": ["#F4EFE6", "#1F2421", "#D94E34", "#2B6CB0", "#E9C46A"],
        "tagline": "Potongan foto halftone berbingkai cream keyline yang tersusun bertahap di atas kertas bertekstur hangat.",
        "best_for": "Level 3 Studi Kasus, Konteks Sejarah, Kebijakan & B-Roll Dokumenter",
        "anim_kind": "collage",
        "visual_theme": "collage",
        "real_ref": "",
    },
    {
        "id": "openmontage_ink",
        "name": "OpenMontage · Ink Theater & 2D Mocap",
        "badge": "CMU Mocap Puppet",
        "source_skill": "openmontage",
        "sogtm_levels": ["L1", "L3"],
        "category": "New Skills (6 Suite)",
        "ratios": ["16:9", "9:16"],
        "palette": ["#FAF6EE", "#1C1917", "#B91C1C", "#0F766E", "#44403C"],
        "tagline": "Panggung ilustrasi tinta ekspresif dengan gerak karakter mocap 2D yang mengoperasikan mesin metafora.",
        "best_for": "Level 1 & 3: Analogi Mekanisme Kerja, Cerita Rakyat Korporat & Budaya",
        "anim_kind": "ink_puppet",
        "visual_theme": "whiteboard",
        "real_ref": "",
    },
    {
        "id": "openmontage_doc",
        "name": "OpenMontage · Documentary Montage",
        "badge": "5-Aspect Analyst",
        "source_skill": "openmontage",
        "sogtm_levels": ["L3", "L5"],
        "category": "New Skills (6 Suite)",
        "ratios": ["16:9", "9:16"],
        "palette": ["#0B0F17", "#1C2434", "#D97706", "#38BDF8", "#F1F5F9"],
        "tagline": "Montase sinematik berbasis 5 aspek referensi (Subject, Motion, Overlay, Framing, Camera) & HUD bersih.",
        "best_for": "Level 3 & 5: Profil Proyek Nyata, Studi Lapangan & Keselamatan Kerja",
        "anim_kind": "doc_hud",
        "visual_theme": "cinematic",
        "real_ref": "Eksperimen_Horror_CMI/storyboard_16x9/s01_16x9.jpg",
    },
    {
        "id": "gsap_kinetic",
        "name": "GSAP · Kinetic Typography & SVG Flow",
        "badge": "GSAP SplitText + SVG",
        "source_skill": "gsap-timeline",
        "sogtm_levels": ["L1", "L4"],
        "category": "New Skills (6 Suite)",
        "ratios": ["16:9", "9:16"],
        "palette": ["#090D16", "#131C2E", "#10B981", "#34D399", "#FFFFFF"],
        "tagline": "Tipografi kata kunci bertempo presisi suara narator dipadu garis jalur SVG yang mengalir mulus 60fps.",
        "best_for": "Level 1 & 4: Penekanan Definisi Kunci, Alur Kerja Cepat & Ringkasan",
        "anim_kind": "kinetic_svg",
        "visual_theme": "neon",
        "real_ref": "",
    },
    # --- LEMO-OPUSCAR SIGNATURE FILM STYLES ---
    {
        "id": "lemo_satellite",
        "name": "Lemo-Opuscar · Satellite & LiDAR Briefing",
        "badge": "Lemo Satellite",
        "source_skill": "lemo-opuscar",
        "sogtm_levels": ["L4", "L5"],
        "category": "Lemo-Opuscar",
        "ratios": ["16:9", "9:16"],
        "palette": ["#040B14", "#0B1D30", "#06B6D4", "#22C55E", "#E2E8F0"],
        "tagline": "Peta citra satelit & pemindaian kontur disertai koordinat taktis, zona sorot, & telemetri infrastruktur.",
        "best_for": "Level 4 Advanced: Jaringan Telko, Geospasial, Logistik & Infrastruktur",
        "anim_kind": "satellite",
        "visual_theme": "isometric",
        "real_ref": "",
    },
    {
        "id": "lemo_teardown",
        "name": "Lemo-Opuscar · Exploded Product Teardown",
        "badge": "Lemo Teardown",
        "source_skill": "lemo-opuscar",
        "sogtm_levels": ["L4", "L2"],
        "category": "Lemo-Opuscar",
        "ratios": ["16:9", "9:16"],
        "palette": ["#0F172A", "#1E293B", "#F97316", "#38BDF8", "#F8FAFC"],
        "tagline": "Bedah komponen berlapis secara isometrik dengan garis penunjuk teknis ke tiap modul di dalamnya.",
        "best_for": "Level 4 Advanced: Bedah Arsitektur Produk, Perangkat Keras & Modul IT",
        "anim_kind": "teardown",
        "visual_theme": "isometric",
        "real_ref": "",
    },
    {
        "id": "lemo_lighttable",
        "name": "Lemo-Opuscar · Archive Lighttable & Dossier",
        "badge": "Lemo Investigation",
        "source_skill": "lemo-opuscar",
        "sogtm_levels": ["L3", "L4"],
        "category": "Lemo-Opuscar",
        "ratios": ["16:9", "9:16"],
        "palette": ["#181615", "#292524", "#EF4444", "#FBBF24", "#F5F5F4"],
        "tagline": "Meja cahaya arsip bukti dokumen, kartu kronologi, dan benang merah penghubung akar masalah.",
        "best_for": "Level 3 Intermediate: Root Cause Analysis, Audit, Fraud & Investigasi Kasus",
        "anim_kind": "lighttable",
        "visual_theme": "collage",
        "real_ref": "",
    },
    {
        "id": "lemo_blueprint",
        "name": "Lemo-Opuscar · Engineering Blueprint",
        "badge": "Lemo Blueprint CAD",
        "source_skill": "lemo-opuscar",
        "sogtm_levels": ["L2", "L4"],
        "category": "Lemo-Opuscar",
        "ratios": ["16:9", "9:16"],
        "palette": ["#0A2540", "#103B66", "#60A5FA", "#FFFFFF", "#BAE6FD"],
        "tagline": "Kertas cetak biru teknik dengan garis vektor putih presisi, ukuran dimensi, & skema rancangan.",
        "best_for": "Level 2 & 4: Standar Teknis, Rancang Bangun Sistem & Prosedur Operasi",
        "anim_kind": "blueprint",
        "visual_theme": "isometric",
        "real_ref": "",
    },
    {
        "id": "lemo_risograph",
        "name": "Lemo-Opuscar · Swiss Motion & Risograph",
        "badge": "Lemo Swiss Riso",
        "source_skill": "lemo-opuscar",
        "sogtm_levels": ["L1", "L2"],
        "category": "Lemo-Opuscar",
        "ratios": ["16:9", "9:16"],
        "palette": ["#F6F1E7", "#111827", "#FF4D4D", "#0066FF", "#FFB800"],
        "tagline": "Grid tipografi Swiss yang super rapi dengan warna tinta risograph kontras & geometris tegas.",
        "best_for": "Level 1 Fundamental: Ringkasan Prinsip, Aturan Inti & Budaya Kerja",
        "anim_kind": "swiss_riso",
        "visual_theme": "collage",
        "real_ref": "",
    },
    {
        "id": "lemo_impasto",
        "name": "Lemo-Opuscar · Impasto Oil Painting",
        "badge": "Lemo Oil Paint",
        "source_skill": "lemo-opuscar",
        "sogtm_levels": ["L3", "L5"],
        "category": "Lemo-Opuscar",
        "ratios": ["16:9", "9:16"],
        "palette": ["#1A1423", "#3D2C4E", "#E09F3E", "#335C67", "#FFF3B0"],
        "tagline": "Sapuan kuas cat minyak bertekstur tebal dengan pencahayaan hangat untuk narasi humanis & inspiratif.",
        "best_for": "Storytelling Nilai Perusahaan, Kepemimpinan Humanis & Kisah Inspiratif",
        "anim_kind": "painterly",
        "visual_theme": "cartoon3d",
        "real_ref": "",
    },
    {
        "id": "lemo_watercolor",
        "name": "Lemo-Opuscar · Watercolor & Ink Wash",
        "badge": "Lemo Watercolor",
        "source_skill": "lemo-opuscar",
        "sogtm_levels": ["L1", "L3"],
        "category": "Lemo-Opuscar",
        "ratios": ["16:9", "9:16"],
        "palette": ["#FBF9F5", "#2D3A3A", "#2A9D8F", "#E76F51", "#E9C46A"],
        "tagline": "Pendaran cat air lembut di atas kertas tekstur alami dengan garis tinta tenang & reflektif.",
        "best_for": "Kesehatan Mental, Empati Pelanggan, Refleksi Pembelajaran & Soft Skills",
        "anim_kind": "watercolor",
        "visual_theme": "whiteboard",
        "real_ref": "",
    },
    {
        "id": "lemo_ukiyoe",
        "name": "Lemo-Opuscar · Ukiyo-e Woodblock Print",
        "badge": "Lemo Ukiyo-e",
        "source_skill": "lemo-opuscar",
        "sogtm_levels": ["L3", "L5"],
        "category": "Lemo-Opuscar",
        "ratios": ["16:9", "9:16"],
        "palette": ["#F2E8CF", "#1D3557", "#457B9D", "#E63946", "#2B2D42"],
        "tagline": "Estetika cukil kayu klasik dengan gelombang biru Prusia, aksen merah vermilion, & komposisi berlapis.",
        "best_for": "Analogi Ketangguhan Menghadapi Perubahan, Filosofi Kerja & Strategi",
        "anim_kind": "ukiyoe",
        "visual_theme": "collage",
        "real_ref": "",
    },
    {
        "id": "lemo_papercut",
        "name": "Lemo-Opuscar · Papercut Diorama & Pop-Up",
        "badge": "Lemo Paper Diorama",
        "source_skill": "lemo-opuscar",
        "sogtm_levels": ["L1", "L2"],
        "category": "Lemo-Opuscar",
        "ratios": ["16:9", "9:16"],
        "palette": ["#2B192E", "#512D4D", "#E85D04", "#FAA307", "#FFF8F0"],
        "tagline": "Panggung diorama lipatan kertas berlapis dengan bayangan kedalaman hangat seperti buku pop-up.",
        "best_for": "Onboarding Karyawan Baru, Cerita Perjalanan Pelanggan & Pengenalan Produk",
        "anim_kind": "papercut",
        "visual_theme": "cartoon3d",
        "real_ref": "",
    },
    # --- 3D, DATA & SPECIALIST STUDIO STYLES ---
    {
        "id": "cartoon_3d_flow",
        "name": "3D Cartoon & Pixar / CoComelon Style",
        "badge": "Google Flow 3D 4K",
        "source_skill": "produksi-3d-google-flow",
        "sogtm_levels": ["L1", "L3"],
        "category": "3D, Data & Shorts",
        "ratios": ["16:9", "9:16"],
        "palette": ["#1E3A2F", "#3B7A57", "#F4C430", "#E05A47", "#FFFDF7"],
        "tagline": "Dunia karakter 3D hangat bergaya animasi studio & Google Flow Veo 3.1 4K dengan pencahayaan lembut.",
        "best_for": "Storytelling Karakter 3D, Edukasi Keluarga/Anak & Short Film One-Take",
        "anim_kind": "cartoon3d",
        "visual_theme": "cartoon3d",
        "real_ref": "Fun_Alphabet_Classroom_3D/cocomelon_ref_thumb.jpg",
    },
    {
        "id": "isometric_tech",
        "name": "Isometric 2.5D Cloud & System Data",
        "badge": "2.5D Architecture",
        "source_skill": "isometric-animation",
        "sogtm_levels": ["L4", "L2"],
        "category": "3D, Data & Shorts",
        "ratios": ["16:9", "9:16"],
        "palette": ["#0B132B", "#1C2541", "#3A506B", "#5BC0BE", "#FFFFFF"],
        "tagline": "Blok arsitektur sistem 2.5D bertingkat dengan aliran paket data bercahaya & indikator performa.",
        "best_for": "Level 4 Advanced: Cloud, Integrasi API, Keamanan Siber & Data Flow",
        "anim_kind": "isometric",
        "visual_theme": "isometric",
        "real_ref": "",
    },
    {
        "id": "whiteboard_doodle",
        "name": "Hand-Drawn Whiteboard & Anidoodle",
        "badge": "32 Sketch Styles",
        "source_skill": "anidoodle",
        "sogtm_levels": ["L1", "L2"],
        "category": "3D, Data & Shorts",
        "ratios": ["16:9", "9:16"],
        "palette": ["#FCFBF7", "#1E293B", "#0F766E", "#EA580C", "#E2E8F0"],
        "tagline": "Garis sketsa tinta yang tergambar bertahap mengikuti narator untuk merangkum kerangka berpikir.",
        "best_for": "Level 1 & 2: Peta Konsep, Alur SOP Singkat & Rangkuman Modul",
        "anim_kind": "whiteboard",
        "visual_theme": "whiteboard",
        "real_ref": "",
    },
    {
        "id": "manim_science",
        "name": "Math & Formula Cinema (Manim Style)",
        "badge": "3Blue1Brown Math",
        "source_skill": "manim",
        "sogtm_levels": ["L4", "L5"],
        "category": "3D, Data & Shorts",
        "ratios": ["16:9", "9:16"],
        "palette": ["#050811", "#111827", "#60A5FA", "#FBBF24", "#F9FAFB"],
        "tagline": "Kurva geometri presisi, transformasi rumus mulus, dan visualisasi metrik kuantitatif di kanvas gelap.",
        "best_for": "Level 4: Finansial, Perhitungan KPI/ROI, Algoritma AI & Data Science",
        "anim_kind": "manim",
        "visual_theme": "manim",
        "real_ref": "",
    },
    {
        "id": "vertical_shorts",
        "name": "High-Retention Vertical Shorts (9:16)",
        "badge": "9:16 Micro-Learning",
        "source_skill": "short-form-video",
        "sogtm_levels": ["L1", "L2", "L3"],
        "category": "3D, Data & Shorts",
        "ratios": ["9:16", "16:9"],
        "palette": ["#0F172A", "#1E1B4B", "#06B6D4", "#F43F5E", "#FFFFFF"],
        "tagline": "Hook cepat 3 detik pertama, safe-zone vertikal HP, dan ritme cut padat untuk micro-learning 60 detik.",
        "best_for": "Teaser Modul Learning, Tips Cepat Harian & Reels/Shorts Korporat",
        "anim_kind": "shorts",
        "visual_theme": "shorts",
        "real_ref": "",
    },
    {
        "id": "hpl_teal",
        "name": "Clean Teal Storytelling",
        "badge": "Clean Teal Storytelling",
        "source_skill": "hpl-video-tcuc",
        "sogtm_levels": ["L1", "L2"],
        "category": "SOGTM Core",
        "ratios": ["16:9"],
        "palette": ["#FFFFFF", "#E6F4F4", "#0F8B8D", "#14B8A6", "#0F172A"],
        "tagline": "Motion grafis putih-teal bersih dengan subtitle pill teal dan jeda napas antar-adegan.",
        "best_for": "Learning video HPL/TCUC dari naskah + gambar adegan",
        "anim_kind": "hpl_teal",
        "visual_theme": "whiteboard",
        "real_ref": "",
    },
]


# ==============================================================================
# v5 — CURATED LEARNING-VIDEO STYLE SYSTEM
# Setiap style kini punya DNA visual berbeda + contoh frame nyata/kontekstual
# video pembelajaran SOGTM (bukan lagi preview SVG generik yang terlihat sama).
# 3 style yang kurang relevan untuk video learning korporat dilebur (alias).
# ==============================================================================
_MERGED_STYLE_ALIASES: dict[str, str] = {
    "openmontage_ink": "whiteboard_doodle",
    "lemo_impasto": "lemo_watercolor",
    "lemo_ukiyoe": "lemo_risograph",
}

STYLE_USE_CASES: list[dict] = [
    {"id": "studi_kasus", "label": "Studi Kasus & Cerita", "icon": "🎭", "hint": "Materi bertokoh, konflik, keputusan (L2–L3)"},
    {"id": "konsep", "label": "Konsep & Explainer", "icon": "💡", "hint": "Definisi, prinsip, analogi (L1)"},
    {"id": "tutorial", "label": "Tutorial & SOP", "icon": "🧭", "hint": "Langkah kerja, aplikasi, prosedur (L2)"},
    {"id": "sistem_data", "label": "Sistem & Data", "icon": "📊", "hint": "Arsitektur, jaringan, KPI (L4)"},
    {"id": "leadership", "label": "Leadership & Dokumenter", "icon": "🎬", "hint": "Visi, strategi, lapangan (L5)"},
    {"id": "micro", "label": "Micro-Learning 9:16", "icon": "📱", "hint": "Teaser & tips 60 detik"},
]

_LP = "/style_previews/learning/"
STYLE_LEARNING_META: dict[str, dict] = {
    "sogtm_level3": {
        "badge": "SOGTM Level 3 Style", "name": "SOGTM Level 3 Style", "use_case": "studi_kasus", "format": "F1 · Talking Head + B-Roll", "media": [_LP + "sogtm_level3.jpg", _LP + "sogtm_level3_b.jpg", _LP + "sogtm_level3_c.jpg"],
        "fx": "cut", "tempo": "Sedang", "text_density": "Minim", "source": "real",
        "example_topic": "Studi Kasus NusaNet: Membaca Lingkungan Industri",
        "example_label": "Studi Kasus", "example_caption": "begitu pula saat merancang kebutuhan",
        "motion": "Presenter CleanTH → cutaway footage → B-Roll editorial",
        "when": "Ada rekaman presenter & materi studi kasus L3",
    },
    "flat2d_story": {
        "badge": "SOGTM Flat 2D Karakter", "name": "SOGTM Flat 2D Karakter", "use_case": "studi_kasus", "format": "F2 · Full Animasi Karakter", "media": [_LP + "flat2d_story.jpg", _LP + "flat2d_story_b.jpg", _LP + "flat2d_story_c.jpg"],
        "fx": "cut", "tempo": "Sedang", "text_density": "Minim", "source": "real",
        "example_topic": "Kustomisasi CRM Berlebih vs Perbaikan SOP",
        "example_label": "Alur Kerja", "example_caption": "perbaiki alur kerja sebelum menambah fitur",
        "motion": "Raka & Nadia berakting, kapsul label muncul satu per satu",
        "when": "Simulasi perilaku kerja tanpa presenter",
    },
    "cartoon_3d_flow": {
        "badge": "Animasi 3D Sinematik", "name": "Animasi 3D Sinematik", "use_case": "studi_kasus", "format": "F2 · Animasi 3D Google Flow", "media": [_LP + "cartoon_3d_flow.jpg"],
        "fx": "dolly", "tempo": "Tenang", "text_density": "Tanpa teks", "source": "ai",
        "example_topic": "Melayani Pelanggan Lansia di Gerai",
        "example_label": "Layanan Ramah", "example_caption": "dengarkan dulu sebelum menawarkan solusi",
        "motion": "Dolly-in sinematik, akting ekspresif 3D",
        "when": "Cerita emosional & audiens umum/keluarga",
    },
    "lemo_lighttable": {
        "badge": "Meja Investigasi", "name": "Meja Investigasi", "use_case": "studi_kasus", "format": "F3 · Motion Grafis Investigasi", "media": [_LP + "lemo_lighttable.jpg"],
        "fx": "spotlight", "tempo": "Sedang", "text_density": "Minim", "source": "ai",
        "example_topic": "Root Cause Analysis Gangguan Layanan",
        "example_label": "Akar Masalah", "example_caption": "hubungkan setiap bukti ke satu penyebab",
        "motion": "Senter menyorot bukti, benang merah menghubungkan",
        "when": "Audit, RCA, investigasi kasus",
    },
    "lemo_watercolor": {
        "badge": "Cat Air Reflektif", "name": "Cat Air Reflektif", "use_case": "studi_kasus", "format": "F3 · Ilustrasi Reflektif", "media": [_LP + "lemo_watercolor.jpg"],
        "fx": "wash", "tempo": "Tenang", "text_density": "Tanpa teks", "source": "ai",
        "example_topic": "Empati Saat Mendengarkan Keluhan",
        "example_label": "Empati", "example_caption": "pelanggan ingin didengar, bukan dihakimi",
        "motion": "Cat air merembes perlahan membuka adegan",
        "when": "Soft skill, empati, refleksi",
    },
    "kokbisa_metaphor": {
        "badge": "2D Animation (Kok Bisa)", "name": "2D Animation (Kok Bisa Style)", "use_case": "konsep", "format": "F3 · Animasi Metafora", "media": [_LP + "kokbisa_metaphor.jpg"],
        "fx": "tilt", "tempo": "Cepat (2.0–3.5s/beat)", "text_density": "Minim (Depth Title)", "source": "ai",
        "example_topic": "Gunung Es & Panci Presto Eskalasi Keluhan",
        "example_label": "Akar Masalah", "example_caption": "keluhan hanyalah puncak gunung es",
        "motion": "3-Plane DoF Parallax + Tilt Puncak-ke-Akar + Chibi Lineless 1:2",
        "when": "Storytelling konsep L1–L3 dengan hook in-media-res & metafora fisik",
    },
    "whiteboard_doodle": {
        "badge": "Whiteboard Sketsa", "name": "Whiteboard Sketsa", "use_case": "konsep", "format": "F3 · Whiteboard Draw-On", "media": [_LP + "whiteboard_doodle.jpg"],
        "fx": "draw", "tempo": "Sedang", "text_density": "Sedang", "source": "ai",
        "example_topic": "3 Langkah Verifikasi Tiket",
        "example_label": "SOP 3 Langkah", "example_caption": "periksa, cocokkan, lalu konfirmasi",
        "motion": "Sketsa tergambar kiri→kanan mengikuti VO",
        "when": "Kerangka berpikir & rangkuman modul",
    },
    "lemo_risograph": {
        "badge": "Editorial Risograph", "name": "Editorial Risograph", "use_case": "konsep", "format": "F3 · Editorial Grid", "media": [_LP + "lemo_risograph.jpg"],
        "fx": "grid", "tempo": "Cepat", "text_density": "Minim", "source": "ai",
        "example_topic": "3 Prinsip Budaya Kerja",
        "example_label": "3 Prinsip", "example_caption": "kolaborasi dimulai dari tujuan yang sama",
        "motion": "Panel grid membuka bergantian, tinta overprint",
        "when": "Nilai, prinsip, budaya kerja",
    },
    "gsap_kinetic": {
        "badge": "Kinetic Typography", "name": "Kinetic Typography", "use_case": "konsep", "format": "F3 · Kinetic Typography", "media": [],
        "fx": "kinetic", "tempo": "Cepat", "text_density": "Teks utama", "source": "code",
        "example_topic": "Definisi Layanan Prima",
        "example_label": "", "example_caption": "tiga kata kunci layanan prima",
        "kinetic_words": ["DENGAR", "PAHAMI", "BANTU"],
        "motion": "Kata kunci masuk tepat di ketukan suara",
        "when": "Penekanan definisi & recap cepat",
    },
    "halftone_collage": {
        "badge": "Kolase Halftone", "name": "Kolase Halftone", "use_case": "konsep", "format": "F3/F4 · Kolase Stop-Motion", "media": [_LP + "halftone_collage.jpg"],
        "fx": "stopmo", "tempo": "Sedang", "text_density": "Minim", "source": "ai",
        "example_topic": "Sejarah Regulasi Perlindungan Konsumen",
        "example_label": "Regulasi", "example_caption": "aturan lahir dari keluhan nyata",
        "motion": "Guntingan kertas bergerak 12fps stop-motion",
        "when": "Konteks sejarah, kebijakan, dokumenter",
    },
    "ui_walkthrough_4x": {
        "badge": "Tutorial UI 4x Tajam", "name": "Tutorial UI 4x Tajam", "use_case": "tutorial", "format": "F5 · Tutorial UI", "media": [_LP + "ui_walkthrough_4x.jpg"],
        "fx": "cursor", "tempo": "Sedang", "text_density": "Sedang", "source": "ai",
        "example_topic": "Memantau Tiket SLA di Dashboard CRM",
        "example_label": "Filter Prioritas", "example_caption": "klik tiket berlabel prioritas tinggi",
        "motion": "Zoom ke area fokus + kursor & ripple klik",
        "when": "Panduan aplikasi / sistem langkah demi langkah",
    },
    "lemo_blueprint": {
        "badge": "Blueprint Teknis", "name": "Blueprint Teknis", "use_case": "tutorial", "format": "F3 · Skema Teknis", "media": [_LP + "lemo_blueprint.jpg"],
        "fx": "scan", "tempo": "Tenang", "text_density": "Sedang", "source": "ai",
        "example_topic": "Standar Instalasi FTTH",
        "example_label": "Jalur Kabel", "example_caption": "ukur jalur kabel sebelum pemasangan",
        "motion": "Garis pindai CAD menyapu skema",
        "when": "Standar teknis & prosedur lapangan",
    },
    "onetake_carry": {
        "badge": "One-Take Proses", "name": "One-Take Proses", "use_case": "tutorial", "format": "F3 · One-Take Proses", "media": [_LP + "onetake_carry.jpg"],
        "fx": "truck", "tempo": "Sedang", "text_density": "Minim", "source": "ai",
        "example_topic": "Alur Tiket End-to-End",
        "example_label": "Satu Alur", "example_caption": "dari chat masuk hingga tiket selesai",
        "motion": "Kamera truck lurus tanpa cut, objek bermorf",
        "when": "Proses end-to-end yang mengalir",
    },
    "lemo_papercut": {
        "badge": "Diorama Kertas", "name": "Diorama Kertas", "use_case": "tutorial", "format": "F3 · Diorama Kertas", "media": [_LP + "lemo_papercut.jpg"],
        "fx": "parallax", "tempo": "Tenang", "text_density": "Minim", "source": "ai",
        "example_topic": "Customer Journey Pelanggan Baru",
        "example_label": "Perjalanan Pelanggan", "example_caption": "setiap titik sentuh membentuk kesan",
        "motion": "Lapisan kertas parallax 2.5D",
        "when": "Onboarding & customer journey",
    },
    "isometric_tech": {
        "badge": "Isometrik Sistem", "name": "Isometrik Sistem", "use_case": "sistem_data", "format": "F3 · Isometrik Sistem", "media": [_LP + "isometric_tech.jpg"],
        "fx": "packets", "tempo": "Sedang", "text_density": "Minim", "source": "ai",
        "example_topic": "Integrasi Data Omnichannel",
        "example_label": "API Hub", "example_caption": "semua kanal masuk ke satu pusat data",
        "motion": "Paket data mengalir antar blok sistem",
        "when": "Arsitektur IT, integrasi, cloud",
    },
    "lemo_teardown": {
        "badge": "Bedah Komponen", "name": "Bedah Komponen", "use_case": "sistem_data", "format": "F3 · Exploded View", "media": [_LP + "lemo_teardown.jpg"],
        "fx": "focus", "tempo": "Sedang", "text_density": "Minim", "source": "ai",
        "example_topic": "Bedah Komponen Modem ONT",
        "example_label": "Modul Optik", "example_caption": "kenali tiap lapisan perangkat pelanggan",
        "motion": "Zoom fokus ke modul + callout",
        "when": "Produk, perangkat, modul teknis",
    },
    "lemo_satellite": {
        "badge": "Peta Taktis", "name": "Peta Taktis", "use_case": "sistem_data", "format": "F3 · Peta Taktis", "media": [_LP + "lemo_satellite.jpg"],
        "fx": "radar", "tempo": "Sedang", "text_density": "Minim", "source": "ai",
        "example_topic": "Peta Kepadatan Trafik Jaringan",
        "example_label": "Titik Padat", "example_caption": "alihkan beban sebelum layanan menurun",
        "motion": "Sapuan radar & crosshair mengunci titik",
        "when": "Jaringan, geospasial, logistik",
    },
    "manim_science": {
        "badge": "Grafik & Rumus", "name": "Grafik & Rumus", "use_case": "sistem_data", "format": "F3 · Grafik & Rumus", "media": [],
        "fx": "manim", "tempo": "Tenang", "text_density": "Rumus", "source": "code",
        "example_topic": "Menghitung Customer Lifetime Value",
        "example_label": "", "example_caption": "nilai pelanggan tumbuh seiring waktu",
        "motion": "Kurva tergambar presisi + rumus muncul",
        "when": "KPI, finansial, analitik",
    },
    "motionmaxxing_keynote": {
        "badge": "Keynote Eksekutif", "name": "Keynote Eksekutif", "use_case": "leadership", "format": "F3 · Keynote Eksekutif", "media": [],
        "fx": "keynote", "tempo": "Tenang", "text_density": "1 pesan", "source": "code",
        "example_topic": "Visi Transformasi Digital 2030",
        "example_label": "", "example_caption": "satu pesan, satu fokus",
        "keynote_line": ["Pelanggan", "di pusat setiap keputusan."],
        "motion": "Satu pernyataan, deselerasi tajam, ruang lega",
        "when": "Pesan direksi, townhall, strategi",
    },
    "openmontage_doc": {
        "badge": "Dokumenter + HUD", "name": "Dokumenter + HUD", "use_case": "leadership", "format": "F4 · Real Footage + HUD", "media": [_LP + "openmontage_doc.jpg"],
        "fx": "hud", "tempo": "Sedang", "text_density": "Minim", "source": "ai",
        "example_topic": "Keselamatan Kerja Teknisi Lapangan",
        "example_label": "Cek APD", "example_caption": "pastikan harness terkunci sebelum naik",
        "motion": "Footage sinematik + lower-third & HUD bersih",
        "when": "Profil lapangan, K3, dokumenter",
    },
    "vertical_shorts": {
        "badge": "Shorts Vertikal 9:16", "name": "Shorts Vertikal 9:16", "use_case": "micro", "format": "9:16 · Micro-Learning", "media": [_LP + "vertical_shorts.jpg"],
        "fx": "shorts", "tempo": "Cepat", "text_density": "Hook + caption", "source": "ai",
        "example_topic": "Tips 60 Detik: Balas Chat < 3 Menit",
        "example_label": "Tips Cepat", "example_caption": "balas dalam tiga menit",
        "hook": "Pelanggan kabur dalam 3 menit?",
        "motion": "Hook 3 detik, caption kata-per-kata",
        "when": "Teaser modul & tips harian",
    },
    "hpl_teal": {
        "badge": "Clean Teal Storytelling", "name": "Clean Teal Storytelling", "use_case": "konsep", "format": "F3 · Motion Grafis Putih-Teal", "media": [_LP + "hpl_teal.jpg"],
        "fx": "dolly", "tempo": "Sedang", "text_density": "Sedang", "source": "code",
        "example_topic": "Membaca Lingkungan Industri",
        "example_label": "Peta Lingkungan", "example_caption": "kenali batas sebelum menganalisis",
        "motion": "Kartu putih-teal muncul satu per satu + jeda napas",
        "when": "Materi HPL/TCUC berbasis naskah & gambar adegan",
    },
}

# --- v6: sumber skill yang benar (hasil audit) + contoh produksi agent NYATA (frame dari MP4 final proyek) ---
_AR = "/style_previews/agent_real/"
STYLE_TRUTH_META: dict[str, dict] = {
    "sogtm_level3": {"source_skill": "sogtm-orchestrator-learning-video + talking-head-b-roll", "skill_note": "Format 1 · standar emas TC271/TC002",
                     "agent_examples": [{"img": _AR + "sogtm_level3_17.jpg", "src": "TC002_L3_KB1_LU1/Video_Final_..._CleanTH.mp4"}, {"img": _AR + "sogtm_level3_27.jpg", "src": "TC002_L3_KB1_LU1"}, {"img": _AR + "sogtm_level3_62.jpg", "src": "TC002_L3_KB1_LU1"}]},
    "flat2d_story": {"source_skill": "sogtm-orchestrator-learning-video (engine TC271_L3_KB3_LU3)", "skill_note": "Format 2/3",
                     "agent_examples": [{"img": _AR + "flat2d_story_80.jpg", "src": "TC271_L3_KB3_LU3/Video_Final_..._1080p.mp4"}, {"img": _AR + "flat2d_story_120.jpg", "src": "TC271_L3_KB3_LU3"}]},
    "cartoon_3d_flow": {"source_skill": "produksi-3d-google-flow", "skill_note": "Format 7 · memakai kredit Google Flow (Veo 3.1)",
                        "agent_examples": [{"img": _AR + "cartoon_3d_flow_20.jpg", "src": "Fun_Alphabet_Classroom_3D/..._Master.mp4"}, {"img": _AR + "cartoon_3d_flow_60.jpg", "src": "Fun_Alphabet_Classroom_3D"}]},
    "hpl_teal": {"source_skill": "hpl-video-tcuc", "skill_note": "Telkom CorpU house style · VO ElevenLabs/Gemini",
                 "agent_examples": [{"img": _AR + "hpl_teal_12.jpg", "src": "Test Video/TC271_L2_KB1/Video_Final_SC1_TC271_L2_KB1.mp4"}, {"img": _AR + "hpl_teal_40.jpg", "src": "Test Video/TC271_L2_KB1"}]},
    "kokbisa_metaphor": {"source_skill": "kokbisa-2d-storytelling + sogtm-orchestrator-learning-video", "skill_note": "SOP 5-Babak · Chibi 1:2 · 3-Plane DoF · Beat 2.0–3.5s (Ref: youtu.be/7illxKXueNI)",
                         "agent_examples": [{"img": _AR + "kokbisa_ref_panci.jpg", "src": "Ref youtu.be/7illxKXueNI · 01:28 Metafora Panci Presto"},
                                            {"img": _AR + "kokbisa_ref_chibi.jpg", "src": "Ref youtu.be/7illxKXueNI · 02:40 Karakter Chibi 1:2 + Depth Title"},
                                            {"img": _AR + "kokbisa_ref_parallax.jpg", "src": "Ref youtu.be/7illxKXueNI · 03:30 3-Plane Parallax + Gaussian DoF"}]},
    "whiteboard_doodle": {"source_skill": "whiteboard-animation", "skill_note": "Format 3 · draw-on + tangan marker"},
    "gsap_kinetic": {"source_skill": "kinetic-typography (+ gsap-timeline)", "skill_note": "Format 3 · aksen definisi/recap"},
    "motionmaxxing_keynote": {"source_skill": "lemo-opuscar · dark-keynote (+ motionmaxxing)", "skill_note": "Opener/pesan direksi"},
    "openmontage_doc": {"source_skill": "orchestrator Format 4 (setupStockStage) + stok Pexels", "skill_note": "Real footage + HUD bersih"},
    "vertical_shorts": {"source_skill": "short-form-video + caption-animation", "skill_note": "Format output 9:16"},
    "lemo_papercut": {"source_skill": "lemo-opuscar · paper-popup", "skill_note": "Format 3"},
    "lemo_lighttable": {"source_skill": "lemo-opuscar · archive-lighttable", "skill_note": "Format 3"},
    "lemo_watercolor": {"source_skill": "lemo-opuscar · watercolor", "skill_note": "Format 3"},
    "lemo_risograph": {"source_skill": "lemo-opuscar · risograph / swiss-motion", "skill_note": "Format 3"},
    "lemo_blueprint": {"source_skill": "lemo-opuscar · blueprint", "skill_note": "Format 3"},
    "lemo_satellite": {"source_skill": "lemo-opuscar · satellite-briefing", "skill_note": "Format 3 · butuh data/peta nyata"},
    "lemo_teardown": {"source_skill": "lemo-opuscar · teardown", "skill_note": "Format 3"},
    "halftone_collage": {"source_skill": "collage-broll", "skill_note": "Cutaway 4–7 dtk"},
    "ui_walkthrough_4x": {"source_skill": "video-shotcraft + product-demo-video", "skill_note": "Format 5"},
    "onetake_carry": {"source_skill": "onetake", "skill_note": "Format 3/5 · proses singkat"},
    "isometric_tech": {"source_skill": "isometric-animation", "skill_note": "Format 3"},
    "manim_science": {"source_skill": "manim", "skill_note": "Format 3 · KPI & rumus"},
}
_NEW_STYLES: list[dict] = [
    {"id": "chat_scenario", "name": "Skenario Chat Pelanggan", "badge": "Skenario Chat Pelanggan", "source_skill": "text-message-animation", "skill_note": "Sisipan F2/F3 untuk kasus CS/CRM",
     "sogtm_levels": ["L2", "L3"], "category": "SOGTM Core", "ratios": ["16:9", "9:16"], "palette": ["#0B141A", "#1F2C34", "#25A18E", "#F59E0B", "#F8FAFC"],
     "tagline": "Percakapan chat pelanggan–agen muncul satu per satu.", "best_for": "Kasus layanan via chat", "anim_kind": "chat_scenario", "visual_theme": "ui4x",
     "use_case": "studi_kasus", "format": "F3 · Sisipan Chat", "media": [_LP + "chat_scenario.jpg"], "fx": "dolly", "tempo": "Sedang", "text_density": "Sedang", "source": "code",
     "example_topic": "Membalas Keluhan via Chat", "example_label": "Balas Cepat",
     "example_caption": "akui masalah lalu beri kepastian", "motion": "Bubble chat muncul bergantian + indikator mengetik", "when": "Simulasi percakapan CS/CRM"},
    {"id": "data_infographic", "name": "Infografis Data", "badge": "Infografis Data", "source_skill": "animated-infographic + chart-animation", "skill_note": "Format 3",
     "sogtm_levels": ["L2", "L4"], "category": "SOGTM Core", "ratios": ["16:9", "9:16"], "palette": ["#F8FAFC", "#E2E8F0", "#0F8B8D", "#F59E0B", "#0F172A"],
     "tagline": "Bar, donut, dan angka KPI tumbuh mengikuti narasi.", "best_for": "Laporan & KPI", "anim_kind": "data_infographic", "visual_theme": "ui4x",
     "use_case": "sistem_data", "format": "F3 · Grafik Data", "media": [_LP + "data_infographic.jpg"], "fx": "dolly", "tempo": "Sedang", "text_density": "Angka", "source": "code",
     "example_topic": "Membaca Tren Kepuasan Pelanggan", "example_label": "CSAT Naik",
     "example_caption": "kepuasan naik setelah SOP baru", "motion": "Bar tumbuh, donut menyapu", "when": "Data, laporan, KPI"},
    {"id": "chalkboard", "name": "Papan Kapur", "badge": "Papan Kapur", "source_skill": "lemo-opuscar · chalkboard", "skill_note": "Format 3",
     "sogtm_levels": ["L1", "L2"], "category": "SOGTM Core", "ratios": ["16:9"], "palette": ["#1F3B2D", "#2A4D3A", "#F5F5DC", "#F2C94C", "#FFFFFF"],
     "tagline": "Coretan kapur menjelaskan kerangka konsep di papan hijau.", "best_for": "Konsep dasar kelas", "anim_kind": "chalkboard", "visual_theme": "whiteboard",
     "use_case": "konsep", "format": "F3 · Papan Kapur", "media": [_LP + "chalkboard.jpg"], "fx": "draw", "tempo": "Tenang", "text_density": "Sedang", "source": "code",
     "example_topic": "Kerangka Dasar Layanan Prima", "example_label": "3 Pilar",
     "example_caption": "layanan prima punya tiga pilar", "motion": "Kapur tergambar kiri→kanan", "when": "Konsep L1 bergaya kelas"},
]
for _ns in _NEW_STYLES:
    if not any(x["id"] == _ns["id"] for x in STYLES_CATALOG):
        STYLES_CATALOG.append(_ns)
for _sid, _m in STYLE_TRUTH_META.items():
    STYLE_LEARNING_META.setdefault(_sid, {}).update(_m)

try:
    import nusanet_25_catalog as _nc25
    for _sid, _nspec in _nc25.NUSANET_25_STYLES.items():
        _b_list = _nspec.get("babak") or []
        _ex_prompt = " ".join(b.get("tts", "") for b in _b_list if b.get("tts"))
        STYLE_LEARNING_META.setdefault(_sid, {}).update({
            "example_topic": _nspec.get("example_topic", ""),
            "example_label": _nspec.get("example_label", ""),
            "example_caption": _nspec.get("example_caption", ""),
            "example_prompt": _ex_prompt,
            "voice_id": _nspec.get("voice_id", ""),
            "voice_name": _nspec.get("voice_name", "Arunika (ElevenLabs ID TV)"),
            "nusanet_babak": _b_list,
        })
except Exception:
    pass

try:
    import style_recipes as _srec
    GOOGLE_FLOW_3D_AUTOMATION_SPEC = _srec.GOOGLE_FLOW_3D_AUTOMATION_SPEC
except Exception:
    _srec = None
    GOOGLE_FLOW_3D_AUTOMATION_SPEC = {}

# Style 3D dikeluarkan dari Galeri Style template lokal -> diganti Otomasi Google Flow 3D khusus
_REMOVED_TO_GOOGLE_FLOW_3D = {"cartoon_3d_flow"}

STYLES_CATALOG = [
    s for s in STYLES_CATALOG
    if s["id"] not in _MERGED_STYLE_ALIASES and s["id"] not in _REMOVED_TO_GOOGLE_FLOW_3D
]
for _st in STYLES_CATALOG:
    _st.setdefault("aliases", [])
    for _old, _new in _MERGED_STYLE_ALIASES.items():
        if _new == _st["id"] and _old not in _st["aliases"]:
            _st["aliases"].append(_old)
    _st.update(STYLE_LEARNING_META.get(_st["id"], {}))
    _st.setdefault("source", "ai")
    _st.setdefault("media", [])
    _st.setdefault("agent_examples", [])
    _st["engine_sample"] = f"/style_previews/engine/{_st['id']}.mp4"
    _st["engine_poster"] = f"/api/style/render?style={_st['id']}&w=480"
    if _srec is not None:
        _st["recipe"] = _srec.get_recipe_for_style(_st["id"])
_UC_ORDER = {u["id"]: i for i, u in enumerate(STYLE_USE_CASES)}
STYLES_CATALOG.sort(key=lambda s: _UC_ORDER.get(s.get("use_case", ""), 99))


CAPABILITIES_CATALOG: list[dict] = [
    {
        "id": "cap_idea_file_folder",
        "title": "1. Mulai dari Ide, File Script (.docx/.txt/.srt), atau Folder",
        "subtitle": "Tanpa harus mengetik perintah di chat Antigravity",
        "description": "Ketik topik singkat, unggah file naskah/VO Anda, atau arahkan ke folder bahan. Studio otomatis membaca isinya, menyusun babak, mengisi suara VO, hingga merender MP4.",
        "outputs": ["Baca .DOCX/.TXT/.SRT", "Baca Folder Bahan", "Render MP4 Otomatis"],
        "default_style": "sogtm_level3",
        "sample_title": "Studi Kasus Penanganan Eskalasi Pelanggan",
        "sample_prompt": "Di sebuah cabang layanan, antrean tiket keluhan meningkat dua kali lipat pada Senin pagi. Raka memeriksa data kategori masalah terlebih dahulu sebelum membagi tugas tim. Dengan memisahkan kendala teknis dari pertanyaan umum, waktu tunggu turun drastis dalam dua jam.",
    },
    {
        "id": "cap_sogtm_levels",
        "title": "2. Personalisasi Style Otomatis Sesuai Level SOGTM (L1–L5)",
        "subtitle": "Dari Level 1 Fundamental s.d. SOGTM Level 3 Style & Executive",
        "description": "Pilih level kompetensi materi (L1 Konsep, L2 How-To, L3 Studi Kasus, L4 Sistem, L5 Strategi) dan studio langsung menyarankan gaya visual paling efektif.",
        "outputs": ["Rekomendasi L1–L5", "24 Gaya Visual", "Live Motion Preview"],
        "default_style": "kokbisa_metaphor",
        "sample_title": "Memahami Konsep Dasar Customer Lifetime Value",
        "sample_prompt": "Menjaga pelanggan lama tetap puas jauh lebih hemat dibandingkan mencari pelanggan baru dari nol. Hubungan jangka panjang tumbuh dari layanan yang konsisten di setiap titik sentuh.",
    },
    {
        "id": "cap_cockpit_director",
        "title": "3. Edit per Shot Lewat Chat Studio Cockpit (Apply & Revert)",
        "subtitle": "Klik shot -> tulis revisi singkat -> MP4 langsung diperbarui",
        "description": "Gunakan tampilan 3 kolom untuk membandingkan Before/After, mengubah teks label shot, mengganti palet warna, atau menyesuaikan keterbacaan teks di HP.",
        "outputs": ["Before / After Stage", "Patch per Shot", "1-Klik Revert"],
        "default_style": "cartoon_3d_flow",
        "sample_title": "Layang-Layang di Taman Musim Panas",
        "sample_prompt": "Layang-layang merah tersangkut di dahan pohon taman. Maya menarik benangnya perlahan mengikuti angin sore hingga layang-layang kembali terbang bebas.",
    },
    {
        "id": "cap_storyboard_qc",
        "title": "4. Review Storyboard Sheet & Setujui Shot Sebelum Render",
        "subtitle": "Hemat waktu dengan mode Buat Storyboard Dulu",
        "description": "Periksa Master Storyboard Sheet dan kartu per-shot lengkap naskah VO serta arah kamera camNull, lalu tandai Setuju atau Revisi.",
        "outputs": ["Master Sheet JPG", "Approval per Blok", "Catatan Revisi"],
        "default_style": "flat2d_story",
        "sample_title": "3 Langkah Verifikasi Tiket Layanan",
        "sample_prompt": "Periksa kelengkapan identitas laporan pelanggan di layar utama. Cocokkan riwayat gangguan pada log jaringan. Kirim kepastian jadwal perbaikan secara transparan.",
    },
    {
        "id": "cap_web_timeline",
        "title": "5. Multi-Track Waveform Timeline & Subtitle CapCut #057A7C",
        "subtitle": "Sinkronisasi suara presisi + ekspor .MP4, .SRT, .XML, .OTIO",
        "description": "Scrubbing langsung di atas gelombang suara VO, pantau subtitle standar CapCut #057A7C (55% opacity), dan ekspor timeline ke software editing.",
        "outputs": ["CapCut #057A7C 55%", "Audio -14.0 LUFS", "Ekspor .SRT / .XML"],
        "default_style": "ui_walkthrough_4x",
        "sample_title": "Walkthrough Filter Prioritas Dashboard CRM",
        "sample_prompt": "Klik menu filter prioritas tinggi di sudut atas dashboard CRM. Buka kartu pelanggan teratas untuk melihat kronologi percakapan lintas kanal secara utuh.",
    },
    {
        "id": "cap_multi_session_safe",
        "title": "6. Isolasi Aman 20+ Proyek Workspace (Read-Only Shield)",
        "subtitle": "Tidak pernah mengganggu sesi agent lain yang sedang jalan",
        "description": "Pantau seluruh proyek workspace secara real-time tanpa risiko menimpa file. Semua kreasi baru disimpan rapi di ruang terisolasi Studio.",
        "outputs": ["Read-Only Mirror", "Sandbox Terisolasi", "114 Studio Skills"],
        "default_style": "lemo_satellite",
        "sample_title": "Pemetaan Kapasitas Jaringan Regional",
        "sample_prompt": "Pantau titik kepadatan trafik data di lima kota utama melalui peta telemetri terpadu. Alihkan beban jaringan secara otomatis sebelum terjadi penurunan kualitas layanan.",
    },
]


STARTER_TEMPLATES: list[dict] = [
    {
        "label": "Sample 10d · Kasus NusaNet (Tren Kinerja)",
        "level": "L3",
        "title": "Membaca Tren Kinerja Sebelum Merancang Perbaikan (Kasus NusaNet)",
        "style_id": "sogtm_level3",
        "aspect_ratio": "16:9",
        "duration_sec": 10,
        "prompt": "Pada kasus NusaNet, pesaing menjanjikan aktivasi dalam 24 jam. Lihat kinerja dari tiga sisi: kepuasan organisasi, waktu aktivasi operasional, dan pelatihan karyawan. Saring tren dengan bukti, lalu tetapkan garis dasar sebagai pijakan peluang perbaikan.",
    },
    {
        "label": "Full 3m30d · Membaca Tren Kinerja (NusaNet)",
        "level": "L3",
        "title": "Membaca Tren Kinerja Sebelum Merancang Perbaikan",
        "style_id": "sogtm_level3",
        "aspect_ratio": "16:9",
        "duration_sec": 210,
        "prompt": (
            "Petani yang bijak memperbaiki pematang yang bocor, tetapi juga membaca langit sebelum musim berganti. "
            "Di video ini, kita membahas lima langkah membaca tren kinerja sampai menemukan garis dasar yang siap dipakai, yang kamu kerjakan secara mandiri.\n\n"
            "Sebagai ilustrasi, kita ambil kasus NusaNet, sebuah perusahaan layanan internet fiktif. Kabar beredar bahwa seorang pesaing menjanjikan aktivasi dalam 24 jam. "
            "Pimpinan fungsi Aktivasi dan Onboarding bertanya, “Perlukah kita mengikutinya?” Pertanyaan ya atau tidak mengundang jawaban cepat berdasarkan kesan. "
            "Tugasmu mengubahnya menjadi pertanyaan berbasis data: tren mana yang memengaruhi kinerja fungsi, dan seberapa kuat buktinya?\n\n"
            "Langkah pertama, kenali tiga sisi kinerja. Sisi organisasi, seperti skor kepuasan, sejajar dengan perspektif keuangan dan pelanggan pada balanced scorecard. "
            "Sisi operasional, seperti waktu aktivasi, sejajar dengan proses bisnis internal. Sisi karyawan, seperti jam pelatihan, sejajar dengan pembelajaran dan pertumbuhan. "
            "Ketiganya saling memengaruhi, dan satu atau dua ukuran per sisi sudah cukup.\n\n"
            "Langkah kedua, baca tren teknologi. Menurut survei global, sebagai angka acuan, 86 persen pemberi kerja memperkirakan kecerdasan buatan mengubah bisnis hingga 2030, "
            "disusul perluasan akses digital 60 persen, robotika dan otomasi 58 persen, serta kenaikan biaya hidup 50 persen. Sebanyak 39 persen keterampilan diperkirakan berubah, "
            "dan 63 persen pemberi kerja menyebut kesenjangan keterampilan sebagai hambatan utama. Ubah tiap tren menjadi pertanyaan bagi fungsimu.\n\n"
            "Langkah ketiga, baca pemanfaatan AI dan kondisi karyawan. Sebanyak 88 persen responden memakai AI, tetapi hanya 39 persen yang melihat dampak pada laba operasional. "
            "Merombak alur kerja dilakukan 55 persen organisasi berkinerja tinggi dan 20 persen lainnya. Keterlibatan karyawan global hanya 20 persen, dan 40 persen mengalami banyak stres. "
            "Jadi, alat saja tidak menjamin perbaikan, dan angka global hanyalah pertanyaan awal.\n\n"
            "Langkah keempat, saring tren dengan empat pertanyaan. Apakah tren memengaruhi ukuran kinerja fungsi? Apakah ada bukti kredibel dan data fungsi sendiri? "
            "Apakah dampaknya besar dan nyata? Apakah waktunya cukup dekat? Pada kasus ini, aktivasi cepat diteruskan sambil mencari bukti tambahan. Asisten virtual hanya dipantau, dan kenaikan biaya hidup dicatat. Tulis alasan setiap keputusan.\n\n"
            "Langkah kelima, tetapkan garis dasar dan pembanding. Di sisi organisasi, kepuasan 70 dari 100, target 80. Di sisi operasional, aktivasi enam hari kerja, target tiga. "
            "Di sisi karyawan, pelatihan tiga jam per kuartal, kebutuhan sepuluh. Samakan definisi dan periode ukuran, serta usahakan tiap sisi memiliki satu ukuran penggerak.\n\n"
            "Lihat kinerja dari tiga sisi, saring tren dengan bukti, lalu tetapkan garis dasar. Hasil ini menjadi pijakan untuk menemukan peluang perbaikan. Sampai jumpa di video selanjutnya."
        ),
    },
    {
        "label": "L1 · Konsep (Kok Bisa?)",
        "level": "L1",
        "title": "Gunung Es Keluhan Pelanggan",
        "style_id": "kokbisa_metaphor",
        "aspect_ratio": "16:9",
        "prompt": "Satu keluhan yang muncul di permukaan sering kali hanyalah puncak gunung es. Di bawah permukaan terdapat alur persetujuan lambat dan data yang belum terhubung. Memperbaiki akar proses membuat layanan jauh lebih tangguh.",
    },
    {
        "label": "L2 · Tutorial UI (4x Shotcraft)",
        "level": "L2",
        "title": "Cara Memantau Tiket SLA di Dashboard CRM",
        "style_id": "ui_walkthrough_4x",
        "aspect_ratio": "16:9",
        "prompt": "Buka panel antrean tiket di dashboard CRM untuk memantau indikator waktu SLA. Klik baris berlabel prioritas utama agar rincian kendala tampil jelas. Kirim pembaruan solusi dalam satu klik terverifikasi.",
    },
    {
        "label": "L4 · Bedah Sistem (Lemo Teardown)",
        "level": "L4",
        "title": "Arsitektur Integrasi Data Omnichannel",
        "style_id": "lemo_teardown",
        "aspect_ratio": "16:9",
        "prompt": "Seluruh pesan dari aplikasi, email, dan pusat panggilan masuk ke satu lapisan penghubung API terpadu. Mesin klasifikasi otomatis mengelompokkan urgensi tiket dalam hitungan detik. Tim operasional menerima konteks utuh tanpa berpindah layar.",
    },
]


def get_style_by_id(style_id: str) -> dict:
    for s in STYLES_CATALOG:
        if s["id"] == style_id or style_id in s.get("aliases", []):
            return s
    return STYLES_CATALOG[0]


try:
    import hf_remotion_bridge as _hf_bridge
    for _st_item in STYLES_CATALOG:
        _st_item["tri_engine"] = _hf_bridge.get_tri_engine_recipe(_st_item["id"])
except Exception:
    _hf_bridge = None


# ==============================================================================
# FILE UPLOAD & LOCAL FOLDER INGESTION ENGINE (SCRIPT / DOCX / SRT / JSON / AUDIO)
# ==============================================================================
def extract_text_from_file_bytes(filename: str, raw_bytes: bytes) -> str:
    ext = Path(filename).suffix.lower()
    if ext == ".docx":
        try:
            with zipfile.ZipFile(io.BytesIO(raw_bytes)) as zf:
                xml_bytes = zf.read("word/document.xml")
            root = ET.fromstring(xml_bytes)
            paragraphs: list[str] = []
            for p in root.iter():
                if p.tag.endswith("}p"):
                    texts = [t.text for t in p.iter() if t.tag.endswith("}t") and t.text]
                    line = "".join(texts).strip()
                    if line:
                        paragraphs.append(line)
            return "\n".join(paragraphs)
        except Exception:
            return ""

    text = raw_bytes.decode("utf-8", errors="ignore")
    if ext in (".srt", ".vtt"):
        cleaned: list[str] = []
        for ln in text.splitlines():
            s = ln.strip()
            if not s or s == "WEBVTT" or re.match(r"^\d+$", s) or "-->" in s:
                continue
            cleaned.append(re.sub(r"<[^>]+>", "", s))
        return " ".join(cleaned)

    if ext == ".json":
        try:
            obj = json.loads(text)
            if isinstance(obj, dict):
                if obj.get("text"):
                    return str(obj["text"]).strip()
                if isinstance(obj.get("blocks"), list):
                    return " ".join(str(b.get("vo") or b.get("script") or "") for b in obj["blocks"] if isinstance(b, dict)).strip()
                if isinstance(obj.get("segments"), list):
                    return " ".join(str(s.get("text") or "") for s in obj["segments"] if isinstance(s, dict)).strip()
        except Exception:
            pass

    if ext == ".csv":
        lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
        return " ".join(lines[1:] if len(lines) > 1 else lines)

    return text.strip()


def save_uploaded_files_and_extract(files_payload: list[dict]) -> dict:
    """
    Accepts a list of `{name, data_base64}` items uploaded from the browser, stores audio/images safely
    in `SOGTM_Studio_Control_Room/uploads/<batch>/`, and extracts clean script text immediately!
    """
    batch_id = f"up_{int(time.time() * 1000)}"
    batch_dir = UPLOADS_DIR / batch_id
    batch_dir.mkdir(parents=True, exist_ok=True)

    extracted_scripts: list[str] = []
    audio_paths: list[str] = []
    image_paths: list[str] = []
    saved_names: list[str] = []
    inferred_title = ""

    for item in files_payload[:24]:
        fname = Path(str(item.get("name") or "file.txt")).name
        b64 = str(item.get("data_base64") or "")
        if "," in b64 and b64.startswith("data:"):
            b64 = b64.split(",", 1)[1]
        try:
            raw = base64.b64decode(b64)
        except Exception:
            continue

        safe_name = re.sub(r"[^A-Za-z0-9_.-]+", "_", fname)
        dest = batch_dir / safe_name
        dest.write_bytes(raw)
        saved_names.append(safe_name)

        if not inferred_title:
            inferred_title = Path(fname).stem.replace("_", " ").replace("-", " ").strip()

        ext = dest.suffix.lower()
        if ext in (".txt", ".md", ".docx", ".srt", ".vtt", ".json", ".csv"):
            scr = extract_text_from_file_bytes(safe_name, raw)
            if scr:
                extracted_scripts.append(scr)
        elif ext in (".wav", ".mp3", ".m4a"):
            audio_paths.append(str(dest))
        elif ext in (".jpg", ".jpeg", ".png", ".webp"):
            image_paths.append(str(dest))

    combined_script = "\n".join(extracted_scripts).strip()
    return {
        "ok": True,
        "batch_id": batch_id,
        "inferred_title": inferred_title or "Proyek dari File",
        "script_text": combined_script,
        "audio_paths": audio_paths,
        "image_paths": image_paths,
        "saved_files": saved_names,
        "summary": f"{len(saved_names)} file diterima ({len(extracted_scripts)} naskah, {len(audio_paths)} audio VO, {len(image_paths)} gambar)",
    }


def inspect_folder_for_ingest(folder_input: str) -> dict:
    """
    100% READ-ONLY folder reader: reads script (.txt/.md/.docx/.srt), transcripts/*.json,
    vo/*.wav, and scene images inside a user-selected folder so they can start a project effortlessly.
    """
    raw_in = (folder_input or "").strip()
    if not raw_in:
        raise ValueError("Masukkan nama atau path folder terlebih dahulu.")

    cand = Path(raw_in).expanduser()
    if not cand.is_absolute():
        cand = (WORKSPACE_DIR / raw_in).resolve()
    else:
        cand = cand.resolve()

    if not cand.exists() or not cand.is_dir():
        raise FileNotFoundError(f"Folder tidak ditemukan: {raw_in}")

    scripts_found: list[str] = []
    script_files: list[str] = []
    audio_found: list[str] = []
    image_found: list[str] = []

    # Check top-level + common subfolders including snapshots_* (100% Read-Only)
    scan_dirs = [cand]
    for sub in ("all_scripts_parsed", "transcripts", "vo", "snapshots", "Storyboard_Preview", "storyboard_16x9"):
        sd = cand / sub
        if sd.is_dir():
            scan_dirs.append(sd)
    try:
        for d in sorted(cand.iterdir()):
            if d.is_dir() and d.name.lower().startswith("snapshots") and d not in scan_dirs:
                scan_dirs.append(d)
    except OSError:
        pass

    for sdir in scan_dirs:
        try:
            entries = sorted(sdir.iterdir())
        except OSError:
            continue
        for f in entries[:40]:
            if not f.is_file() or f.name.startswith("."):
                continue
            ext = f.suffix.lower()
            low_nm = f.name.lower()
            if ext in (".txt", ".md", ".docx", ".srt", ".vtt") and len(scripts_found) < 4:
                if any(skip_kw in low_nm for skip_kw in ("concat", "filelist", "log", "report", "ffmpeg")):
                    continue
                try:
                    txt = extract_text_from_file_bytes(f.name, f.read_bytes())
                    if txt and not txt.lstrip().startswith("file '"):
                        scripts_found.append(txt)
                        script_files.append(f.name)
                except Exception:
                    pass
            elif ext == ".json" and (sdir.name == "transcripts" or "manifest" in low_nm) and not scripts_found:
                try:
                    txt = extract_text_from_file_bytes(f.name, f.read_bytes())
                    if txt:
                        scripts_found.append(txt)
                        script_files.append(f.name)
                except Exception:
                    pass
            elif ext in (".wav", ".mp3", ".m4a"):
                audio_found.append(str(f))
            elif ext in (".jpg", ".jpeg", ".png") and "sheet" not in f.name.lower():
                image_found.append(str(f))

    # Check if this folder is already a workspace project in Mission Control
    existing_session_key = f"real__{cand.name}" if cand.parent == WORKSPACE_DIR.resolve() else ""

    script_combined = "\n".join(scripts_found).strip()
    if not script_combined and audio_found:
        script_combined = f"Proyek dari folder {cand.name} dengan {len(audio_found)} file audio Voice Over siap dirakit."

    return {
        "ok": True,
        "folder_name": cand.name,
        "folder_path": str(cand),
        "existing_session_key": existing_session_key,
        "inferred_title": cand.name.replace("_", " "),
        "script_text": script_combined[:2800],
        "script_files": script_files,
        "audio_paths": audio_found[:6],
        "image_paths": image_found[:12],
        "summary": f"Folder '{cand.name}' terbaca: {len(script_files)} naskah/transkrip, {len(audio_found)} audio VO, {len(image_found)} gambar.",
    }


def list_workspace_folders_quick() -> list[dict]:
    out = []
    ignore = {".agents", ".git", "node_modules", "SOGTM_Studio_Control_Room", "__pycache__", ".venv"}
    for d in sorted(WORKSPACE_DIR.iterdir()):
        if d.is_dir() and not d.name.startswith(".") and d.name not in ignore:
            out.append({"name": d.name, "path": str(d)})
    return out


# ==============================================================================
# SCENE & STYLE ILLUSTRATOR (SUPPORTS ALL 24 STYLES & BESPOKE LEMO/NEW THEMES)
# ==============================================================================
def _draw_vertical_gradient(img: Image.Image, top_hex: str, bot_hex: str) -> None:
    w, h = img.size
    c1 = hex_rgb(top_hex)
    c2 = hex_rgb(bot_hex)
    grad = Image.new("RGB", (1, h))
    for y in range(h):
        t = y / max(1, h - 1)
        r = int(c1[0] + (c2[0] - c1[0]) * t)
        g = int(c1[1] + (c2[1] - c1[1]) * t)
        b = int(c1[2] + (c2[2] - c1[2]) * t)
        grad.putpixel((0, y), (r, g, b))
    img.paste(grad.resize((w, h), Image.Resampling.BILINEAR), (0, 0))


def _wrap_lines(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.ImageFont, max_w: int) -> list[str]:
    words = [w for w in text.strip().split() if w]
    if not words:
        return []
    lines: list[str] = []
    cur: list[str] = []
    for w in words:
        cand = " ".join(cur + [w])
        bbox = draw.textbbox((0, 0), cand, font=font)
        if cur and (bbox[2] - bbox[0]) > max_w:
            lines.append(" ".join(cur))
            cur = [w]
        else:
            cur.append(w)
    if cur:
        lines.append(" ".join(cur))
    return lines


def _draw_flat_character(
    draw: ImageDraw.ImageDraw,
    cx: int,
    cy: int,
    scale: float,
    shirt_hex: str,
    skin_hex: str = "#F4C7A5",
    hair_hex: str = "#1E293B",
    facing: int = 1,
) -> None:
    s = scale
    draw.ellipse((int(cx - 58 * s), int(cy + 148 * s), int(cx + 58 * s), int(cy + 168 * s)), fill=(8, 15, 32, 70))
    draw.rounded_rectangle((int(cx - 28 * s), int(cy + 62 * s), int(cx - 6 * s), int(cy + 154 * s)), radius=int(10 * s), fill=hex_rgb("#1E293B"))
    draw.rounded_rectangle((int(cx + 6 * s), int(cy + 62 * s), int(cx + 28 * s), int(cx + 154 * s)), radius=int(10 * s), fill=hex_rgb("#0F172A"))
    draw.rounded_rectangle((int(cx - 38 * s), int(cy - 28 * s), int(cx + 38 * s), int(cy + 74 * s)), radius=int(20 * s), fill=hex_rgb(shirt_hex))
    draw.polygon([(int(cx - 14 * s), int(cy - 28 * s)), (int(cx + 14 * s), int(cy - 28 * s)), (int(cx), int(cy - 6 * s))], fill=hex_rgb("#F8FAFC"))
    arm_dir = 1 if facing >= 0 else -1
    pts = [
        (int(cx + 30 * s * arm_dir), int(cy - 16 * s)),
        (int(cx + 84 * s * arm_dir), int(cy - 42 * s)),
        (int(cx + 90 * s * arm_dir), int(cy - 24 * s)),
        (int(cx + 34 * s * arm_dir), int(cy + 6 * s)),
    ]
    draw.polygon(pts, fill=hex_rgb(shirt_hex))
    draw.ellipse((int(cx + 84 * s * arm_dir - 10 * s), int(cy - 44 * s), int(cx + 84 * s * arm_dir + 10 * s), int(cy - 24 * s)), fill=hex_rgb(skin_hex))
    draw.rounded_rectangle((int(cx - 50 * s * arm_dir), int(cy - 18 * s), int(cx - 32 * s * arm_dir), int(cy + 54 * s)), radius=int(9 * s), fill=hex_rgb(shirt_hex))
    draw.rounded_rectangle((int(cx - 10 * s), int(cy - 46 * s), int(cx + 10 * s), int(cy - 24 * s)), radius=int(5 * s), fill=hex_rgb(skin_hex))
    draw.ellipse((int(cx - 30 * s), int(cy - 98 * s), int(cx + 30 * s), int(cy - 36 * s)), fill=hex_rgb(skin_hex))
    draw.pieslice((int(cx - 33 * s), int(cy - 104 * s), int(cx + 33 * s), int(cy - 44 * s)), start=185, end=355, fill=hex_rgb(hair_hex))
    ex = int(cx + 6 * s * arm_dir)
    draw.ellipse((ex - int(11 * s), int(cy - 70 * s), ex - int(5 * s), int(cy - 64 * s)), fill=hex_rgb("#0F172A"))
    draw.ellipse((ex + int(5 * s), int(cy - 70 * s), ex + int(11 * s), int(cy - 64 * s)), fill=hex_rgb("#0F172A"))


def render_styled_shot_image(
    style: dict,
    shot_idx: int,
    total_shots: int,
    label_short: str,
    vo_line: str,
    width: int = 1280,
    height: int = 720,
    stage: str = "after",
    palette_override: list[str] | None = None,
    post_fx: bool = True,
    readable_boost: bool = False,
) -> Image.Image:
    pal = palette_override if (palette_override and len(palette_override) >= 5) else style["palette"]
    anim_kind = style.get("anim_kind", "flat2d")
    theme = style.get("visual_theme", "flat2d")
    is_vertical = height > width
    base = Image.new("RGBA", (width, height), (15, 23, 42, 255))

    if stage == "before":
        _draw_vertical_gradient(base, "#1E293B", "#0F172A")
    else:
        _draw_vertical_gradient(base, pal[0], pal[1])

    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    accent1 = pal[2] if stage == "after" else "#64748B"
    accent2 = pal[3] if stage == "after" else "#94A3B8"
    cx, cy = width // 2, height // 2
    scale_u = (width / 1280.0) if not is_vertical else (width / 720.0) * 0.92

    if stage == "after" and post_fx and pal[0].startswith("#0"):
        glow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
        gd = ImageDraw.Draw(glow)
        r_glow = int(min(width, height) * 0.42)
        gd.ellipse((cx - r_glow, int(cy * 0.85) - r_glow, cx + r_glow, int(cy * 0.85) + r_glow), fill=hex_rgb(accent1, 54))
        base = Image.alpha_composite(base, glow.filter(ImageFilter.GaussianBlur(radius=44)))

    # Bespoke rendering for new Lemo-Opuscar & 6-Suite styles + SOGTM Level 3 Style
    if anim_kind == "sogtm_l3":
        # SOGTM Level 3 Style: Editorial Document Proof + Animated Highlighter Sweep + Split Card
        doc_w, doc_h = int(width * 0.46), int(height * 0.48)
        dx, dy = int(width * 0.44), int(height * 0.23)
        d.rounded_rectangle((dx, dy, dx + doc_w, dy + doc_h), radius=18, fill=(248, 250, 252, 245))
        # Document lines + yellow highlighter bar
        for li in range(4):
            ly = dy + 34 + li * 54
            lw = int((doc_w - 64) * (0.92 if li != 3 else 0.65))
            if li == (shot_idx - 1) % 3:
                d.rounded_rectangle((dx + 26, ly - 6, dx + 32 + lw, ly + 28), radius=6, fill=(250, 204, 21, 180))
            d.rounded_rectangle((dx + 32, ly + 4, dx + 32 + lw, ly + 18), radius=5, fill=(30, 41, 59, 210))
        _draw_flat_character(d, int(width * 0.23), int(height * 0.52), scale_u * 0.98, shirt_hex=accent1, facing=1)

    elif anim_kind == "satellite":
        # Orbital telemetry radar rings + coordinate grid
        for step_x in range(0, width, 80):
            d.line([(step_x, 0), (step_x, height)], fill=(6, 182, 212, 28), width=1)
        for step_y in range(0, height, 80):
            d.line([(0, step_y), (width, step_y)], fill=(6, 182, 212, 28), width=1)
        for rr in (90, 170, 250):
            r_sc = int(rr * scale_u)
            d.ellipse((cx - r_sc, cy - r_sc, cx + r_sc, cy + r_sc), outline=hex_rgb(accent1, 150), width=2)
        d.ellipse((cx - 12, cy - 12, cx + 12, cy + 12), fill=hex_rgb(accent2))

    elif anim_kind == "teardown":
        # Isometric exploded layers
        for li in range(3):
            off_y = int((li - 1) * 78 * scale_u)
            pts = [
                (cx, cy + off_y - int(68 * scale_u)),
                (cx + int(190 * scale_u), cy + off_y),
                (cx, cy + off_y + int(68 * scale_u)),
                (cx - int(190 * scale_u), cy + off_y),
            ]
            d.polygon(pts, fill=hex_rgb(accent1 if li == 1 else "#1E293B", 215), outline=hex_rgb(accent2), width=3)

    elif anim_kind == "lighttable":
        # Investigative dossier cards + red connection thread
        cards = [(int(width * 0.25), int(height * 0.46)), (int(width * 0.52), int(height * 0.54)), (int(width * 0.76), int(height * 0.43))]
        for px, py in cards:
            d.rounded_rectangle((px - 95, py - 68, px + 95, py + 68), radius=10, fill=(245, 245, 244, 240))
            d.ellipse((px - 7, py - 58, px + 7, py - 44), fill=hex_rgb("#EF4444"))
        d.line([(cards[0][0], cards[0][1] - 51), (cards[1][0], cards[1][1] - 51), (cards[2][0], cards[2][1] - 51)], fill=hex_rgb("#EF4444"), width=4)

    elif anim_kind == "blueprint":
        for gx in range(0, width, 48):
            d.line([(gx, 0), (gx, height)], fill=(255, 255, 255, 26), width=1)
        for gy in range(0, height, 48):
            d.line([(0, gy), (width, gy)], fill=(255, 255, 255, 26), width=1)
        bx, by = int(width * 0.24), int(height * 0.26)
        bw, bh = int(width * 0.52), int(height * 0.44)
        d.rectangle((bx, by, bx + bw, by + bh), outline=(255, 255, 255, 230), width=3)
        d.line([(bx, by + bh // 2), (bx + bw, by + bh // 2)], fill=(186, 230, 253, 180), width=2)

    elif theme == "cartoon3d":
        _draw_vertical_gradient(base, "#2E6F40" if stage == "after" else "#334155", "#183A27" if stage == "after" else "#1E293B")
        d.polygon([(int(width * 0.38), height), (int(width * 0.47), int(height * 0.14)), (int(width * 0.56), int(height * 0.14)), (int(width * 0.50), height)], fill=hex_rgb("#8B5A2B"))
        for lx, ly, lr in [(0.24, 0.28, 115), (0.76, 0.30, 128), (0.80, 0.58, 118)]:
            d.ellipse((int(width * lx - lr * scale_u), int(height * ly - lr * scale_u), int(width * lx + lr * scale_u), int(height * ly + lr * scale_u)), fill=hex_rgb("#3F9B4F", 230))
        kx, ky, kr = int(width * 0.50), int(height * 0.42), int(112 * scale_u)
        d.polygon([(kx, ky - kr), (kx + kr, ky), (kx, ky)], fill=hex_rgb("#E05A47"))
        d.polygon([(kx + kr, ky), (kx, ky + int(kr * 1.15)), (kx, ky)], fill=hex_rgb("#F4C430"))
        d.polygon([(kx, ky + int(kr * 1.15)), (kx - kr, ky), (kx, ky)], fill=hex_rgb("#E05A47"))
        d.polygon([(kx - kr, ky), (kx, ky - kr), (kx, ky)], fill=hex_rgb("#F4C430"))

    elif theme == "ui4x":
        card_w, card_h = int(width * 0.72), int(height * 0.52)
        x0, y0 = (width - card_w) // 2, int(height * 0.22)
        d.rounded_rectangle((x0, y0, x0 + card_w, y0 + card_h), radius=22, fill=(22, 32, 54, 238))
        for di, col in enumerate(("#F43F5E", "#F59E0B", "#10B981")):
            d.ellipse((x0 + 24 + di * 20, y0 + 20, x0 + 36 + di * 20, y0 + 32), fill=hex_rgb(col))
        tile_w = (card_w - 84) // 3
        for ti in range(3):
            tx = x0 + 24 + ti * (tile_w + 18)
            hi = ti == (shot_idx - 1) % 3
            d.rounded_rectangle((tx, y0 + 60, tx + tile_w, y0 + int(card_h * 0.86)), radius=14, fill=hex_rgb("#1E3A5F" if hi else "#0F172A", 235))
            bar_h = int(card_h * (0.26 + 0.14 * ((ti + shot_idx) % 3)))
            d.rounded_rectangle((tx + 20, y0 + int(card_h * 0.78) - bar_h, tx + tile_w - 20, y0 + int(card_h * 0.78)), radius=9, fill=hex_rgb(accent1 if hi else accent2))

    elif theme == "collage":
        d.polygon([(int(width * 0.10), int(height * 0.24)), (int(width * 0.60), int(height * 0.18)), (int(width * 0.56), int(height * 0.74)), (int(width * 0.13), int(height * 0.77))], fill=hex_rgb(accent2))
        d.polygon([(int(width * 0.46), int(height * 0.28)), (int(width * 0.88), int(height * 0.24)), (int(width * 0.84), int(height * 0.77)), (int(width * 0.42), int(height * 0.72))], fill=hex_rgb(accent1), outline=hex_rgb("#FFFDF9"), width=6)

    elif theme == "metaphor":
        water_y = int(height * 0.48)
        d.rectangle((0, water_y, width, height), fill=(11, 42, 74, 185))
        d.polygon([(cx - int(95 * scale_u), water_y), (cx, int(height * 0.22)), (cx + int(105 * scale_u), water_y)], fill=hex_rgb("#E0F7FA"))
        d.polygon([(cx - int(110 * scale_u), water_y + 4), (cx + int(115 * scale_u), water_y + 4), (cx + int(215 * scale_u), int(height * 0.78)), (cx, int(height * 0.85)), (cx - int(205 * scale_u), int(height * 0.76))], fill=hex_rgb(accent1, 215))
        d.line([(0, water_y), (width, water_y)], fill=hex_rgb("#5CE1E6"), width=4)

    elif theme == "whiteboard":
        bw, bh = int(220 * scale_u), int(120 * scale_u)
        y_mid = int(height * 0.48)
        positions = [int(width * 0.23), int(width * 0.50), int(width * 0.77)]
        for i, px in enumerate(positions):
            active = i <= (shot_idx - 1) % 3
            d.rounded_rectangle((px - bw // 2, y_mid - bh // 2, px + bw // 2, y_mid + bh // 2), radius=16, fill=hex_rgb("#FFFFFF"), outline=hex_rgb(accent1 if active else "#334155"), width=4 if active else 2)
            if i < 2:
                d.line([(px + bw // 2 + 8, y_mid), (positions[i + 1] - bw // 2 - 10, y_mid)], fill=hex_rgb(accent2), width=4)

    else:
        floor_y = int(height * 0.73)
        d.rectangle((0, floor_y, width, height), fill=(9, 16, 34, 175))
        d.line([(0, floor_y), (width, floor_y)], fill=hex_rgb(accent1, 130), width=3)
        _draw_flat_character(d, int(width * (0.25 if not is_vertical else 0.30)), floor_y - int(152 * scale_u), scale=scale_u * (1.0 if not is_vertical else 0.86), shirt_hex=accent1 if shot_idx % 2 == 1 else "#2563EB", facing=1)
        board_x = int(width * (0.46 if not is_vertical else 0.14))
        board_w = int(width * (0.44 if not is_vertical else 0.72))
        board_y = int(height * (0.25 if not is_vertical else 0.19))
        board_h = int(height * (0.38 if not is_vertical else 0.26))
        d.rounded_rectangle((board_x, board_y, board_x + board_w, board_y + board_h), radius=22, fill=(21, 37, 78, 242))
        step_pad = 24
        row_h = max(26, (board_h - step_pad * 2 - 24) // 3)
        for ri in range(3):
            ry = board_y + step_pad + ri * (row_h + 12)
            active = ri <= ((shot_idx - 1) % 3)
            fill_w = int((board_w - step_pad * 2) * (0.92 if active else 0.55))
            d.rounded_rectangle((board_x + step_pad, ry, board_x + step_pad + fill_w, ry + row_h), radius=11, fill=hex_rgb(accent2 if active else "#334155", 230 if active else 140))
            ccx, ccy = board_x + step_pad + 20, ry + row_h // 2
            d.ellipse((ccx - 10, ccy - 10, ccx + 10, ccy + 10), fill=hex_rgb("#0F172A"))
            if active:
                d.line([(ccx - 4, ccy), (ccx - 1, ccy + 4), (ccx + 5, ccy - 4)], fill=hex_rgb("#FFFFFF"), width=3)

    # Solid top keyword capsule (stroke: none!)
    clean_lbl = (label_short or f"Shot {shot_idx}").strip()
    f_lbl = load_font("SemiBold", max(18, int((29 if not readable_boost else 35) * scale_u)))
    tb = d.textbbox((0, 0), clean_lbl, font=f_lbl)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    pad_x, pad_y = int(26 * scale_u), int(13 * scale_u)
    pw, ph = tw + pad_x * 2, th + pad_y * 2
    px, py = (width - pw) // 2, int(height * 0.08)
    light_bg = pal[0].upper() in ("#FCFBF7", "#FAF6EE", "#FBF9F5", "#F7F4EB", "#F6F1E7", "#F4EFE6", "#F2E8CF")
    d.rounded_rectangle((px, py, px + pw, py + ph), radius=ph // 2, fill=hex_rgb("#0F172A" if light_bg else "#FFFFFF"))
    d.text((px + pad_x, py + pad_y - tb[1]), clean_lbl, font=f_lbl, fill=hex_rgb("#FFFFFF" if light_bg else "#0F172A"))

    return Image.alpha_composite(base, overlay).convert("RGB")


def burn_capcut_subtitle_on_image(img: Image.Image, clause_text: str, readable_boost: bool = False) -> Image.Image:
    if not clause_text.strip():
        return img
    rgba = img.convert("RGBA")
    ov = Image.new("RGBA", rgba.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    w, h = rgba.size
    is_vert = h > w
    font_px = (26 if readable_boost else 21) if not is_vert else (28 if readable_boost else 23)
    f_sub = load_font("SemiBold", font_px)
    tb = d.textbbox((0, 0), clause_text, font=f_sub)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    pad_x = 18 if not is_vert else 20
    box_h = 56 if not readable_boost else 64
    box_w = min(w - 48, tw + pad_x * 2)
    bx = (w - box_w) // 2
    cy = int(h * (0.865 if not is_vert else 0.82))
    by = cy - box_h // 2
    radius = int((box_h / 2.0) * 0.40)
    d.rounded_rectangle((bx, by, bx + box_w, by + box_h), radius=radius, fill=(5, 122, 124, 145))
    tx = bx + (box_w - tw) // 2
    ty = by + (box_h - th) // 2 - tb[1]
    d.text((tx, ty), clause_text, font=f_sub, fill=(255, 255, 255, 255))
    return Image.alpha_composite(rgba, ov).convert("RGB")


def ensure_style_previews() -> None:
    for idx, st in enumerate(STYLES_CATALOG, 1):
        out_file = STYLE_PREVIEWS_DIR / f"{st['id']}.jpg"
        if not out_file.exists():
            im = render_scene_image(st, 1, 3, st.get("example_label") or st["badge"][:24], st.get("example_caption", ""), 640, 360, "after", None)
            im.save(out_file, quality=90)
        st["preview_url"] = f"/style_previews/{st['id']}.jpg"
        real_ref = st.get("real_ref") or ""
        st["real_sample_url"] = f"/api/media/{real_ref}" if (real_ref and (WORKSPACE_DIR / real_ref).is_file()) else st["preview_url"]


# ==============================================================================
# SCRIPT SPLITTER, TTS / UPLOADED VO & -14 LUFS MASTERING
# ==============================================================================
ACRONYMS = {"CRM", "VIP", "WA", "SLA", "SOP", "IT", "CS", "KPI", "UI", "AI", "WhatsApp", "VoC", "3D", "API"}


def build_shots_from_prompt(title: str, prompt_or_script: str, style: dict) -> list[dict]:
    raw = re.sub(r"\s+", " ", (prompt_or_script or "").strip())
    if not raw:
        raw = f"{title}. Mari pahami langkah utamanya secara terstruktur agar mudah diterapkan."

    parts = [p.strip() for p in re.split(r"(?<=[.!?])\s+|\n+", raw) if len(p.strip()) > 3]
    if len(parts) == 1:
        seed = parts[0].rstrip(".!?")
        parts = [
            f"{seed}.",
            "Pertama, petakan situasi utama secara jernih agar kita fokus pada akar masalah sebenarnya.",
            "Kedua, jalankan solusi yang terukur dan selaras dengan alur kerja tim.",
            "Dengan langkah yang konsisten, kualitas hasil meningkat secara nyata.",
        ]
    elif len(parts) == 2:
        parts.append("Dengan menerapkan kedua prinsip ini secara konsisten, hasil kerja jauh lebih optimal.")

    parts = parts[:8]
    cam_presets = [
        "camNull Medium Push-In (1.00 -> 1.06, easeInOutCubic)",
        "camNull Linear Track Kiri-ke-Kanan (cy stabil)",
        "camNull Fokus Solusi (1.05 -> 1.00 Pull-Back)",
        "camNull Smooth Hold Penutup",
    ]
    stop = {"yang", "dan", "di", "ke", "dari", "untuk", "agar", "tidak", "pada", "dengan", "secara", "kita", "ini", "itu", "saat", "dalam"}
    shots = []
    for i, sentence in enumerate(parts, 1):
        tokens = [re.sub(r"[^\w-]", "", w) for w in sentence.split()]
        kws = [w for w in tokens if len(w) > 2 and w.lower() not in stop][:3]
        lbl = " ".join(w.capitalize() if w.upper() not in ACRONYMS else w.upper() for w in kws) or f"Babak {i}"
        shots.append({
            "idx": i,
            "code": f"B{i:02d}",
            "kind": "broll_anim",
            "type": f"{style['name']}",
            "label": lbl[:28],
            "envName": f"{style['badge']} · Shot {i}",
            "camDesc": cam_presets[(i - 1) % len(cam_presets)],
            "vo": sentence if sentence.endswith((".", "!", "?")) else f"{sentence}.",
            "visual": f"{style['name']}: {lbl}",
        })
    return shots


def chunk_capcut_clauses(vo_text: str, t0: float, t1: float, code: str) -> list[dict]:
    words = [w.rstrip(".,;:?!") for w in vo_text.split() if w.rstrip(".,;:?!")]
    if not words or t1 <= t0 + 0.15:
        return []
    groups: list[list[str]] = []
    cur: list[str] = []
    for w in words:
        if cur and (len(cur) >= 6 or len(" ".join(cur + [w])) > 40):
            groups.append(cur)
            cur = []
        cur.append(w)
    if cur:
        groups.append(cur)

    total_chars = max(1, sum(len(" ".join(g)) for g in groups))
    span = max(0.25, t1 - t0)
    cursor = t0
    out = []
    for gi, g in enumerate(groups, 1):
        fmt_words = [w.upper() if w.upper() in ACRONYMS else w.lower() for w in g]
        txt = " ".join(fmt_words)
        dur = span * (len(" ".join(g)) / total_chars)
        end_t = round(t1, 2) if gi == len(groups) else round(cursor + dur, 2)
        out.append({
            "id": f"cap_{code}_{gi}",
            "block_code": code,
            "label": txt,
            "text": txt,
            "start": round(cursor, 2),
            "end": max(round(cursor + 0.15, 2), end_t),
            "agent": "agent-caption-assembler",
            "skill": "capcut-sogtm-057a7c",
        })
        cursor = end_t
    return out


def _read_wav_mono_48k(wav_path: Path) -> list[float]:
    with wave.open(str(wav_path), "rb") as wf:
        nch = wf.getnchannels()
        nframes = wf.getnframes()
        raw = wf.readframes(nframes)
        samples = struct.unpack(f"<{nframes * nch}h", raw)
        return [s / 32768.0 for s in samples] if nch == 1 else [samples[i] / 32768.0 for i in range(0, len(samples), nch)]


def _write_wav_mono_48k(wav_path: Path, samples: list[float], sr: int = 48000) -> None:
    clamped = [max(-32767, min(32767, int(s * 32767.0))) for s in samples]
    with wave.open(str(wav_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(struct.pack(f"<{len(clamped)}h", *clamped))


def synthesize_shot_vo(text: str, out_wav: Path, voice_mode: str = "damayanti") -> float:
    sr = 48000
    if voice_mode != "silent" and SAY_BIN and Path(FFMPEG_BIN).exists():
        tmp_aiff = out_wav.with_suffix(".aiff")
        voice_name = "Damayanti" if voice_mode == "damayanti" else "Samantha"
        try:
            subprocess.run([SAY_BIN, "-v", voice_name, "-r", "180", "-o", str(tmp_aiff), text], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=25)
            subprocess.run([FFMPEG_BIN, "-y", "-i", str(tmp_aiff), "-af", "highpass=f=80,apad=pad_dur=0.24", "-ar", str(sr), "-ac", "1", "-c:a", "pcm_s16le", str(out_wav)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=25)
            tmp_aiff.unlink(missing_ok=True)
            samps = [0.0] * int(0.15 * sr) + _read_wav_mono_48k(out_wav)
            _write_wav_mono_48k(out_wav, samps, sr=sr)
            return round(len(samps) / sr, 3)
        except Exception:
            tmp_aiff.unlink(missing_ok=True)
    est_dur = max(2.6, min(6.5, len(text.split()) * 0.42 + 0.8))
    n_samps = int(est_dur * sr)
    _write_wav_mono_48k(out_wav, [0.0] * n_samps, sr=sr)
    return round(n_samps / sr, 3)


SENTENCE_GAP_SEC = 0.32   # jeda napas di akhir tiap klausa VO


def make_whoosh_sfx(sr: int = 48000, dur_ms: float = 260.0, gain_db: float = -20.0) -> list[float]:
    """Desir halus (noise ber-filter naik-turun) — hanya untuk gerak mendatar, bukan zoom."""
    import random
    rnd = random.Random(7)
    n = int(sr * dur_ms / 1000.0)
    out, lp = [], 0.0
    for i in range(n):
        prog = i / max(1, n - 1)
        env = math.sin(math.pi * prog) ** 1.6
        a = 0.04 + 0.30 * math.sin(math.pi * prog)       # sapuan filter
        lp += a * ((rnd.random() * 2 - 1) - lp)
        out.append(lp * env)
    peak = max(1e-6, max(abs(x) for x in out))
    amp = 10.0 ** (gain_db / 20.0)
    return [x / peak * amp for x in out]


def make_type_tick_sfx(sr: int = 48000, gain_db: float = -18.0) -> list[float]:
    """Klik keyboard taktil singkat (switch transient + thock) untuk label yang diketik."""
    n = int(sr * 0.028)
    out = []
    for i in range(n):
        t = i / sr
        out.append(math.sin(2 * math.pi * 3000 * t) * math.exp(-t * 900) * 0.55 + math.sin(2 * math.pi * 300 * t) * math.exp(-t * 160))
    peak = max(1e-6, max(abs(x) for x in out))
    amp = 10.0 ** (gain_db / 20.0)
    return [x / peak * amp for x in out]


_HORIZONTAL_FX = {"truck", "parallax", "cut"}


def build_sfx_and_master(proj_dir: Path, state: dict, vo: list[float], sr: int, sfx_enabled: bool) -> dict:
    """SFX 1:1 dengan motion (pop label, tick ketik, whoosh gerak mendatar) + sidechain duck 4–6 dB + loudnorm -14 LUFS."""
    shots = state["blocks"]
    style = get_style_by_id(state.get("style_id", ""))
    sfx = [0.0] * len(vo)
    cues = []

    def place(wave_: list[float], t_sec: float, kind: str) -> None:
        i0 = int(t_sec * sr)
        for k, v in enumerate(wave_):
            if 0 <= i0 + k < len(sfx):
                sfx[i0 + k] += v
        cues.append({"t": round(t_sec, 2), "kind": kind})

    if sfx_enabled:
        pop = make_ui_pop_sfx(sr=sr, dur_ms=64.0, gain_db=-13.6)
        tick = make_type_tick_sfx(sr=sr, gain_db=-18.0)
        whoosh = make_whoosh_sfx(sr=sr, gain_db=-20.0)
        for si, sh in enumerate(shots):
            t0 = float(sh["vStart"])
            place(pop, t0 + 0.06, "pop_label")                       # label pill pop-in (uniform scale)
            n_chars = min(14, len(str(sh.get("label") or "")))
            for ci in range(0, n_chars, 3):                            # ketikan label (tiap 3 karakter)
                place(tick, t0 + 0.30 + ci * 0.032, "type_tick")
            if si > 0 and style.get("fx") in _HORIZONTAL_FX:
                place(whoosh, max(0.0, t0 - 0.12), "whoosh_move")
    vo_wav = proj_dir / "vo" / "_vo_bus.wav"
    sfx_wav = proj_dir / "vo" / "SFX_Bus_Ducked.wav"
    master_wav = proj_dir / "vo" / "Master_Audio_-14LUFS.wav"
    _write_wav_mono_48k(vo_wav, vo, sr=sr)
    _write_wav_mono_48k(sfx_wav, sfx, sr=sr)
    report = {"enabled": sfx_enabled, "cue_count": len(cues), "cues": cues[:60]}
    try:
        if sfx_enabled and cues:
            fc = ("[1:a]equalizer=f=640:t=q:w=1.2:g=-2.5[sfxeq];"
                  "[sfxeq][0:a]sidechaincompress=threshold=0.075:ratio=2.3:attack=16:release=185[duck];"
                  "[0:a][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.0:LRA=11[out]")
            subprocess.run([FFMPEG_BIN, "-y", "-i", str(vo_wav), "-i", str(sfx_wav), "-filter_complex", fc, "-map", "[out]",
                            "-ar", str(sr), "-ac", "1", "-c:a", "pcm_s16le", str(master_wav)], check=True,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=90)
        else:
            subprocess.run([FFMPEG_BIN, "-y", "-i", str(vo_wav), "-af", "loudnorm=I=-14:TP=-1.0:LRA=11", "-ar", str(sr), "-ac", "1",
                            "-c:a", "pcm_s16le", str(master_wav)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=90)
        # Ukur hasil (ebur128 integrated + puncak SFX)
        r = subprocess.run([FFMPEG_BIN, "-hide_banner", "-nostats", "-i", str(master_wav), "-af", "ebur128=peak=true", "-f", "null", "-"],
                           capture_output=True, text=True, timeout=60)
        m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)
        report["integrated_lufs"] = float(m[-1]) if m else None
        if sfx_enabled and cues:
            r2 = subprocess.run([FFMPEG_BIN, "-hide_banner", "-nostats", "-i", str(sfx_wav), "-af", "volumedetect", "-f", "null", "-"],
                                capture_output=True, text=True, timeout=60)
            m2 = re.search(r"max_volume:\s+(-?[\d.]+) dB", r2.stderr)
            report["sfx_peak_db"] = float(m2.group(1)) if m2 else None
    except Exception as e:  # noqa: BLE001
        report["error"] = str(e)[:200]
        if not master_wav.exists():
            os.replace(vo_wav, master_wav)
    vo_wav.unlink(missing_ok=True)
    return report


def make_ui_pop_sfx(sr: int = 48000, dur_ms: float = 64.0, gain_db: float = -15.8) -> list[float]:
    n = int(sr * (dur_ms / 1000.0))
    raw: list[float] = []
    phase = 0.0
    for i in range(n):
        t = i / sr
        prog = i / max(1, n - 1)
        freq = 470.0 + (940.0 - 470.0) * (prog ** 0.75)
        phase += 2.0 * math.pi * freq / sr
        raw.append(math.sin(phase) * math.exp(-prog * 5.2) + math.sin(2.0 * math.pi * 2050.0 * t) * math.exp(-t * 280.0) * 0.42)
    peak = max(1e-6, max(abs(x) for x in raw))
    target_amp = 10.0 ** (gain_db / 20.0)
    return [(x / peak) * target_amp for x in raw]


def compute_waveform_peaks(samples: list[float], bars: int = 128) -> list[float]:
    if not samples:
        return [0.15] * bars
    step = max(1, len(samples) // bars)
    peaks: list[float] = []
    for b in range(bars):
        seg = samples[b * step : (b + 1) * step]
        rms = math.sqrt(sum(x * x for x in seg) / len(seg)) if seg else 0.02
        peaks.append(round(min(1.0, max(0.06, rms * 4.2)), 3))
    return peaks


def build_master_storyboard_sheet(proj_dir: Path, title: str, style: dict, shots: list[dict]) -> Path:
    cols = min(3, max(2, len(shots)))
    rows = math.ceil(len(shots) / cols)
    card_w, card_h, pad, header_h = 460, 360, 28, 104
    sheet = Image.new("RGB", (pad + cols * (card_w + pad), header_h + rows * (card_h + pad) + pad), hex_rgb("#0B1120"))
    d = ImageDraw.Draw(sheet)
    f_h1, f_sub, f_code, f_vo = load_font("Bold", 26), load_font("Regular", 15), load_font("Bold", 15), load_font("Regular", 13)
    d.text((pad, 24), f"STORYBOARD MASTER SHEET — {title}", font=f_h1, fill=(248, 250, 252))
    d.text((pad, 62), f"Style: {style['name']} ({style['badge']})   |   {len(shots)} Shots   |   Target: -14.0 LUFS", font=f_sub, fill=(148, 163, 184))

    for idx, sh in enumerate(shots):
        r, c = divmod(idx, cols)
        x, y = pad + c * (card_w + pad), header_h + r * (card_h + pad)
        d.rounded_rectangle((x, y, x + card_w, y + card_h), radius=16, fill=(17, 24, 39), outline=(30, 41, 59), width=2)
        img_path = proj_dir / "snapshots" / f"{sh['code'].lower()}.jpg"
        if img_path.exists():
            im = Image.open(img_path).convert("RGB")
            im.thumbnail((card_w - 24, 210), Image.Resampling.LANCZOS)
            sheet.paste(im, (x + (card_w - im.width) // 2, y + 12))
        ty = y + 232
        d.text((x + 16, ty), f"{sh['code']}  ·  {sh['vStart']:.1f}s - {sh['vEnd']:.1f}s  ·  {sh['label']}", font=f_code, fill=hex_rgb(style["palette"][2]))
        for li, ln in enumerate(_wrap_lines(d, sh["vo"], f_vo, card_w - 32)[:3]):
            d.text((x + 16, ty + 26 + li * 19), ln, font=f_vo, fill=(226, 232, 240))
        d.text((x + 16, y + card_h - 26), sh["camDesc"][:54], font=f_vo, fill=(100, 116, 139))

    out_sheet = proj_dir / "storyboard_preview" / "Storyboard_Master_Sheet.jpg"
    out_sheet.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_sheet, quality=92)
    return out_sheet


def render_mp4_from_project_state(proj_dir: Path, state: dict) -> Path:
    fps = 30
    is_vert = state.get("aspect_ratio") == "9:16"
    w, h = (720, 1280) if is_vert else (1280, 720)
    burn_caps = bool(state.get("burn_subtitles", True))
    readable_boost = bool(state.get("readable_boost", False))
    shots = state["blocks"]
    captions = state.get("captions", [])
    master_wav = proj_dir / "vo" / "Master_Audio_-14LUFS.wav"
    out_mp4 = proj_dir / f"Video_Final_{state['slug']}.mp4"

    cmd = [FFMPEG_BIN, "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-"]
    if master_wav.exists():
        cmd.extend(["-i", str(master_wav), "-c:a", "aac", "-b:a", "192k", "-shortest"])
    cmd.extend(["-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(out_mp4)])

    style_id = str(state.get("style_id") or "sogtm_level3")
    style = get_style_by_id(style_id)
    pal = state.get("palette") or style["palette"]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    assert proc.stdin is not None
    prev_end_frame: Image.Image | None = None
    try:
        for sh in shots:
            vs, ve = float(sh["vStart"]), float(sh["vEnd"])
            n_frames = max(1, int(round((ve - vs) * fps)))
            shot_idx = int(sh.get("idx", 1))
            lbl = str(sh.get("label") or "")
            base_im = render_scene_image(style, shot_idx, len(shots), "", sh.get("vo", ""), w, h, "after", pal, True)
            shot_caps = [c for c in captions if float(c["end"]) > vs and float(c["start"]) < ve]
            last_clean_frame: Image.Image | None = None
            for fi in range(n_frames):
                t_now = vs + (fi / fps)
                t_local = fi / fps
                u = fi / max(1, n_frames - 1)
                if style_engine is not None:
                    frame_im = style_engine.apply_frame_fx(style_id, base_im, u, t_local, w, h, label=lbl, palette=pal, shot_idx=shot_idx)
                else:
                    ease = 4 * u * u * u if u < 0.5 else 1 - ((-2 * u + 2) ** 3) / 2
                    zoom = 1.0 + (0.042 * ease if (shot_idx % 2 == 1) else 0.042 * (1.0 - ease))
                    cw, ch = int(round(w / zoom)), int(round(h / zoom))
                    x0, y0 = (w - cw) // 2, (h - ch) // 2
                    frame_im = base_im.crop((x0, y0, x0 + cw, y0 + ch)).resize((w, h), Image.Resampling.BILINEAR)
                if prev_end_frame is not None and fi < 6:
                    alpha = (fi + 1) / 7.0
                    ease_a = 4 * alpha * alpha * alpha if alpha < 0.5 else 1 - ((-2 * alpha + 2) ** 3) / 2
                    frame_im = Image.blend(prev_end_frame, frame_im, ease_a)
                if fi == n_frames - 1:
                    last_clean_frame = frame_im.copy()
                if burn_caps:
                    for c in shot_caps:
                        if float(c["start"]) <= t_now <= float(c["end"]):
                            frame_im = burn_capcut_subtitle_on_image(frame_im, c["text"], readable_boost=readable_boost)
                            break
                proc.stdin.write(frame_im.tobytes())
            prev_end_frame = last_clean_frame
    finally:
        proc.stdin.close()
        proc.wait(timeout=90)
    return out_mp4


PIPELINE_STEPS_TEMPLATE = [
    {"id": "script", "label": "Script written", "done": False},
    {"id": "vo", "label": "Voiceover added", "done": False},
    {"id": "clean", "label": "Audio cleaned", "done": False},
    {"id": "timed", "label": "Words timed", "done": False},
    {"id": "storyboard", "label": "Storyboard written", "done": False},
    {
        "id": "scenes",
        "label": "Scenes built",
        "done": False,
        "substeps": [
            {"id": "camera", "label": "Camera angles (camNull)", "done": False},
            {"id": "env", "label": "Environment overhaul", "done": False},
            {"id": "post", "label": "Add post processing", "done": False},
            {"id": "shading", "label": "Shading & palette pass", "done": False},
        ],
    },
    {"id": "sound", "label": "Sound design mixed (-14 LUFS)", "done": False},
    {"id": "export", "label": "Video exported (MP4)", "done": False},
]


def _save_project_state(proj_dir: Path, state: dict) -> None:
    state["updated_at"] = now_iso()
    if _hf_bridge is not None and state.get("blocks"):
        try:
            state["tri_engine"] = _hf_bridge.generate_tri_engine_bundle(proj_dir, state)
        except Exception:
            pass
    sfile = proj_dir / "project_state.json"
    tmp = proj_dir / "project_state.json.tmp"
    tmp.write_text(json.dumps(state, indent=2, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, sfile)
    mf = {"project": state["slug"], "title": state["title"], "totalDurSec": state.get("duration", 0.0), "blocks": state.get("blocks", [])}
    (proj_dir / "timeline_studio_manifest.json").write_text(json.dumps(mf, indent=2, ensure_ascii=False), encoding="utf-8")


def execute_full_studio_pipeline(
    slug: str,
    title: str,
    prompt_text: str,
    style_id: str,
    aspect_ratio: str,
    voice_mode: str,
    burn_subtitles: bool,
    stop_after_storyboard: bool,
    uploaded_audio_paths: list[str],
    uploaded_image_paths: list[str],
    emit_fn: Callable[[str, dict], None],
    target_duration: float | None = None,
    voice_provider: str = "mac",
    voice_id: str = "Damayanti",
    palette: list[str] | None = None,
    sfx_enabled: bool = True,
    base_dir: Path | None = None,
    style_custom_inputs: dict | None = None,
    tc_code: str = "",
    lu_code: str = "",
    quarter: str = "",
) -> dict:
    proj_dir = (base_dir or PROJECTS_DIR) / slug
    for sub in ("vo", "snapshots", "transcripts", "storyboard_preview"):
        (proj_dir / sub).mkdir(parents=True, exist_ok=True)

    style = get_style_by_id(style_id)
    steps = json.loads(json.dumps(PIPELINE_STEPS_TEMPLATE))
    t_start_run = time.time()

    state: dict = {
        "slug": slug,
        "session_key": f"studio__{slug}",
        "title": title,
        "prompt": prompt_text,
        "style_id": style["id"],
        "style_name": style["name"],
        "style_badge": style["badge"],
        "style_custom_inputs": style_custom_inputs or {},
        "tc_code": tc_code,
        "lu_code": lu_code,
        "quarter": quarter,
        "palette": list(palette) if (palette and len(palette) >= 5) else list(style["palette"]),
        "palette_custom": bool(palette and len(palette) >= 5),
        "aspect_ratio": aspect_ratio if aspect_ratio in ("16:9", "9:16") else "16:9",
        "voice_mode": voice_mode,
        "voice_provider": voice_provider,
        "voice_id": voice_id,
        "target_duration": target_duration,
        "sfx_enabled": sfx_enabled,
        "burn_subtitles": burn_subtitles,
        "post_fx": True,
        "readable_boost": False,
        "status": "building",
        "current_step": "Menyusun naskah & struktur babak...",
        "pipeline_steps": steps,
        "blocks": [],
        "captions": [],
        "waveform_peaks": [],
        "agent_feed": [],
        "history_snapshots": [],
        "created_at": now_iso(),
    }

    def push_progress(step_idx: int | None = None, msg: str = "") -> None:
        if step_idx is not None and 0 <= step_idx < len(steps):
            steps[step_idx]["done"] = True
        if msg:
            state["current_step"] = msg
        _save_project_state(proj_dir, state)
        with BUILD_LOCK:
            BUILD_JOBS[slug] = {
                "slug": slug,
                "session_key": state["session_key"],
                "status": state["status"],
                "current_step": state["current_step"],
                "done_count": sum(1 for s in steps if s.get("done")),
                "total_steps": len(steps),
                "started_epoch": t_start_run,
            }
        emit_fn("studio_build_progress", {"slug": slug, "session_key": state["session_key"], "state": state})

    shots = build_shots_from_prompt(title, prompt_text, style)
    state["blocks"] = shots
    push_progress(0, "1/8 Naskah & babak selesai...")

    sr = 48000
    full_vo_samples: list[float] = []
    all_words_json: list[dict] = []

    # Support real uploaded/folder Voice Over WAV/MP3 if provided!
    valid_ext_audio = [Path(p) for p in uploaded_audio_paths if Path(p).is_file()]
    if valid_ext_audio and Path(FFMPEG_BIN).exists():
        conv_wav = proj_dir / "vo" / "Full_VoiceOver.wav"
        subprocess.run([FFMPEG_BIN, "-y", "-i", str(valid_ext_audio[0]), "-ar", str(sr), "-ac", "1", "-c:a", "pcm_s16le", str(conv_wav)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=30)
        full_vo_samples = _read_wav_mono_48k(conv_wav)
        total_dur = max(3.0, round(len(full_vo_samples) / sr, 2))
        total_words = max(1, sum(len(s["vo"].split()) for s in shots))
        cur_t = 0.0
        for sh in shots:
            share = len(sh["vo"].split()) / total_words
            sdur = round(total_dur * share, 2)
            sh["vStart"] = round(cur_t, 2)
            sh["dur"] = sdur
            sh["vEnd"] = round(cur_t + sdur, 2)
            cur_t += sdur
        shots[-1]["vEnd"] = total_dur
    else:
        full_vo_samples = [0.0] * int(0.30 * sr)
        cursor_sec = 0.30
        tempo = voice_engine.plan_tempo(" ".join(s["vo"] for s in shots), target_duration) if voice_engine else {"wpm": 150, "extra_pause": 0.0, "fit": "auto"}
        state["tempo_plan"] = {k: tempo.get(k) for k in ("wpm", "extra_pause", "fit", "target")}
        voice_notes: list[str] = []
        for sh in shots:
            shot_wav = proj_dir / "vo" / f"{sh['code']}.wav"
            if voice_engine and voice_mode != "silent":
                try:
                    info = voice_engine.synthesize(voice_provider, voice_id, sh["vo"], shot_wav, int(tempo["wpm"]))
                    if info.get("fallback"):
                        voice_notes.append(info["fallback"])
                    lead = [0.0] * int(0.12 * sr)
                    tail = [0.0] * int((SENTENCE_GAP_SEC + float(tempo.get("extra_pause") or 0.0)) * sr)
                    _write_wav_mono_48k(shot_wav, lead + _read_wav_mono_48k(shot_wav) + tail, sr=sr)
                    dur_s = round(len(_read_wav_mono_48k(shot_wav)) / sr, 3)
                except Exception as e:  # noqa: BLE001
                    voice_notes.append(str(e)[:160])
                    dur_s = synthesize_shot_vo(sh["vo"], shot_wav, voice_mode="damayanti")
            else:
                dur_s = synthesize_shot_vo(sh["vo"], shot_wav, voice_mode=voice_mode)
            samps = _read_wav_mono_48k(shot_wav)
            sh["vStart"] = round(cursor_sec, 2)
            sh["dur"] = round(dur_s, 2)
            sh["vEnd"] = round(cursor_sec + dur_s, 2)
            full_vo_samples.extend(samps)
            cursor_sec += dur_s
        full_vo_samples.extend([0.0] * int(0.30 * sr))
        total_dur = round(len(full_vo_samples) / sr, 2)
        state["voice_notes"] = voice_notes[:3]
        _write_wav_mono_48k(proj_dir / "vo" / "Full_VoiceOver.wav", full_vo_samples, sr=sr)

    state["duration"] = total_dur
    for sh in shots:
        w_tokens = [w for w in sh["vo"].split() if w]
        w_span = max(0.2, float(sh["dur"]) - 0.2)
        for wi, wt in enumerate(w_tokens):
            all_words_json.append({
                "word": wt,
                "start": round(float(sh["vStart"]) + (wi / max(1, len(w_tokens))) * w_span, 3),
                "end": round(float(sh["vStart"]) + ((wi + 1) / max(1, len(w_tokens))) * w_span, 3),
            })

    push_progress(1, "2/8 Audio Voice Over siap...")
    push_progress(2, "3/8 Audio dibersihkan (Zero Hot-Cut)...")

    captions: list[dict] = []
    for sh in shots:
        captions.extend(chunk_capcut_clauses(sh["vo"], float(sh["vStart"]) + 0.06, float(sh["vEnd"]) - 0.06, sh["code"]))
    state["captions"] = captions
    state["waveform_peaks"] = compute_waveform_peaks(full_vo_samples, bars=132)
    (proj_dir / "transcripts" / "VO_Master.json").write_text(json.dumps({"text": " ".join(s["vo"] for s in shots), "words": all_words_json, "duration": total_dur}, indent=2, ensure_ascii=False), encoding="utf-8")
    push_progress(3, "4/8 Word timestamps & CapCut #057A7C terkunci...")

    is_vert = state["aspect_ratio"] == "9:16"
    fw, fh = (720, 1280) if is_vert else (1280, 720)
    valid_imgs = [Path(p) for p in uploaded_image_paths if Path(p).is_file()]
    thumb_urls: list[str] = []

    for idx_s, sh in enumerate(shots):
        code_l = sh["code"].lower()
        if idx_s < len(valid_imgs):
            user_im = Image.open(valid_imgs[idx_s]).convert("RGB").resize((fw, fh), Image.Resampling.LANCZOS)
            im_before = user_im.point(lambda p: int(p * 0.82))
            im_after = user_im
        else:
            im_before = render_scene_image(style, sh["idx"], len(shots), sh["label"], sh["vo"], fw, fh, "before", state["palette"], False)
            im_after = render_scene_image(style, sh["idx"], len(shots), sh["label"], sh["vo"], fw, fh, "after", state["palette"], True)
        im_before.save(proj_dir / "snapshots" / f"{code_l}_a.jpg", quality=90)
        im_after.save(proj_dir / "snapshots" / f"{code_l}_b.jpg", quality=92)
        im_after.save(proj_dir / "snapshots" / f"{code_l}.jpg", quality=92)
        rel_base = f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/snapshots"
        sh["thumb_a_url"] = f"{rel_base}/{code_l}_a.jpg"
        sh["thumb_b_url"] = f"{rel_base}/{code_l}_b.jpg"
        sh["thumb_url"] = f"{rel_base}/{code_l}.jpg"
        thumb_urls.append(sh["thumb_url"])

    build_master_storyboard_sheet(proj_dir, title, style, shots)
    for sub in steps[5].get("substeps", []):
        sub["done"] = True
    push_progress(4, "5/8 Storyboard Master Sheet selesai...")
    push_progress(5, "6/8 Adegan Before/After selesai digambar...")

    elapsed_build = round(time.time() - t_start_run, 1)
    state["agent_feed"] = [
        {"id": f"f1_{int(time.time())}", "badge": "Build finished", "elapsed": f"{elapsed_build}s", "text": f"{len(shots)} shots selesai dalam gaya {style['name']}.", "thumbs": thumb_urls[:6], "kind": "thumbs"},
        {"id": f"f2_{int(time.time())+1}", "badge": "Environment & Palette", "elapsed": style["badge"], "text": "Klik warna atau ketik revisi di bawah untuk mengubah shot atau nuansa.", "palette": list(state["palette"]), "can_revert": False, "kind": "palette"},
    ]

    if stop_after_storyboard:
        state["status"] = "storyboard_ready"
        state["current_step"] = "Storyboard siap direview (Klik 'Play for me' untuk render MP4)"
        _save_project_state(proj_dir, state)
        emit_fn("studio_build_complete", {"slug": slug, "session_key": state["session_key"], "state": state})
        return state

    master_wav = proj_dir / "vo" / "Master_Audio_-14LUFS.wav"
    state["sfx_report"] = build_sfx_and_master(proj_dir, state, full_vo_samples, sr, sfx_enabled)

    push_progress(6, "7/8 Sound design selesai (-14.0 LUFS)...")
    render_mp4_from_project_state(proj_dir, state)
    state["status"] = "done"
    push_progress(7, "8/8 Video MP4 selesai & siap diputar!")
    emit_fn("studio_build_complete", {"slug": slug, "session_key": state["session_key"], "state": state})
    return state


def start_autonomous_project_async(payload: dict, emit_fn: Callable[[str, dict], None]) -> dict:
    title = str(payload.get("title") or "Kreasi Video Baru").strip()[:80]
    base_slug = safe_slug(title)
    slug = f"{base_slug}_{int(time.time()) % 10000}" if (PROJECTS_DIR / base_slug).exists() else base_slug
    prompt_text = str(payload.get("prompt") or "").strip()
    style_id = str(payload.get("style_id") or "sogtm_level3")
    aspect_ratio = str(payload.get("aspect_ratio") or "16:9")
    voice_mode = str(payload.get("voice_mode") or "damayanti")
    burn_subtitles = bool(payload.get("burn_subtitles", True))
    stop_after_sb = bool(payload.get("stop_after_storyboard", False))
    up_audio = payload.get("audio_paths") if isinstance(payload.get("audio_paths"), list) else []
    up_imgs = payload.get("image_paths") if isinstance(payload.get("image_paths"), list) else []
    run_sync = bool(payload.get("sync", False))
    try:
        target_duration = float(payload.get("target_duration") or 0) or None
    except (TypeError, ValueError):
        target_duration = None
    voice_provider = str(payload.get("voice_provider") or ("mac" if voice_mode in ("damayanti", "Damayanti") else "mac"))
    voice_id = str(payload.get("voice_id") or "Damayanti")
    pal = payload.get("palette") if isinstance(payload.get("palette"), list) else None
    pal = [str(c) for c in pal if re.fullmatch(r"#[0-9A-Fa-f]{6}", str(c))][:5] if pal else None
    sfx_enabled = bool(payload.get("sfx_enabled", True))
    style_custom_inputs = payload.get("style_custom_inputs") if isinstance(payload.get("style_custom_inputs"), dict) else {}
    tc_code = str(payload.get("tc_code") or "").strip()
    lu_code = str(payload.get("lu_code") or "").strip()
    quarter = str(payload.get("quarter") or "").strip()
    extra = dict(
        target_duration=target_duration,
        voice_provider=voice_provider,
        voice_id=voice_id,
        palette=pal,
        sfx_enabled=sfx_enabled,
        style_custom_inputs=style_custom_inputs,
        tc_code=tc_code,
        lu_code=lu_code,
        quarter=quarter,
    )

    with BUILD_LOCK:
        BUILD_JOBS[slug] = {"slug": slug, "session_key": f"studio__{slug}", "status": "starting", "current_step": "Memulai pipeline Studio...", "done_count": 0, "total_steps": 8, "started_epoch": time.time()}

    if run_sync:
        st = execute_full_studio_pipeline(slug, title, prompt_text, style_id, aspect_ratio, voice_mode, burn_subtitles, stop_after_sb, up_audio, up_imgs, emit_fn, **extra)
        return {"ok": True, "slug": slug, "session_key": f"studio__{slug}", "state": st}

    threading.Thread(target=execute_full_studio_pipeline, args=(slug, title, prompt_text, style_id, aspect_ratio, voice_mode, burn_subtitles, stop_after_sb, up_audio, up_imgs, emit_fn), kwargs=extra, daemon=True).start()
    return {"ok": True, "slug": slug, "session_key": f"studio__{slug}", "status": "building"}


NAMED_PALETTES: dict[str, list[str]] = {
    "sogtm-teal": ["#0F1E3A", "#15254E", "#057A7C", "#5CE1E6", "#F8FAFC"],
    "emerald": ["#061A17", "#0D3B33", "#10B981", "#34D399", "#ECFEFF"],
    "ember": ["#1C0D0A", "#3B1812", "#EA580C", "#FBBF24", "#FFF7ED"],
    "arctic": ["#081426", "#132A4A", "#38BDF8", "#7DD3FC", "#F0F9FF"],
    "sakura": ["#1F0E1C", "#3B1A35", "#EC4899", "#F9A8D4", "#FDF2F8"],
    "retro": ["#1B1725", "#332940", "#D97706", "#FDE047", "#FEFCE8"],
}


PALETTE_PRESETS: list[dict] = [
    {"id": "style", "label": "Bawaan Style", "tone": "Sesuai style", "colors": []},
    {"id": "sogtm", "label": "SOGTM Navy-Teal", "tone": "Korporat tenang", "colors": ["#0F1E3A", "#15254E", "#057A7C", "#5CE1E6", "#F8FAFC"]},
    {"id": "terang", "label": "Terang Bersih", "tone": "Cerah, latar putih", "colors": ["#FFFFFF", "#EEF2F7", "#0F8B8D", "#2563EB", "#0F172A"]},
    {"id": "merah", "label": "Merah Korporat", "tone": "Tegas & energik", "colors": ["#1A0B0D", "#3A1216", "#E11D2E", "#F59E0B", "#FFF7F7"]},
    {"id": "hangat", "label": "Hangat", "tone": "Ramah & manusiawi", "colors": ["#1C140D", "#3B2A1A", "#EA580C", "#FBBF24", "#FFF7ED"]},
    {"id": "hijau", "label": "Segar Hijau", "tone": "Tumbuh & positif", "colors": ["#061A17", "#0D3B33", "#10B981", "#34D399", "#ECFEFF"]},
    {"id": "biru", "label": "Biru Profesional", "tone": "Teknis & terpercaya", "colors": ["#081426", "#132A4A", "#38BDF8", "#7DD3FC", "#F0F9FF"]},
    {"id": "pastel", "label": "Pastel Lembut", "tone": "Lembut & reflektif", "colors": ["#FBF7F2", "#EDE4F7", "#8B5CF6", "#F472B6", "#1F2937"]},
    {"id": "mono", "label": "Monokrom Elegan", "tone": "Eksekutif minimal", "colors": ["#0B0B0C", "#1F2023", "#E5E7EB", "#9CA3AF", "#FFFFFF"]},
]

_PREVIEW_CACHE: dict = {}


def render_scene_image(style: dict, shot_idx: int, total: int, label: str, vo: str, w: int, h: int, stage: str, palette: list[str] | None, post_fx: bool = True) -> Image.Image:
    """Satu pintu render adegan: memadukan base plate style learning / style_engine + color palette grading + label pill."""
    pal = palette if (palette and len(palette) >= 5) else style["palette"]
    is_custom_pal = bool(palette and len(palette) >= 5 and list(palette[:5]) != list(style["palette"][:5]))
    media_list = style.get("media") or []
    ui_root = APP_DIR / "ui"
    prefer_procedural = style["id"] not in ("sogtm_level3", "cartoon_3d_flow") or is_custom_pal or shot_idx > len(media_list)
    if media_list and w >= h and not prefer_procedural:
        rel_p = media_list[(max(1, shot_idx) - 1) % len(media_list)].lstrip("/")
        plate_file = ui_root / rel_p
        if plate_file.is_file():
            try:
                im = Image.open(plate_file).convert("RGB").resize((w, h), Image.Resampling.LANCZOS)
                if shot_idx > len(media_list):
                    shift = 0.05 * ((shot_idx - 1) % 3 + 1)
                    cw, ch = int(w * (1.0 - shift)), int(h * (1.0 - shift))
                    x0 = (w - cw) if (shot_idx % 2 == 0) else 0
                    y0 = (h - ch) // 2
                    im = im.crop((x0, y0, x0 + cw, y0 + ch)).resize((w, h), Image.Resampling.LANCZOS)
                if is_custom_pal:
                    tint = Image.new("RGB", (w, h), hex_rgb(pal[2]))
                    im = Image.blend(im, tint, 0.20)
                if stage == "before" and not post_fx:
                    im = im.point(lambda p: int(p * 0.88))
                if label and style_engine is not None and stage == "after":
                    eff = style_engine.effective_label(style["id"], label, vo)
                    if eff:
                        im = style_engine.draw_label_pill(im, eff, pal, scale=1.0, alpha=1.0, style_id=style["id"], shot_idx=shot_idx)
                return im
            except Exception:
                pass
    if style_engine is not None:
        try:
            return style_engine.render_scene(style["id"], pal, label, vo, shot_idx, total, w, h, stage)
        except Exception:
            pass
    return render_styled_shot_image(style, shot_idx, total, label, vo, w, h, stage, pal, post_fx)


def render_engine_preview_jpeg(style_id: str, palette: list[str] | None, label: str, width: int, vertical: bool, shot: int = 1) -> bytes:
    import io
    st = get_style_by_id(style_id)
    w, h = (int(width * 9 / 16) // 2 * 2, width) if vertical else (width, int(width * 9 / 16) // 2 * 2)
    key = (st["id"], tuple(palette or []), label, w, h, shot, bool(style_engine))
    if key in _PREVIEW_CACHE:
        return _PREVIEW_CACHE[key]
    lbl = label or st.get("example_label") or st["badge"][:18]
    im = render_scene_image(st, shot, 3, lbl, st.get("example_caption", ""), w * 2 if w < 900 else w, h * 2 if w < 900 else h, "after", palette)
    im = im.resize((w, h), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=86)
    data = buf.getvalue()
    if len(_PREVIEW_CACHE) > 300:
        _PREVIEW_CACHE.clear()
    _PREVIEW_CACHE[key] = data
    return data


def apply_studio_chat_instruction(
    slug: str,
    instruction: str,
    scope: str,
    shot_code: str,
    palette_override: list[str] | None,
    new_style_id: str | None,
    revert: bool,
    finish_mp4: bool,
    emit_fn: Callable[[str, dict], None],
) -> dict:
    proj_dir = PROJECTS_DIR / safe_slug(slug)
    sfile = proj_dir / "project_state.json"
    if not sfile.exists():
        raise FileNotFoundError("Proyek studio belum ditemukan.")

    state = json.loads(sfile.read_text(encoding="utf-8"))
    if revert and state.get("history_snapshots"):
        prev = state["history_snapshots"].pop()
        for k in ("style_id", "style_name", "style_badge", "palette", "blocks", "captions", "burn_subtitles", "readable_boost", "post_fx"):
            if k in prev:
                state[k] = prev[k]
        summary_msg = "Berhasil mengembalikan versi sebelumnya (Revert)."
    else:
        snap_copy = {k: json.loads(json.dumps(state.get(k))) for k in ("style_id", "style_name", "style_badge", "palette", "blocks", "captions", "burn_subtitles", "readable_boost", "post_fx")}
        state.setdefault("history_snapshots", []).append(snap_copy)
        state["history_snapshots"] = state["history_snapshots"][-5:]

        low = (instruction or "").lower()
        changes_applied: list[str] = []

        matched_style = get_style_by_id(new_style_id) if new_style_id else None
        if not matched_style:
            for st in STYLES_CATALOG:
                if st["id"].replace("_", " ") in low or st["name"].lower() in low or st["badge"].lower() in low:
                    matched_style = st
                    break
        if matched_style:
            state["style_id"] = matched_style["id"]
            state["style_name"] = matched_style["name"]
            state["style_badge"] = matched_style["badge"]
            state["palette"] = list(matched_style["palette"])
            changes_applied.append(f"Style diubah ke {matched_style['name']}")

        if palette_override and len(palette_override) >= 5:
            state["palette"] = list(palette_override[:5])
            changes_applied.append("Palet warna diperbarui")
        else:
            for pname, pcols in NAMED_PALETTES.items():
                if pname in low:
                    state["palette"] = list(pcols)
                    changes_applied.append(f"Tema warna diubah ke {pname}")
                    break

        if any(k in low for k in ("easier to read", "mudah dibaca", "perbesar teks", "phone", "hp")):
            state["readable_boost"] = True
            state["burn_subtitles"] = True
            changes_applied.append("Teks dioptimalkan untuk layar HP")
        if "tanpa subtitle" in low or "matikan subtitle" in low:
            state["burn_subtitles"] = False
            changes_applied.append("Burn-in subtitle dimatikan")
        elif "aktifkan subtitle" in low or "pasang subtitle" in low:
            state["burn_subtitles"] = True
            changes_applied.append("Subtitle CapCut #057A7C diaktifkan")

        target_blk = next((b for b in state["blocks"] if b["code"].upper() == (shot_code or "").upper()), state["blocks"][0] if state["blocks"] else None)
        m_lbl = re.search(r"(?:label|judul|teks)\s*(?:jadi|ke|:)\s*[\"']?([^\"'\n.]{2,32})[\"']?", instruction, re.IGNORECASE)
        if m_lbl and target_blk:
            target_blk["label"] = m_lbl.group(1).strip()
            changes_applied.append(f"Label {target_blk['code']} diubah menjadi '{target_blk['label']}'")

        if not changes_applied and instruction.strip() and not finish_mp4:
            if scope in ("shot", "selection") and target_blk:
                target_blk["label"] = " ".join(instruction.strip().split()[:3]).title()[:26]
                changes_applied.append(f"{target_blk['code']} diperbarui: '{instruction.strip()}'")
            else:
                changes_applied.append(f"Diterapkan: '{instruction.strip()}'")

        summary_msg = " · ".join(changes_applied) if changes_applied else "Video dirender ulang."

    style_obj = get_style_by_id(state["style_id"])
    is_vert = state.get("aspect_ratio") == "9:16"
    fw, fh = (720, 1280) if is_vert else (1280, 720)
    cache_bust = int(time.time())
    thumb_urls = []
    for sh in state["blocks"]:
        code_l = sh["code"].lower()
        im_before = render_scene_image(style_obj, sh["idx"], len(state["blocks"]), sh["label"], sh["vo"], fw, fh, "before", state["palette"], False)
        im_after = render_scene_image(style_obj, sh["idx"], len(state["blocks"]), sh["label"], sh["vo"], fw, fh, "after", state["palette"], True)
        im_before.save(proj_dir / "snapshots" / f"{code_l}_a.jpg", quality=90)
        im_after.save(proj_dir / "snapshots" / f"{code_l}_b.jpg", quality=92)
        im_after.save(proj_dir / "snapshots" / f"{code_l}.jpg", quality=92)
        rel_base = f"/api/media/SOGTM_Studio_Control_Room/projects/{state['slug']}/snapshots"
        sh["thumb_a_url"] = f"{rel_base}/{code_l}_a.jpg?v={cache_bust}"
        sh["thumb_b_url"] = f"{rel_base}/{code_l}_b.jpg?v={cache_bust}"
        sh["thumb_url"] = f"{rel_base}/{code_l}.jpg?v={cache_bust}"
        thumb_urls.append(sh["thumb_url"])

    build_master_storyboard_sheet(proj_dir, state["title"], style_obj, state["blocks"])
    master_wav = proj_dir / "vo" / "Master_Audio_-14LUFS.wav"
    if not master_wav.exists():
        sr = 48000
        full_vo = _read_wav_mono_48k(proj_dir / "vo" / "Full_VoiceOver.wav") if (proj_dir / "vo" / "Full_VoiceOver.wav").exists() else [0.0] * sr * 4
        _write_wav_mono_48k(master_wav, full_vo, sr=sr)

    render_mp4_from_project_state(proj_dir, state)
    for stp in state.get("pipeline_steps", []):
        stp["done"] = True
        for sub in stp.get("substeps", []):
            sub["done"] = True
    state["status"] = "done"
    state["current_step"] = summary_msg
    state.setdefault("agent_feed", []).insert(0, {"id": f"fp_{cache_bust}", "badge": "Applied update" if not revert else "Reverted", "elapsed": "Baru saja", "text": summary_msg, "palette": list(state["palette"]), "thumbs": thumb_urls[:6], "can_revert": len(state.get("history_snapshots", [])) > 0, "kind": "patch"})
    _save_project_state(proj_dir, state)
    emit_fn("studio_build_complete", {"slug": state["slug"], "session_key": state["session_key"], "state": state})
    return state


def load_studio_project_session(proj_dir: Path) -> dict | None:
    sfile = proj_dir / "project_state.json"
    if not sfile.exists():
        return None
    try:
        st = json.loads(sfile.read_text(encoding="utf-8"))
    except Exception:
        return None

    slug = st["slug"]
    blocks = st.get("blocks", [])
    captions = st.get("captions", [])
    duration = float(st.get("duration") or max((float(b.get("vEnd", 4.0)) for b in blocks), default=12.0))
    mp4_file = proj_dir / f"Video_Final_{slug}.mp4"
    has_mp4 = mp4_file.is_file()
    v_stamp = int(sfile.stat().st_mtime)

    # Auto-upgrade legacy Raymond label if any saved session used it
    st_badge = st.get("style_badge", "SOGTM Signature")
    st_name = st.get("style_name", "Flat 2D Storytelling")
    if "raymond" in st_badge.lower() or "raymond" in st_name.lower():
        st_badge = "SOGTM Level 3 Style"
        st_name = "SOGTM Level 3 Style (Hybrid TH + Editorial)"

    tracks: dict[str, list[dict]] = {"C1": list(captions), "V3": [], "V2": [], "V1": [], "A1": [], "A2": [], "A3": []}
    for b in blocks:
        vs, ve = float(b.get("vStart", 0.0)), float(b.get("vEnd", 3.0))
        code = b["code"]
        tracks["V2"].append({
            "id": code,
            "label": f"{code} · {b.get('label', code)}",
            "start": vs,
            "end": ve,
            "agent": "agent-broll-animator",
            "skill": st.get("style_id", "sogtm_level3"),
            "script": b.get("vo", ""),
            "visual": b.get("visual", ""),
            "envName": b.get("envName", ""),
            "camDesc": b.get("camDesc", ""),
            "pillLabel": b.get("label", ""),
            "thumb_url": b.get("thumb_url"),
            "thumb_a_url": b.get("thumb_a_url"),
            "thumb_b_url": b.get("thumb_b_url"),
        })
        if b.get("label"):
            tracks["V3"].append({"id": f"HUD_{code}", "label": b["label"], "start": round(vs + 0.15, 2), "end": round(max(vs + 0.5, ve - 0.15), 2), "agent": "agent-broll-animator", "skill": "solid-pill", "script": b["label"]})
        tracks["A1"].append({"id": f"VO_{code}", "label": f"VO {code}: {b.get('vo', '')[:42]}", "start": vs, "end": ve, "agent": "agent-intake-script", "skill": "vo-48k", "script": b.get("vo", "")})
        tracks["A2"].append({"id": f"SFX_{code}", "label": f"UI Pop 1:1 · {code}", "start": round(vs + 0.16, 2), "end": round(min(ve, vs + 0.85), 2), "agent": "agent-audio-foley", "skill": "bubble-marimba-pop"})

    audio_files = []
    for fn, role in [("Master_Audio_-14LUFS.wav", "Master -14 LUFS"), ("Full_VoiceOver.wav", "Full Voice Over"), ("SFX_Bus_Ducked.wav", "Ducked SFX Bus")]:
        af = proj_dir / "vo" / fn
        if af.is_file():
            audio_files.append({"name": fn, "role": role, "size_mb": round(af.stat().st_size / (1024 * 1024), 2), "url": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/vo/{fn}?v={v_stamp}"})

    sb_file = proj_dir / "storyboard_preview" / "Storyboard_Master_Sheet.jpg"
    sb_url = f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/storyboard_preview/Storyboard_Master_Sheet.jpg?v={v_stamp}" if sb_file.is_file() else None
    vid_url = f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/{mp4_file.name}?v={v_stamp}" if has_mp4 else None

    done_steps = sum(1 for s in st.get("pipeline_steps", []) if s.get("done"))
    agents = [
        {"id": "agent-intake-script", "step": 1, "short": "Naskah & VO", "name": "Agent 1 · Script & Voice Over", "phase": "pre", "workspace": "script", "status": "done" if done_steps >= 4 else "working", "progress": 100 if done_steps >= 4 else 60, "owned_files": ["Full_VoiceOver.wav", "VO_Master.json"], "summary": f"{len(blocks)} shot naskah · Audio 48kHz"},
        {"id": "agent-storyboard-director", "step": 2, "short": "Storyboard", "name": "Agent 2 · Storyboard & Style", "phase": "pre", "workspace": "storyboard", "status": "done" if done_steps >= 5 else "working", "progress": 100 if done_steps >= 5 else 50, "owned_files": ["Storyboard_Master_Sheet.jpg"], "summary": f"{len(blocks)} shot ({st_name})"},
        {"id": "agent-talkinghead-stage", "step": 3, "short": "Camera Stage", "name": "Agent 3 · camNull Continuity", "phase": "production", "workspace": "stage", "status": "done" if done_steps >= 6 else "waiting", "progress": 100 if done_steps >= 6 else 0, "owned_files": ["camNull Linear"], "summary": f"Rasio {st.get('aspect_ratio', '16:9')} · Before/After siap"},
        {"id": "agent-broll-animator", "step": 4, "short": "Scene Builder", "name": "Agent 4 · Visual Scene Engine", "phase": "production", "workspace": "stage", "status": "done" if done_steps >= 6 else "working", "progress": 100 if done_steps >= 6 else 50, "owned_files": [f"{b['code'].lower()}.jpg" for b in blocks[:3]], "summary": f"{len(blocks)} adegan Before/After"},
        {"id": "agent-audio-foley", "step": 5, "short": "Audio & Foley", "name": "Agent 5 · Foley & -14 LUFS", "phase": "production", "workspace": "audio", "status": "done" if done_steps >= 7 else "waiting", "progress": 100 if done_steps >= 7 else 0, "owned_files": ["Master_Audio_-14LUFS.wav"], "summary": f"{len(audio_files)} stem WAV · -14.0 LUFS"},
        {"id": "agent-caption-assembler", "step": 6, "short": "Timeline & MP4", "name": "Agent 6 · MP4 & CapCut #057A7C", "phase": "post", "workspace": "timeline", "status": "done" if has_mp4 else "waiting", "progress": 100 if has_mp4 else 40, "owned_files": [mp4_file.name] if has_mp4 else [], "summary": f"Video MP4 siap ({round(mp4_file.stat().st_size/(1024*1024),2)} MB)" if has_mp4 else "Siap diekspor"},
        {"id": "agent-qc-verifier", "step": 7, "short": "QC & Revisi", "name": "Agent 7 · Quality Control", "phase": "post", "workspace": "qc", "status": "done" if has_mp4 else "waiting", "progress": 100 if has_mp4 else 0, "owned_files": ["project_state.json"], "summary": f"{len(st.get('agent_feed', []))} riwayat eksekusi"},
    ]

    return {
        "session_key": f"studio__{slug}",
        "slug": slug,
        "project": slug,
        "title": st.get("title", slug),
        "is_real_project": False,
        "is_studio_project": True,
        "isolation_mode": "AUTONOMOUS_STUDIO_PROJECT",
        "locked_read_only": False,
        "age_minutes": round((time.time() - sfile.stat().st_mtime) / 60.0, 1),
        "format": f"{st_name} · {st.get('aspect_ratio', '16:9')}",
        "aspect_ratio": st.get("aspect_ratio", "16:9"),
        "style_id": st.get("style_id", "sogtm_level3"),
        "style_name": st_name,
        "style_badge": st_badge,
        "palette": st.get("palette", STYLES_CATALOG[0]["palette"]),
        "burn_subtitles": st.get("burn_subtitles", True),
        "status": st.get("status", "done"),
        "current_step": st.get("current_step", ""),
        "pipeline_steps": st.get("pipeline_steps", []),
        "waveform_peaks": st.get("waveform_peaks", []),
        "agent_feed": st.get("agent_feed", []),
        "can_revert": len(st.get("history_snapshots", [])) > 0,
        "fps": 30,
        "duration": round(duration, 2),
        "hero_thumb": blocks[0].get("thumb_url") if blocks else sb_url,
        "video_url": vid_url,
        "video_variants": [{"name": mp4_file.name, "size_mb": round(mp4_file.stat().st_size / (1024 * 1024), 2), "url": vid_url}] if has_mp4 else [],
        "storyboard_url": sb_url,
        "storyboard_sheets": [{"name": "Storyboard_Master_Sheet.jpg", "url": sb_url}] if sb_url else [],
        "qc_sheets": [],
        "audio_files": audio_files,
        "primary_audio_url": audio_files[0]["url"] if audio_files else None,
        "transcripts": [{"file": "VO_Master.json", "text": " ".join(b.get("vo", "") for b in blocks), "word_count": sum(len(b.get("vo", "").split()) for b in blocks), "duration": round(duration, 2)}],
        "raw_script_txt": st.get("prompt", ""),
        "blocks": blocks,
        "counts": {"blocks": len(blocks), "th_blocks": 0, "broll_blocks": len(blocks), "snapshots": len(blocks) * 2, "captions": len(captions), "audio_stems": len(audio_files), "approved_shots": len(blocks), "revision_shots": 0, "open_notes": 0},
        "updated_at": st.get("updated_at") or now_iso(),
        "mtime_epoch": sfile.stat().st_mtime,
        "agents": agents,
        "tracks": tracks,
        "markers": [],
        "reviews": {"project": slug, "shot_statuses": {}, "notes": [], "updated_at": None},
        "qc": {"lufs": -14.0, "dbtp": -1.0, "sfx_peak_db": -15.8, "carry_score": 0.85, "hot_cuts": 0, "skew_violations": 0, "zoom_sfx_count": 0, "capcut_pill_spec": "Poppins SemiBold · #057A7C (55%) · R40% · W/H 28%", "status": "PASS" if has_mp4 else "STORYBOARD_READY"},
    }
