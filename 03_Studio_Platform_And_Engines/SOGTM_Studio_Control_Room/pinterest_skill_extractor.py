#!/usr/bin/env python3
"""
pinterest_skill_extractor.py — 4-Stage Reference-to-Skill Context Engineering Pipeline
for master-video-editor:
  Stage 1 (Ingestion)       : Scrapes Pinterest / reference video URL -> MP4/JPG + Metadata + scdet cut cadence
  Stage 2 (VLM Analysis)    : Lead Video Editor & Colorist cinematography deconstruction (Gemini VLM if key set +
                              deterministic OpenCV/NumPy luminance, temperature, saturation, & quantized LUT fallback)
  Stage 3 (Skill Schema DB) : Persists structured JSON Skill Preset into SQLite (mc_state/style_skills.db),
                              mc_state/extracted_style_skills.json, AND standalone .agents/skills/<slug>/SKILL.md
  Stage 4 (Action Ready)    : Exposes preset parameters to viral_editor_engine / master-video-editor renderer.

Strictly respects anti-bot / CAPTCHA guidelines: never attempts to solve or bypass bot gates.
"""

from __future__ import annotations

import json
import os
import re
import sqlite3
import subprocess
import time
import urllib.request
from pathlib import Path
from typing import Any, Dict, List

import numpy as np
import requests
from PIL import Image

HERE = Path(__file__).resolve().parent
WS = HERE.parent
STATE_DIR = HERE / "mc_state"
STATE_DIR.mkdir(parents=True, exist_ok=True)
DB_PATH = STATE_DIR / "style_skills.db"
JSON_REG_PATH = STATE_DIR / "extracted_style_skills.json"
SKILLS_ROOT = WS / ".agents" / "skills"
SCRATCH_EXTRACT_DIR = STATE_DIR / "extracted_refs_media"
SCRATCH_EXTRACT_DIR.mkdir(parents=True, exist_ok=True)

FFMPEG = "/opt/homebrew/bin/ffmpeg" if Path("/opt/homebrew/bin/ffmpeg").exists() else "ffmpeg"
FFPROBE = "/opt/homebrew/bin/ffprobe" if Path("/opt/homebrew/bin/ffprobe").exists() else "ffprobe"

UA = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    "Accept-Language": "en-US,en;q=0.9,id;q=0.8",
}

LEAD_EDITOR_SYSTEM_PROMPT = """You are a Lead Video Editor, Motion Graphics Director, and Senior Colorist.
Deconstruct the visual reference into machine-readable JSON editing parameters:
1. pacing_rhythm: {avg_clip_sec, cadence, pattern_interrupt_type}
2. color_grading: {temperature, contrast, saturation, dominant_hex (5 HEX colors), ffmpeg_lut}
3. typography: {headline_font_category, accent_font_category, placement, primary_color, highlight_color, animation}
4. transitions_fx: {primary_transition, secondary_composite, texture_fx}
Return ONLY valid JSON."""


