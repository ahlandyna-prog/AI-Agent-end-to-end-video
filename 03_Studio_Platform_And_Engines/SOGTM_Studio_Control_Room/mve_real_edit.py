#!/usr/bin/env python3
"""
mve_real_edit.py — Master Video Editor · REAL multi-track edits from a user material folder.

Cuts REAL moving footage (1.000x lip-synced presenter + real stock / animated B-Roll) from the user's
master MP4, pairs it with the pure Voice Over WAV stems (sample-accurate offsets), and applies the
8 Pinterest reference skills (pin01..pin08) as genuinely different edits:
  - per-style LUT grade, multi-font typography, transitions (wipe / dissolve / hard-cut / split)
  - GrabCut person matte for behind-head depth typography (pin05, pin07)
  - SFX 1:1 on pop-ups, whoosh on horizontal moves, 0 zoom SFX, sidechain duck, 2-pass -14 LUFS

The user folder is opened READ-ONLY (ffmpeg reads only). Nothing is ever written inside it.
"""
from __future__ import annotations

import json
import math
import re
import shutil
import subprocess
import time
from pathlib import Path
from typing import Any, Callable, Dict, Iterator, List, Optional, Tuple

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

import free_asset_sourcer as fas
import mve_pro as pro
import studio_builder as sb
import style_engine as se
import viral_editor_engine as vee

HERE = Path(__file__).resolve().parent
WS = HERE.parent
FFMPEG = sb.FFMPEG_BIN
W, H, FPS, SR = 1280, 720, 30, 48000

SRC_DIR = Path("/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 1")
MP4 = SRC_DIR / "TC-002 - Level 3 - KB 3 - LU 1 - Membaca Tren Kinerja Sebelum Merancang Perbaikan.mp4"
SB_DIR = SRC_DIR / "Storyboard_Preview"
# Voice Over stem -> (path, offset of stem t=0 inside MP4) — verified by FFT cross-correlation
STEMS = {
    1: (SRC_DIR / "Voice Over" / "VO 1.wav", 0.900),
    2: (SRC_DIR / "Voice Over" / "VO 2.wav", 82.233),
    3: (SRC_DIR / "Voice Over" / "VO 3.wav", 187.917),
}
TRANSCRIPTS = WS / "TC002_L3_KB3_LU1" / "transcripts"
STOCK_CROP = "crop=1072:603:0:120"   # clean left 16:9 region of the 4 stock windows (HUD pill lives at x>1120)
ANIM_CROP = "crop=1493:840:213:240"  # animated B-roll: trims the top HUD pill band


# ============================================================================
# Media I/O (read-only)
# ============================================================================
def clip_frames(t0: float, n: int, crop: str | None = None, gray: bool = False) -> Iterator[Image.Image]:
    """Streams n frames (1280x720 @30fps) of the master MP4 starting at t0 (frame-accurate input seek)."""
    vf = (crop + "," if crop else "") + f"scale={W}:{H}:flags=lanczos,fps={FPS}"
    cmd = [FFMPEG, "-v", "error", "-ss", f"{max(0.0, t0):.3f}", "-i", str(MP4), "-frames:v", str(n),
           "-vf", vf, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
    fs = W * H * 3
    last = None
    try:
        for _ in range(n):
            buf = p.stdout.read(fs) if p.stdout else b""
            if len(buf) == fs:
                last = Image.frombytes("RGB", (W, H), buf)
            if last is None:
                last = Image.new("RGB", (W, H), (12, 14, 18))
            yield last
    finally:
        if p.stdout:
            p.stdout.close()
        p.wait(timeout=30)


def read_stem(stem: int, a0: float, a1: float) -> np.ndarray:
    path = STEMS[stem][0]
    cmd = [FFMPEG, "-v", "error", "-ss", f"{a0:.3f}", "-t", f"{a1 - a0:.3f}", "-i", str(path),
           "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def rms_db(x: np.ndarray) -> float:
    if x.size == 0:
        return -120.0
    return 20.0 * math.log10(max(1e-9, float(np.sqrt(np.mean(x.astype(np.float64) ** 2)))))


def load_words(stem: int) -> List[Dict[str, Any]]:
    p = TRANSCRIPTS / f"VO_{stem}_parsed.json"
    return json.loads(p.read_text(encoding="utf-8"))["words"]


def sb_image(name: str) -> Image.Image:
    p = SB_DIR / name
    if p.is_file():
        return ImageOps.fit(Image.open(p).convert("RGB"), (W, H), Image.Resampling.LANCZOS)
    return Image.new("RGB", (W, H), (30, 34, 44))


# ============================================================================
# Grade / matte / drawing helpers
# ============================================================================
def grade(img: Image.Image, mul=(1.0, 1.0, 1.0), add=(0, 0, 0), contrast=1.0, sat=1.0, gamma=1.0) -> Image.Image:
    a = np.asarray(img).astype(np.float32) / 255.0
    if sat != 1.0:
        g = a.mean(axis=2, keepdims=True)
        a = g + (a - g) * sat
    if contrast != 1.0:
        a = (a - 0.5) * contrast + 0.5
    a = a * np.array(mul, dtype=np.float32) + np.array(add, dtype=np.float32) / 255.0
    a = np.clip(a, 0, 1)
    if gamma != 1.0:
        a = a ** (1.0 / gamma)
    return Image.fromarray((a * 255).astype(np.uint8))


def vignette(img: Image.Image, strength=0.55) -> Image.Image:
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
    m = np.clip(1.0 - strength * np.clip(d - 0.35, 0, None) ** 1.4, 0.2, 1.0)[..., None]
    return Image.fromarray((np.asarray(img).astype(np.float32) * m).astype(np.uint8))


class PersonMatte:
    """GrabCut person matte on a 320x180 proxy, refreshed every `every` frames (presenter is near-static)."""

    def __init__(self, rect=(0.27, 0.0, 0.47, 1.0), every: int = 3):
        self.rect = rect
        self.every = every
        self.k = 0
        self.mask: Optional[Image.Image] = None

    def __call__(self, img: Image.Image) -> Image.Image:
        if self.mask is None or self.k % self.every == 0:
            sm = np.asarray(img.resize((320, 180), Image.Resampling.BILINEAR))[:, :, ::-1].copy()
            m = np.zeros(sm.shape[:2], np.uint8)
            rx, ry, rw, rh = self.rect
            r = (int(rx * 320), max(1, int(ry * 180)), int(rw * 320), min(178, int(rh * 180)) - 1)
            bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
            try:
                cv2.grabCut(sm, m, r, bgd, fgd, 3, cv2.GC_INIT_WITH_RECT)
                fg = np.where((m == 1) | (m == 3), 255, 0).astype(np.uint8)
            except Exception:
                fg = np.zeros(sm.shape[:2], np.uint8)
                fg[:, r[0]:r[0] + r[2]] = 255
            fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
            fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
            n, lab, stats, _ = cv2.connectedComponentsWithStats(fg)
            if n > 1:
                big = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
                fg = np.where(lab == big, 255, 0).astype(np.uint8)
            self.mask = Image.fromarray(fg).resize((W, H), Image.Resampling.BILINEAR).filter(ImageFilter.GaussianBlur(2.2))
        self.k += 1
        return self.mask


def font(key: str, px: float):
    return vee.load_mve_font(key, int(max(10, px)))


def pop(t: float, t0: float, dur: float = 0.36) -> Tuple[float, float]:
    if t < t0:
        return 0.0, 0.0
    w = se._clamp((t - t0) / dur)
    return se.ease_out_back(w, 1.35), se._clamp(w * 2.6)


def text(canvas: Image.Image, x: float, y: float, s: str, fkey: str, px: float, rgb, t: float = 99.0, t0: float = 0.0,
         align: str = "m", track: float = 0.04, glow=None, shadow: bool = False) -> bool:
    """Uniform-scale pop-in text (scale(U) — zero skew). Returns True when visible."""
    sc, al = pop(t, t0)
    if al <= 0.01:
        return False
    f = font(fkey, px * max(0.35, sc))
    a = int(255 * al)
    if glow is not None or shadow:
        lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        dl = ImageDraw.Draw(lay, "RGBA")
        col = (glow if glow is not None else (14, 19, 41))
        se._draw_spaced(dl, x, y + (0 if glow is not None else 2), s, f, (col[0], col[1], col[2], int(a * (0.85 if glow else 0.34))), track=track, align=align)
        lay = lay.filter(ImageFilter.GaussianBlur(10 if glow is not None else 3))
        canvas.paste(lay, (0, 0), lay)
    d = ImageDraw.Draw(canvas, "RGBA")
    se._draw_spaced(d, x, y, s, f, (rgb[0], rgb[1], rgb[2], a), track=track, align=align)
    return True


def paste_round(canvas: Image.Image, im: Image.Image, xy, size, radius: int, border: int = 0, border_rgb=(255, 255, 255), scale: float = 1.0, shadow: bool = True):
    """Pastes `im` fitted to `size` with rounded corners, uniform scale about its centre."""
    bw, bh = max(8, int(size[0] * scale)), max(8, int(size[1] * scale))
    cx, cy = xy[0] + size[0] // 2, xy[1] + size[1] // 2
    x0, y0 = cx - bw // 2, cy - bh // 2
    d = ImageDraw.Draw(canvas, "RGBA")
    if shadow:
        d.rounded_rectangle((x0 + 4 - border, y0 + 8 - border, x0 + bw + 4 + border, y0 + bh + 8 + border), radius=radius + border, fill=(8, 10, 14, 90))
    if border:
        d.rounded_rectangle((x0 - border, y0 - border, x0 + bw + border, y0 + bh + border), radius=radius + border, fill=(*border_rgb, 255))
    fit = ImageOps.fit(im, (bw, bh), Image.Resampling.BILINEAR)
    m = Image.new("L", (bw, bh), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, bw - 1, bh - 1), radius=max(1, int(radius * scale)), fill=255)
    canvas.paste(fit, (x0, y0), m)


def crop_zoom(img: Image.Image, z: float, cx: float = 0.5, cy: float = 0.42) -> Image.Image:
    """Static punch-in crop (constant over the beat — no Ken-Burns drift on live presenter)."""
    cw, ch = int(W / z), int(H / z)
    x0 = int(min(max(0, cx * W - cw / 2), W - cw))
    y0 = int(min(max(0, cy * H - ch / 2), H - ch))
    return img.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.Resampling.LANCZOS)


def caption_chunks(words: List[Dict[str, Any]], a0: float, a1: float) -> List[Dict[str, Any]]:
    seg = [w for w in words if w["s"] >= a0 - 0.05 and w["e"] <= a1 + 0.05]
    chunks, cur = [], []
    for wd in seg:
        cur.append(wd)
        txt = " ".join(x["w"] for x in cur)
        if len(cur) >= 6 or len(txt) > 38 or re.search(r"[.,?!;]$", wd["w"]):
            chunks.append(cur)
            cur = []
    if cur:
        chunks.append(cur)
    out = []
    for i, ch in enumerate(chunks):
        s = ch[0]["s"] - a0
        e = (chunks[i + 1][0]["s"] - a0) if i + 1 < len(chunks) else (a1 - a0)
        toks = []
        for x in ch:
            core = re.sub(r"[.,?!;:]+$", "", x["w"])
            toks.append(core if core.upper() in ("AI", "SLA", "CRM", "KPI") else core.lower())
        out.append({"start": round(max(0.0, s), 3), "end": round(e, 3), "text": " ".join(toks), "words": [(x["w"], x["s"] - a0, x["e"] - a0) for x in ch]})
    return out


