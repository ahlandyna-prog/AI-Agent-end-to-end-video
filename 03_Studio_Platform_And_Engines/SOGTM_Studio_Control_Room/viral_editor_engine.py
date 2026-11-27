#!/usr/bin/env python3
"""
viral_editor_engine.py — Master Video Editor Execution Engine (master-video-editor).

Implements Stage 4 (Zero-Cost Hybrid Execution Engine) for all 8 studied Pinterest reference skills
(mve-pin01 .. mve-pin08) AND any newly extracted Pinterest reference skills stored in SQLite
(mc_state/style_skills.db via pinterest_skill_extractor.py):

  Ref 01: pin01_arch_blueprint       — https://pin.it/6vsQhuobm (@motion_pet Blueprint Wipe & Split Stage)
  Ref 02: pin02_amber_polaroid       — pin/897412663267269144 (@yumeekooo Amber Serif, Polaroid & Halftone)
  Ref 03: pin03_museum_spotlight     — pin/1086986060093505821 (Museum Gallery Sconce Spotlight & 1cm Craft Grid)
  Ref 04: pin04_swiss_kinetic_invert — pin/933230354043913635 (Swiss Cream Bézier Ribbon <-> Pitch-Black Red Invert)
  Ref 05: pin05_masked_depth_scribble— pin/1149403136184229928 (Behind-Subject Depth Type, Chalk Loop & Cutout Pop)
  Ref 06: pin06_dark_bracket_neon    — pin/879820477207025790 (Obsidian [ Bracket ] 3-Font Neon & 3D Gold Emblem)
  Ref 07: pin07_pixallow_widescreen  — pin/591660469841341660 (Pixallow 16:9 Behind-Head, Left PiP & Cursor Chart)
  Ref 08: pin08_gridbox_cutout       — pin/753438212701653184 (Dark LED Tube A-Roll <-> Window-Shadow Graph-Box 3D)

Features:
- Diverse Multi-Font Engine (Cheltenham Serif, Gloock, Montserrat, Kanit, Yanone Condensed, Caprasimo,
  Thunder, Allura Script, Satisfy Neon Script, Caveat Brush, Subjectivity, Syne Mono, Plus Jakarta Sans, Poppins)
- Custom Brand Identity Override (brand_font + brand_palette HEX override)
- 100% Free Stock & Programmatic Asset Sourcing integration (free_asset_sourcer.py)
- Exports Master MP4 (30fps, -14.0 LUFS) + HyperFrames .HTML + Remotion .TSX + Premiere Pro .XML + .OTIO + .SRT
- 100% Read-Only on user source folders.
"""

from __future__ import annotations

import json
import math
import re
import shutil
import subprocess
import time
from pathlib import Path
from typing import Any, Callable, Dict, List, Tuple

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps

import free_asset_sourcer as fas
import pinterest_skill_extractor as pse
import studio_builder as sb
import style_engine as se

HERE = Path(__file__).resolve().parent
WS = HERE.parent
FONTS_DIR = HERE / "fonts"
VIRAL_PREVIEWS_DIR = HERE / "ui" / "style_previews" / "viral"
VIRAL_PREVIEWS_DIR.mkdir(parents=True, exist_ok=True)
ELEVEN_VO_DIR = HERE / "ui" / "style_previews" / "vo_eleven_25"
ART_DIR = Path("/Users/macbookpro/.gemini/antigravity/brain/c1a6fc02-6543-42e3-9ec4-f4216ff04d92")
FFMPEG = sb.FFMPEG_BIN


# ============================================================================
# Multi-Font Catalog & Brand Identity Palette Presets
# ============================================================================
FONT_CATALOG: List[Dict[str, str]] = [
    {"id": "auto_reference", "name": "✨ Ikuti Pasangan Font Asli Referensi (Multi-Font)", "category": "auto"},
    {"id": "Montserrat", "name": "Montserrat (Geometric Modern Sans)", "file": "Montserrat-ExtraBold.ttf", "body": "Montserrat-Medium.ttf"},
    {"id": "Cheltenham", "name": "Cheltenham Editorial (Luxury Magazine Serif)", "file": "Cheltenham-Bold.otf", "body": "Montserrat-Medium.ttf"},
    {"id": "Gloock", "name": "Gloock High-Contrast (Classic Display Serif)", "file": "Gloock-Regular.ttf", "body": "PlusJakartaSans-Bold.ttf"},
    {"id": "Kanit", "name": "Kanit Bold (Dynamic Broadcast Display)", "file": "Kanit-Bold.ttf", "body": "Montserrat-Medium.ttf"},
    {"id": "YanoneKaffeesatz", "name": "Yanone Kaffeesatz (Tall Condensed YouTube/Reels)", "file": "YanoneKaffeesatz-Bold.ttf", "body": "Montserrat-Bold.ttf"},
    {"id": "Caprasimo", "name": "Caprasimo Heavy (Museum & Poster Impact)", "file": "CooperBlack.ttf", "body": "Cheltenham-BoldItalic.otf"},
    {"id": "Subjectivity", "name": "Subjectivity Bold (Architectural Design Sans)", "file": "Subjectivity-Bold.otf", "body": "Montserrat-Medium.ttf"},
    {"id": "Caveat", "name": "Caveat + Montserrat (Creative Brush & Note)", "file": "Caveat-Bold.ttf", "body": "Montserrat-Bold.ttf"},
    {"id": "SyneMono", "name": "Syne Mono (Technical HUD & Data Telemetry)", "file": "SyneMono-Regular.ttf", "body": "Montserrat-Medium.ttf"},
    {"id": "PlusJakartaSans", "name": "Plus Jakarta Sans (Clean Modern Tech)", "file": "PlusJakartaSans-ExtraBold.ttf", "body": "PlusJakartaSans-Bold.ttf"},
    {"id": "Poppins", "name": "Poppins (Standar Korporat SOGTM)", "file": "Poppins-Bold.ttf", "body": "Poppins-SemiBold.ttf"},
]

BRAND_PALETTE_PRESETS: List[Dict[str, Any]] = [
    {"id": "auto_reference", "name": "🎨 Ikuti Palet Warna & LUT Asli Referensi", "colors": []},
    {"id": "sogtm_teal_navy", "name": "🏢 Brand SOGTM / Telkom CorpU (Navy & Teal)", "colors": ["#0B1730", "#15254E", "#2DD4BF", "#5CE1E6", "#FFFFFF"]},
    {"id": "telkom_crimson_exec", "name": "🔴 Executive Crimson & Slate", "colors": ["#0B0F19", "#1E293B", "#FB7185", "#FACC15", "#F8FAFC"]},
    {"id": "emerald_fintech", "name": "🟢 Emerald Growth & Gold", "colors": ["#071712", "#112E25", "#10B981", "#F59E0B", "#F8FAFC"]},
    {"id": "royal_cobalt_ai", "name": "🔵 Royal Cobalt & Electric Cyan", "colors": ["#081026", "#162A5A", "#2563EB", "#06B6D4", "#FFFFFF"]},
    {"id": "warm_editorial_sand", "name": "📜 Warm Editorial Cream & Terracotta", "colors": ["#F5F3EE", "#1F2421", "#D94E34", "#D9A726", "#18181B"]},
]

_FONT_FILE_MAP: Dict[str, str] = {
    "Montserrat-ExtraBold": "Montserrat-ExtraBold.ttf",
    "Montserrat-Bold": "Montserrat-Bold.ttf",
    "Montserrat-Medium": "Montserrat-Medium.ttf",
    "Cheltenham-Bold": "Cheltenham-Bold.otf",
    "Cheltenham-BoldItalic": "Cheltenham-BoldItalic.otf",
    "Gloock-Regular": "Gloock-Regular.ttf",
    "Kanit-Bold": "Kanit-Bold.ttf",
    "YanoneKaffeesatz-Bold": "YanoneKaffeesatz-Bold.ttf",
    "Thunder-Bold": "Thunder-Bold.otf",
    "Caprasimo": "CooperBlack.ttf",
    "Caveat-Bold": "Caveat-Bold.ttf",
    "GloriaHallelujah": "GloriaHallelujah.ttf",
    "Satisfy-Regular": "Satisfy-Regular.ttf",
    "Allura-Regular": "Allura-Regular.ttf",
    "SyneMono-Regular": "SyneMono-Regular.ttf",
    "Subjectivity-Bold": "Subjectivity-Bold.otf",
    "PlusJakartaSans-Bold": "PlusJakartaSans-Bold.ttf",
    "PlusJakartaSans-ExtraBold": "PlusJakartaSans-ExtraBold.ttf",
    "Poppins-Bold": "Poppins-Bold.ttf",
    "Poppins-SemiBold": "Poppins-SemiBold.ttf",
    "Poppins-Regular": "Poppins-Regular.ttf",
}

_FONT_CACHE: Dict[Tuple[str, int], ImageFont.FreeTypeFont] = {}


def load_mve_font(font_key: str, size_px: int, brand_font_override: str = "auto_reference", role: str = "headline") -> ImageFont.FreeTypeFont:
    sz = max(10, int(size_px))
    eff_key = font_key
    if brand_font_override and brand_font_override != "auto_reference":
        cat = next((f for f in FONT_CATALOG if f["id"] == brand_font_override), None)
        if cat and role in ("headline", "body"):
            fname = cat["file"] if role == "headline" else cat.get("body", cat["file"])
            eff_key = fname
    ck = (eff_key, sz)
    if ck in _FONT_CACHE:
        return _FONT_CACHE[ck]

    fname = _FONT_FILE_MAP.get(eff_key, eff_key)
    cand = FONTS_DIR / fname
    if not cand.is_file():
        cand = FONTS_DIR / "Montserrat-Bold.ttf"
    if not cand.is_file():
        f = se._font("b", sz)
    else:
        f = ImageFont.truetype(str(cand), sz)
    _FONT_CACHE[ck] = f
    return f


def get_viral_styles_live() -> List[Dict[str, Any]]:
    return pse.list_all_editing_skills()


# Keep module-level alias refreshed dynamically so server.py always sees latest DB skills
VIRAL_EDIT_STYLES: List[Dict[str, Any]] = pse.list_all_editing_skills()


def refresh_styles_cache() -> List[Dict[str, Any]]:
    global VIRAL_EDIT_STYLES
    VIRAL_EDIT_STYLES = pse.list_all_editing_skills()
    return VIRAL_EDIT_STYLES


def get_viral_style(style_id: str) -> Dict[str, Any]:
    skills = refresh_styles_cache()
    # Support legacy IDs seamlessly if bookmarked
    legacy_map = {
        "devin_jatho_3d_glass": "pin01_arch_blueprint",
        "iman_gadzhi_doc_glow": "pin02_amber_polaroid",
        "magnates_parallax_cutout": "pin03_museum_spotlight",
        "ali_abdaal_clean_desk": "pin04_swiss_kinetic_invert",
        "hormozi_active_word": "pin06_dark_bracket_neon",
        "vox_highlighter_evidence": "pin05_masked_depth_scribble",
        "paper_rip_halftone": "pin08_gridbox_cutout",
        "sogtm_executive_cleanth": "pin07_pixallow_widescreen",
    }
    target = legacy_map.get(style_id, style_id)
    for s in skills:
        if s["id"] == target:
            return s
    return skills[0]


def resolve_effective_palette(vstyle: Dict[str, Any], brand_palette_override: List[str] | str | None) -> List[str]:
    base = list(vstyle.get("palette") or ["#0F172A", "#1E293B", "#F59E0B", "#38BDF8", "#FFFFFF"])
    if not brand_palette_override or brand_palette_override == "auto_reference":
        return base
    if isinstance(brand_palette_override, str):
        preset = next((p for p in BRAND_PALETTE_PRESETS if p["id"] == brand_palette_override), None)
        if preset and preset["colors"]:
            return list(preset["colors"])
        hexes = re.findall(r"#[0-9a-fA-F]{6}", brand_palette_override)
        if len(hexes) >= 3:
            while len(hexes) < 5:
                hexes.append("#FFFFFF")
            return hexes[:5]
    elif isinstance(brand_palette_override, list) and len(brand_palette_override) >= 3:
        out = [str(c) for c in brand_palette_override[:5]]
        while len(out) < 5:
            out.append("#FFFFFF")
        return out
    return base