# ============================================================================
# Pre-Studied 8 Pinterest Reference Skills (Verified 1-by-1 via Multimodal Inspection)
# ============================================================================
BUILTIN_8_PINTEREST_SKILLS: List[Dict[str, Any]] = [
    {
        "id": "pin01_arch_blueprint",
        "name": "Ref 01 · Architectural Blueprint Wipe & Split Stage",
        "badge": "Blueprint Wipe + Script Mix",
        "creator_ref": "Pin #01 · @motion_pet (pin.it/6vsQhuobm)",
        "source_url": "https://pin.it/6vsQhuobm",
        "pin_id": "671599363236225503",
        "skill_md": ".agents/skills/mve-pin01-arch-blueprint-split/SKILL.md",
        "category": "luxury_editorial",
        "archetype": "pin01_arch_blueprint",
        "pacing_sec": 2.1,
        "palette": ["#0F110E", "#23261E", "#FACC15", "#D9A726", "#F4F4F0"],
        "grade": "warm_tungsten_olive",
        "ffmpeg_lut": "eq=contrast=1.12:saturation=0.94,colorbalance=rs=0.06:gs=0.03:bs=-0.06",
        "fonts": {
            "headline": "Montserrat-ExtraBold",
            "accent": "Allura-Regular",
            "body": "Montserrat-Medium",
            "label": "Montserrat Bold + Allura Script",
        },
        "caption_default": "chest_mixed",
        "motion": "CAD Blueprint-to-Reality Wipe -> Warm Tungsten Live TH02 + Yellow Sans/Script -> Live Top PiP + 3D Stairs",
        "when": "Presentasi arsitektur sistem, blueprint strategi korporat, real estate & transformasi bisnis",
        "example_topic": "TC-002 L3 KB3 LU1 (TH02 + B02 · 00:07–00:18): Lima langkah membaca tren kinerja sampai menemukan garis dasar yang siap dipakai",
        "real_source_folder": "/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 1",
        "real_source_clip": "TH02 (1.000x Live Lip-Sync) + B02 Stock Blueprint Wipe · VO 1 [06.72s–17.42s]",
        "preview_video": "/style_previews/viral/pin01_arch_blueprint.mp4",
        "mapped_style_id": "ui_walkthrough_4x",
    },
    {
        "id": "pin02_amber_polaroid",
        "name": "Ref 02 · Warm Amber Podcast & Polaroid Halftone",
        "badge": "Amber Serif & Polaroid",
        "creator_ref": "Pin #02 · @yumeekooo (897412663267269144)",
        "source_url": "https://id.pinterest.com/pin/897412663267269144/",
        "pin_id": "897412663267269144",
        "skill_md": ".agents/skills/mve-pin02-amber-polaroid-editorial/SKILL.md",
        "category": "podcast_editorial",
        "archetype": "pin02_amber_polaroid",
        "pacing_sec": 2.4,
        "palette": ["#1A1410", "#3B2618", "#F59E0B", "#E07A22", "#FBF8F3"],
        "grade": "warm_amber_espresso",
        "ffmpeg_lut": "eq=contrast=1.10:saturation=1.08,colorbalance=rs=0.09:gs=0.03:bs=-0.08",
        "fonts": {
            "headline": "Cheltenham-Bold",
            "accent": "Cheltenham-BoldItalic",
            "body": "Montserrat-Medium",
            "label": "Cheltenham Editorial Serif + Montserrat",
        },
        "caption_default": "capcut_sogtm",
        "motion": "Halftone Dot B-Roll + Sunbeam -> Amber Cheltenham Metric -> Gallery Polaroid Live TH10",
        "when": "Video podcast kepemimpinan, insight pakar, storytelling humanis & refleksi kinerja",
        "example_topic": "TC-002 L3 KB3 LU1 (B19 + TH10 · 04:49–05:03): Lihat kinerja dari tiga sisi, saring tren dengan bukti, lalu tetapkan garis dasar",
        "real_source_folder": "/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 1",
        "real_source_clip": "B19 Moving Stock + TH10 (1.000x Live Polaroid) · VO 3 [101.92s–115.60s]",
        "preview_video": "/style_previews/viral/pin02_amber_polaroid.mp4",
        "mapped_style_id": "motionmaxxing_keynote",
    },
    {
        "id": "pin03_museum_spotlight",
        "name": "Ref 03 · Museum Gallery Spotlight & Craft Grid",
        "badge": "Gallery Spotlight + Grid",
        "creator_ref": "Pin #03 · Art Doc (1086986060093505821)",
        "source_url": "https://id.pinterest.com/pin/1086986060093505821/",
        "pin_id": "1086986060093505821",
        "skill_md": ".agents/skills/mve-pin03-museum-spotlight-grid/SKILL.md",
        "category": "documentary",
        "archetype": "pin03_museum_spotlight",
        "pacing_sec": 2.6,
        "palette": ["#16110D", "#3A281B", "#D99B4E", "#1E5B45", "#F5F2EB"],
        "grade": "chiaroscuro_walnut_emerald",
        "ffmpeg_lut": "eq=contrast=1.16:saturation=1.04,colorbalance=rs=0.05:gs=0.01:bs=-0.05",
        "fonts": {
            "headline": "Caprasimo",
            "accent": "Cheltenham-BoldItalic",
            "body": "Montserrat-Bold",
            "label": "Caprasimo Heavy Display + Cheltenham Italic",
        },
        "caption_default": "capcut_sogtm",
        "motion": "Brass Sconce Spotlight on Live Gold-Framed TH07 -> Chiaroscuro MCU -> Emerald 1cm 4-Card Grid",
        "when": "Dokumenter sejarah masalah, bedah kasus mendalam, komparasi 4 versi solusi & audit bukti",
        "example_topic": "TC-002 L3 KB3 LU1 (TH07 + B11 · 02:38–02:52): Langkah keempat, saring tren dengan empat pertanyaan ukuran, bukti, data & dampak",
        "real_source_folder": "/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 1",
        "real_source_clip": "TH07 (1.000x Live Gold Frame) + 4 Real Storyboard Cards · VO 2 [75.69s–89.75s]",
        "preview_video": "/style_previews/viral/pin03_museum_spotlight.mp4",
        "mapped_style_id": "lemo_lighttable",
    },
    {
        "id": "pin04_swiss_kinetic_invert",
        "name": "Ref 04 · Swiss Cream Bézier & Pitch-Black Invert",
        "badge": "Cream Curve <-> Black Invert",
        "creator_ref": "Pin #04 · Motion Frames (933230354043913635)",
        "source_url": "https://id.pinterest.com/pin/933230354043913635/",
        "pin_id": "933230354043913635",
        "skill_md": ".agents/skills/mve-pin04-swiss-kinetic-invert/SKILL.md",
        "category": "kinetic_motion",
        "archetype": "pin04_swiss_kinetic_invert",
        "pacing_sec": 1.8,
        "palette": ["#F5F3EE", "#050507", "#EF233C", "#18181B", "#9CA3AF"],
        "grade": "swiss_cream_obsidian_invert",
        "ffmpeg_lut": "eq=contrast=1.14:saturation=1.02",
        "fonts": {
            "headline": "Montserrat-ExtraBold",
            "accent": "Satisfy-Regular",
            "body": "Montserrat-Medium",
            "label": "Montserrat Geometric + Satisfy Script",
        },
        "caption_default": "clean",
        "motion": "Cream Bézier Grid + Live TH09 <-> Pitch-Black Crimson Strobe Invert <-> Red-Pinned Note Card",
        "when": "Motion manifesto cepat, edukasi strategi tajam, kontras salah-vs-benar & hook sosial",
        "example_topic": "TC-002 L3 KB3 LU1 (TH09 + B05 · 04:03–04:14): Pegang kebiasaan baik: tiga sisi kinerja, saring bukti & angka global sebagai pertanyaan awal",
        "real_source_folder": "/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 1",
        "real_source_clip": "TH09 (1.000x Live) + 4-Beat Hard-Cut Swiss Invert · VO 3 [55.71s–67.03s]",
        "preview_video": "/style_previews/viral/pin04_swiss_kinetic_invert.mp4",
        "mapped_style_id": "gsap_kinetic",
    },
    {
        "id": "pin05_masked_depth_scribble",
        "name": "Ref 05 · Behind-Subject Depth Type & Chalk Scribble",
        "badge": "3D Depth Mask + Scribble",
        "creator_ref": "Pin #05 · NLE Transformation (1149403136184229928)",
        "source_url": "https://id.pinterest.com/pin/1149403136184229928/",
        "pin_id": "1149403136184229928",
        "skill_md": ".agents/skills/mve-pin05-masked-depth-scribble/SKILL.md",
        "category": "high_retention",
        "archetype": "pin05_masked_depth_scribble",
        "pacing_sec": 2.2,
        "palette": ["#EDE8DF", "#111622", "#EF4444", "#FACC15", "#2563EB"],
        "grade": "parchment_depth_dramatic",
        "ffmpeg_lut": "eq=contrast=1.15:saturation=1.05,colorbalance=rs=0.04:gs=0.02:bs=-0.03",
        "fonts": {
            "headline": "Kanit-Bold",
            "accent": "Caveat-Bold",
            "body": "Montserrat-ExtraBold",
            "label": "Kanit Bold Depth + Caveat Scribble",
        },
        "caption_default": "hormozi_active",
        "motion": "GrabCut Rotoscoped Live TH08 + Chalk Loop -> Dark Macro B13 Cutaway -> Paper-Cutout Building Pop",
        "when": "Transformasi karier/kompetensi, studi kasus operasional daerah & storytelling berdampak",
        "example_topic": "TC-002 L3 KB3 LU1 (TH08 + B13 · 03:07–03:17): Langkah kelima tetapkan garis dasar dan pembanding: kepuasan 70 dari 100 menuju target 80",
        "real_source_folder": "/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 1",
        "real_source_clip": "TH08 (1.000x Live Rotoscope) + B13 Macro Stock · VO 3 [00.00s–09.59s]",
        "preview_video": "/style_previews/viral/pin05_masked_depth_scribble.mp4",
        "mapped_style_id": "sogtm_level3",
    },
    {
        "id": "pin06_dark_bracket_neon",
        "name": "Ref 06 · Obsidian Bracket HUD & 3-Font Neon Gold",
        "badge": "[ Bracket ] + Neon Script + 3D",
        "creator_ref": "Pin #06 · Podcast Noir (879820477207025790)",
        "source_url": "https://id.pinterest.com/pin/879820477207025790/",
        "pin_id": "879820477207025790",
        "skill_md": ".agents/skills/mve-pin06-dark-bracket-neon-3d/SKILL.md",
        "category": "high_retention",
        "archetype": "pin06_dark_bracket_neon",
        "pacing_sec": 2.0,
        "palette": ["#06070A", "#1C1417", "#FF1E27", "#FFD60A", "#22C55E"],
        "grade": "obsidian_noir_crimson_gold",
        "ffmpeg_lut": "eq=contrast=1.20:brightness=-0.03:saturation=1.12",
        "fonts": {
            "headline": "Montserrat-ExtraBold",
            "accent": "Satisfy-Regular",
            "body": "YanoneKaffeesatz-Bold",
            "label": "Montserrat + Satisfy Neon + Yanone Condensed",
        },
        "caption_default": "hormozi_active",
        "motion": "Live TH06 Obsidian [ ] + 3-Font Neon -> Gold Noir MCU ('HANYA 39%.') -> 3D Gold Bullion [ Tag ]",
        "when": "Klip tegas eksekutif, prinsip finansial/SLA kritis, mitos-vs-fakta & pembuka berenergi tinggi",
        "example_topic": "TC-002 L3 KB3 LU1 (TH06 + B09 · 02:06–02:16): 88% responden memakai AI, tetapi hanya 39% yang melihat dampak pada laba operasional",
        "real_source_folder": "/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 1",
        "real_source_clip": "TH06 (1.000x Live Noir) + B09 3D Gold Stage · VO 2 [44.56s–54.57s]",
        "preview_video": "/style_previews/viral/pin06_dark_bracket_neon.mp4",
        "mapped_style_id": "data_infographic",
    },
    {
        "id": "pin07_pixallow_widescreen",
        "name": "Ref 07 · Pixallow 16:9 Behind-Head & Split PiP Chart",
        "badge": "16:9 Split PiP + Cursor HUD",
        "creator_ref": "Pin #07 · Pixallow 16:9 (591660469841341660)",
        "source_url": "https://id.pinterest.com/pin/591660469841341660/",
        "pin_id": "591660469841341660",
        "skill_md": ".agents/skills/mve-pin07-pixallow-widescreen-pip/SKILL.md",
        "category": "widescreen_youtube",
        "archetype": "pin07_pixallow_widescreen",
        "pacing_sec": 2.3,
        "palette": ["#081026", "#162A5A", "#2563EB", "#06B6D4", "#FFFFFF"],
        "grade": "cool_cobalt_studio_cyan",
        "ffmpeg_lut": "eq=contrast=1.12:saturation=1.10,colorbalance=rs=-0.05:gs=0.01:bs=0.09",
        "fonts": {
            "headline": "YanoneKaffeesatz-Bold",
            "accent": "Allura-Regular",
            "body": "Montserrat-Bold",
            "label": "Yanone Condensed + Allura Script + Montserrat",
        },
        "caption_default": "capcut_sogtm",
        "motion": "Skyline Live TH03 Behind-Head Title -> Live Left Speaker PiP + Cyan B02 -> PROGRESS Cursor Card",
        "when": "Video pembelajaran utama 16:9 YouTube/LMS, coaching performa tim & review progres kuartal",
        "example_topic": "TC-002 L3 KB3 LU1 (TH03 + B05 · 01:03–01:16): Sisi operasional waktu aktivasi & sisi karyawan jam pelatihan serta pertumbuhan",
        "real_source_folder": "/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 1",
        "real_source_clip": "TH03 (1.000x Skyline GrabCut + PiP) + B02/B05 · VO 1 [62.50s–75.65s]",
        "preview_video": "/style_previews/viral/pin07_pixallow_widescreen.mp4",
        "mapped_style_id": "hpl_teal",
    },
    {
        "id": "pin08_gridbox_cutout",
        "name": "Ref 08 · Rim-Light Studio & Graph-Paper 3D Cutout",
        "badge": "Graph-Box 3D Icon + Brush",
        "creator_ref": "Pin #08 · AE Reels Edit (753438212701653184)",
        "source_url": "https://id.pinterest.com/pin/753438212701653184/",
        "pin_id": "753438212701653184",
        "skill_md": ".agents/skills/mve-pin08-gridbox-icon-cutout/SKILL.md",
        "category": "creative_editorial",
        "archetype": "pin08_gridbox_cutout",
        "pacing_sec": 2.0,
        "palette": ["#0B0D10", "#E8EAEE", "#3F434A", "#FF1E27", "#FFFBEB"],
        "grade": "dual_dark_led_and_graph_paper",
        "ffmpeg_lut": "eq=contrast=1.14:saturation=0.92",
        "fonts": {
            "headline": "Subjectivity-Bold",
            "accent": "Caveat-Bold",
            "body": "Montserrat-Bold",
            "label": "Subjectivity Bold + Caveat Red Brush",
        },
        "caption_default": "chest_mixed",
        "motion": "Window-Shadow Graph-Box + 3D Skill Badges -> Chrome Alarm Cutout -> Live TH05 LED Studio + Red Brush",
        "when": "Penjelasan ekosistem tools kerja, efisiensi waktu operasional, anti-burnout & alur produk digital",
        "example_topic": "TC-002 L3 KB3 LU1 (B07/B08 + TH05 · 01:46–02:01): 39% keterampilan berubah & 63% kesenjangan skill -> Ubah tren jadi pertanyaan fungsi",
        "real_source_folder": "/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 1",
        "real_source_clip": "B07/B08 Graph-Box + TH05 (1.000x Live LED Studio) · VO 2 [24.55s–39.50s]",
        "preview_video": "/style_previews/viral/pin08_gridbox_cutout.mp4",
        "mapped_style_id": "halftone_collage",
    },
]