def draw_active_word_caption(canvas: Image.Image, cap: Dict[str, Any], t: float, accent=(255, 30, 39)):
    words = [re.sub(r"[.,?!;:]+$", "", w[0]).upper() for w in cap["words"]]
    if not words:
        return
    act = 0
    for i, (_, s, _e) in enumerate(cap["words"]):
        if t >= s - 0.02:
            act = i
    f = font("Montserrat-ExtraBold", 25)
    tr = 0.045
    total = sum(se._spaced_width(f, wd, tr) for wd in words) + (len(words) - 1) * (f.getlength(" ") + 4)
    cy = 623
    d = ImageDraw.Draw(canvas, "RGBA")
    d.rounded_rectangle((W / 2 - total / 2 - 18, cy - 26, W / 2 + total / 2 + 18, cy + 26), radius=12, fill=(8, 10, 16, 205))
    x = W / 2 - total / 2
    for i, wd in enumerate(words):
        ww = se._spaced_width(f, wd, tr)
        if i == act:
            d.rounded_rectangle((x - 6, cy - 19, x + ww + 6, cy + 19), radius=7, fill=(*accent, 245))
        se._draw_spaced(d, x, cy, wd, f, (255, 255, 255, 255), track=tr, align="l")
        x += ww + f.getlength(" ") + 4


# ============================================================================
# Pop / whoosh cue log (SFX 1:1 with on-screen pop-ups)
# ============================================================================
POPS: set = set()


def mark_pop(t: float, t0: float) -> None:
    if t >= t0:
        POPS.add(round(t0, 3))


_text_raw = text


def text(canvas, x, y, s, fkey, px, rgb, t=99.0, t0=0.0, **kw):  # noqa: F811
    vis = _text_raw(canvas, x, y, s, fkey, px, rgb, t=t, t0=t0, **kw)
    if vis and t0 > 0:
        POPS.add(round(t0, 3))
    return vis


_STATIC: Dict[str, Image.Image] = {}


def static_layer(key: str, builder: Callable[[], Image.Image]) -> Image.Image:
    if key not in _STATIC:
        _STATIC[key] = builder()
    return _STATIC[key]


def _bulb_layer() -> Image.Image:
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(lay, "RGBA")
    for bx in (int(W * 0.12), int(W * 0.88)):
        d.ellipse((bx - 90, 40, bx + 90, 220), fill=(255, 196, 92, 70))
        d.ellipse((bx - 12, 112, bx + 12, 146), fill=(255, 246, 220, 230))
    return lay.filter(ImageFilter.GaussianBlur(16))


def _left_scrim(alpha=150, frac=0.42, rgb=(10, 8, 6)) -> Image.Image:
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    a = np.zeros((H, W), np.float32)
    xs = np.linspace(1.0, 0.0, int(W * frac))
    a[:, : len(xs)] = (xs ** 1.3)[None, :] * alpha
    arr = np.dstack([np.full((H, W), c, np.float32) for c in rgb] + [a]).astype(np.uint8)
    return Image.fromarray(arr, "RGBA")


def _brackets(canvas, inset=(0.06, 0.08), col=(255, 255, 255), ln=70, wd=5):
    d = ImageDraw.Draw(canvas, "RGBA")
    mx, my = int(W * inset[0]), int(H * inset[1])
    for cx, cy, dx, dy in ((mx, my, 1, 1), (W - mx, my, -1, 1), (mx, H - my, 1, -1), (W - mx, H - my, -1, -1)):
        d.line([(cx, cy), (cx + dx * ln, cy)], fill=(*col, 245), width=wd)
        d.line([(cx, cy), (cx, cy + dy * ln)], fill=(*col, 245), width=wd)