# ============================================================================
# Shared Studio Presenter & B-Roll Real Plate Loader (Read-Only)
# ============================================================================
_STUDIO_PLATES_CACHE: Dict[Tuple[int, int], Dict[str, Image.Image]] = {}


def _get_real_reference_plates(w: int, h: int) -> Dict[str, Image.Image]:
    ck = (w, h)
    if ck in _STUDIO_PLATES_CACHE:
        return _STUDIO_PLATES_CACHE[ck]

    def _fit(p: Path, fallback_rgb=(20, 26, 38)) -> Image.Image:
        if p.is_file():
            try:
                return ImageOps.fit(Image.open(p).convert("RGB"), (w, h), Image.Resampling.LANCZOS)
            except Exception:
                pass
        return Image.new("RGB", (w, h), fallback_rgb)

    presenter = _fit(WS / "TC002_L3_KB1_LU1" / "snapshots_kb1_lu1" / "th08_a.jpg", (24, 28, 34))
    broll_arch = _fit(WS / "TC271_L3_KB1_LU1" / "assets" / "stock" / "stock_06_a.jpg", (32, 38, 48))
    broll_team = _fit(WS / "TC271_L3_KB1_LU1" / "assets" / "stock" / "stock_02_a.jpg", (28, 32, 42))
    broll_tech = _fit(WS / "TC271_L3_KB1_LU1" / "assets" / "stock" / "stock_04_a.jpg", (18, 26, 40))

    plates = {
        "presenter": presenter,
        "broll_arch": broll_arch,
        "broll_team": broll_team,
        "broll_tech": broll_tech,
        "cad_blueprint": fas.generate_cad_blueprint_plate(broll_arch),
        "halftone_team": fas.generate_halftone_dot_plate(broll_team, bg_rgb=(18, 14, 12), dot_rgb=(224, 178, 118)),
    }
    _STUDIO_PLATES_CACHE[ck] = plates
    return plates


def _draw_glow_text(
    canvas: Image.Image,
    xy: Tuple[int, int],
    text: str,
    font: ImageFont.FreeTypeFont,
    fill_rgba: Tuple[int, int, int, int],
    glow_rgb: Tuple[int, int, int],
    glow_radius: int = 8,
    align: str = "m",
    track: float = 0.032,
) -> None:
    w, h = canvas.size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    dl = ImageDraw.Draw(layer, "RGBA")
    se._draw_spaced(dl, xy[0], xy[1], text, font, (glow_rgb[0], glow_rgb[1], glow_rgb[2], 215), track=track, align=align)
    blurred = layer.filter(ImageFilter.GaussianBlur(radius=max(2, glow_radius)))
    canvas.paste(blurred, (0, 0), blurred)
    d_main = ImageDraw.Draw(canvas, "RGBA")
    se._draw_spaced(d_main, xy[0], xy[1], text, font, fill_rgba, track=track, align=align)


def _extract_subject_ellipse_mask(w: int, h: int, cx_ratio: float = 0.50, top_ratio: float = 0.12) -> Image.Image:
    """Builds a smooth feathered torso+head silhouette mask around center presenter for behind-subject depth text."""
    m = Image.new("L", (w, h), 0)
    dm = ImageDraw.Draw(m)
    cx = int(w * cx_ratio)
    head_r_x, head_r_y = int(w * 0.075), int(h * 0.145)
    head_cy = int(h * (top_ratio + 0.13))
    dm.ellipse((cx - head_r_x, head_cy - head_r_y, cx + head_r_x, head_cy + head_r_y), fill=255)
    sh_w, sh_top = int(w * 0.21), int(h * (top_ratio + 0.24))
    dm.rounded_rectangle((cx - sh_w, sh_top, cx + sh_w, h + 20), radius=int(w * 0.09), fill=255)
    return m.filter(ImageFilter.GaussianBlur(radius=max(3, int(w * 0.008))))