# ============================================================================
# SQLite + JSON Skill Registry Persistence (Stage 3)
# ============================================================================
def init_skill_db() -> None:
    conn = sqlite3.connect(str(DB_PATH))
    try:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS editing_skills (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                source_url TEXT,
                pin_id TEXT,
                archetype TEXT,
                pacing_sec REAL,
                palette_json TEXT,
                fonts_json TEXT,
                schema_json TEXT,
                skill_md_path TEXT,
                is_custom INTEGER DEFAULT 0,
                created_at TEXT
            )
            """
        )
        for sk in BUILTIN_8_PINTEREST_SKILLS:
            conn.execute(
                """
                INSERT INTO editing_skills
                (id, name, source_url, pin_id, archetype, pacing_sec, palette_json, fonts_json, schema_json, skill_md_path, is_custom, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?)
                ON CONFLICT(id) DO UPDATE SET
                  name=excluded.name,
                  source_url=excluded.source_url,
                  pacing_sec=excluded.pacing_sec,
                  palette_json=excluded.palette_json,
                  fonts_json=excluded.fonts_json,
                  schema_json=excluded.schema_json,
                  skill_md_path=excluded.skill_md_path
                """,
                (
                    sk["id"],
                    sk["name"],
                    sk["source_url"],
                    sk["pin_id"],
                    sk["archetype"],
                    sk["pacing_sec"],
                    json.dumps(sk["palette"]),
                    json.dumps(sk["fonts"]),
                    json.dumps(sk, ensure_ascii=False),
                    sk["skill_md"],
                    time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                ),
            )
        conn.commit()
    finally:
        conn.close()
    _sync_json_registry()


def _sync_json_registry() -> List[Dict[str, Any]]:
    conn = sqlite3.connect(str(DB_PATH))
    try:
        rows = conn.execute("SELECT schema_json FROM editing_skills ORDER BY is_custom ASC, rowid ASC").fetchall()
        items = [json.loads(r[0]) for r in rows]
    finally:
        conn.close()
    JSON_REG_PATH.write_text(json.dumps({"updated_at": time.time(), "skills": items}, indent=2, ensure_ascii=False), encoding="utf-8")
    return items


def list_all_editing_skills() -> List[Dict[str, Any]]:
    if not DB_PATH.exists():
        init_skill_db()
    conn = sqlite3.connect(str(DB_PATH))
    try:
        rows = conn.execute("SELECT schema_json FROM editing_skills ORDER BY is_custom ASC, rowid ASC").fetchall()
        if not rows:
            init_skill_db()
            rows = conn.execute("SELECT schema_json FROM editing_skills ORDER BY is_custom ASC, rowid ASC").fetchall()
        return [json.loads(r[0]) for r in rows]
    finally:
        conn.close()


# ============================================================================
# Live 4-Stage Extractor for Any New Pinterest / Video Reference Link
# ============================================================================
def _optional_gemini_vlm_deconstruct(image_path: Path, meta_text: str) -> Dict[str, Any] | None:
    """Uses Gemini API if GEMINI_API_KEY / GOOGLE_API_KEY is present in env; otherwise returns None cleanly."""
    api_key = (os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or "").strip()
    if not api_key or not image_path.is_file():
        return None
    try:
        import base64

        b64 = base64.b64encode(image_path.read_bytes()).decode("ascii")
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
        body = {
            "contents": [
                {
                    "parts": [
                        {"text": f"{LEAD_EDITOR_SYSTEM_PROMPT}\nContext metadata: {meta_text[:300]}"},
                        {"inline_data": {"mime_type": "image/jpeg", "data": b64}},
                    ]
                }
            ],
            "generationConfig": {"responseMimeType": "application/json"},
        }
        req = urllib.request.Request(
            url,
            data=json.dumps(body).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=25) as resp:
            out = json.loads(resp.read().decode("utf-8"))
            txt = out["candidates"][0]["content"]["parts"][0]["text"]
            return json.loads(txt)
    except Exception:
        return None


def extract_skill_from_reference_url(url: str, custom_name: str = "") -> Dict[str, Any]:
    """
    Executes the full 4-Stage Pipeline on a user-supplied Pinterest or direct media URL:
      1. Ingestion (HTML + MP4/JPG + Metadata + scdet)
      2. Cinematography Deconstruction (VLM / OpenCV-NumPy Colorist & Rhythm Analyzer)
      3. Abstraction into SQLite style_skills.db + JSON + .agents/skills/mve-custom-<slug>/SKILL.md
      4. Ready for immediate video rendering & live preview!
    """
    clean_url = (url or "").strip()
    if not clean_url.startswith(("http://", "https://")):
        raise ValueError("Masukkan URL referensi yang valid (contoh: https://pin.it/... atau https://id.pinterest.com/pin/...).")

    init_skill_db()
    r = requests.get(clean_url, headers=UA, timeout=25, allow_redirects=True)
    if r.status_code >= 400:
        raise RuntimeError(f"URL mengembalikan HTTP {r.status_code} (tidak dapat diakses tanpa login/tantangan).")
    html = r.text
    low_html = html[:4000].lower()
    if "captcha" in low_html or "verify you are human" in low_html or "cf-turnstile" in low_html:
        raise RuntimeError("Halaman referensi dilindungi tantangan anti-bot/CAPTCHA. Sesuai kebijakan keamanan, sistem berhenti dan tidak mem-bypass tantangan.")

    final_u = r.url
    pin_m = re.search(r"/pin/(\d+)", final_u) or re.search(r'"id":"(\d{12,22})"', html)
    pin_id = pin_m.group(1) if pin_m else str(int(time.time()))[-8:]

    # Check if already one of our 8 exact pins (return enriched copy or update)
    existing = next((s for s in list_all_editing_skills() if s.get("pin_id") == pin_id and not custom_name), None)
    if existing:
        return {"ok": True, "reused": True, "skill": existing, "message": f"Pin {pin_id} sudah terdaftar sebagai '{existing['name']}'."}

    title_m = re.search(r"<title[^>]*>(.*?)</title>", html, re.S)
    raw_title = re.sub(r"\s+", " ", title_m.group(1)).strip() if title_m else f"Reference {pin_id}"
    raw_title = re.sub(r"\s*\|\s*Pinterest.*$", "", raw_title, flags=re.I)[:64]

    mp4s = list(dict.fromkeys(re.findall(r'https://v\d*\.pinimg\.com/videos/[^\s"<>\\]+\.mp4', html)))
    imgs = list(dict.fromkeys(re.findall(r'https://i\.pinimg\.com/(?:originals|736x|564x)/[^\s"<>\\]+\.(?:jpg|png|webp)', html)))

    media_kind = "video" if mp4s else "image"
    sample_img_path = SCRATCH_EXTRACT_DIR / f"sample_{pin_id}.jpg"
    avg_clip_sec = 2.3
    luma_mean, warm_delta, sat_mean = 110.0, 12.0, 0.28
    palette_hex = ["#0F172A", "#1E293B", "#F59E0B", "#38BDF8", "#F8FAFC"]

    if mp4s:
        vid_url = ([u for u in mp4s if "expMp4" in u and "720w" in u] or [u for u in mp4s if "720w" in u] or mp4s)[0]
        mp4_p = SCRATCH_EXTRACT_DIR / f"ref_{pin_id}.mp4"
        mp4_p.write_bytes(requests.get(vid_url, headers=UA, timeout=45).content)
        pr = subprocess.check_output(
            [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "json", str(mp4_p)]
        )
        dur = max(2.0, float(json.loads(pr)["format"]["duration"]))
        sc = subprocess.run([FFMPEG, "-hide_banner", "-i", str(mp4_p), "-vf", "scdet=threshold=12", "-f", "null", "-"], capture_output=True, text=True)
        cuts = [float(x) for x in re.findall(r"lavfi\.scd\.time:\s*([0-9.]+)", sc.stderr)]
        avg_clip_sec = round(min(3.8, max(1.5, dur / max(2, len(cuts) + 1))), 2)
        subprocess.run([FFMPEG, "-y", "-ss", str(round(dur * 0.35, 2)), "-i", str(mp4_p), "-frames:v", "1", str(sample_img_path)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    elif imgs:
        img_url = ([u for u in imgs if "originals" in u and not u.endswith(".png")] or imgs)[0]
        raw_b = requests.get(img_url, headers=UA, timeout=30).content
        tmp_i = SCRATCH_EXTRACT_DIR / f"_raw_{pin_id}"
        tmp_i.write_bytes(raw_b)
        Image.open(tmp_i).convert("RGB").save(sample_img_path, quality=90)
        tmp_i.unlink(missing_ok=True)

    if sample_img_path.is_file():
        im = Image.open(sample_img_path).convert("RGB")
        arr = np.asarray(im.resize((96, 96)), dtype=np.float32)
        r_m, g_m, b_m = arr[:, :, 0].mean(), arr[:, :, 1].mean(), arr[:, :, 2].mean()
        luma_mean = float(0.299 * r_m + 0.587 * g_m + 0.114 * b_m)
        warm_delta = float(r_m - b_m)
        mx, mn = arr.max(axis=2), arr.min(axis=2)
        sat_mean = float(np.mean(np.where(mx > 1, (mx - mn) / np.maximum(mx, 1), 0.0)))
        q = im.resize((120, 120)).quantize(colors=5, method=Image.Quantize.MEDIANCUT)
        prgb = q.getpalette()[:15]
        palette_hex = ["#{:02X}{:02X}{:02X}".format(prgb[i], prgb[i + 1], prgb[i + 2]) for i in range(0, len(prgb), 3)]

    vlm_data = _optional_gemini_vlm_deconstruct(sample_img_path, raw_title)

    # Select best matching visual compositor archetype + multi-font pairing from measured cinematography
    t_low = raw_title.lower()
    if "podcast" in t_low and luma_mean < 75:
        archetype = "pin06_dark_bracket_neon"
        fonts = {"headline": "Montserrat-ExtraBold", "accent": "Satisfy-Regular", "body": "YanoneKaffeesatz-Bold", "label": "Montserrat + Satisfy Neon"}
    elif warm_delta > 28 and luma_mean < 135:
        archetype = "pin02_amber_polaroid"
        fonts = {"headline": "Cheltenham-Bold", "accent": "Cheltenham-BoldItalic", "body": "Montserrat-Medium", "label": "Cheltenham Serif + Montserrat"}
    elif luma_mean > 155 and sat_mean < 0.14:
        archetype = "pin04_swiss_kinetic_invert"
        fonts = {"headline": "Montserrat-ExtraBold", "accent": "Satisfy-Regular", "body": "Montserrat-Medium", "label": "Montserrat Swiss + Satisfy"}
    elif warm_delta < -5:
        archetype = "pin07_pixallow_widescreen"
        fonts = {"headline": "YanoneKaffeesatz-Bold", "accent": "Allura-Regular", "body": "Montserrat-Bold", "label": "Yanone Condensed + Allura"}
    elif luma_mean > 140:
        archetype = "pin08_gridbox_cutout"
        fonts = {"headline": "Subjectivity-Bold", "accent": "Caveat-Bold", "body": "Montserrat-Bold", "label": "Subjectivity + Caveat Brush"}
    else:
        archetype = "pin01_arch_blueprint"
        fonts = {"headline": "Montserrat-ExtraBold", "accent": "Allura-Regular", "body": "Montserrat-Medium", "label": "Montserrat + Allura Script"}

    slug_base = re.sub(r"[^a-z0-9]+", "_", (custom_name or raw_title).lower()).strip("_")[:22] or f"pin_{pin_id}"
    skill_id = f"custom_{pin_id[-6:]}_{slug_base[:14]}"
    disp_name = (custom_name or f"Extracted · {raw_title[:34]}").strip()
    skill_dir_slug = f"mve-{skill_id.replace('_', '-')}"
    skill_md_rel = f".agents/skills/{skill_dir_slug}/SKILL.md"
    skill_md_abs = SKILLS_ROOT / skill_dir_slug / "SKILL.md"
    skill_md_abs.parent.mkdir(parents=True, exist_ok=True)

    temp_label = "warm_cinematic" if warm_delta > 12 else ("cool_studio" if warm_delta < -4 else "neutral_editorial")
    ffmpeg_lut = (
        f"eq=contrast={1.12 if luma_mean < 120 else 1.06}:saturation={round(max(0.88, min(1.18, 0.9 + sat_mean * 0.5)), 2)}"
    )

    new_skill: Dict[str, Any] = {
        "id": skill_id,
        "name": disp_name,
        "badge": f"Pin #{pin_id[-5:]} · {avg_clip_sec}s",
        "creator_ref": f"Extracted Pin · {pin_id} ({media_kind})",
        "source_url": clean_url,
        "pin_id": pin_id,
        "skill_md": skill_md_rel,
        "category": "custom_extracted",
        "archetype": archetype,
        "pacing_sec": avg_clip_sec,
        "palette": palette_hex,
        "grade": temp_label,
        "ffmpeg_lut": ffmpeg_lut,
        "fonts": fonts,
        "caption_default": "capcut_sogtm",
        "motion": (vlm_data or {}).get("transitions_fx", {}).get("primary_transition")
        or f"Extracted {archetype} cadence ({avg_clip_sec}s/cut) + {temp_label} LUT",
        "when": f"Diekstrak otomatis dari referensi {clean_url[:48]}",
        "example_topic": "Saring tren kinerja dengan bukti nyata lalu tetapkan garis dasar perbaikan layanan",
        "preview_video": f"/style_previews/viral/{skill_id}.mp4",
        "mapped_style_id": "sogtm_level3",
        "vlm_deconstruction": vlm_data or {"mode": "local_cv_colorist_and_scdet", "luma": round(luma_mean, 1), "warm_delta": round(warm_delta, 1)},
    }

    # Write standalone SKILL.md for the newly extracted style
    md_body = f"""---