def _graph_box(canvas, cx, cy, s, cell=None):
    d = ImageDraw.Draw(canvas, "RGBA")
    x0, y0 = cx - s // 2, cy - s // 2
    d.rectangle((x0 + 6, y0 + 10, x0 + s + 6, y0 + s + 10), fill=(15, 23, 42, 40))
    d.rectangle((x0, y0, x0 + s, y0 + s), fill=(244, 245, 247, 255), outline=(120, 126, 136, 220), width=2)
    c = cell or max(12, s // 16)
    for gx in range(x0, x0 + s + 1, c):
        d.line([(gx, y0), (gx, y0 + s)], fill=(156, 163, 175, 120), width=1)
    for gy in range(y0, y0 + s + 1, c):
        d.line([(x0, gy), (x0 + s, gy)], fill=(156, 163, 175, 120), width=1)


def _gobo_big() -> Image.Image:
    fr = Image.new("RGB", (W, H + 300), (232, 234, 238))
    g = Image.new("RGBA", (W, H + 300), (0, 0, 0, 0))
    dg = ImageDraw.Draw(g, "RGBA")
    for gi in range(-2, 10):
        y0 = gi * 140
        dg.polygon([(0, y0), (W, y0 + 230), (W, y0 + 292), (0, y0 + 62)], fill=(30, 35, 44, 24))
    return Image.alpha_composite(fr.convert("RGBA"), g.filter(ImageFilter.GaussianBlur(14))).convert("RGB")


def _tri(x: float) -> float:
    return abs((x % 2.0) - 1.0)


def _gobo_stage() -> Image.Image:
    fr = Image.new("RGB", (W, H), (232, 234, 238))
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dg = ImageDraw.Draw(g, "RGBA")
    for gi in range(-2, 7):
        y0 = gi * 140
        dg.polygon([(0, y0), (W, y0 + 230), (W, y0 + 292), (0, y0 + 62)], fill=(30, 35, 44, 24))
    return Image.alpha_composite(fr.convert("RGBA"), g.filter(ImageFilter.GaussianBlur(14))).convert("RGB")


def _cream_grid() -> Image.Image:
    fr = Image.new("RGB", (W, H), (245, 243, 238))
    d = ImageDraw.Draw(fr, "RGBA")
    for gx in range(0, W, 48):
        d.line([(gx, 0), (gx, H)], fill=(24, 24, 27, 16), width=1)
    for gy in range(0, H, 48):
        d.line([(0, gy), (W, gy)], fill=(24, 24, 27, 16), width=1)
    pts = []
    for i in range(60):
        tb = i / 59.0
        px = (1 - tb) ** 2 * (W * 0.05) + 2 * (1 - tb) * tb * (W * 0.55) + tb ** 2 * (W * 0.98)
        py = (1 - tb) ** 2 * (H + 30) + 2 * (1 - tb) * tb * (H * 0.10) + tb ** 2 * (H * 0.62)
        pts.append((int(px), int(py)))
    d.line(pts, fill=(185, 188, 194, 170), width=34)
    for bi in range(18):
        bw = 3 if bi % 3 == 0 else 1
        d.rectangle((60 + bi * 5, 46, 60 + bi * 5 + bw, 86), fill=(24, 24, 27, 220))
    return fr


def _emerald_mat() -> Image.Image:
    fr = Image.new("RGB", (W, H), (30, 91, 69))
    d = ImageDraw.Draw(fr, "RGBA")
    for gx in range(0, W, 34):
        d.line([(gx, 0), (gx, H)], fill=(210, 245, 228, 52 if (gx // 34) % 5 else 95), width=1)
    for gy in range(0, H, 34):
        d.line([(0, gy), (W, gy)], fill=(210, 245, 228, 52 if (gy // 34) % 5 else 95), width=1)
    d.line([(0, int(H * 0.88)), (W, int(H * 0.16))], fill=(210, 245, 228, 80), width=2)
    return fr


def _museum_wall() -> Image.Image:
    a = np.zeros((H, W, 3), np.float32)
    yy = np.linspace(0, 1, H)[:, None]
    base = np.array([34, 24, 17], np.float32)
    a[:] = base * (0.75 + 0.25 * (1 - yy))[..., None]
    fr = Image.fromarray(a.astype(np.uint8))
    d = ImageDraw.Draw(fr, "RGBA")
    d.rectangle((0, int(H * 0.66), W, H), fill=(52, 34, 22, 255))
    d.line([(0, int(H * 0.66)), (W, int(H * 0.66))], fill=(120, 84, 48, 255), width=4)
    for i in range(4):
        x0 = int(W * (0.04 + i * 0.245))
        d.rectangle((x0, int(H * 0.70), x0 + int(W * 0.21), int(H * 0.95)), outline=(96, 66, 40, 200), width=3)
    cone = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(cone, "RGBA").polygon([(W // 2 - 40, 58), (W // 2 + 40, 58), (W // 2 + 360, int(H * 0.86)), (W // 2 - 360, int(H * 0.86))], fill=(232, 168, 86, 80))
    fr = Image.alpha_composite(fr.convert("RGBA"), cone.filter(ImageFilter.GaussianBlur(26))).convert("RGB")
    d = ImageDraw.Draw(fr, "RGBA")
    d.rounded_rectangle((W // 2 - 52, 46, W // 2 + 52, 64), radius=5, fill=(245, 208, 125, 255))
    d.line([(W // 2, 0), (W // 2, 46)], fill=(180, 140, 70, 255), width=4)
    return fr


def _beam_layer() -> Image.Image:
    beam = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(beam, "RGBA").polygon([(0, 0), (int(W * 0.40), 0), (W, int(H * 0.78)), (W, H), (int(W * 0.60), H)], fill=(245, 158, 11, 52))
    return beam.filter(ImageFilter.GaussianBlur(28))


def _ripple(canvas, x, y, t, t0):
    if t < t0 or t > t0 + 0.5:
        return
    k = (t - t0) / 0.5
    r = int(10 + 38 * k)
    ImageDraw.Draw(canvas, "RGBA").ellipse((x - r, y - r, x + r, y + r), outline=(255, 255, 255, int(220 * (1 - k))), width=3)


def _cursor(canvas, x, y):
    d = ImageDraw.Draw(canvas, "RGBA")
    d.polygon([(x, y), (x + 24, y + 18), (x + 13, y + 21), (x + 18, y + 36), (x + 8, y + 39), (x + 2, y + 24)], fill=(255, 255, 255, 255), outline=(15, 23, 42, 255))


# ============================================================================
# 8 REAL-EDIT STYLE RENDERERS  —  ctx: dict(f=main frame, x=extra frames, t=τ global, tl=local, u, b=beat, m=matte)
# ============================================================================

# --- PRO overrides (mve_pro.py): kinetic supersampled text, filmic grade, stable matte, shared POPS log
grade = pro.grade
PersonMatte = pro.PersonMatte
text = pro.text
pop = pro.pop
vignette = pro.vignette
POPS = pro.POPS

YEL, CRM, RED, GOLD, CREAM = (250, 204, 21), (239, 35, 60), (255, 30, 39), (255, 214, 10), (251, 248, 243)


def r_pin01(c):
    t, b, f = c["t"], c["b"], c["f"]
    if b == 1:  # CAD blueprint -> golden-hour reality vertical wipe on real moving B02
        cad = fas.generate_cad_blueprint_plate(f)
        gold = grade(f, mul=(1.10, 0.98, 0.80), contrast=1.10, sat=1.05)
        wx = int(W * se.ease_io(se._clamp((c["tl"] - 0.25) / 2.7)))
        fr = cad.copy()
        if wx > 2:
            fr.paste(gold.crop((0, 0, wx, H)), (0, 0))
        ImageDraw.Draw(fr, "RGBA").line([(wx, 0), (wx, H)], fill=(*YEL, 240), width=4)
        text(fr, W / 2, H * 0.47, "LIMA LANGKAH", "Montserrat-ExtraBold", 58, YEL, t, 1.92, glow=YEL)
        text(fr, W / 2, H * 0.565, "membaca tren kinerja", "Montserrat-Medium", 26, (255, 255, 255), t, 2.88)
        return fr
    if b == 2:  # warm tungsten live TH02 + yellow sans + white script
        fr = grade(f, mul=(1.08, 0.99, 0.86), contrast=1.08, sat=0.96)
        fr.paste(static_layer("bulb", _bulb_layer), (0, 0), static_layer("bulb", _bulb_layer))
        sc = static_layer("scrim01", lambda: _left_scrim(165, 0.45))
        fr.paste(sc, (0, 0), sc)
        text(fr, W * 0.205, H * 0.42, "menemukan", "Montserrat-Medium", 28, (244, 244, 240), t, 4.85)
        text(fr, W * 0.205, H * 0.52, "GARIS DASAR", "Montserrat-ExtraBold", 60, YEL, t, 5.59, glow=YEL)
        text(fr, W * 0.215, H * 0.635, "Siap Dipakai", "Allura-Regular", 66, (255, 255, 255), t, 6.88, track=0.01)
        return fr
    fr = Image.new("RGB", (W, H), (15, 17, 14))  # dark stage, live top PiP, rising staircase
    paste_round(fr, grade(f, mul=(1.06, 0.99, 0.88), contrast=1.06), (W // 2 - 245, 30), (490, 276), 22, border=3, border_rgb=YEL)
    d = ImageDraw.Draw(fr, "RGBA")
    for si in range(9):
        ts = 7.70 + si * 0.22
        if t < ts:
            continue
        k = si / 8.0
        sc_, al = pop(t, ts, 0.25)
        x = int(W * 0.40 + math.sin(k * 2.3) * 110)
        y = int(H * 0.80 - k * H * 0.30)
        sw = int((128 - k * 50) * max(0.3, sc_))
        lum = int(170 + 80 * (1 - k))
        d.rounded_rectangle((x - sw // 2, y, x + sw // 2, y + 11), radius=3, fill=(lum, lum, lum + 6, int(235 * al)))
    tx0, ty0 = int(W * 0.13), int(H * 0.56)
    d.rectangle((tx0, ty0 + 44, tx0 + 70, int(H * 0.86)), fill=(195, 200, 206, 235))
    d.polygon([(tx0, ty0 + 44), (tx0 + 35, ty0 - 18), (tx0 + 70, ty0 + 44)], fill=(226, 232, 240, 245))
    d.ellipse((tx0 + 17, ty0 + 64, tx0 + 53, ty0 + 100), fill=(15, 17, 14, 255), outline=(*YEL, 245), width=2)
    text(fr, W * 0.74, H * 0.60, "kamu kerjakan", "Montserrat-Medium", 28, (244, 244, 240), t, 8.33)
    text(fr, W * 0.74, H * 0.70, "MANDIRI", "Montserrat-ExtraBold", 62, YEL, t, 9.85, glow=YEL)
    text(fr, W * 0.40, H * 0.86, "5 langkah", "Allura-Regular", 40, (255, 255, 255), t, 7.70, track=0.01)
    return fr


def r_pin02(c):
    t, b, f = c["t"], c["b"], c["f"]
    if b == 1:  # amber halftone dot-matrix B19 + sunbeam + editorial hairline
        ht = fas.generate_halftone_dot_plate(f, bg_rgb=(26, 20, 16), dot_rgb=(232, 170, 96))
        fr = Image.alpha_composite(ht.convert("RGBA"), static_layer("beam", _beam_layer)).convert("RGB")
        d = ImageDraw.Draw(fr, "RGBA")
        ln = int(300 * se.ease_io(se._clamp(c["tl"] / 0.8)))
        d.line([(int(W * 0.5) - ln, int(H * 0.22)), (int(W * 0.5) + ln, int(H * 0.22))], fill=(*CREAM, 220), width=2)
        text(fr, W / 2, H * 0.29, "lihat kinerja dari", "Montserrat-Medium", 24, CREAM, t, 0.60)
        text(fr, W / 2, H * 0.39, "TIGA SISI", "Cheltenham-Bold", 62, (245, 158, 11), t, 1.34, glow=(245, 158, 11))
        text(fr, W / 2, H * 0.49, "& Bukti", "Cheltenham-BoldItalic", 50, CREAM, t, 3.68)
        text(fr, W / 2, H * 0.585, "GARIS DASAR", "Cheltenham-Bold", 40, (224, 122, 34), t, 5.39)
        return fr
    if b == 2:  # warm amber-espresso moving stock + Cheltenham italic metric
        fr = vignette(grade(f, mul=(1.12, 0.94, 0.72), contrast=1.10, sat=0.92), 0.7)
        d = ImageDraw.Draw(fr, "RGBA")
        d.line([(int(W * 0.34), int(H * 0.33)), (int(W * 0.66), int(H * 0.33))], fill=(*CREAM, 200), width=2)
        text(fr, W / 2, H * 0.40, "hasil ini menjadi", "Montserrat-Medium", 26, CREAM, t, 7.19)
        text(fr, W / 2, H * 0.52, "Pijakan Perbaikan", "Cheltenham-BoldItalic", 66, (245, 158, 11), t, 7.67, glow=(245, 158, 11))
        return fr
    bg = grade(f.filter(ImageFilter.GaussianBlur(16)), mul=(0.62, 0.48, 0.34), contrast=1.0)
    fr = bg.copy()  # crisp white gallery Polaroid matte around live TH10
    sc_, _ = pop(t, 11.30, 0.42)
    mark_pop(t, 11.30)
    card = Image.new("RGBA", (470, 430), (0, 0, 0, 0))
    dc = ImageDraw.Draw(card, "RGBA")
    dc.rounded_rectangle((0, 0, 469, 429), radius=8, fill=(*CREAM, 255))
    card.paste(crop_zoom(grade(f, mul=(1.06, 0.98, 0.88), contrast=1.05), 1.25, 0.5, 0.36).resize((420, 300), Image.Resampling.LANCZOS), (25, 25))
    if t >= 11.46:
        f2 = font("Cheltenham-BoldItalic", 40)
        se._draw_spaced(dc, 235, 375, "Sampai Jumpa!", f2, (59, 38, 24, int(255 * pop(t, 11.46)[1])), track=0.03, align="m")
        POPS.add(11.46)
    card = card.rotate(-2.0, resample=Image.Resampling.BICUBIC, expand=True)
    if sc_ > 0.02:
        cw, ch = int(card.width * sc_), int(card.height * sc_)
        cs = card.resize((max(4, cw), max(4, ch)), Image.Resampling.BICUBIC)
        sh = Image.new("RGBA", cs.size, (0, 0, 0, 0))
        sh.paste((10, 6, 2, 110), (0, 0), cs.split()[3])
        sh = sh.filter(ImageFilter.GaussianBlur(8))
        x0, y0 = W // 2 - cw // 2, int(H * 0.40) - ch // 2
        fr.paste(sh, (x0 + 6, y0 + 12), sh)
        fr.paste(cs, (x0, y0), cs)
    return fr


def r_pin03(c):
    t, b, f = c["t"], c["b"], c["f"]
    if b == 1:  # walnut museum wall + brass sconce spotlight + tilted gold frame (live TH07)
        fr = static_layer("museum", _museum_wall).copy()
        sc_, _ = pop(t, 0.55, 0.42)
        mark_pop(t, 0.55)
        if sc_ > 0.02:
            inner = grade(f, mul=(1.08, 0.98, 0.84), contrast=1.10)
            art = Image.new("RGBA", (480, 340), (0, 0, 0, 0))
            da = ImageDraw.Draw(art, "RGBA")
            da.rectangle((0, 0, 479, 339), fill=(184, 134, 58, 255), outline=(245, 208, 125, 255), width=4)
            da.rectangle((14, 14, 465, 325), fill=(110, 76, 32, 255))
            art.paste(crop_zoom(inner, 1.15, 0.5, 0.38).resize((432, 292), Image.Resampling.LANCZOS), (24, 24))
            art = art.rotate(2.0, resample=Image.Resampling.BICUBIC, expand=True)
            aw, ah = int(art.width * sc_), int(art.height * sc_)
            art = art.resize((max(4, aw), max(4, ah)), Image.Resampling.BICUBIC)
            pro.soft_shadow(fr, (W // 2 - aw // 2, int(H * 0.39) - ah // 2, W // 2 + aw // 2, int(H * 0.39) + ah // 2), radius=4, blur=18, offset=(0, 20), alpha=150)
            fr.paste(art, (W // 2 - aw // 2, int(H * 0.39) - ah // 2), art)
        text(fr, W * 0.14, H * 0.20, "Langkah 4", "Cheltenham-BoldItalic", 34, (245, 208, 125), t, 0.57)
        text(fr, W / 2, H * 0.755, "EMPAT SARINGAN", "Caprasimo", 50, (245, 242, 235), t, 2.52, shadow=True)
        return fr
    if b == 2:  # chiaroscuro walnut-gold MCU of live TH07 (static crop, 1.000x)
        fr = vignette(grade(crop_zoom(f, 1.16, 0.52, 0.40), mul=(1.06, 0.92, 0.72), contrast=1.18, sat=0.90), 0.95)
        sc = static_layer("scrim03", lambda: _left_scrim(170, 0.40, (14, 9, 5)))
        fr.paste(sc, (0, 0), sc)
        text(fr, W * 0.15, H * 0.44, "apakah tren memengaruhi", "Montserrat-Bold", 24, (245, 242, 235), t, 4.39)
        text(fr, W * 0.15, H * 0.53, "Ukuran Kinerja", "Cheltenham-BoldItalic", 40, (217, 155, 78), t, 5.08, glow=(217, 155, 78))
        return fr
    fr = static_layer("emerald", _emerald_mat).copy()  # emerald 1cm craft mat + 4 vector-icon evidence cards synced to each question
    # Continuous overhead studio light-gobo sweep across the craft mat so the table never freezes
    gobo_off = int((t * 36) % 140)
    gobo_crop = static_layer("gobo_big", _gobo_big).crop((0, gobo_off, W, gobo_off + H))
    fr = Image.blend(fr, gobo_crop, 0.08)
    gd = ImageDraw.Draw(fr, "RGBA")
    # Travelling measurement crosshair along the 1cm craft grid
    scan_x = int((t * 110) % W)
    gd.line([(scan_x, 0), (scan_x, H)], fill=(210, 245, 228, 38), width=2)
    text(fr, W / 2, H * 0.11, "4 PERTANYAAN SARINGAN", "Caprasimo", 40, (245, 242, 235), t, 5.88, shadow=True)
    kinds = ["bars", "magnify", "database", "target"]
    t_in = [6.15, 8.33, 9.54, 11.76]
    for gi in range(4):                                   # ghost slots: the next one lights up just before its card lands
        if t >= t_in[gi]:
            continue
        gx = int(W * 0.075 + gi * 290)
        k_ = se._clamp((t - (t_in[gi] - 1.3)) / 1.3)
        gd.rounded_rectangle((gx, int(H * 0.50) - 135, gx + 250, int(H * 0.50) + 135), radius=18, fill=(230, 250, 240, int(26 * k_)), outline=(230, 250, 240, int(60 + 150 * k_)), width=2 + int(2 * k_))
    tags = ["Ukuran Fungsi", "Bukti Kredibel", "Data Sendiri", "Dampak Nyata"]
    cw, ch = 250, 270
    for i in range(4):
        sc_, al = pop(t, t_in[i], 0.42)
        if sc_ <= 0.02:
            continue
        mark_pop(t, t_in[i])

        def build(i=i):
            S = 2
            card = Image.new("RGBA", (cw * S, ch * S), (0, 0, 0, 0))
            dc = ImageDraw.Draw(card)
            dc.rounded_rectangle((0, 0, cw * S - 1, ch * S - 1), radius=18 * S, fill=(245, 242, 235, 255))
            dc.ellipse((cw * S // 2 - 78 * S, 26 * S, cw * S // 2 + 78 * S, 26 * S + 156 * S), fill=(222, 236, 228, 255))
            ic = pro.icon(kinds[i], 112 * S)
            card.paste(ic, (cw * S // 2 - 56 * S, 26 * S + 22 * S), ic)
            dc.text((cw * S // 2, 214 * S), f"0{i + 1}", font=font("Montserrat-Bold", 17 * S), fill=(30, 91, 69, 255), anchor="mm")
            se._draw_spaced(dc, cw * S // 2, 242 * S, tags[i], font("Cheltenham-BoldItalic", 24 * S), (34, 24, 16, 255), track=0.03, align="m")
            return card
        card = static_layer(f"card03_{i}", build)
        bw, bh = max(8, int(cw * sc_)), max(8, int(ch * sc_))
        cx = int(W * 0.075 + i * 290) + cw // 2
        cy = int(H * 0.50 + (pro.ease_io(_tri(t / 1.4 + i * 0.35)) - 0.5) * 10)
        small = card.resize((bw, bh), Image.Resampling.LANCZOS)
        if al < 0.999:
            small.putalpha(small.getchannel("A").point(lambda v, a=al: int(v * a)))
        pro.soft_shadow(fr, (cx - bw // 2, cy - bh // 2, cx + bw // 2, cy + bh // 2), radius=18, blur=14, offset=(4, 14), alpha=int(120 * al))
        fr.paste(small, (cx - bw // 2, cy - bh // 2), small)
    return fr


def _swiss_bezier_stage(fr: Image.Image, t: float, dark: bool = False) -> None:
    """Drifting Swiss coordinate grid + progressive Bezier ribbon + travelling crimson tracer dot (whiteboard-animation & gsap-web)."""
    d = ImageDraw.Draw(fr, "RGBA")
    off = int((t * 32) % 48)
    gcol = (248, 250, 252, 26) if dark else (24, 24, 27, 22)
    for gx in range(-48 + off, W, 48):
        d.line([(gx, 0), (gx, H)], fill=gcol, width=1)
    for gy in range(-48 + off, H, 48):
        d.line([(0, gy), (W, gy)], fill=gcol, width=1)
    pts = []
    prog = 0.35 + 0.65 * _tri(t * 0.55)
    n_pts = max(4, int(60 * prog))
    for i in range(n_pts):
        tb = (i / 59.0)
        px = (1 - tb) ** 2 * (W * 0.04) + 2 * (1 - tb) * tb * (W * 0.52) + tb ** 2 * (W * 0.96)
        py = (1 - tb) ** 2 * (H * 0.88) + 2 * (1 - tb) * tb * (H * (0.14 if not dark else 0.22)) + tb ** 2 * (H * 0.68)
        pts.append((int(px), int(py)))
    if len(pts) > 1:
        rcol = (239, 35, 60, 110) if dark else (180, 184, 192, 185)
        d.line(pts, fill=rcol, width=28 if not dark else 16)
        tx, ty = pts[-1]
        d.ellipse((tx - 11, ty - 11, tx + 11, ty + 11), fill=(*CRM, 255), outline=(255, 255, 255, 240), width=3)


def r_pin04(c):
    t, b, f, tl = c["t"], c["b"], c["f"], c["tl"]
    if b in (2, 4) and tl < 2 / FPS:  # 2-frame strobe flash on the invert cut
        return Image.new("RGB", (W, H), (245, 243, 238))
    if b == 1:
        fr = Image.new("RGB", (W, H), (245, 243, 238))
        _swiss_bezier_stage(fr, t, dark=False)
        paste_round(fr, grade(f, contrast=1.05, sat=0.95), (int(W * 0.52), int(H * 0.14)), (500, 500), 18, border=4, border_rgb=(24, 24, 27))
        text(fr, W * 0.27, H * 0.42, "pegang", "Montserrat-Medium", 38, (24, 24, 27), t, 0.62)
        text(fr, W * 0.27, H * 0.54, "kebiasaan", "Montserrat-ExtraBold", 66, CRM, t, 0.90)
        text(fr, W * 0.27, H * 0.65, "ini.", "Satisfy-Regular", 44, (24, 24, 27), t, 1.82, track=0.01)
        return fr
    if b == 2:
        mono_bg = grade(f, sat=0.0, contrast=1.20, mul=(0.22, 0.22, 0.25)).filter(ImageFilter.GaussianBlur(10))
        fr = Image.blend(Image.new("RGB", (W, H), (5, 5, 7)), mono_bg, 0.38)
        _swiss_bezier_stage(fr, t, dark=True)
        mono = grade(f, sat=0.0, contrast=1.28, mul=(0.86, 0.86, 0.86))
        paste_round(fr, mono, (int(W * 0.06), int(H * 0.14)), (470, 500), 16, border=2, border_rgb=(239, 35, 60), shadow=False)
        text(fr, W * 0.70, H * 0.42, "lihat kinerja dari", "Montserrat-Medium", 34, (248, 250, 252), t, 3.62)
        text(fr, W * 0.70, H * 0.56, "tiga sisi", "Montserrat-ExtraBold", 84, CRM, t, 4.77, glow=CRM)
        return fr
    if b == 3:
        fr = Image.new("RGB", (W, H), (245, 243, 238))
        _swiss_bezier_stage(fr, t, dark=False)
        sc_, al = pop(t, 5.80, 0.40)
        mark_pop(t, 5.80)
        d = ImageDraw.Draw(fr, "RGBA")
        cw, ch = int(400 * max(0.05, sc_)), int(280 * max(0.05, sc_))
        dy_float = int((pro.ease_io(_tri(t / 1.2)) - 0.5) * 12)
        nx, ny = int(W * 0.31) - cw // 2, int(H * 0.47) - ch // 2 + dy_float
        d.rounded_rectangle((nx + 10, ny + 14, nx + cw + 10, ny + ch + 14), radius=6, fill=(24, 24, 27, 50))
        d.rounded_rectangle((nx, ny, nx + cw, ny + ch), radius=6, fill=(142, 145, 150, int(250 * al)))
        d.ellipse((int(W * 0.31) - 16, ny - 12, int(W * 0.31) + 16, ny + 20), fill=(205, 24, 42, 255))
        d.ellipse((int(W * 0.31) - 8, ny - 7, int(W * 0.31) + 2, ny + 3), fill=(254, 202, 202, 210))
        text(fr, W * 0.31, H * 0.43 + dy_float * 0.5, "Saring", "Montserrat-ExtraBold", 60, (255, 255, 255), t, 6.02)
        text(fr, W * 0.31, H * 0.56 + dy_float * 0.5, "dengan bukti", "Satisfy-Regular", 44, (255, 255, 255), t, 6.89, track=0.01)
        sc2, _ = pop(t, 5.85, 0.40)
        mark_pop(t, 5.85)
        if sc2 > 0.02:
            paste_round(fr, grade(c["x"]["ins"], contrast=1.08), (int(W * 0.56), int(H * 0.24)), (460, 290), 14, border=4, border_rgb=(24, 24, 27), scale=sc2)
        return fr
    # Beat 4: Obsidian invert with live monochrome B-Roll backdrop + drifting Swiss grid & telemetry arc
    b4_raw = c["x"].get("b4")
    if b4_raw is not None:
        bg_mono = grade(b4_raw, sat=0.0, contrast=1.25, mul=(0.32, 0.32, 0.36)).filter(ImageFilter.GaussianBlur(4))
        fr = Image.blend(Image.new("RGB", (W, H), (5, 5, 7)), bg_mono, 0.42)
    else:
        fr = Image.new("RGB", (W, H), (5, 5, 7))
    _swiss_bezier_stage(fr, t, dark=True)
    k_ = se._clamp((t - 8.20) / 1.4)
    if k_ > 0:
        def _glow():
            lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            ImageDraw.Draw(lay).ellipse((W // 2 - 420, int(H * 0.58) - 150, W // 2 + 420, int(H * 0.58) + 150), fill=(239, 35, 60, 120))
            return lay.filter(ImageFilter.GaussianBlur(70))
        gl = static_layer("glow04", _glow).copy()
        gl.putalpha(gl.getchannel("A").point(lambda v, k=k_: int(v * k)))
        fr.paste(gl, (0, 0), gl)
    if t >= 9.95:
        ln = int(300 * pro.expo_out((t - 9.95) / 0.55))
        ImageDraw.Draw(fr, "RGBA").rounded_rectangle((W // 2 - ln, int(H * 0.58) + 58, W // 2 + ln, int(H * 0.58) + 62), radius=2, fill=(*CRM, 255))
    text(fr, W / 2, H * 0.36, "perlakukan angka global", "Montserrat-Medium", 38, (248, 250, 252), t, 8.36)
    text(fr, W / 2, H * 0.46, "sebagai", "Satisfy-Regular", 40, (200, 200, 205), t, 9.19, track=0.01)
    text(fr, W / 2, H * 0.58, "pertanyaan awal", "Montserrat-ExtraBold", 76, CRM, t, 9.75, glow=CRM)
    return fr


def r_pin05(c):
    t, b, f = c["t"], c["b"], c["f"]
    if b == 1:  # GrabCut rotoscope: giant Kanit words flank & tuck BEHIND the presenter (DoF + light-wrap)
        g = grade(f, mul=(1.04, 1.00, 0.94), contrast=1.06)

        def back(lay):
            d = ImageDraw.Draw(lay, "RGBA")
            d.polygon([(int(W * 0.76), int(H * 0.50)), (int(W * 0.93), int(H * 0.53)), (int(W * 0.95), int(H * 0.76)), (int(W * 0.79), int(H * 0.80)), (int(W * 0.75), int(H * 0.64))], fill=(219, 190, 168, 205))
            d.ellipse((int(W * 0.845), int(H * 0.60), int(W * 0.865), int(H * 0.635)), fill=(239, 68, 68, 255))
            text(lay, W * 0.462, H * 0.30, "GARIS", "Kanit-Bold", 138, (17, 22, 34), t, 1.62, align="r", track=0.03)
            text(lay, W * 0.538, H * 0.30, "DASAR", "Kanit-Bold", 138, (17, 22, 34), t, 1.97, align="l", track=0.03)
        fr = pro.behind_head(g, back, c["m"](f))
        dd = ImageDraw.Draw(fr, "RGBA")
        if t >= 2.53:
            k = se._clamp((t - 2.53) / 0.9)
            pts = [(int(W * 0.855 + math.cos(a_) * 92), int(H * 0.62 + math.sin(a_) * 74)) for a_ in np.linspace(-1.2, -1.2 + 2 * math.pi * 1.08 * k, max(2, int(60 * k)))]
            if len(pts) > 1:
                dd.line(pts, fill=(255, 255, 255, 240), width=4)
            text(fr, W * 0.855, H * 0.44, "pembanding", "Caveat-Bold", 46, (255, 255, 255), t, 2.53, shadow=True)
        return fr
    if b == 2:  # moody dark macro cutaway + white / red trigger
        fr = vignette(grade(f, mul=(0.70, 0.72, 0.80), contrast=1.22, sat=0.85), 0.8)
        text(fr, W / 2, H * 0.36, "kepuasan", "Montserrat-ExtraBold", 50, (255, 255, 255), t, 5.21, shadow=True)
        text(fr, W / 2, H * 0.51, "70 / 100", "Kanit-Bold", 116, (239, 68, 68), t, 5.90, glow=(239, 68, 68))
        return fr
    fr = grade(f, mul=(1.04, 1.00, 0.94), contrast=1.06)  # live TH08 + cream-keylined paper-cutout HQ pop-up
    sc_, _ = pop(t, 6.70, 0.42)
    mark_pop(t, 6.70)
    if sc_ > 0.02:
        bw, bh = int(330 * sc_), int(250 * sc_)
        cx, by = int(W * 0.20), int(H * 0.79)
        x0, y0 = cx - bw // 2, by - bh
        d = ImageDraw.Draw(fr, "RGBA")
        d.rectangle((x0 - 7, y0 - 7, x0 + bw + 7, by + 7), fill=(250, 248, 244, 255))
        d.rectangle((x0, y0, x0 + bw, by), fill=(30, 41, 59, 255))
        for ix in range(5):
            for iy in range(4):
                wx, wy = x0 + int((22 + ix * 60) * sc_), y0 + int((70 + iy * 42) * sc_)
                d.rectangle((wx, wy, wx + int(36 * sc_), wy + int(24 * sc_)), fill=(250, 204, 21, 225))
        d.rectangle((x0, y0, x0 + bw, y0 + int(52 * sc_)), fill=(37, 99, 235, 255))
    text(fr, W * 0.20, H * 0.79 - 250 + 26, "TARGET 80", "Kanit-Bold", 34, (255, 255, 255), t, 7.79)
    return fr


def r_pin06(c):
    t, b, f = c["t"], c["b"], c["f"]
    if b == 1:  # obsidian noir live TH06 in white [ ] viewfinder + 3-font collision
        fr = vignette(grade(f, mul=(0.62, 0.60, 0.64), contrast=1.26, sat=0.55), 0.85)
        _brackets(fr)
        text(fr, W * 0.23, H * 0.36, "88%", "Montserrat-ExtraBold", 104, (255, 255, 255), t, 0.63, shadow=True)
        text(fr, W * 0.23, H * 0.50, "RESPONDEN", "YanoneKaffeesatz-Bold", 60, (255, 255, 255), t, 1.88, track=0.07)
        text(fr, W * 0.23, H * 0.63, "memakai AI", "Satisfy-Regular", 64, RED, t, 2.66, glow=RED, track=0.01)
        return fr
    if b == 2:  # gold-noir steady MCU (static crop) + metallic gold keyword
        fr = vignette(grade(crop_zoom(f, 1.12, 0.60, 0.40), mul=(1.0, 0.86, 0.62), contrast=1.22, sat=0.70), 0.9)
        text(fr, W * 0.24, H * 0.42, "tetapi hanya", "Montserrat-Bold", 36, (255, 255, 255), t, 3.71, shadow=True)
        text(fr, W * 0.24, H * 0.58, "39%", "Montserrat-ExtraBold", 128, GOLD, t, 4.96, glow=GOLD)
        return fr
    fr = Image.blend(grade(f, sat=0.35, contrast=1.15), Image.new("RGB", (W, H), (7, 8, 11)), 0.60)  # real B07 chart footage, noir
    if "aura06b" not in _STATIC:
        a_ = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(a_, "RGBA").ellipse((W // 2 - 190, int(H * 0.10), W // 2 + 190, int(H * 0.62)), fill=(212, 175, 55, 70))
        _STATIC["aura06b"] = a_.filter(ImageFilter.GaussianBlur(34))
    fr.paste(_STATIC["aura06b"], (0, 0), _STATIC["aura06b"])
    shine = se._clamp((t - 7.15) / 1.5)
    for i, (dx, dy, wb) in enumerate(((-80, 56, 140), (80, 56, 140), (0, 0, 140))):
        sc_, al = pop(t, 6.40 + i * 0.14, 0.38)
        mark_pop(t, 6.40 + i * 0.14)
        if al > 0:
            pro.gold_bar(fr, W // 2 + dx, int(H * 0.36) + dy, wb, 46, sc_, shine=shine if shine > 0 else 0.0, alpha=al)
    text(fr, W / 2, H * 0.66, "dampak pada", "YanoneKaffeesatz-Bold", 48, (255, 255, 255), t, 7.04, track=0.06)
    if text(fr, W / 2, H * 0.745, "laba operasional", "Montserrat-ExtraBold", 40, (255, 255, 255), t, 7.97):
        tw = se._spaced_width(font("Montserrat-ExtraBold", 40), "laba operasional", 0.04)
        text(fr, W / 2 - tw / 2 - 26, H * 0.745, "[", "Montserrat-ExtraBold", 44, RED, t, 7.97)
        text(fr, W / 2 + tw / 2 + 26, H * 0.745, "]", "Montserrat-ExtraBold", 44, RED, t, 7.97)
    return fr


def r_pin07(c):
    t, b, f, tl = c["t"], c["b"], c["f"], c["tl"]
    if b == 1:  # cobalt skyline live TH03 + giant translucent Yanone BEHIND head (stable matte, DoF, light-wrap)
        g = grade(f, mul=(0.92, 0.99, 1.10), contrast=1.10, sat=1.02)

        def back(lay):
            text(lay, W / 2, H * 0.25, "OPERASIONAL", "YanoneKaffeesatz-Bold", 215, (30, 64, 175), t, 0.28, track=0.045)
            lay.putalpha(lay.getchannel("A").point(lambda v: int(v * 0.90)))
        fr = pro.behind_head(g, back, c["m"](f))
        sc = static_layer("scrim07", lambda: _left_scrim(140, 0.36, (6, 14, 40)))
        fr.paste(sc, (0, 0), sc)
        text(fr, W * 0.17, H * 0.56, "waktu aktivasi", "Allura-Regular", 60, (255, 255, 255), t, 2.02, track=0.01)
        return fr
    if b == 2:  # 16:9 split: cyan moving B02 + left vertical live speaker PiP sliding in
        fr = grade(c["x"]["b02"], mul=(0.78, 0.98, 1.10), contrast=1.10, sat=0.95)
        fr = Image.blend(fr, Image.new("RGB", (W, H), (6, 40, 80)), 0.22)
        slide = se.ease_io(se._clamp(tl / 0.35))
        px = int(-360 + (60 + 360) * slide)
        pip = crop_zoom(grade(f, mul=(0.92, 0.99, 1.10), contrast=1.08), 1.0).crop((int(W * 0.34), 0, int(W * 0.70), H))
        paste_round(fr, pip, (px, 120), (310, 470), 22, border=5, border_rgb=(37, 99, 235))
        text(fr, W * 0.66, H * 0.36, "sejajar dengan", "Allura-Regular", 52, (255, 255, 255), t, 4.20, track=0.01)
        text(fr, W * 0.66, H * 0.50, "PROSES INTERNAL", "YanoneKaffeesatz-Bold", 84, (255, 255, 255), t, 4.35, glow=(37, 99, 235), track=0.05)
        return fr
    fr = Image.blend(grade(f, mul=(0.86, 0.95, 1.14), contrast=1.08), Image.new("RGB", (W, H), (8, 16, 46)), 0.26)  # cobalt B05 + PROGRESS card + cursor
    sc_, al = pop(t, 7.05, 0.40)
    mark_pop(t, 7.05)
    gx0, gy0, cw, ch = int(W * 0.56), int(H * 0.16), 440, 270
    if al > 0:
        d = ImageDraw.Draw(fr, "RGBA")
        bw, bh = int(cw * sc_), int(ch * sc_)
        cx, cy = gx0 + cw // 2, gy0 + ch // 2
        d.rounded_rectangle((cx - bw // 2, cy - bh // 2, cx + bw // 2, cy + bh // 2), radius=18, fill=(22, 46, 118, int(235 * al)))
    text(fr, gx0 + cw / 2, gy0 + 34, "SISI KARYAWAN", "YanoneKaffeesatz-Bold", 40, (255, 255, 255), t, 7.10, track=0.06)
    text(fr, gx0 + cw / 2, gy0 + 72, "jam pelatihan", "Allura-Regular", 34, (147, 197, 253), t, 8.19, track=0.01)
    if t >= 8.40:
        k = se._clamp((t - 8.40) / 3.1)
        pts = [(gx0 + 40, gy0 + 236), (gx0 + 140, gy0 + 196), (gx0 + 240, gy0 + 210), (gx0 + 400, gy0 + 120)]
        seg = []
        tot = len(pts) - 1
        for i in range(tot):
            if k * tot >= i:
                lk = min(1.0, k * tot - i)
                seg.append(pts[i])
                seg.append((int(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * lk), int(pts[i][1] + (pts[i + 1][1] - pts[i][1]) * lk)))
        if len(seg) > 1:
            ImageDraw.Draw(fr, "RGBA").line(seg, fill=(6, 182, 212, 255), width=7)
    if t >= 9.6:
        k = se.ease_io(se._clamp((t - 9.6) / 2.0))
        cx_, cy_ = int(gx0 + 140 + (260 - 140) * k + 120 * (1 - k)), int(gy0 + 380 - (380 - 126) * k)
        _ripple(fr, gx0 + 400, gy0 + 120, t, 11.71)
        _cursor(fr, cx_ if t < 11.6 else gx0 + 400, cy_ if t < 11.6 else gy0 + 120)
    if text(fr, gx0 + cw / 2, gy0 + ch + 44, "PERTUMBUHAN", "YanoneKaffeesatz-Bold", 44, (255, 255, 255), t, 11.71, track=0.07):
        pass
    return fr


def r_pin08(c):
    t, b, f = c["t"], c["b"], c["f"]
    if b in (1, 2):
        off = int((t * 18) % 140)                               # window-blind shadows drift slowly (linear)
        fr = static_layer("gobo_big", _gobo_big).crop((0, off, W, off + H)).copy()
        _graph_box(fr, W // 2, H // 2 + 10, 330)
        if b == 1:
            text(fr, W / 2, H * 0.135, "keterampilan berubah", "Subjectivity-Bold", 36, (58, 62, 70), t, 1.86)
            badges = [(-108, 0.88, (24, 24, 28), "39%", "Subjectivity-Bold"), (0, 1.86, (124, 130, 138), "SKILL", "Montserrat-ExtraBold"), (108, 3.81, (44, 48, 54), "UBAH", "Montserrat-ExtraBold")]
            for ox, t0, bg, s, fk in badges:
                sc_, al = pop(t, t0, 0.38)
                mark_pop(t, t0)
                if al <= 0:
                    continue
                bs = int(104 * sc_)
                cx, cy = W // 2 + ox, H // 2 + 10 + int((pro.ease_io(_tri(t / 1.7 + ox * 0.004)) - 0.5) * 12)   # idle float
                d = ImageDraw.Draw(fr, "RGBA")
                d.rounded_rectangle((cx - bs // 2 + 5, cy - bs // 2 + 9, cx + bs // 2 + 5, cy + bs // 2 + 9), radius=22, fill=(15, 23, 42, 70))
                d.rounded_rectangle((cx - bs // 2, cy - bs // 2, cx + bs // 2, cy + bs // 2), radius=22, fill=(*bg, 255), outline=(255, 255, 255, 220), width=3)
                se._draw_spaced(d, cx, cy, s, font(fk, 28 * sc_), (255, 255, 255, 255), track=0.02, align="m")
            sc2, _ = pop(t, 0.25, 0.4)
            mark_pop(t, 0.25)
            if sc2 > 0.02:
                paste_round(fr, grade(c["x"]["b07"], sat=0.35, contrast=1.08), (int(W * 0.745), int(H * 0.30)), (270, 152), 10, border=6, border_rgb=(255, 255, 255), scale=sc2)
            return fr
        text(fr, W / 2, H * 0.135, "63% pemberi kerja", "Subjectivity-Bold", 38, (58, 62, 70), t, 4.93)
        sc_, al = pop(t, 4.93, 0.42)
        if al > 0:
            d = ImageDraw.Draw(fr, "RGBA")
            cx, cy, r = W // 2, H // 2 + 22, int(104 * sc_)
            for sg in (-1, 1):
                bx, by = cx + sg * int(r * 0.72), cy - int(r * 0.84)
                d.ellipse((bx - int(32 * sc_), by - int(24 * sc_), bx + int(32 * sc_), by + int(24 * sc_)), fill=(82, 86, 94, 255), outline=(226, 232, 240, 255), width=3)
            d.ellipse((cx - r + 6, cy - r + 10, cx + r + 6, cy + r + 10), fill=(15, 23, 42, 60))
            d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(72, 76, 84, 255), outline=(212, 216, 222, 255), width=5)
            d.ellipse((cx - int(r * 0.84), cy - int(r * 0.84), cx + int(r * 0.84), cy + int(r * 0.84)), fill=(248, 250, 252, 255))
            ang = -math.pi / 2 + (t - 4.93) * 0.9
            d.line([(cx, cy), (cx + int(math.cos(ang) * r * 0.62), cy + int(math.sin(ang) * r * 0.62))], fill=(24, 24, 27, 255), width=4)
            d.line([(cx, cy), (cx + int(r * 0.40), cy - int(r * 0.22))], fill=(24, 24, 27, 255), width=5)
            d.ellipse((cx - 6, cy - 6, cx + 6, cy + 6), fill=(255, 30, 39, 255))
        text(fr, W / 2, H * 0.905, "kesenjangan keterampilan", "Caveat-Bold", 50, RED, t, 7.36)
        sc2, _ = pop(t, 5.75, 0.4)
        mark_pop(t, 5.75)
        if sc2 > 0.02:
            paste_round(fr, c["x"]["b08"], (int(W * 0.035), int(H * 0.32)), (270, 152), 10, border=6, border_rgb=(255, 255, 255), scale=sc2)
        text(fr, W * 0.86, H * 0.45, "hambatan", "Subjectivity-Bold", 34, (58, 62, 70), t, 9.80)
        text(fr, W * 0.86, H * 0.54, "utama", "Caveat-Bold", 46, RED, t, 10.46)
        return fr
    fr = grade(f, mul=(0.86, 0.84, 0.82), contrast=1.16, sat=0.92)  # live TH05 LED studio + white sans + red brush
    sc = static_layer("scrim08", lambda: _left_scrim(175, 0.42, (6, 6, 8)))
    fr.paste(sc, (0, 0), sc)
    text(fr, W * 0.20, H * 0.46, "ubah jadi", "Subjectivity-Bold", 48, (255, 255, 255), t, 12.40)
    text(fr, W * 0.20, H * 0.60, "Pertanyaan.", "Caveat-Bold", 88, RED, t, 12.82, glow=RED)
    return fr


RENDERERS = {
    "pin01_arch_blueprint": r_pin01, "pin02_amber_polaroid": r_pin02, "pin03_museum_spotlight": r_pin03,
    "pin04_swiss_kinetic_invert": r_pin04, "pin05_masked_depth_scribble": r_pin05, "pin06_dark_bracket_neon": r_pin06,
    "pin07_pixallow_widescreen": r_pin07, "pin08_gridbox_cutout": r_pin08,
}


# ============================================================================
# Edit Decision Lists (verified silence-valley VO cuts, 1.000x lip-sync mapping)
# ============================================================================
SYNC = ("sync",)


def FIX(t, crop=None):
    return ("fix", t, crop)


# trans = motivated transition at each beat boundary (cut / whip / zoomthru / dissolve / flash / dip)
# exit  = kinetic text exits 0.24s before each (non-final) beat ends; push = slow push-in on NON-presenter plates only (presenter stays 1.000x)
SPECS: Dict[str, Dict[str, Any]] = {
    "pin01_arch_blueprint": dict(stem=1, a0=6.750, a1=17.415, cap="none", trans=["zoomthru", "whip"], exit=True, whoosh=[], hits=[], beats=[
        dict(t0=0.00, t1=4.02, main=FIX(21.0, STOCK_CROP), push=(1.0, 1.07), code="B02", label="Blueprint → Realita", cam="Vertical CAD wipe + slow push-in"),
        dict(t0=4.02, t1=7.55, main=SYNC, code="TH02", label="Garis Dasar", cam="Locked-off TH02 1.000x"),
        dict(t0=7.55, t1=99, main=SYNC, code="TH02", label="Mandiri · 5 Langkah", cam="Top PiP + staircase build"),
    ]),
    "pin02_amber_polaroid": dict(stem=3, a0=101.915, a1=115.615, cap="capcut", trans=["dissolve", "dissolve"], exit=True, fade_out=True, whoosh=[], hits=[], beats=[
        dict(t0=0.00, t1=6.74, main=FIX(291.45, STOCK_CROP), push=(1.0, 1.06), code="B19", label="Tiga Sisi & Bukti", cam="Halftone plate + slow push-in"),
        dict(t0=6.74, t1=11.27, main=FIX(26.0, STOCK_CROP), push=(1.0, 1.05), code="B02", label="Pijakan Perbaikan", cam="Amber espresso grade + push-in"),
        dict(t0=11.27, t1=99, main=SYNC, code="TH10", label="Sampai Jumpa", cam="Polaroid cut-in (uniform pop)"),
    ]),
    "pin03_museum_spotlight": dict(stem=2, a0=75.690, a1=89.745, cap="capcut", trans=["match", "whip"], exit=True, whoosh=[], hits=[], beats=[
        dict(t0=0.00, t1=4.20, main=SYNC, code="TH07", label="Empat Saringan", cam="Gold frame under sconce"),
        dict(t0=4.20, t1=5.85, main=SYNC, code="TH07", label="Ukuran Kinerja", cam="Static MCU crop 1.16x"),
        dict(t0=5.85, t1=99, main=None, dolly=(1.0, 1.08), code="ICON", label="4 Kartu Bukti", cam="Top-down craft mat, cards synced to each question"),
    ]),
    "pin04_swiss_kinetic_invert": dict(stem=3, a0=55.705, a1=67.025, cap="none", trans=["match", "whip", "match"], exit=True, whoosh=[], hits=[9.75], beats=[
        dict(t0=0.00, t1=2.50, main=SYNC, code="TH09", label="Kebiasaan", cam="Framed TH09 on cream grid"),
        dict(t0=2.50, t1=5.77, main=SYNC, code="TH09", label="Tiga Sisi", cam="Hard-cut black invert"),
        dict(t0=5.77, t1=7.71, main=None, dolly=(1.0, 1.07), extras={"ins": FIX(200.5, STOCK_CROP)}, code="B13", label="Saring Bukti", cam="Pinned note card"),
        dict(t0=7.71, t1=99, main=None, dolly=(1.0, 1.09), extras={"b4": FIX(291.5, STOCK_CROP)}, code="INV", label="Pertanyaan Awal", cam="Hard-cut black invert + sub-hit"),
    ]),
    "pin05_masked_depth_scribble": dict(stem=3, a0=0.000, a1=9.585, pre=0.40, cap="active", trans=["zoomthru", "match"], exit=True, whoosh=[], hits=[], beats=[
        dict(t0=0.00, t1=3.67, main=SYNC, matte=True, code="TH08", label="Garis Dasar", cam="GrabCut depth layer (stable matte)"),
        dict(t0=3.67, t1=6.55, main=FIX(200.2, STOCK_CROP), push=(1.0, 1.08), code="B13", label="Kepuasan 70/100", cam="Macro cutaway + push-in"),
        dict(t0=6.55, t1=99, main=SYNC, code="TH08", label="Target 80", cam="Paper cut-out pop"),
    ]),
    "pin06_dark_bracket_neon": dict(stem=2, a0=44.560, a1=54.570, cap="active", trans=["match", "flash"], exit=True, whoosh=[], hits=[4.96], beats=[
        dict(t0=0.00, t1=3.15, main=SYNC, code="TH06", label="88% Responden", cam="Noir viewfinder [ ]"),
        dict(t0=3.15, t1=6.28, main=SYNC, code="TH06", label="Hanya 39%", cam="Static gold MCU 1.12x + sub-hit"),
        dict(t0=6.28, t1=99, main=FIX(105.0, STOCK_CROP), push=(1.0, 1.07), code="B07", label="Laba Operasional", cam="Noir chart plate + 3D gold ingots"),
    ]),
    "pin07_pixallow_widescreen": dict(stem=1, a0=62.495, a1=75.645, cap="capcut", trans=["match", "whip"], exit=True, whoosh=[4.15], hits=[], beats=[
        dict(t0=0.00, t1=4.15, main=SYNC, matte=True, code="TH03", label="Operasional", cam="Behind-head title (stable matte)"),
        dict(t0=4.15, t1=6.95, main=SYNC, extras={"b02": FIX(28.0, STOCK_CROP)}, code="TH03+B02", label="Proses Internal", cam="Left PiP truck-in"),
        dict(t0=6.95, t1=99, main=FIX(292.0, STOCK_CROP), push=(1.0, 1.06), code="B19", label="Sisi Karyawan", cam="Cursor-driven chart over real boardroom"),
    ]),
    "pin08_gridbox_cutout": dict(stem=2, a0=24.550, a1=39.495, cap="none", trans=["match", "whip"], exit=True, whoosh=[], hits=[], beats=[
        dict(t0=0.00, t1=4.85, main=None, dolly=(1.0, 1.05), extras={"b07": FIX(104.0, STOCK_CROP)}, code="B07", label="39% Skill Berubah", cam="Graph-box badges"),
        dict(t0=4.85, t1=12.38, main=None, dolly=(1.0, 1.06), extras={"b08": FIX(293.5, STOCK_CROP)}, code="B19", label="63% Kesenjangan", cam="Chrome alarm cut-out"),
        dict(t0=12.38, t1=99, main=SYNC, code="TH05", label="Ubah Jadi Pertanyaan", cam="LED studio A-roll"),
    ]),
}


def _src_time(spec, beat, src) -> float:
    if src[0] == "sync":
        return STEMS[spec["stem"]][1] + spec["a0"] + beat["t0"]
    return float(src[1])


def _mix_master(vo: np.ndarray, sfx: np.ndarray, work: Path, music: Optional[np.ndarray] = None, target_sfx_peak: float = -16.5) -> Dict[str, Any]:
    """3-bus mix: VO(+room tone) is king | SFX (EQ carve -2.5 dB @640 Hz, ducked 4-6 dB, calibrated to -18..-15 dBFS) |
    music bed (ducked ~9 dB under VO, swells in pauses). 2-pass loudnorm -14 LUFS / -1 dBTP."""
    vo_w, sfx_w, mus_w, out_w = work / "_vo.wav", work / "_sfx.wav", work / "_mus.wav", work / "Master_Audio_-14LUFS.wav"
    pro.write_wav(vo_w, vo)
    has_mus = music is not None
    if has_mus:
        pro.write_wav(mus_w, music)
    st = "pan=stereo|c0=c0|c1=c0"
    sfx_chain = f"[1:a]{st},equalizer=f=640:t=q:w=1.2:g=-2.5[se];[se][vk1]sidechaincompress=threshold=0.075:ratio=2.3:attack=16:release=185[sd]"
    if has_mus:
        core = (f"[0:a]{st},asplit=3[va][vk1][vk2];{sfx_chain};"
                "[2:a][vk2]sidechaincompress=threshold=0.05:ratio=3:attack=30:release=500[md];"
                "[va][sd][md]amix=inputs=3:normalize=0")
    else:
        core = f"[0:a]{st},asplit=2[va][vk1];{sfx_chain};[va][sd]amix=inputs=2:normalize=0"
    ins = ["-i", str(vo_w), "-i", str(sfx_w)] + (["-i", str(mus_w)] if has_mus else [])

    def measure():
        r = subprocess.run([FFMPEG, "-hide_banner", "-nostats"] + ins + ["-filter_complex", core + ",loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json[o]", "-map", "[o]", "-f", "null", "-"], capture_output=True, text=True)
        js_ = json.loads(r.stderr[r.stderr.rfind("{"): r.stderr.rfind("}") + 1])
        g = -14.0 - float(js_["input_i"])
        r3 = subprocess.run([FFMPEG, "-hide_banner", "-nostats", "-i", str(vo_w), "-i", str(sfx_w), "-filter_complex",
                             f"[0:a]{st},asplit=2[va][vk1];[va]anullsink;{sfx_chain.replace('[sd]', '')},volume={g:.2f}dB,volumedetect[o]", "-map", "[o]", "-f", "null", "-"], capture_output=True, text=True)
        mm = re.search(r"max_volume:\s+(-?[\d.]+) dB", r3.stderr)
        return js_, (float(mm.group(1)) if mm else None)

    has_sfx = float(np.abs(sfx).max()) > 1e-6
    sb._write_wav_mono_48k(sfx_w, sfx.tolist(), sr=SR)
    js, pk = measure()
    if has_sfx and pk is not None and not (-18.0 <= pk <= -15.0):
        sfx = sfx * (10 ** ((target_sfx_peak - pk) / 20.0))
        sb._write_wav_mono_48k(sfx_w, sfx.tolist(), sr=SR)
        js, pk = measure()
    ln2 = (f"loudnorm=I=-14:TP=-1.0:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:"
           f"measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
    subprocess.run([FFMPEG, "-y", "-v", "error"] + ins + ["-filter_complex", core + "," + ln2 + "[o]", "-map", "[o]", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(out_w)], check=True)
    r4 = subprocess.run([FFMPEG, "-hide_banner", "-nostats", "-i", str(out_w), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True)
    mi = re.findall(r"I:\s+(-?[\d.]+) LUFS", r4.stderr)
    mp = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r4.stderr)
    for p_ in (vo_w, sfx_w, mus_w):
        p_.unlink(missing_ok=True)
    return {"master_wav": str(out_w), "integrated_lufs": float(mi[-1]) if mi else None,
            "true_peak_dbtp": float(mp[-1]) if mp else None, "sfx_peak_ducked_dbfs": pk if has_sfx else None}


def render_real_edit(sid: str, out_dir: Path, log: Callable[[str], None] = print, music: bool = True) -> Dict[str, Any]:
    spec = SPECS[sid]
    rnd = RENDERERS[sid]
    POPS.clear()
    pro.POPS.clear()
    pro._TEXT_CACHE.clear()
    _STATIC.clear()
    stem, a0, a1 = spec["stem"], spec["a0"], spec["a1"]
    dur = a1 - a0
    words = load_words(stem)
    caps = caption_chunks(words, a0, a1)
    vo = read_stem(stem, a0, a1)
    edge_in, edge_out = rms_db(vo[: int(0.01 * SR)]), rms_db(vo[-int(0.01 * SR):])
    for side, edb in (("in", edge_in), ("out", edge_out)):
        fl = int((0.025 if edb <= -50 else 0.003) * SR)  # file-boundary onset keeps a 3 ms de-click only
        ramp = (0.5 - 0.5 * np.cos(np.linspace(0, math.pi, fl))).astype(np.float32)
        if side == "in":
            vo[:fl] *= ramp
        else:
            vo[-fl:] *= ramp[::-1]
    pre = float(spec.get("pre", 0.0))
    npre = int(round(pre * FPS))
    if npre:
        vo = np.concatenate([np.zeros(int(npre / FPS * SR), np.float32), vo])
    n_total = int(round(dur * FPS)) + npre

    out_dir.mkdir(parents=True, exist_ok=True)
    snaps = out_dir / "snapshots"
    snaps.mkdir(exist_ok=True)
    silent_mp4 = out_dir / "_video_only.mp4"
    enc = subprocess.Popen([FFMPEG, "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                            "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-tune", "film", str(silent_mp4)], stdin=subprocess.PIPE)
    beats = spec["beats"]
    tlist = list(spec.get("trans") or ["cut"] * (len(beats) - 1))
    prev_last: Optional[Image.Image] = None
    shots = []
    whoosh_times = list(spec.get("whoosh", []))
    gfi = 0
    for bi, bt in enumerate(beats, start=1):
        f0 = 0 if bi == 1 else int(round(bt["t0"] * FPS)) + npre
        f1 = n_total if bi == len(beats) else int(round(bt["t1"] * FPS)) + npre
        n = max(1, f1 - f0)
        kind = tlist[bi - 2] if bi > 1 and bi - 2 < len(tlist) else "cut"
        nT = pro.TRANS_FRAMES.get(kind, 0) if bi > 1 else 0
        if kind == "whip" and bi > 1:
            whoosh_times.append(bt["t0"])
        pro.STATE["exit_on"] = bool(spec.get("exit")) and bi < len(beats)
        pro.STATE["beat_end"] = (f1 - npre) / FPS
        gens = {}
        if bt.get("main"):
            gens["main"] = clip_frames(_src_time(spec, bt, bt["main"]) - (npre / FPS if bi == 1 and bt["main"][0] == "sync" else 0.0), n, bt["main"][2] if bt["main"][0] == "fix" else None)
        for k_, src in (bt.get("extras") or {}).items():
            gens[k_] = clip_frames(_src_time(spec, bt, src), n, src[2] if src[0] == "fix" else None)
        matte = PersonMatte() if bt.get("matte") else None
        last_clean = None
        for k in range(n):
            tau = (f0 + k - npre) / FPS
            u = k / max(1, n - 1)
            frames = {kk: next(g) for kk, g in gens.items()}
            if bt.get("push") and "main" in frames:
                z0, z1 = bt["push"]
                frames["main"] = pro.push_in(frames["main"], z0 + (z1 - z0) * pro.ease_io(u))
            ctx = {"f": frames.get("main"), "x": frames, "t": tau, "tl": k / FPS, "u": u, "b": bi, "m": matte}
            fr = rnd(ctx)
            if bt.get("dolly"):
                c0, c1 = bt["dolly"]
                fr = pro.push_in(fr, c0 + (c1 - c0) * pro.ease_io(u))   # dolly on composited graphics (silent, no SFX)
            fr = pro.finish(fr, sid, gfi)
            gfi += 1
            last_clean = fr
            if nT and prev_last is not None and k < nT:
                fr = pro.transition(prev_last, fr, k, nT, kind)
            if spec.get("fade_out") and bi == len(beats) and k >= n - 9:
                fr = Image.fromarray((np.asarray(fr).astype(np.float32) * (1 - 0.92 * (k - (n - 9) + 1) / 9.0)).astype(np.uint8))
            if spec["cap"] == "capcut":
                cc = next((c for c in caps if c["start"] <= tau < c["end"]), None)
                if cc:
                    fr = sb.burn_capcut_subtitle_on_image(fr, cc["text"], readable_boost=False)
            elif spec["cap"] == "active":
                cc = next((c for c in caps if c["start"] <= tau < c["end"]), None)
                if cc:
                    draw_active_word_caption(fr, cc, tau)
            if k == int(n * 0.62):
                fr.save(snaps / f"b{bi:02d}.jpg", quality=93)
            enc.stdin.write(fr.tobytes())
        for g in gens.values():
            g.close()
        prev_last = last_clean
        vo_words = [w["w"] for w in words if a0 + bt["t0"] - 0.05 <= w["s"] < a0 + min(dur, bt["t1"]) - 0.05]
        shots.append({"code": f"B{bi:02d}", "src_code": bt["code"], "label": bt["label"], "vStart": round(f0 / FPS, 2),
                      "vEnd": round(f1 / FPS, 2), "dur": round((f1 - f0) / FPS, 2), "vo": " ".join(vo_words),
                      "camDesc": bt["cam"], "transition_in": kind if bi > 1 else "—", "source": "sync 1.000x" if bt.get("main") == SYNC else "cutaway"})
        log(f"  [{sid}] beat {bi}/{len(beats)} · {n} frames · {bt['code']} · in:{kind if bi > 1 else '-'}")
    enc.stdin.close()
    enc.wait()
    pro.STATE["exit_on"] = False

    # ---- audio: room tone under VO, SFX family (pop / whoosh / sub-hit), synthesized music bed snapped to the cut grid
    total_dur = len(vo) / SR
    act = np.abs(vo) > 1e-3
    vo_rms = float(np.sqrt(np.mean(vo[act] ** 2))) if act.any() else 0.05
    vo_bus = vo + (pro.room_tone(len(vo)) * vo_rms * 10 ** (-30 / 20)).astype(np.float32)
    sfx = np.zeros_like(vo)
    pop_w = np.array(sb.make_ui_pop_sfx(sr=SR, dur_ms=64.0, gain_db=-13.6), np.float32)
    wh_w = np.array(sb.make_whoosh_sfx(sr=SR, gain_db=-20.0), np.float32)
    hit_w = pro.sfx_hit(SR, gain_peak=float(np.abs(pop_w).max()))
    cues = []
    for tp in sorted(pro.POPS):
        i0 = int((tp + pre) * SR)
        seg = sfx[i0: i0 + len(pop_w)]
        seg += pop_w[: len(seg)]
        cues.append({"t": tp, "kind": "pop"})
    for tw in whoosh_times:
        i0 = int(max(0.0, tw + pre - 0.10) * SR)           # J-cut: sound leads the picture by 0.10 s
        seg = sfx[i0: i0 + len(wh_w)]
        seg += wh_w[: len(seg)]
        cues.append({"t": tw, "kind": "whoosh"})
    for th in spec.get("hits", []):
        i0 = int((th + pre) * SR)
        seg = sfx[i0: i0 + len(hit_w)]
        seg += hit_w[: len(seg)]
        cues.append({"t": th, "kind": "sub-hit"})
    mus, bpm = (None, None)
    if music:
        cut_times = [b_["t0"] + pre for b_ in beats[1:]]
        mus, bpm = pro.synth_music(total_dur, sid, cut_times)
        cur_rms = float(np.sqrt(np.mean(mus ** 2))) + 1e-9
        mus = mus * (vo_rms * 10 ** (-13.0 / 20) / cur_rms)
    audio = _mix_master(vo_bus, sfx, out_dir, music=mus)
    audio["music_bpm"] = bpm
    audio["music"] = "synth-in-house (Rp 0)" if music else "off"
    final = out_dir / "_final.mp4"
    subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(silent_mp4), "-i", audio["master_wav"], "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                    "-shortest", "-movflags", "+faststart", str(final)], check=True)
    silent_mp4.unlink(missing_ok=True)
    for cpt in caps:
        cpt["start"] = round(cpt["start"] + pre, 3)
        cpt["end"] = round(cpt["end"] + pre, 3)
    return {"mp4": final, "shots": shots, "captions": caps, "dur": round(total_dur, 3), "audio": audio, "sfx_cues": cues,
            "vo_cut": {"stem": f"VO {stem}.wav", "a0": a0, "a1": a1, "preroll": pre, "edge_in_db": round(edge_in, 1), "edge_out_db": round(edge_out, 1)}}


# ============================================================================
# Gallery + Studio project deployment
# ============================================================================
VIRAL_DIR = HERE / "ui" / "style_previews" / "viral"
ART_DIR = vee.ART_DIR


def deploy_style(sid: str, log: Callable[[str], None] = print) -> Dict[str, Any]:
    vstyle = vee.get_viral_style(sid)
    slug = f"MVE_TC002_KB3_LU1_{sid}"
    proj = sb.PROJECTS_DIR / slug
    for sub in ("vo", "snapshots", "storyboard_preview", "exports"):
        (proj / sub).mkdir(parents=True, exist_ok=True)
    t_start = time.time()
    res = render_real_edit(sid, proj, log)
    vid = proj / f"Video_Final_{slug}.mp4"
    shutil.move(str(res["mp4"]), vid)
    master = Path(res["audio"]["master_wav"])
    if master.parent != proj / "vo":
        shutil.move(str(master), proj / "vo" / master.name)
    for i, sh in enumerate(res["shots"], start=1):
        src = proj / "snapshots" / f"b{i:02d}.jpg"
        if src.is_file():
            dst = proj / "snapshots" / f"{sh['code'].lower()}.jpg"
            if dst.resolve() != src.resolve():
                shutil.copy2(src, dst)
            rel = f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/snapshots/{sh['code'].lower()}.jpg"
            sh["thumb_url"] = sh["thumb_b_url"] = rel
    title = f"MVE Real Edit · {vstyle['badge']} · TC-002 L3 KB3 LU1"
    sb.build_master_storyboard_sheet(proj, title, {"name": vstyle["name"], "badge": vstyle["badge"], "palette": vstyle.get("palette") or ["#0F172A", "#1E293B", "#F59E0B"]}, res["shots"])
    nle = vee._export_premiere_xml_and_otio(proj, slug, res["shots"], res["dur"])
    VIRAL_DIR.mkdir(parents=True, exist_ok=True)
    shutil.copy2(vid, VIRAL_DIR / f"{sid}.mp4")
    poster = proj / "snapshots" / ("b02.jpg" if (proj / "snapshots" / "b02.jpg").is_file() else "b01.jpg")
    shutil.copy2(poster, VIRAL_DIR / f"{sid}.jpg")
    if ART_DIR.is_dir():
        shutil.copy2(vid, ART_DIR / f"MVE_Real_TC002_KB3_LU1_{sid}.mp4")
    caps_state = [{"id": f"cap_{i}", "text": c["text"], "label": c["text"], "start": c["start"], "end": c["end"]} for i, c in enumerate(res["captions"])]
    state = {
        "slug": slug, "session_key": f"studio__{slug}", "title": title,
        "prompt": " ".join(s["vo"] for s in res["shots"]),
        "source_folder": str(SRC_DIR), "source_master_mp4": MP4.name, "vo_cut": res["vo_cut"],
        "viral_style_id": sid, "viral_style_name": vstyle["name"], "reference_url": vstyle.get("source_url", ""),
        "skill_md": vstyle.get("skill_md", ""), "palette": vstyle.get("palette"), "style_id": vstyle.get("mapped_style_id", "sogtm_level3"),
        "style_name": vstyle["name"], "style_badge": vstyle["badge"], "aspect_ratio": "16:9", "sfx_enabled": True,
        "burn_subtitles": SPECS[sid]["cap"] in ("capcut", "active"), "caption_mode": SPECS[sid]["cap"],
        "duration": res["dur"], "status": "done", "is_real_edit": True,
        "current_step": f"Real edit selesai ({vstyle['badge']}, {res['audio']['integrated_lufs']} LUFS)",
        "pipeline_steps": [dict(s, done=True) for s in sb.PIPELINE_STEPS_TEMPLATE],
        "blocks": res["shots"], "captions": caps_state, "nle_exports": nle,
        "sfx_report": {"enabled": True, "cue_count": len(res["sfx_cues"]), "cues": res["sfx_cues"], **res["audio"]},
        "render_seconds": round(time.time() - t_start, 1),
        "agent_feed": [{"id": f"mve_real_{sid}", "badge": f"✂️ master-video-editor · {vstyle['badge']}", "elapsed": f"{res['dur']}s",
                        "text": f"Real edit dari {SRC_DIR} ({res['vo_cut']['stem']} {res['vo_cut']['a0']:.2f}–{res['vo_cut']['a1']:.2f}s), footage 1.000x lip-sync.",
                        "thumbs": [s.get("thumb_url", "") for s in res["shots"]], "kind": "thumbs"}],
        "created_at": sb.now_iso(),
    }
    try:
        state["waveform_peaks"] = sb.compute_waveform_peaks(sb._read_wav_mono_48k(proj / "vo" / "Master_Audio_-14LUFS.wav"), bars=132)
    except Exception:
        pass
    sb._save_project_state(proj, state)
    log(f"[{sid}] OK {res['dur']}s · {res['audio']} · edges {res['vo_cut']['edge_in_db']}/{res['vo_cut']['edge_out_db']} dB")
    return {"sid": sid, "slug": slug, "video": str(vid), **res["audio"], "vo_cut": res["vo_cut"], "shots": res["shots"]}


def build_all(ids: Optional[List[str]] = None) -> List[Dict[str, Any]]:
    out = []
    for sid in (ids or list(SPECS)):
        out.append(deploy_style(sid))
    (HERE / "mc_state").mkdir(exist_ok=True)
    (HERE / "mc_state" / "mve_real_edits_tc002_kb3_lu1.json").write_text(json.dumps(out, indent=2, ensure_ascii=False, default=str), encoding="utf-8")
    return out


# ============================================================================
# Live Folder Runner — any folder with a master MP4 (+ optional WAV) -> real moving edit
# ============================================================================
def _probe_dur(p: Path) -> float:
    r = subprocess.run([FFMPEG.replace("ffmpeg", "ffprobe"), "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        return 0.0


def folder_has_real_media(folder: str) -> bool:
    p = Path(folder).expanduser()
    if not p.is_dir():
        return False
    return any(f.suffix.lower() in (".mp4", ".mov") and f.stat().st_size > 2_000_000 for f in p.iterdir() if f.is_file())


def run_real_folder_edit(payload: Dict[str, Any], emit_fn: Callable[[str, dict], None]) -> Dict[str, Any]:
    folder = Path(str(payload.get("folder_path"))).expanduser().resolve()
    sid = str(payload.get("viral_style_id") or "pin01_arch_blueprint")
    if folder == SRC_DIR.resolve() and sid in SPECS:
        r = deploy_style(sid)
        slug = r["slug"]
    else:
        slug = _generic_real_edit(folder, sid, payload)
    proj = sb.PROJECTS_DIR / slug
    state = json.loads((proj / "project_state.json").read_text(encoding="utf-8"))
    emit_fn("studio_build_complete", {"slug": slug, "session_key": state["session_key"], "state": state})
    return {"ok": True, "slug": slug, "session_key": state["session_key"], "viral_style_name": state["viral_style_name"],
            "duration": state["duration"], "video_url": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/Video_Final_{slug}.mp4",
            "storyboard_url": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/storyboard_preview/Storyboard_Master_Sheet.jpg",
            "premiere_xml_url": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/exports/{slug}_Premiere.xml", "state": state, "real_edit": True}


def _generic_real_edit(folder: Path, sid: str, payload: Dict[str, Any]) -> str:
    """Unknown folder: longest MP4 = master, audio = its own track; cut ~12s at silence valleys; style compositor on LIVE frames."""
    vids = sorted([f for f in folder.iterdir() if f.suffix.lower() in (".mp4", ".mov")], key=lambda f: f.stat().st_size, reverse=True)
    master = vids[0]
    total = _probe_dur(master)
    raw = subprocess.run([FFMPEG, "-v", "error", "-i", str(master), "-t", "60", "-vn", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    aud = np.frombuffer(raw, np.float32)
    win = int(0.02 * SR)
    env = np.array([rms_db(aud[i:i + win]) for i in range(0, max(0, len(aud) - win), win)])

    def valley_near(t):
        i = int(t / 0.02)
        lo, hi = max(0, i - 40), min(len(env), i + 40)
        if hi <= lo:
            return t
        j = lo + int(np.argmin(env[lo:hi]))
        return j * 0.02

    a0 = valley_near(1.0)
    a1 = valley_near(min(total - 0.2, a0 + 12.0))
    if a1 - a0 < 4.0:
        a1 = min(total, a0 + 10.0)
    dur = a1 - a0
    vstyle = vee.get_viral_style(sid)
    slug = sb.safe_slug(f"MVE_REAL_{folder.name}_{sid[:12]}")
    proj = sb.PROJECTS_DIR / slug
    for sub in ("vo", "snapshots", "storyboard_preview", "exports"):
        (proj / sub).mkdir(parents=True, exist_ok=True)
    n_total = int(round(dur * FPS))
    cuts = [0, n_total // 3, 2 * n_total // 3, n_total]
    labels = ["Konteks", "Bukti", "Aksi"]
    silent = proj / "_v.mp4"
    enc = subprocess.Popen([FFMPEG, "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                            "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", str(silent)], stdin=subprocess.PIPE)
    global MP4
    saved = MP4
    MP4 = master
    shots = []
    try:
        broll_t = min(max(0.0, total - 15.0), a1 + 20.0)
        for bi in range(3):
            n = cuts[bi + 1] - cuts[bi]
            g_main = clip_frames(a0 + cuts[bi] / FPS, n)
            g_b = clip_frames(broll_t + bi * 4.0, n)
            for k in range(n):
                fa, fb = next(g_main), next(g_b)
                tau = (cuts[bi] + k) / FPS
                fr = vee.render_reference_style_frame(vstyle, k / max(1, n - 1), k / FPS, tau, dur, bi + 1, labels[bi], "", W, H,
                                                      aroll_plate=fa, broll_plate=fb, brand_font=str(payload.get("brand_font") or "auto_reference"),
                                                      brand_palette=payload.get("brand_palette") or "auto_reference", caption_mode="clean")
                if k == int(n * 0.6):
                    fr.save(proj / "snapshots" / f"b{bi + 1:02d}.jpg", quality=92)
                enc.stdin.write(fr.tobytes())
            g_main.close()
            g_b.close()
            shots.append({"code": f"B{bi + 1:02d}", "label": labels[bi], "vStart": round(cuts[bi] / FPS, 2), "vEnd": round(cuts[bi + 1] / FPS, 2),
                          "dur": round(n / FPS, 2), "vo": "", "camDesc": "live footage 1.000x"})
    finally:
        MP4 = saved
        enc.stdin.close()
        enc.wait()
    vo = aud[int(a0 * SR): int(a1 * SR)].copy()
    audio = _mix_master(vo, np.zeros_like(vo), proj / "vo")
    vid = proj / f"Video_Final_{slug}.mp4"
    subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(silent), "-i", audio["master_wav"], "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", str(vid)], check=True)
    silent.unlink(missing_ok=True)
    for sh in shots:
        p = proj / "snapshots" / f"{sh['code'].lower()}.jpg"
        sh["thumb_url"] = f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/snapshots/{p.name}"
    sb.build_master_storyboard_sheet(proj, f"MVE Real · {folder.name}", {"name": vstyle["name"], "badge": vstyle["badge"], "palette": vstyle.get("palette")}, shots)
    nle = vee._export_premiere_xml_and_otio(proj, slug, shots, dur)
    state = {"slug": slug, "session_key": f"studio__{slug}", "title": f"MVE Real · {folder.name}", "source_folder": str(folder),
             "viral_style_id": sid, "viral_style_name": vstyle["name"], "style_name": vstyle["name"], "style_badge": vstyle["badge"],
             "style_id": vstyle.get("mapped_style_id", "sogtm_level3"), "palette": vstyle.get("palette"), "aspect_ratio": "16:9",
             "duration": round(dur, 2), "status": "done", "is_real_edit": True, "blocks": shots, "captions": [], "nle_exports": nle,
             "pipeline_steps": [dict(s, done=True) for s in sb.PIPELINE_STEPS_TEMPLATE], "sfx_report": audio, "created_at": sb.now_iso(),
             "agent_feed": [{"id": f"mve_real_{slug}", "badge": f"✂️ master-video-editor · {vstyle['badge']}", "elapsed": f"{dur:.1f}s",
                             "text": f"Real edit dari {master.name} ({a0:.2f}–{a1:.2f}s, potong di lembah hening).", "thumbs": [s["thumb_url"] for s in shots], "kind": "thumbs"}]}
    sb._save_project_state(proj, state)
    return slug


if __name__ == "__main__":
    import sys
    build_all(sys.argv[1:] or None)