def _ken_burns(im: Image.Image, zoom: float, pan_x: float = 0.0, pan_y: float = 0.0) -> Image.Image:
    w, h = im.size
    z = max(1.0, float(zoom))
    nw, nh = int(w * z), int(h * z)
    big = im.resize((nw, nh), Image.Resampling.BILINEAR)
    x0 = max(0, min(nw - w, (nw - w) // 2 + int(pan_x * w)))
    y0 = max(0, min(nh - h, (nh - h) // 2 + int(pan_y * h)))
    return big.crop((x0, y0, x0 + w, y0 + h))


# ============================================================================
# 8 Authentic Reference-Style Stage Compositors (Faithful to Studied Pins 01..08)
# ============================================================================
def render_reference_style_frame(
    vstyle: Dict[str, Any],
    u: float,
    t_local: float,
    t_global: float,
    total_dur: float,
    beat_idx: int,
    label: str,
    vo_clause: str,
    w: int,
    h: int,
    aroll_plate: Image.Image | None = None,
    broll_plate: Image.Image | None = None,
    brand_font: str = "auto_reference",
    brand_palette: Any = None,
    caption_mode: str = "",
) -> Image.Image:
    """
    Renders a single frame faithfully matching the exact studied Pinterest reference archetype
    (pin01 .. pin08), honoring multi-font pairings AND optional user Brand Font / Palette overrides.
    """
    sx, sy = w / 1280.0, h / 720.0
    arch = vstyle.get("archetype") or vstyle["id"]
    pal_hex = resolve_effective_palette(vstyle, brand_palette)
    pal = [se.rgb(c) for c in pal_hex]
    fonts_cfg = vstyle.get("fonts") or {}
    f_head_key = fonts_cfg.get("headline", "Montserrat-ExtraBold")
    f_acc_key = fonts_cfg.get("accent", "Allura-Regular")
    f_body_key = fonts_cfg.get("body", "Montserrat-Medium")

    refs = _get_real_reference_plates(w, h)
    src_aroll = aroll_plate.resize((w, h), Image.Resampling.BILINEAR) if aroll_plate is not None else refs["presenter"]
    src_broll = broll_plate.resize((w, h), Image.Resampling.BILINEAR) if broll_plate is not None else refs["broll_arch"]

    ez = se.ease_io(u)
    pop = se.ease_out_back(se._clamp(t_local / 0.38), 1.32)
    words_lbl = [wd for wd in re.split(r"\s+", (label or "Standar Kinerja").strip()) if wd]
    kw_first = words_lbl[0] if words_lbl else "Tren"
    kw_rest = " ".join(words_lbl[1:]) if len(words_lbl) > 1 else "Terukur"

    # ------------------------------------------------------------------
    # REF 01: Architectural Blueprint Wipe & Split Metaphor (@motion_pet)
    # ------------------------------------------------------------------
    if arch == "pin01_arch_blueprint":
        if beat_idx == 1:
            fr = _ken_burns(src_aroll, 1.0 + 0.04 * ez)
            fr = ImageEnhance.Contrast(Image.blend(fr, Image.new("RGB", (w, h), pal[0]), 0.34)).enhance(1.14)
            d = ImageDraw.Draw(fr, "RGBA")
            # Warm tungsten Edison bulb glow in top-left studio background
            bulb = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            db = ImageDraw.Draw(bulb, "RGBA")
            bx, by = int(w * 0.24), int(h * 0.20)
            db.ellipse((bx - int(75 * sx), by - int(75 * sy), bx + int(75 * sx), by + int(75 * sy)), fill=(250, 204, 21, 95))
            db.ellipse((bx - int(14 * sx), by - int(20 * sy), bx + int(14 * sx), by + int(20 * sy)), fill=(255, 251, 235, 240))
            bulb = bulb.filter(ImageFilter.GaussianBlur(radius=max(3, int(10 * sx))))
            fr.paste(bulb, (0, 0), bulb)
            # Chest-level 2-font glow title ("fokus" + glowing yellow BOLD + white Script)
            f_sm = load_mve_font(f_body_key, int(22 * sx), brand_font, "body")
            f_big = load_mve_font(f_head_key, int(56 * sx * max(0.75, pop)), brand_font, "headline")
            f_scr = load_mve_font(f_acc_key, int(52 * sx * max(0.75, pop)), brand_font, "accent")
            d = ImageDraw.Draw(fr, "RGBA")
            se._draw_spaced(d, w // 2 - int(70 * sx), int(h * 0.56), "fokus utama", f_sm, (244, 244, 240, 235), track=0.04, align="l")
            _draw_glow_text(fr, (w // 2, int(h * 0.65)), kw_first.title(), f_big, se.rgba(pal[2], 255), pal[2], glow_radius=int(12 * sx), align="m")
            d = ImageDraw.Draw(fr, "RGBA")
            se._draw_spaced(d, w // 2 + int(18 * sx), int(h * 0.73), kw_rest.title(), f_scr, (255, 255, 255, 245), track=0.02, align="m")
        elif beat_idx == 2:
            # CAD Technical Blueprint wiping smoothly into Golden-Hour Reality Footage
            cad = fas.generate_cad_blueprint_plate(src_broll)
            real_gold = ImageEnhance.Contrast(Image.blend(_ken_burns(src_broll, 1.05 - 0.03 * ez), Image.new("RGB", (w, h), (48, 34, 14)), 0.22)).enhance(1.12)
            wipe_x = int(w * se._clamp((u - 0.08) / 0.68))
            fr = cad.copy()
            if wipe_x > 2:
                fr.paste(real_gold.crop((0, 0, wipe_x, h)), (0, 0))
            d = ImageDraw.Draw(fr, "RGBA")
            d.line([(wipe_x, 0), (wipe_x, h)], fill=se.rgba(pal[2], 245), width=max(3, int(4 * sx)))
            f_mid = load_mve_font(f_head_key, int(42 * sx), brand_font, "headline")
            d.rounded_rectangle((w // 2 - int(220 * sx), h // 2 - int(36 * sy), w // 2 + int(220 * sx), h // 2 + int(36 * sy)), radius=int(12 * sx), fill=(15, 17, 14, 175))
            se._draw_spaced(d, w // 2, h // 2, (label or "arsitektur layanan").lower()[:22], f_mid, (255, 255, 255, 250), track=0.036, align="m")
        else:
            # Pure Dark Matte Stage (or Brand Bg) + Top Rounded Speaker Crop + Rising 3D Staircase & Tower Cutout
            fr = Image.new("RGB", (w, h), pal[0])
            pip_w, pip_h = int(420 * sx), int(236 * sy)
            pip_im = ImageOps.fit(src_aroll, (pip_w, pip_h), Image.Resampling.LANCZOS)
            pip_im = Image.blend(pip_im, Image.new("RGB", (pip_w, pip_h), pal[1]), 0.16)
            mask_p = Image.new("L", (pip_w, pip_h), 0)
            ImageDraw.Draw(mask_p).rounded_rectangle((0, 0, pip_w, pip_h), radius=int(20 * sx), fill=255)
            fr.paste(pip_im, (w // 2 - pip_w // 2, int(36 * sy)), mask_p)
            d = ImageDraw.Draw(fr, "RGBA")
            # Surreal glowing 3D staircase rising toward speaker (kept above y=0.79*h safe zone)
            steps_n = 9
            for si in range(steps_n):
                if u * steps_n < si * 0.65:
                    continue
                t_s = si / float(steps_n - 1)
                sx_i = int(w * 0.36 + math.sin(t_s * 2.3) * 95 * sx)
                sy_i = int(h * 0.77 - t_s * h * 0.31)
                sw_i = int((118 - t_s * 46) * sx)
                sh_i = max(5, int(10 * sy))
                lum = int(175 + 75 * (1.0 - t_s))
                d.rounded_rectangle((sx_i - sw_i // 2, sy_i, sx_i + sw_i // 2, sy_i + sh_i), radius=3, fill=(lum, lum, lum + 5, 235))
            # Architectural clock-tower silhouette at bottom-left + "standar / Baseline"
            tx0, ty0 = int(w * 0.16), int(h * 0.54)
            d.rectangle((tx0, ty0 + int(44 * sy), tx0 + int(68 * sx), h), fill=(195, 200, 206, 235))
            d.polygon([(tx0, ty0 + int(44 * sy)), (tx0 + int(34 * sx), ty0 - int(16 * sy)), (tx0 + int(68 * sx), ty0 + int(44 * sy))], fill=(226, 232, 240, 245))
            d.ellipse((tx0 + int(16 * sx), ty0 + int(64 * sy), tx0 + int(52 * sx), ty0 + int(100 * sy)), fill=se.rgba(pal[0], 255), outline=se.rgba(pal[2], 245), width=2)
            f_top = load_mve_font(f_body_key, int(24 * sx), brand_font, "body")
            f_yel = load_mve_font(f_head_key, int(50 * sx), brand_font, "headline")
            se._draw_spaced(d, int(w * 0.66), int(h * 0.58), "pijakan utama", f_top, (244, 244, 240, 240), track=0.04, align="m")
            _draw_glow_text(fr, (int(w * 0.66), int(h * 0.67)), (kw_first or "Baseline").title(), f_yel, se.rgba(pal[2], 255), pal[2], glow_radius=int(10 * sx), align="m")

    # ------------------------------------------------------------------
    # REF 02: Warm Amber Podcast, Polaroid Matte & Halftone (@yumeekooo)
    # ------------------------------------------------------------------
    elif arch == "pin02_amber_polaroid":
        if beat_idx == 1:
            fr = _ken_burns(src_aroll, 1.03 + 0.03 * ez)
            fr = ImageEnhance.Contrast(Image.blend(fr, Image.new("RGB", (w, h), (54, 30, 12)), 0.26)).enhance(1.10)
            d = ImageDraw.Draw(fr, "RGBA")
            f_sub = load_mve_font(f_body_key, int(24 * sx), brand_font, "body")
            f_ser = load_mve_font(f_acc_key, int(58 * sx * max(0.75, pop)), brand_font, "headline")
            se._draw_spaced(d, w // 2, int(h * 0.56), "Evaluasi utuh dari", f_sub, (251, 248, 243, 245), track=0.038, align="m")
            _draw_glow_text(fr, (w // 2, int(h * 0.66)), f"{kw_first} {kw_rest}"[:18], f_ser, se.rgba(pal[2], 255), pal[2], glow_radius=int(9 * sx), align="m")
        elif beat_idx == 2:
            # Crisp White Gallery Polaroid Matte Frame Cut-In around warm speaker
            bg_warm = Image.blend(src_aroll.filter(ImageFilter.GaussianBlur(radius=int(18 * sx))), Image.new("RGB", (w, h), pal[0]), 0.68)
            fr = bg_warm
            d = ImageDraw.Draw(fr, "RGBA")
            pw, ph = int(520 * sx * max(0.82, pop)), int(480 * sy * max(0.82, pop))
            px0, py0 = w // 2 - pw // 2, h // 2 - ph // 2 - int(14 * sy)
            d.rounded_rectangle((px0, py0, px0 + pw, py0 + ph), radius=int(14 * sx), fill=(251, 248, 243, 255))
            in_pad = int(28 * sx)
            in_h = int(ph * 0.72)
            in_im = ImageOps.fit(src_aroll, (max(40, pw - in_pad * 2), max(40, in_h)), Image.Resampling.LANCZOS)
            in_im = Image.blend(in_im, Image.new("RGB", in_im.size, (62, 36, 14)), 0.20)
            fr.paste(in_im, (px0 + in_pad, py0 + in_pad))
            f_pol1 = load_mve_font(f_body_key, int(19 * sx), brand_font, "body")
            f_pol2 = load_mve_font(f_head_key, int(34 * sx), brand_font, "headline")
            se._draw_spaced(d, w // 2, py0 + in_pad + in_h + int(32 * sy), "TIMING & KONSISTENSI", f_pol1, (120, 82, 48, 240), track=0.06, align="m")
            se._draw_spaced(d, w // 2, py0 + in_pad + in_h + int(72 * sy), (label or "Tiga Sisi Kinerja")[:22].upper(), f_pol2, se.rgba(pal[1], 255), track=0.036, align="m")
        else:
            # Dark Textured Halftone Dot-Matrix B-Roll + Warm Sunbeam Leak + Hairline Rule
            ht = fas.generate_halftone_dot_plate(src_broll, bg_rgb=pal[0], dot_rgb=pal[2])
            beam = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            db = ImageDraw.Draw(beam, "RGBA")
            db.polygon([(0, 0), (int(w * 0.42), 0), (w, int(h * 0.78)), (w, h), (int(w * 0.58), h)], fill=(245, 158, 11, 58))
            beam = beam.filter(ImageFilter.GaussianBlur(radius=int(24 * sx)))
            fr = ht.convert("RGBA")
            fr = Image.alpha_composite(fr, beam).convert("RGB")
            d = ImageDraw.Draw(fr, "RGBA")
            f_sm = load_mve_font(f_body_key, int(22 * sx), brand_font, "body")
            f_big = load_mve_font(f_head_key, int(52 * sx), brand_font, "headline")
            d.line([(int(w * 0.22), int(h * 0.27)), (int(w * 0.48), int(h * 0.27))], fill=(251, 248, 243, 220), width=max(2, int(2 * sy)))
            se._draw_spaced(d, int(w * 0.51), int(h * 0.27), "Kita perlu", f_sm, (251, 248, 243, 240), track=0.035, align="l")
            _draw_glow_text(fr, (w // 2, int(h * 0.38)), (label or "BUKTI VALID").upper()[:18], f_big, se.rgba(pal[2], 255), pal[2], glow_radius=int(8 * sx), align="m")

    # ------------------------------------------------------------------
    # REF 03: Museum Gallery Spotlight & Tactile 1cm Craft Grid
    # ------------------------------------------------------------------
    elif arch == "pin03_museum_spotlight":
        if beat_idx == 1:
            # Dark walnut wainscoting museum wall + brass overhead sconce spotlight + tilted gold frame
            fr = Image.new("RGB", (w, h), pal[0])
            d = ImageDraw.Draw(fr, "RGBA")
            # Wainscoting wall molding panels
            for px_i in range(3):
                wx0 = int(w * (0.08 + px_i * 0.30))
                d.rectangle((wx0, int(h * 0.68), wx0 + int(w * 0.24), int(h * 0.90)), outline=(72, 52, 38, 145), width=2)
            # Warm overhead sconce light cone
            cone = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            dc = ImageDraw.Draw(cone, "RGBA")
            dc.polygon([(w // 2 - int(36 * sx), int(h * 0.11)), (w // 2 + int(36 * sx), int(h * 0.11)), (w // 2 + int(310 * sx), int(h * 0.84)), (w // 2 - int(310 * sx), int(h * 0.84))], fill=(217, 155, 78, 86))
            cone = cone.filter(ImageFilter.GaussianBlur(radius=int(22 * sx)))
            fr_rgba = Image.alpha_composite(fr.convert("RGBA"), cone)
            # Tilted gold-framed evidence canvas
            cw_f, ch_f = int(340 * sx), int(260 * sy)
            art_card = Image.new("RGBA", (cw_f + 28, ch_f + 28), (0, 0, 0, 0))
            da = ImageDraw.Draw(art_card, "RGBA")
            da.rounded_rectangle((0, 0, cw_f + 27, ch_f + 27), radius=6, fill=(184, 134, 58, 255), outline=(245, 208, 125, 255), width=3)
            art_in = ImageOps.fit(src_broll, (cw_f, ch_f), Image.Resampling.LANCZOS)
            art_card.paste(art_in, (14, 14))
            rot_art = art_card.rotate(4.0 - 2.0 * ez, resample=Image.Resampling.BICUBIC, expand=True)
            fr_rgba.paste(rot_art, (w // 2 - rot_art.width // 2, int(h * 0.18)), rot_art)
            fr = fr_rgba.convert("RGB")
            d = ImageDraw.Draw(fr, "RGBA")
            # Brass sconce fixture at top
            d.rounded_rectangle((w // 2 - int(46 * sx), int(h * 0.09), w // 2 + int(46 * sx), int(h * 0.115)), radius=4, fill=(245, 208, 125, 250))
            f_tag = load_mve_font(f_body_key, int(24 * sx), brand_font, "body")
            f_imp = load_mve_font(f_head_key, int(48 * sx), brand_font, "headline")
            se._draw_spaced(d, int(w * 0.24), int(h * 0.20), "Arsip", f_tag, (245, 242, 235, 235), track=0.04, align="l")
            se._draw_spaced(d, w // 2, int(h * 0.72), (label or "AKAR MASALAH").upper()[:20], f_imp, (245, 242, 235, 255), track=0.04, align="m")
        elif beat_idx == 2:
            # Tactile Emerald Green 1cm Cutting-Mat Grid + 4 Framed Evidence Versions
            fr = Image.new("RGB", (w, h), (30, 91, 69))
            d = ImageDraw.Draw(fr, "RGBA")
            step = max(22, int(34 * sx))
            for gx in range(0, w, step):
                d.line([(gx, 0), (gx, h)], fill=(210, 245, 228, 62), width=1)
            for gy in range(0, h, step):
                d.line([(0, gy), (w, gy)], fill=(210, 245, 228, 62), width=1)
            d.line([(0, int(h * 0.85)), (w, int(h * 0.18))], fill=(210, 245, 228, 95), width=2)
            cards_src = [src_aroll, src_broll, refs["broll_team"], refs["broll_tech"]]
            tags_4 = ["01 · Organisasi", "02 · Aktivasi", "03 · Kompetensi", "04 · Baseline"]
            cw4, ch4 = int(225 * sx), int(195 * sy)
            start_x = int(w * 0.10)
            for ci in range(4):
                u_c = se._clamp((u - ci * 0.12) / 0.36)
                if u_c <= 0.02:
                    continue
                sc_c = se.ease_out_back(u_c, 1.28)
                cx_i = start_x + ci * int(258 * sx) + cw4 // 2
                cy_i = int(h * 0.45)
                w_cur, h_cur = max(24, int(cw4 * sc_c)), max(24, int(ch4 * sc_c))
                x0, y0 = cx_i - w_cur // 2, cy_i - h_cur // 2
                d.rounded_rectangle((x0 + 5, y0 + 7, x0 + w_cur + 5, y0 + h_cur + 7), radius=8, fill=(8, 24, 18, 145))
                d.rounded_rectangle((x0 - 6, y0 - 6, x0 + w_cur + 6, y0 + h_cur + 6), radius=8, fill=(245, 242, 235, 255))
                im_c = ImageOps.fit(cards_src[ci], (w_cur, int(h_cur * 0.74)), Image.Resampling.BILINEAR)
                fr.paste(im_c, (x0, y0))
                f_c = load_mve_font(f_acc_key, max(11, int(16 * sx * sc_c)), brand_font, "accent")
                se._draw_spaced(d, cx_i, y0 + int(h_cur * 0.87), tags_4[ci], f_c, (22, 17, 13, 250), track=0.03, align="m")
            f_hd = load_mve_font(f_head_key, int(34 * sx), brand_font, "headline")
            se._draw_spaced(d, w // 2, int(h * 0.14), (label or "EMPAT BUKTI LAPANGAN").upper()[:26], f_hd, (245, 242, 235, 255), track=0.045, align="m")
        else:
            # Dark Craft Tabletop + 4 Cobalt Blue Craft Badges + Heavy Center Impact Word
            fr = Image.new("RGB", (w, h), (16, 18, 24))
            d = ImageDraw.Draw(fr, "RGBA")
            corners = [(int(w * 0.27), int(h * 0.25), "DATA"), (int(w * 0.73), int(h * 0.25), "TREN"), (int(w * 0.27), int(h * 0.73), "SLA"), (int(w * 0.73), int(h * 0.73), "AKSI")]
            f_bd = load_mve_font(f_body_key, int(28 * sx), brand_font, "body")
            for bx, by, btxt in corners:
                bw, bh = int(168 * sx), int(112 * sy)
                d.rounded_rectangle((bx - bw // 2, by - bh // 2, bx + bw // 2, by + bh // 2), radius=int(18 * sx), fill=(67, 56, 202, 245), outline=(199, 210, 254, 245), width=3)
                se._draw_spaced(d, bx, by, btxt, f_bd, (255, 255, 255, 250), track=0.05, align="m")
            f_center = load_mve_font(f_head_key, int(56 * sx * max(0.8, pop)), brand_font, "headline")
            se._draw_spaced(d, w // 2, h // 2, (kw_first or "SOLUSI").upper(), f_center, (245, 242, 235, 255), track=0.05, align="m")

    # ------------------------------------------------------------------
    # REF 04: Swiss Cream Bézier Ribbon <-> Pitch-Black Crimson Invert
    # ------------------------------------------------------------------
    elif arch == "pin04_swiss_kinetic_invert":
        cream_rgb = pal[0] if sum(pal[0]) > 500 else (245, 243, 238)
        red_rgb = pal[2] if brand_palette and brand_palette != "auto_reference" else (239, 35, 60)
        if beat_idx == 2:
            # PITCH-BLACK STROBE INVERT (#050507) + Glowing Red Keyword!
            fr = Image.new("RGB", (w, h), (5, 5, 8))
            d = ImageDraw.Draw(fr, "RGBA")
            f_w = load_mve_font(f_body_key, int(44 * sx), brand_font, "body")
            f_r = load_mve_font(f_head_key, int(52 * sx * max(0.82, pop)), brand_font, "headline")
            se._draw_spaced(d, w // 2 - int(22 * sx), h // 2, "Bukan sekadar", f_w, (248, 250, 252, 250), track=0.03, align="r")
            _draw_glow_text(fr, (w // 2 + int(16 * sx), h // 2), (kw_first or "asumsi").lower(), f_r, (red_rgb[0], red_rgb[1], red_rgb[2], 255), red_rgb, glow_radius=int(14 * sx), align="l")
        else:
            # High-Key Warm Cream (#F5F3EE) + Subtle Architectural Grid + Sweeping Grey Bézier Ribbon
            fr = Image.new("RGB", (w, h), cream_rgb)
            d = ImageDraw.Draw(fr, "RGBA")
            gstep = max(28, int(44 * sx))
            for gx in range(int(w * 0.22), int(w * 0.78), gstep):
                d.line([(gx, int(h * 0.18)), (gx, int(h * 0.82))], fill=(24, 24, 27, 22), width=1)
            for gy in range(int(h * 0.18), int(h * 0.82), gstep):
                d.line([(int(w * 0.22), gy), (int(w * 0.78), gy)], fill=(24, 24, 27, 22), width=1)
            # Sweeping grey Bézier curve ribbon across canvas
            pts_bez = []
            for bi in range(42):
                tb = bi / 41.0
                px_b = (1 - tb) ** 2 * (w * 0.22) + 2 * (1 - tb) * tb * (w * 0.62) + tb ** 2 * (w * 0.78)
                py_b = (1 - tb) ** 2 * (-20) + 2 * (1 - tb) * tb * (h * 0.48) + tb ** 2 * (h + 20)
                pts_bez.append((int(px_b), int(py_b)))
            d.line(pts_bez, fill=(185, 188, 194, 175), width=max(14, int(36 * sx)))
            # Minimalist editorial barcode stamp top-right
            bx0 = int(w * 0.76)
            for bi in range(18):
                bw_l = 3 if bi % 3 == 0 else 1
                d.rectangle((bx0 + bi * int(5 * sx), int(h * 0.10), bx0 + bi * int(5 * sx) + bw_l, int(h * 0.165)), fill=(24, 24, 27, 220))
            if beat_idx == 1:
                # 3D Glass Lightbulb vector on left + Swiss black/crimson stacked headline
                lx, ly = int(w * 0.23), int(h * 0.50)
                d.ellipse((lx - int(88 * sx), ly - int(106 * sy), lx + int(88 * sx), ly + int(70 * sy)), fill=(226, 232, 240, 215), outline=(148, 163, 184, 235), width=3)
                d.rounded_rectangle((lx - int(42 * sx), ly + int(62 * sy), lx + int(42 * sx), ly + int(118 * sy)), radius=8, fill=(148, 163, 184, 245))
                f_b1 = load_mve_font(f_body_key, int(36 * sx), brand_font, "body")
                f_b2 = load_mve_font(f_head_key, int(62 * sx * max(0.8, pop)), brand_font, "headline")
                se._draw_spaced(d, int(w * 0.56), int(h * 0.40), "Kumpulkan semua", f_b1, (24, 24, 27, 245), track=0.03, align="m")
                se._draw_spaced(d, int(w * 0.56), int(h * 0.52), (kw_first or "bukti").lower(), f_b2, (red_rgb[0], red_rgb[1], red_rgb[2], 255), track=0.032, align="m")
            else:
                # Grey Note Card pinned with 3D Red Thumbtack + Taped Keyboard edge
                cw_n, ch_n = int(310 * sx * max(0.82, pop)), int(225 * sy * max(0.82, pop))
                nx0, ny0 = w // 2 - cw_n // 2, h // 2 - ch_n // 2 - int(10 * sy)
                d.rounded_rectangle((nx0 + 10, ny0 + 14, nx0 + cw_n + 10, ny0 + ch_n + 14), radius=6, fill=(24, 24, 27, 52))
                d.rounded_rectangle((nx0, ny0, nx0 + cw_n, ny0 + ch_n), radius=6, fill=(142, 145, 150, 250))
                # Red 3D thumbtack at top center
                d.ellipse((w // 2 - int(15 * sx), ny0 - int(10 * sy), w // 2 + int(15 * sx), ny0 + int(20 * sy)), fill=(205, 24, 42, 255))
                d.ellipse((w // 2 - int(7 * sx), ny0 - int(6 * sy), w // 2 + int(3 * sx), ny0 + int(4 * sy)), fill=(254, 202, 202, 210))
                f_nv = load_mve_font(f_head_key, int(44 * sx), brand_font, "headline")
                f_ns = load_mve_font(f_body_key, int(22 * sx), brand_font, "body")
                se._draw_spaced(d, w // 2, ny0 + int(76 * sy), (kw_first or "Baseline").title(), f_nv, (255, 255, 255, 255), track=0.03, align="m")
                d.line([(nx0 + int(34 * sx), ny0 + int(116 * sy)), (nx0 + cw_n - int(34 * sx), ny0 + int(116 * sy))], fill=(255, 255, 255, 165), width=2)
                se._draw_spaced(d, w // 2, ny0 + int(154 * sy), (kw_rest or "Tanpa Tebakan")[:18], f_ns, (248, 250, 252, 240), track=0.035, align="m")

    # ------------------------------------------------------------------
    # REF 05: Rotoscoped Behind-Subject Depth Type & Chalk Scribble
    # ------------------------------------------------------------------
    elif arch == "pin05_masked_depth_scribble":
        if beat_idx == 1:
            # Warm parchment backdrop + Giant Kanit Depth Text BEHIND presenter + White Chalk Scribble Loop
            bg_p = Image.new("RGB", (w, h), (237, 232, 223))
            dp = ImageDraw.Draw(bg_p, "RGBA")
            # Warm subtle territory map blob & pin on right
            dp.polygon([(int(w * 0.62), int(h * 0.18)), (int(w * 0.86), int(h * 0.22)), (int(w * 0.90), int(h * 0.54)), (int(w * 0.68), int(h * 0.60))], fill=(219, 190, 168, 175))
            dp.ellipse((int(w * 0.76), int(h * 0.32), int(w * 0.80), int(h * 0.39)), fill=se.rgba(pal[2], 235))
            # Giant Behind-Head Depth Typography
            f_giant = load_mve_font(f_head_key, int(138 * sx), brand_font, "headline")
            se._draw_spaced(dp, w // 2 - int(40 * sx), int(h * 0.28), (kw_first or "TREN").upper()[:8], f_giant, (38, 42, 52, 235), track=0.04, align="m")
            # Composite real foreground presenter over giant text via feathered torso+head mask!
            subj_mask = _extract_subject_ellipse_mask(w, h, cx_ratio=0.50, top_ratio=0.06)
            fr = Image.composite(_ken_burns(src_aroll, 1.04), bg_p, subj_mask)
            d = ImageDraw.Draw(fr, "RGBA")
            # Animated white chalk loop scribble connecting top-left badge to presenter's hand
            n_pts = max(2, int(28 * se._clamp(u * 1.4)))
            chalk_pts = []
            for ci in range(n_pts):
                tc = ci / 27.0
                cx_p = int(w * 0.24 + tc * w * 0.24 + math.sin(tc * 6.0) * 28 * sx)
                cy_p = int(h * 0.34 + tc * h * 0.34)
                chalk_pts.append((cx_p, cy_p))
            if len(chalk_pts) >= 2:
                d.line(chalk_pts, fill=(255, 255, 255, 235), width=max(3, int(4 * sx)))
        elif beat_idx == 2:
            # Moody Dark Vignette B-Roll Cutaway + 3-Line White & Glowing Red Trigger Word
            fr = ImageEnhance.Contrast(Image.blend(_ken_burns(src_broll, 1.06), Image.new("RGB", (w, h), (8, 10, 16)), 0.48)).enhance(1.18)
            d = ImageDraw.Draw(fr, "RGBA")
            d.rectangle((0, int(h * 0.56), w, h), fill=(6, 8, 14, 155))
            f_l1 = load_mve_font(f_body_key, int(34 * sx), brand_font, "body")
            f_l2 = load_mve_font(f_head_key, int(46 * sx), brand_font, "headline")
            se._draw_spaced(d, w // 2, int(h * 0.66), "Kami menemukan titik", f_l1, (255, 255, 255, 248), track=0.035, align="m")
            _draw_glow_text(fr, (w // 2, int(h * 0.76)), (label or "hambatan utama").lower()[:20], f_l2, (239, 68, 68, 255), (239, 68, 68), glow_radius=int(12 * sx), align="m")
        else:
            # Foreground Paper-Cutout Building Pop-Up in front of Presenter (above subtitle safe zone)
            fr = _ken_burns(src_aroll, 1.03)
            d = ImageDraw.Draw(fr, "RGBA")
            bw_c, bh_c = int(400 * sx * max(0.75, pop)), int(156 * sy * max(0.75, pop))
            bx0 = w // 2 - bw_c // 2
            by0 = h - bh_c - int(96 * sy)
            # Crisp cream paper-cutout border + corporate facade windows
            d.rounded_rectangle((bx0 - 6, by0 - 6, bx0 + bw_c + 6, by0 + bh_c + 6), radius=int(12 * sx), fill=(250, 248, 244, 255))
            d.rounded_rectangle((bx0, by0, bx0 + bw_c, by0 + bh_c), radius=int(10 * sx), fill=(30, 41, 59, 250))
            for wx_i in range(6):
                for wy_i in range(2):
                    wx_p = bx0 + int(26 * sx) + wx_i * int(59 * sx)
                    wy_p = by0 + int(18 * sy) + wy_i * int(36 * sy)
                    d.rectangle((wx_p, wy_p, wx_p + int(36 * sx), wy_p + int(22 * sy)), fill=se.rgba(pal[3], 225))
            f_b = load_mve_font(f_head_key, int(21 * sx), brand_font, "headline")
            se._draw_spaced(d, w // 2, by0 + bh_c - int(26 * sy), (label or "PUSAT LAYANAN NUSANET").upper()[:24], f_b, (255, 255, 255, 255), track=0.045, align="m")

    # ------------------------------------------------------------------
    # REF 06: Obsidian [ Bracket ] HUD, 3-Font Neon Script & 3D Gold
    # ------------------------------------------------------------------
    elif arch == "pin06_dark_bracket_neon":
        neon_c = pal[2] if brand_palette and brand_palette != "auto_reference" else (255, 30, 39)
        gold_c = pal[3] if brand_palette and brand_palette != "auto_reference" else (255, 214, 10)
        if beat_idx == 1:
            # Obsidian Dark + Glowing White Corner Viewfinder Frame [ ] + 3-Font Stack
            fr = Image.blend(_ken_burns(src_broll, 1.05), Image.new("RGB", (w, h), (6, 7, 10)), 0.84)
            d = ImageDraw.Draw(fr, "RGBA")
            mx, my = int(w * 0.16), int(h * 0.15)
            blen = int(68 * sx)
            bw_s = max(4, int(5 * sx))
            for cx_b, cy_b, dx_s, dy_s in (
                (mx, my, 1, 1),
                (w - mx, my, -1, 1),
                (mx, h - my, 1, -1),
                (w - mx, h - my, -1, -1),
            ):
                d.line([(cx_b, cy_b), (cx_b + dx_s * blen, cy_b)], fill=(255, 255, 255, 245), width=bw_s)
                d.line([(cx_b, cy_b), (cx_b, cy_b + dy_s * blen)], fill=(255, 255, 255, 245), width=bw_s)
            f_s1 = load_mve_font(f_head_key, int(52 * sx), brand_font, "headline")
            f_neon = load_mve_font(f_acc_key, int(68 * sx * max(0.8, pop)), brand_font, "accent")
            f_cond = load_mve_font(f_body_key, int(58 * sx), brand_font, "body")
            se._draw_spaced(d, w // 2, int(h * 0.33), "ini adalah", f_s1, (255, 255, 255, 250), track=0.035, align="m")
            _draw_glow_text(fr, (w // 2, int(h * 0.50)), (kw_first or "pijakan").lower(), f_neon, (neon_c[0], neon_c[1], neon_c[2], 255), neon_c, glow_radius=int(14 * sx), align="m")
            d = ImageDraw.Draw(fr, "RGBA")
            se._draw_spaced(d, w // 2, int(h * 0.68), (kw_rest or "TERBAIK KITA!").upper()[:18], f_cond, (255, 255, 255, 250), track=0.055, align="m")
        elif beat_idx == 2:
            # Dark Warm-Gold Podcast Speaker Close-Up + Chest-Tracked Metallic Keyword
            fr = ImageEnhance.Contrast(Image.blend(_ken_burns(src_aroll, 1.12), Image.new("RGB", (w, h), (18, 14, 10)), 0.36)).enhance(1.18)
            d = ImageDraw.Draw(fr, "RGBA")
            f_sm = load_mve_font(f_head_key, int(24 * sx), brand_font, "body")
            f_gd = load_mve_font(f_body_key, int(66 * sx * max(0.8, pop)), brand_font, "headline")
            se._draw_spaced(d, w // 2, int(h * 0.60), "target aktivasi baru", f_sm, (255, 255, 255, 245), track=0.04, align="m")
            _draw_glow_text(fr, (w // 2, int(h * 0.72)), (label or "24 JAM.").upper()[:14], f_gd, (gold_c[0], gold_c[1], gold_c[2], 255), gold_c, glow_radius=int(10 * sx), align="m")
        else:
            # 3D Metallic Gold Faceted Emblem Floating in Pitch Black above Red-Bracketed [ keyword ]
            fr = Image.new("RGB", (w, h), (7, 8, 11))
            d = ImageDraw.Draw(fr, "RGBA")
            # Subtle golden radial aura
            aura = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            ImageDraw.Draw(aura, "RGBA").ellipse((w // 2 - int(150 * sx), int(h * 0.18), w // 2 + int(150 * sx), int(h * 0.64)), fill=(212, 175, 55, 64))
            aura = aura.filter(ImageFilter.GaussianBlur(radius=int(28 * sx)))
            fr = Image.alpha_composite(fr.convert("RGBA"), aura).convert("RGB")
            d = ImageDraw.Draw(fr, "RGBA")
            # 3D faceted gold bullion / currency bars with animated perspective shift
            shift = int(math.sin(u * math.pi) * 14 * sx)
            gx, gy = w // 2, int(h * 0.39)
            for bi, (wy, w_bar) in enumerate(((-64, 96), (-10, 122), (44, 88))):
                yb = gy + int(wy * sy)
                wb = int(w_bar * sx)
                hb = int(38 * sy)
                # Side depth face
                d.polygon([(gx - wb // 2 + shift, yb), (gx - wb // 2 + shift - int(18 * sx), yb + int(12 * sy)), (gx - wb // 2 + shift - int(18 * sx), yb + hb + int(12 * sy)), (gx - wb // 2 + shift, yb + hb)], fill=(146, 108, 24, 255))
                # Front sunlit gold face
                d.rounded_rectangle((gx - wb // 2 + shift, yb, gx + wb // 2 + shift, yb + hb), radius=4, fill=(246, 208, 92, 255), outline=(255, 243, 176, 255), width=2)
            f_br = load_mve_font(f_head_key, int(36 * sx), brand_font, "headline")
            tag_w = se._spaced_width(f_br, (kw_first or "baseline").lower(), 0.04)
            se._draw_spaced(d, w // 2 - int(tag_w // 2 + 24 * sx), int(h * 0.74), "[", f_br, (neon_c[0], neon_c[1], neon_c[2], 255), track=0.02, align="m")
            se._draw_spaced(d, w // 2, int(h * 0.74), (kw_first or "baseline").lower(), f_br, (255, 255, 255, 255), track=0.04, align="m")
            se._draw_spaced(d, w // 2 + int(tag_w // 2 + 24 * sx), int(h * 0.74), "]", f_br, (neon_c[0], neon_c[1], neon_c[2], 255), track=0.02, align="m")

    # ------------------------------------------------------------------
    # REF 07: Pixallow 16:9 Cobalt Behind-Head Title, Left PiP & Cursor
    # ------------------------------------------------------------------
    elif arch == "pin07_pixallow_widescreen":
        cobalt = pal[2] if brand_palette and brand_palette != "auto_reference" else (37, 99, 235)
        cyan = pal[3] if brand_palette and brand_palette != "auto_reference" else (6, 182, 212)
        if beat_idx == 1:
            # Cobalt Studio Grade + Giant Semi-Translucent Condensed Title BEHIND Presenter's Head!
            bg_c = ImageEnhance.Contrast(Image.blend(_ken_burns(src_aroll, 1.04), Image.new("RGB", (w, h), (8, 16, 46)), 0.42)).enhance(1.12)
            dc = ImageDraw.Draw(bg_c, "RGBA")
            f_bh = load_mve_font(f_head_key, int(132 * sx), brand_font, "headline")
            se._draw_spaced(dc, w // 2, int(h * 0.34), (label or "KINERJA TIM").upper()[:13], f_bh, (191, 219, 254, 198), track=0.045, align="m")
            subj_fg = ImageEnhance.Contrast(Image.blend(_ken_burns(src_aroll, 1.04), Image.new("RGB", (w, h), (10, 20, 52)), 0.22)).enhance(1.10)
            mask_fg = _extract_subject_ellipse_mask(w, h, cx_ratio=0.50, top_ratio=0.06)
            fr = Image.composite(subj_fg, bg_c, mask_fg)
        elif beat_idx == 2:
            # 16:9 Split Layout: Cyan-Graded Action B-Roll Full Canvas + Left Vertical Glowing Speaker PiP Card
            fr = ImageEnhance.Contrast(Image.blend(_ken_burns(src_broll, 1.06 - 0.03 * ez), Image.new("RGB", (w, h), (6, 88, 118)), 0.34)).enhance(1.10)
            d = ImageDraw.Draw(fr, "RGBA")
            pw_p, ph_p = int(310 * sx), int(450 * sy)
            px0, py0 = int(64 * sx), h // 2 - ph_p // 2
            d.rounded_rectangle((px0 - 5, py0 - 5, px0 + pw_p + 5, py0 + ph_p + 5), radius=int(24 * sx), fill=(cobalt[0], cobalt[1], cobalt[2], 235))
            pip_sp = ImageOps.fit(src_aroll, (pw_p, ph_p), Image.Resampling.LANCZOS)
            pip_sp = Image.blend(pip_sp, Image.new("RGB", (pw_p, ph_p), (12, 24, 64)), 0.18)
            m_pip = Image.new("L", (pw_p, ph_p), 0)
            ImageDraw.Draw(m_pip).rounded_rectangle((0, 0, pw_p, ph_p), radius=int(20 * sx), fill=255)
            fr.paste(pip_sp, (px0, py0), m_pip)
            # Right side Script + Tall Condensed Blue Headline
            rx = int(w * 0.65)
            f_sc = load_mve_font(f_acc_key, int(46 * sx), brand_font, "accent")
            f_cd = load_mve_font(f_head_key, int(74 * sx * max(0.8, pop)), brand_font, "headline")
            se._draw_spaced(d, rx, int(h * 0.36), "Anda ingin", f_sc, (255, 255, 255, 248), track=0.02, align="m")
            _draw_glow_text(fr, (rx, int(h * 0.51)), (label or "RESPON CEPAT").upper()[:14], f_cd, (255, 255, 255, 255), cobalt, glow_radius=int(12 * sx), align="m")
        else:
            # Cobalt Studio Presenter + OTS Interactive PROGRESS Chart Card + Pointer Hand Cursor
            fr = ImageEnhance.Contrast(Image.blend(_ken_burns(src_aroll, 1.03, pan_x=0.08), Image.new("RGB", (w, h), (8, 16, 46)), 0.34)).enhance(1.12)
            d = ImageDraw.Draw(fr, "RGBA")
            cw_g, ch_g = int(380 * sx * max(0.8, pop)), int(225 * sy * max(0.8, pop))
            gx0, gy0 = int(w * 0.60), int(h * 0.24)
            d.rounded_rectangle((gx0, gy0, gx0 + cw_g, gy0 + ch_g), radius=int(18 * sx), fill=(22, 46, 118, 228), outline=(cyan[0], cyan[1], cyan[2], 235), width=3)
            f_pr = load_mve_font(f_head_key, int(28 * sx), brand_font, "headline")
            se._draw_spaced(d, gx0 + cw_g // 2, gy0 + int(38 * sy), "PROGRESS TREN", f_pr, (255, 255, 255, 250), track=0.05, align="m")
            # Animated rising trend line inside card
            pts_tr = [
                (gx0 + int(42 * sx), gy0 + int(172 * sy)),
                (gx0 + int(130 * sx), gy0 + int(132 * sy)),
                (gx0 + int(215 * sx), gy0 + int(148 * sy)),
                (gx0 + int(332 * sx), gy0 + int(78 * sy)),
            ]
            d.line(pts_tr, fill=(147, 197, 253, 255), width=max(5, int(7 * sx)))
            # White pointer hand cursor moving to click the bottom-right corner of the card
            cur_x = int(gx0 + cw_g - 24 * sx - (1.0 - ez) * 58 * sx)
            cur_y = int(gy0 + ch_g - 10 * sy + (1.0 - ez) * 44 * sy)
            d.polygon([(cur_x, cur_y), (cur_x + int(22 * sx), cur_y + int(16 * sy)), (cur_x + int(12 * sx), cur_y + int(20 * sy)), (cur_x + int(16 * sx), cur_y + int(34 * sy)), (cur_x + int(6 * sx), cur_y + int(36 * sy)), (cur_x, cur_y + int(22 * sy))], fill=(255, 255, 255, 255), outline=(15, 23, 42, 255))

    # ------------------------------------------------------------------
    # REF 08: Dark LED Tube Studio <-> Window-Shadow Graph-Paper 3D Cutout
    # ------------------------------------------------------------------
    else:
        brush_red = pal[3] if brand_palette and brand_palette != "auto_reference" else (255, 30, 39)
        if beat_idx == 1:
            # Dark Creator Studio A-Roll + Vertical Warm LED Tube Rim-Light + White Sans & Red Caveat Brush
            fr = ImageEnhance.Contrast(Image.blend(_ken_burns(src_aroll, 1.05), Image.new("RGB", (w, h), (8, 10, 13)), 0.52)).enhance(1.18)
            # Glowing vertical warm-white LED tube on studio right
            tube = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            dt = ImageDraw.Draw(tube, "RGBA")
            tx = int(w * 0.78)
            dt.rounded_rectangle((tx - int(18 * sx), int(h * 0.14), tx + int(18 * sx), int(h * 0.74)), radius=14, fill=(254, 243, 199, 130))
            dt.rounded_rectangle((tx - int(6 * sx), int(h * 0.15), tx + int(6 * sx), int(h * 0.73)), radius=6, fill=(255, 255, 255, 250))
            tube = tube.filter(ImageFilter.GaussianBlur(radius=int(8 * sx)))
            fr.paste(tube, (0, 0), tube)
            d = ImageDraw.Draw(fr, "RGBA")
            f_wh = load_mve_font(f_head_key, int(40 * sx), brand_font, "headline")
            f_br = load_mve_font(f_acc_key, int(68 * sx * max(0.8, pop)), brand_font, "accent")
            se._draw_spaced(d, w // 2, int(h * 0.62), "Hentikan", f_wh, (255, 255, 255, 252), track=0.035, align="m")
            _draw_glow_text(fr, (w // 2, int(h * 0.74)), f"{(kw_first or 'Bias').title()}.", f_br, (brush_red[0], brush_red[1], brush_red[2], 255), brush_red, glow_radius=int(12 * sx), align="m")
        else:
            # Clean Light-Grey Stage (#E8EAEE) + Diagonal Window-Blind Shadow Gobos + Centered 24x24 Graph-Paper Box
            fr = Image.new("RGB", (w, h), (232, 234, 238))
            gobo = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            dg = ImageDraw.Draw(gobo, "RGBA")
            for gi in range(-2, 6):
                gy0 = gi * int(145 * sy)
                dg.polygon([(0, gy0), (w, gy0 + int(220 * sy)), (w, gy0 + int(285 * sy)), (0, gy0 + int(65 * sy))], fill=(30, 35, 44, 22))
            gobo = gobo.filter(ImageFilter.GaussianBlur(radius=int(14 * sx)))
            fr = Image.alpha_composite(fr.convert("RGBA"), gobo).convert("RGB")
            d = ImageDraw.Draw(fr, "RGBA")
            # Centered fine graph-paper box
            box_s = int(340 * sy)
            bx0, by0 = w // 2 - box_s // 2, h // 2 - box_s // 2 + int(8 * sy)
            d.rectangle((bx0, by0, bx0 + box_s, by0 + box_s), fill=(241, 243, 246, 255), outline=(120, 126, 136, 210), width=2)
            g_cell = max(12, box_s // 16)
            for gx in range(bx0, bx0 + box_s + 1, g_cell):
                d.line([(gx, by0), (gx, by0 + box_s)], fill=(156, 163, 175, 130), width=1)
            for gy in range(by0, by0 + box_s + 1, g_cell):
                d.line([(bx0, gy), (bx0 + box_s, gy)], fill=(156, 163, 175, 130), width=1)

            f_top = load_mve_font(f_head_key, int(36 * sx), brand_font, "headline")
            if beat_idx == 2:
                # 3 Glossy 3D App Icon Badges popping inside the graph-paper box ("CRM", "N", "SLA")
                se._draw_spaced(d, w // 2, by0 - int(42 * sy), "Ekosistem pemantauan", f_top, (58, 62, 70, 250), track=0.03, align="m")
                se._draw_spaced(d, w // 2, by0 + box_s + int(42 * sy), (label or "Data Terpadu")[:22], f_top, (58, 62, 70, 250), track=0.03, align="m")
                badges = [
                    (-int(104 * sx), int(8 * sy), (124, 130, 138), (255, 255, 255), "CRM", f_acc_key),
                    (0, -int(14 * sy), (24, 24, 28), (255, 255, 255), "N", f_head_key),
                    (int(104 * sx), int(12 * sy), (44, 48, 54), (209, 213, 219), "SLA", f_body_key),
                ]
                for idx_b, (ox, oy, bg_b, fg_b, btxt, fk) in enumerate(badges):
                    ub = se._clamp((u - idx_b * 0.12) / 0.36)
                    if ub <= 0.02:
                        continue
                    sc_b = se.ease_out_back(ub, 1.32)
                    bs = int(116 * sy * sc_b)
                    cx_b, cy_b = w // 2 + ox, h // 2 + oy + int(8 * sy)
                    d.rounded_rectangle((cx_b - bs // 2 + 5, cy_b - bs // 2 + 9, cx_b + bs // 2 + 5, cy_b + bs // 2 + 9), radius=int(24 * sx), fill=(15, 23, 42, 68))
                    d.rounded_rectangle((cx_b - bs // 2, cy_b - bs // 2, cx_b + bs // 2, cy_b + bs // 2), radius=int(24 * sx), fill=(*bg_b, 255), outline=(255, 255, 255, 215), width=3)
                    fb = load_mve_font(fk, max(14, int(36 * sy * sc_b)), brand_font, "headline")
                    se._draw_spaced(d, cx_b, cy_b, btxt, fb, (*fg_b, 255), track=0.02, align="m")
            else:
                # Monochrome Twin-Bell Chrome Alarm Clock Cutout inside the graph-paper box ("24 Jam")
                se._draw_spaced(d, w // 2, by0 - int(42 * sy), (label or "target aktivasi 24 jam").lower()[:24], f_top, (58, 62, 70, 250), track=0.03, align="m")
                cx_c, cy_c = w // 2, h // 2 + int(16 * sy)
                r_clk = int(108 * sy * max(0.8, pop))
                # Twin chrome bells
                for sgn in (-1, 1):
                    bx_l = cx_c + sgn * int(r_clk * 0.72)
                    by_l = cy_c - int(r_clk * 0.82)
                    d.ellipse((bx_l - int(34 * sx), by_l - int(26 * sy), bx_l + int(34 * sx), by_l + int(26 * sy)), fill=(82, 86, 94, 255), outline=(226, 232, 240, 255), width=3)
                d.ellipse((cx_c - r_clk + 6, cy_c - r_clk + 10, cx_c + r_clk + 6, cy_c + r_clk + 10), fill=(15, 23, 42, 65))
                d.ellipse((cx_c - r_clk, cy_c - r_clk, cx_c + r_clk, cy_c + r_clk), fill=(72, 76, 84, 255), outline=(212, 216, 222, 255), width=5)
                d.ellipse((cx_c - int(r_clk * 0.84), cy_c - int(r_clk * 0.84), cx_c + int(r_clk * 0.84), cy_c + int(r_clk * 0.84)), fill=(248, 250, 252, 255))
                # Clock numbers & animated hands
                ang_m = -math.pi / 2 + u * math.pi * 1.6
                d.line([(cx_c, cy_c), (cx_c + int(math.cos(ang_m) * r_clk * 0.62), cy_c + int(math.sin(ang_m) * r_clk * 0.62))], fill=(24, 24, 27, 255), width=max(3, int(4 * sx)))
                d.line([(cx_c, cy_c), (cx_c + int(r_clk * 0.42), cy_c - int(r_clk * 0.22))], fill=(24, 24, 27, 255), width=max(4, int(5 * sx)))

    # ------------------------------------------------------------------
    # Optional Bottom Caption Layer (CapCut SOGTM #057A7C 55% or Active-Word)
    # ------------------------------------------------------------------
    eff_cap = caption_mode or vstyle.get("caption_default", "capcut_sogtm")
    clean_vo = re.sub(r"\s+", " ", (vo_clause or "")).strip().rstrip(".")
    if clean_vo and eff_cap not in ("clean", "chest_mixed"):
        d = ImageDraw.Draw(fr, "RGBA")
        if eff_cap == "hormozi_active":
            words = clean_vo.upper().split()[:6]
            if words:
                act_idx = min(len(words) - 1, int(u * len(words)))
                f_hz = load_mve_font(f_head_key, max(14, int(21 * sx)), brand_font, "headline")
                cy_sub = int(h * 0.885)
                full_str = " ".join(words)
                total_w = se._spaced_width(f_hz, full_str, 0.04)
                pad_x, pad_y = int(20 * sx), int(12 * sy)
                box_w, box_h = int(total_w + pad_x * 2), int(f_hz.size + pad_y * 2)
                d.rounded_rectangle((w // 2 - box_w // 2, cy_sub - box_h // 2, w // 2 + box_w // 2, cy_sub + box_h // 2), radius=int(12 * sx), fill=(9, 13, 22, 218))
                cur_x = w // 2 - total_w / 2
                space_w = f_hz.getlength(" ") + f_hz.size * 0.04
                for wi, wd in enumerate(words):
                    ww = se._spaced_width(f_hz, wd, 0.04)
                    if wi == act_idx:
                        d.rounded_rectangle((int(cur_x - 5 * sx), int(cy_sub - f_hz.size * 0.65), int(cur_x + ww + 5 * sx), int(cy_sub + f_hz.size * 0.65)), radius=int(7 * sx), fill=se.rgba(pal[2], 245))
                        se._draw_spaced(d, cur_x, cy_sub, wd, f_hz, (9, 13, 22, 255), track=0.04, align="l")
                    else:
                        se._draw_spaced(d, cur_x, cy_sub, wd, f_hz, (255, 255, 255, 245), track=0.04, align="l")
                    cur_x += ww + space_w
        elif eff_cap == "capcut_sogtm":
            if len(clean_vo) > 46:
                clean_vo = clean_vo[:44].rsplit(" ", 1)[0]
            fr = sb.burn_capcut_subtitle_on_image(fr, clean_vo.lower(), readable_boost=False)

    return fr


# ============================================================================
# 100% Read-Only Material Folder Scanner & Smart Asset Classifier
# ============================================================================
def inspect_user_material_folder(folder_input: str) -> Dict[str, Any]:
    raw = (folder_input or "").strip() or "TC002_L3_KB1_LU1"
    cand = Path(raw).expanduser()
    cand = (WS / raw).resolve() if not cand.is_absolute() else cand.resolve()
    if not cand.exists() or not cand.is_dir():
        raise FileNotFoundError(f"Folder materi tidak ditemukan: {raw}")

    videos: List[Dict[str, Any]] = []
    audios: List[Dict[str, Any]] = []
    images: List[Dict[str, Any]] = []
    scripts: List[str] = []

    scan_dirs = [cand] + [sub for sub in sorted(cand.iterdir()) if sub.is_dir() and not sub.name.startswith((".", "_frames", "_blocks", "node_modules"))]
    for d in scan_dirs[:14]:
        try:
            entries = sorted(d.iterdir())
        except OSError:
            continue
        for f in entries:
            if not f.is_file() or f.name.startswith("."):
                continue
            ext = f.suffix.lower()
            rel_ws = str(f.relative_to(WS)) if str(f).startswith(str(WS)) else str(f)
            if ext in (".mp4", ".mov", ".webm"):
                low_n = f.name.lower()
                role = "A-Roll Talking Head" if ("th" in low_n or "presenter" in low_n or "cleanth" in low_n) else "B-Roll / Master Clip"
                videos.append({"name": f.name, "path": str(f), "rel_url": f"/api/media/{rel_ws}" if str(f).startswith(str(WS)) else "", "size_mb": round(f.stat().st_size / (1024 * 1024), 2), "role": role})
            elif ext in (".wav", ".mp3", ".m4a"):
                audios.append({"name": f.name, "path": str(f), "size_mb": round(f.stat().st_size / (1024 * 1024), 2)})
            elif ext in (".jpg", ".jpeg", ".png"):
                images.append({"name": f.name, "path": str(f), "rel_url": f"/api/media/{rel_ws}" if str(f).startswith(str(WS)) else ""})
            elif ext in (".txt", ".md", ".srt", ".vtt", ".docx", ".json"):
                if "package" in f.name.lower() or "lock" in f.name.lower():
                    continue
                try:
                    txt = sb.extract_text_from_file_bytes(f.name, f.read_bytes())
                    if txt and len(txt.strip()) > 20:
                        scripts.append(txt.strip()[:1200])
                except Exception:
                    pass

    sb_info = {}
    try:
        sb_info = sb.inspect_folder_for_ingest(str(cand))
    except Exception:
        pass

    merged_script = (
        (sb_info.get("script_text") or "").strip()
        or ("\n".join(scripts[:2]).strip())
        or "Pada kasus NusaNet, pesaing menjanjikan aktivasi dalam 24 jam. Lihat kinerja dari tiga sisi: kepuasan organisasi, waktu aktivasi operasional, dan pelatihan karyawan. Saring tren dengan bukti, lalu tetapkan garis dasar sebagai pijakan perbaikan."
    )

    if any("th" in v["name"].lower() or "cleanth" in v["name"].lower() for v in videos):
        rec_style = "pin07_pixallow_widescreen"
    elif len(images) >= 4:
        rec_style = "pin03_museum_spotlight"
    elif len(videos) >= 2:
        rec_style = "pin01_arch_blueprint"
    else:
        rec_style = "pin08_gridbox_cutout"

    return {
        "ok": True,
        "folder_name": cand.name,
        "folder_path": str(cand),
        "videos_count": len(videos),
        "audios_count": len(audios),
        "images_count": len(images),
        "videos": videos[:12],
        "audios": audios[:8],
        "images": images[:12],
        "script_text": merged_script[:1500],
        "recommended_viral_style": rec_style,
        "summary": f"Folder '{cand.name}' siap diedit oleh master-video-editor: {len(videos)} video, {len(audios)} audio VO, {len(images)} gambar/slide (100% Read-Only).",
    }


def _export_premiere_xml_and_otio(proj_dir: Path, slug: str, shots: List[Dict[str, Any]], total_dur: float, fps: int = 30) -> Dict[str, str]:
    """Exports FCP7 Premiere Pro .XML & OpenTimelineIO .OTIO so human editors can revise cuts manually (Rp 0)."""
    exp_dir = proj_dir / "exports"
    exp_dir.mkdir(parents=True, exist_ok=True)
    clips_xml = []
    otio_clips = []
    cur_f = 0
    for idx, sh in enumerate(shots, 1):
        dur_f = max(1, int(round(float(sh["dur"]) * fps)))
        clips_xml.append(
            f"""          <clipitem id="clipitem-{idx}">
            <name>{sh['code']} - {sh.get('label', 'Beat')}</name>
            <duration>{dur_f}</duration>
            <rate><timebase>{fps}</timebase><ntsc>FALSE</ntsc></rate>
            <start>{cur_f}</start>
            <end>{cur_f + dur_f}</end>
          </clipitem>"""
        )
        otio_clips.append({
            "OTIO_SCHEMA": "Clip.1",
            "name": f"{sh['code']} · {sh.get('label', '')}",
            "source_range": {"OTIO_SCHEMA": "TimeRange.1", "start_time": {"value": 0, "rate": fps}, "duration": {"value": dur_f, "rate": fps}},
        })
        cur_f += dur_f

    xml_path = exp_dir / f"{slug}_Premiere.xml"
    xml_path.write_text(
        f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE xmeml>
<xmeml version="4">
  <sequence id="{slug}">
    <name>{slug} (master-video-editor)</name>
    <duration>{cur_f}</duration>
    <rate><timebase>{fps}</timebase><ntsc>FALSE</ntsc></rate>
    <media><video><track>
{chr(10).join(clips_xml)}
    </track></video></media>
  </sequence>
</xmeml>
""",
        encoding="utf-8",
    )
    otio_path = exp_dir / f"{slug}.otio"
    otio_path.write_text(
        json.dumps(
            {
                "OTIO_SCHEMA": "Timeline.1",
                "name": slug,
                "tracks": {"OTIO_SCHEMA": "Stack.1", "children": [{"OTIO_SCHEMA": "Track.1", "kind": "Video", "children": otio_clips}]},
            },
            indent=2,
        ),
        encoding="utf-8",
    )
    return {"premiere_xml": str(xml_path), "otio": str(otio_path)}


# ============================================================================
# Autonomous Master Video Editor Runner (User Folder -> Edited MP4 + NLE XML)
# ============================================================================
def run_viral_folder_editor(payload: Dict[str, Any], emit_fn: Callable[[str, dict], None]) -> Dict[str, Any]:
    folder_path = str(payload.get("folder_path") or "TC002_L3_KB1_LU1").strip()
    # REAL EDIT PATH: folders that contain a real master MP4 (e.g. /Users/.../TC-002/Level 3/KB 3/LU 1) are cut from
    # moving 1.000x lip-synced footage + real VO (silence-valley cuts) instead of static stills + fallback TTS.
    try:
        import mve_real_edit as mre
        cand = Path(folder_path).expanduser()
        if cand.is_absolute() and mre.folder_has_real_media(str(cand)) and not payload.get("force_still_mode"):
            return mre.run_real_folder_edit(payload, emit_fn)
    except Exception as exc:  # noqa: BLE001 — fall back to the still-based engine
        print(f"[MVE] real-edit path failed, falling back: {exc}")
    viral_style_id = str(payload.get("viral_style_id") or "pin01_arch_blueprint").strip()
    vstyle = get_viral_style(viral_style_id)
    pacing_mode = str(payload.get("pacing") or "balanced").strip()
    overlay_density = str(payload.get("overlay_density") or "balanced").strip()
    caption_mode = str(payload.get("caption_mode") or vstyle.get("caption_default", "capcut_sogtm")).strip()
    brand_font = str(payload.get("brand_font") or "auto_reference").strip()
    brand_palette = payload.get("brand_palette") or "auto_reference"
    auto_source_stock = bool(payload.get("auto_source_stock", False))
    stock_query = str(payload.get("stock_query") or "").strip()

    info = inspect_user_material_folder(folder_path)
    custom_script = str(payload.get("script_override") or "").strip()
    script_text = custom_script or info["script_text"]
    title = str(payload.get("title") or f"MVE · {info['folder_name']}").strip()[:76]
    slug = sb.safe_slug(f"MVE_{info['folder_name']}_{vstyle['id'][:12]}")

    proj_dir = sb.PROJECTS_DIR / slug
    for sub in ("vo", "snapshots", "transcripts", "storyboard_preview", "sourced_assets"):
        (proj_dir / sub).mkdir(parents=True, exist_ok=True)

    eff_pal = resolve_effective_palette(vstyle, brand_palette)
    mapped_style = sb.get_style_by_id(vstyle.get("mapped_style_id", "sogtm_level3"))
    shots = sb.build_shots_from_prompt(title, script_text, mapped_style)[:3]

    # Optional 100% Free Stock Asset Sourcing if requested or folder has 0 images
    sourced_imgs: List[Image.Image] = []
    if auto_source_stock or (not info.get("images") and stock_query):
        q = stock_query or info["folder_name"].replace("_", " ")
        srch = fas.search_free_stock_unified(q, kind="photo", limit=2)
        for idx_it, it in enumerate(srch.get("items", [])[:2]):
            try:
                dl = fas.download_free_asset(it["download"], proj_dir / "sourced_assets", f"free_stock_{idx_it}", f"{it['author']} ({it['license']})")
                sourced_imgs.append(Image.open(dl["path"]).convert("RGB"))
            except Exception:
                pass

    sr = 48000
    full_vo_samples: List[float] = [0.0] * int(0.18 * sr)
    cursor_sec = 0.18
    for sh in shots:
        shot_wav = proj_dir / "vo" / f"{sh['code']}.wav"
        sb.synthesize_shot_vo(sh["vo"], shot_wav, voice_mode="damayanti")
        samps = sb._read_wav_mono_48k(shot_wav)[: int(3.8 * sr)]
        dur_s = max(2.2, round(len(samps) / sr, 2))
        sh["vStart"] = round(cursor_sec, 2)
        sh["dur"] = dur_s
        sh["vEnd"] = round(cursor_sec + dur_s, 2)
        full_vo_samples.extend(samps)
        cursor_sec += dur_s
    total_dur = round(len(full_vo_samples) / sr, 2)
    sb._write_wav_mono_48k(proj_dir / "vo" / "Full_VoiceOver.wav", full_vo_samples, sr=sr)

    w, h, fps = 1280, 720, 30
    folder_plates: List[Image.Image] = list(sourced_imgs)
    for img_item in info.get("images", [])[:6]:
        p = Path(img_item["path"])
        if p.is_file():
            try:
                folder_plates.append(ImageOps.fit(Image.open(p).convert("RGB"), (w, h), Image.Resampling.LANCZOS))
            except Exception:
                pass

    refs = _get_real_reference_plates(w, h)
    aroll_p = folder_plates[0] if folder_plates else refs["presenter"]
    broll_p = folder_plates[1] if len(folder_plates) > 1 else refs["broll_arch"]

    thumb_urls: List[str] = []
    for idx_s, sh in enumerate(shots):
        code_l = sh["code"].lower()
        beat_no = (idx_s % 3) + 1
        raw_im = aroll_p if idx_s == 0 else broll_p
        im_after = render_reference_style_frame(
            vstyle, 0.55, 1.1, float(sh["vStart"]) + 1.1, total_dur, beat_no, sh["label"], sh["vo"], w, h,
            aroll_plate=aroll_p, broll_plate=broll_p, brand_font=brand_font, brand_palette=eff_pal, caption_mode=caption_mode,
        )
        raw_im.save(proj_dir / "snapshots" / f"{code_l}_a.jpg", quality=90)
        im_after.save(proj_dir / "snapshots" / f"{code_l}_b.jpg", quality=92)
        im_after.save(proj_dir / "snapshots" / f"{code_l}.jpg", quality=92)
        rel_base = f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/snapshots"
        sh["thumb_a_url"] = f"{rel_base}/{code_l}_a.jpg"
        sh["thumb_b_url"] = f"{rel_base}/{code_l}_b.jpg"
        sh["thumb_url"] = f"{rel_base}/{code_l}.jpg"
        thumb_urls.append(sh["thumb_url"])

    captions: List[Dict[str, Any]] = []
    for sh in shots:
        captions.extend(sb.chunk_capcut_clauses(sh["vo"], float(sh["vStart"]) + 0.05, float(sh["vEnd"]) - 0.05, sh["code"]))

    nle_exports = _export_premiere_xml_and_otio(proj_dir, slug, shots, total_dur, fps=fps)

    state: Dict[str, Any] = {
        "slug": slug,
        "session_key": f"studio__{slug}",
        "title": title,
        "prompt": script_text,
        "source_folder": info["folder_path"],
        "viral_style_id": vstyle["id"],
        "viral_style_name": vstyle["name"],
        "reference_url": vstyle.get("source_url", ""),
        "skill_md": vstyle.get("skill_md", ""),
        "brand_font": brand_font,
        "palette": eff_pal,
        "style_id": vstyle.get("mapped_style_id", "sogtm_level3"),
        "style_name": vstyle["name"],
        "style_badge": vstyle["badge"],
        "aspect_ratio": "16:9",
        "sfx_enabled": True,
        "burn_subtitles": caption_mode != "clean",
        "caption_mode": caption_mode,
        "overlay_density": overlay_density,
        "pacing_mode": pacing_mode,
        "duration": total_dur,
        "status": "done",
        "current_step": f"Selesai diedit oleh master-video-editor ({vstyle['badge']}, -14.0 LUFS)",
        "pipeline_steps": [dict(s, done=True) for s in sb.PIPELINE_STEPS_TEMPLATE],
        "blocks": shots,
        "captions": captions,
        "nle_exports": nle_exports,
        "waveform_peaks": sb.compute_waveform_peaks(full_vo_samples, bars=132),
        "agent_feed": [
            {
                "id": f"mve_{int(time.time())}",
                "badge": f"✂️ master-video-editor: {vstyle['badge']}",
                "elapsed": f"{total_dur}s",
                "text": f"Folder '{info['folder_name']}' diedit sesuai referensi {vstyle.get('source_url','')} (Font: {brand_font}).",
                "thumbs": thumb_urls,
                "kind": "thumbs",
            }
        ],
        "created_at": sb.now_iso(),
    }

    sb.build_master_storyboard_sheet(proj_dir, title, mapped_style, shots)
    state["sfx_report"] = sb.build_sfx_and_master(proj_dir, state, full_vo_samples, sr, True)

    master_wav = proj_dir / "vo" / "Master_Audio_-14LUFS.wav"
    out_mp4 = proj_dir / f"Video_Final_{slug}.mp4"
    cmd = [
        FFMPEG, "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-",
        "-i", str(master_wav),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
        str(out_mp4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    assert proc.stdin is not None
    try:
        prev_end: Image.Image | None = None
        for idx_s, sh in enumerate(shots):
            vs, ve = float(sh["vStart"]), float(sh["vEnd"])
            n_f = max(1, int(round((ve - vs) * fps)))
            beat_no = (idx_s % 3) + 1
            last_fr: Image.Image | None = None
            for fi in range(n_f):
                t_now = vs + fi / fps
                t_local = fi / fps
                u = fi / max(1, n_f - 1)
                fr = render_reference_style_frame(
                    vstyle, u, t_local, t_now, total_dur, beat_no, sh["label"], sh["vo"], w, h,
                    aroll_plate=aroll_p, broll_plate=broll_p, brand_font=brand_font, brand_palette=eff_pal, caption_mode=caption_mode,
                )
                # Swiss Invert & Dark Bracket use snappy hard cuts; documentary styles use 4-frame smooth blend
                use_hard_cut = vstyle.get("archetype") in ("pin04_swiss_kinetic_invert", "pin06_dark_bracket_neon", "pin08_gridbox_cutout")
                if prev_end is not None and fi < 4 and not use_hard_cut:
                    fr = Image.blend(prev_end, fr, (fi + 1) / 5.0)
                if fi == n_f - 1:
                    last_fr = fr.copy()
                proc.stdin.write(fr.tobytes())
            prev_end = last_fr
    finally:
        proc.stdin.close()
        proc.wait(timeout=120)

    sb._save_project_state(proj_dir, state)
    emit_fn("studio_build_complete", {"slug": slug, "session_key": state["session_key"], "state": state})
    return {
        "ok": True,
        "slug": slug,
        "session_key": state["session_key"],
        "viral_style_name": vstyle["name"],
        "duration": total_dur,
        "video_url": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/{out_mp4.name}",
        "storyboard_url": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/storyboard_preview/Storyboard_Master_Sheet.jpg",
        "premiere_xml_url": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/exports/{slug}_Premiere.xml",
        "state": state,
    }


# ============================================================================
# Render Authentic 10.0s Preview MP4s (With Real ElevenLabs Indonesian VO!)
# ============================================================================
_ELEVEN_PAIRING = {
    "pin01_arch_blueprint": ("lemo_blueprint", [("Arsitektur Layanan", "catat sumber tanggal dan alasan setiap keputusan"), ("Blueprint B-Roll", "bandingkan sketsa rencana terhadap realisasi lapangan"), ("Baseline 24 Jam", "tetapkan garis dasar sebagai pijakan perbaikan")]),
    "pin02_amber_polaroid": ("motionmaxxing_keynote", [("360° Kinerja", "lihat kinerja organisasi dari tiga sisi utuh"), ("Polaroid Bukti", "jangan terjebak pada satu keluhan sesaat"), ("Data Teruji", "gunakan bukti nyata sebelum mengubah prioritas")]),
    "pin03_museum_spotlight": ("lemo_lighttable", [("Akar Masalah", "empat temuan lapangan menyingkap satu kendala inti"), ("4 Bukti Lapangan", "bandingkan setiap sisi operasional secara objektif"), ("Keputusan Tepat", "fokuskan perbaikan pada titik penghambat utama")]),
    "pin04_swiss_kinetic_invert": ("gsap_kinetic", [("Bukti Valid", "data mentah tanpa konteks memicu kesimpulan keliru"), ("bias", "bukan sekadar opini tanpa garis dasar"), ("Baseline", "strategi tajam lahir dari ukuran yang jernih")]),
    "pin05_masked_depth_scribble": ("sogtm_level3", [("TREN SLA", "ketika antrean aktivasi melonjak di wilayah utama"), ("kendala kritis", "pisahkan gejala permukaan dari hambatan proses"), ("Solusi NusaNet", "bangun standar layanan yang konsisten dan terukur")]),
    "pin06_dark_bracket_neon": ("data_infographic", [("investasi", "membaca tren sebelum bertindak adalah kunci utama"), ("24 JAM.", "pangkas waktu tunggu aktivasi hingga lima kali"), ("baseline", "kunci target kinerja dengan indikator terukur")]),
    "pin07_pixallow_widescreen": ("hpl_teal", [("KINERJA TIM", "banyak tim gagal mencapai potensi layanan terbaik"), ("AKTIVASI CEPAT", "selaraskan kompetensi tim dengan target operasional"), ("PROGRESS TREN", "pantau grafik capaian secara disiplin setiap pekan")]),
    "pin08_gridbox_cutout": ("halftone_collage", [("Bias Data", "hentikan kelelahan rekap manual berjam-jam"), ("Tiga Sisi Terpadu", "satukan metrik kepuasan aktivasi dan pelatihan"), ("Target 24 Jam", "jaga ritme eksekusi tetap presisi dan berkelanjutan")]),
}


def render_single_style_preview_mp4(vstyle: Dict[str, Any], force: bool = False) -> Path:
    w, h, fps = 960, 540, 30
    vsid = vstyle["id"]
    out_mp4 = VIRAL_PREVIEWS_DIR / f"{vsid}.mp4"
    poster_jpg = VIRAL_PREVIEWS_DIR / f"{vsid}.jpg"
    if not force and out_mp4.is_file() and out_mp4.stat().st_size > 25000 and poster_jpg.is_file():
        return out_mp4

    sr = 48000
    pair_vo, beats_meta = _ELEVEN_PAIRING.get(
        vsid,
        ("ui_walkthrough_4x", [("Bukti Tren", "catat sumber dan alasan setiap keputusan"), ("Analisis Presisi", "samakan definisi dan periode pemantauan"), ("Baseline Baru", "kunci perbaikan berbasis bukti lapangan")]),
    )
    eleven_wav = ELEVEN_VO_DIR / f"{pair_vo}.wav"
    if eleven_wav.is_file():
        vo_samps = sb._read_wav_mono_48k(eleven_wav)[: int(10.0 * sr)]
    else:
        tmp_v = VIRAL_PREVIEWS_DIR / f"_tts_{vsid}.wav"
        sb.synthesize_shot_vo(vstyle.get("example_topic", "Baca tren kinerja dengan bukti nyata."), tmp_v, voice_mode="damayanti")
        vo_samps = sb._read_wav_mono_48k(tmp_v)[: int(9.6 * sr)]
        tmp_v.unlink(missing_ok=True)

    tot_dur = max(6.0, round(len(vo_samps) / sr, 2))
    # Mix subtle tactile UI Pop & Soft Whoosh SFX onto the 3 beat transitions (-14 LUFS)
    audio_mix = list(vo_samps)
    pop_w = sb.make_ui_pop_sfx(sr=sr, dur_ms=62.0, gain_db=-14.5)
    whoosh_w = sb.make_whoosh_sfx(sr=sr, gain_db=-19.5)
    b1_end = round(tot_dur * 0.34, 2)
    b2_end = round(tot_dur * 0.68, 2)
    for tp in (0.08, b1_end + 0.05, b2_end + 0.05):
        i0 = int(tp * sr)
        for k, val in enumerate(pop_w):
            if 0 <= i0 + k < len(audio_mix):
                audio_mix[i0 + k] = max(-0.98, min(0.98, audio_mix[i0 + k] * 0.90 + val * 0.52))
    for tw in (b1_end - 0.08, b2_end - 0.08):
        iw = int(max(0.0, tw) * sr)
        for k, val in enumerate(whoosh_w):
            if 0 <= iw + k < len(audio_mix):
                audio_mix[iw + k] = max(-0.98, min(0.98, audio_mix[iw + k] + val * 0.44))

    tmp_wav = VIRAL_PREVIEWS_DIR / f"_mix_{vsid}.wav"
    sb._write_wav_mono_48k(tmp_wav, audio_mix, sr=sr)

    beats = [
        (1, 0.0, b1_end, beats_meta[0][0], beats_meta[0][1]),
        (2, b1_end, b2_end, beats_meta[1][0], beats_meta[1][1]),
        (3, b2_end, tot_dur, beats_meta[2][0], beats_meta[2][1]),
    ]

    cmd = [
        FFMPEG, "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-",
        "-i", str(tmp_wav),
        "-af", "loudnorm=I=-14:TP=-1.0:LRA=11",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart",
        str(out_mp4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    assert proc.stdin is not None
    poster_saved = False
    try:
        prev_last: Image.Image | None = None
        hard_cut = vstyle.get("archetype") in ("pin04_swiss_kinetic_invert", "pin06_dark_bracket_neon", "pin08_gridbox_cutout")
        for b_no, t0, t1, lbl, sub_txt in beats:
            n_f = max(1, int(round((t1 - t0) * fps)))
            for fi in range(n_f):
                u = fi / max(1, n_f - 1)
                t_loc = fi / fps
                fr = render_reference_style_frame(vstyle, u, t_loc, t0 + t_loc, tot_dur, b_no, lbl, sub_txt, w, h)
                if b_no > 1 and fi < 4 and prev_last is not None and not hard_cut:
                    fr = Image.blend(prev_last, fr, (fi + 1) / 5.0)
                if b_no == 2 and fi == n_f // 2 and not poster_saved:
                    fr.save(poster_jpg, quality=90)
                    poster_saved = True
                if fi == n_f - 1:
                    prev_last = fr.copy()
                proc.stdin.write(fr.tobytes())
    finally:
        proc.stdin.close()
        proc.wait(timeout=120)
        tmp_wav.unlink(missing_ok=True)

    if ART_DIR.is_dir():
        shutil.copy2(out_mp4, ART_DIR / f"MVE_Style_{vsid}.mp4")
    return out_mp4


def generate_all_viral_style_preview_mp4s(force: bool = False) -> None:
    skills = refresh_styles_cache()
    for idx, vst in enumerate(skills, start=1):
        out_p = render_single_style_preview_mp4(vst, force=force)
        print(f"[MVE Preview {idx:02d}/{len(skills):02d}] {out_p.name} ({out_p.stat().st_size // 1024} KB) <- {vst.get('source_url','')}")


if __name__ == "__main__":
    generate_all_viral_style_preview_mp4s(force=True)