name: {skill_dir_slug}
description: "Skill Video Editor hasil ekstraksi otomatis 4-tahap dari link referensi {clean_url} (Pin {pin_id}) oleh master-video-editor: pacing {avg_clip_sec}s/cut, grading {temp_label}, pasangan font {fonts['label']}, dan palet {', '.join(palette_hex)}."
---

# {disp_name} (`{skill_dir_slug}`)

- **Sumber Link Referensi**: `{clean_url}`
- **Dikelola Oleh**: `.agents/skills/master-video-editor/AGENT.md`

## JSON Skill Preset
```json
{json.dumps(new_skill, indent=2, ensure_ascii=False)}
```
"""
    skill_md_abs.write_text(md_body, encoding="utf-8")

    conn = sqlite3.connect(str(DB_PATH))
    try:
        conn.execute(
            """
            INSERT OR REPLACE INTO editing_skills
            (id, name, source_url, pin_id, archetype, pacing_sec, palette_json, fonts_json, schema_json, skill_md_path, is_custom, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
            """,
            (
                skill_id,
                disp_name,
                clean_url,
                pin_id,
                archetype,
                avg_clip_sec,
                json.dumps(palette_hex),
                json.dumps(fonts),
                json.dumps(new_skill, ensure_ascii=False),
                skill_md_rel,
                time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            ),
        )
        conn.commit()
    finally:
        conn.close()
    _sync_json_registry()
    return {"ok": True, "reused": False, "skill": new_skill, "skill_md_path": str(skill_md_abs)}


if __name__ == "__main__":
    init_skill_db()
    print(f"Initialized SQLite DB ({DB_PATH.name}) with {len(list_all_editing_skills())} reference skills.")
