#!/usr/bin/env python3
"""
mve_pro.py — Professional finishing toolkit for master-video-editor (Rp 0, 100% local).

Fixes the "rough / amateur" signature of v1 edits:
  motion   : supersampled kinetic text (per-word stagger, expo-out, blur-in, EXIT animation), soft shadows, easing everywhere
  image    : filmic tone curve + split-tone + bloom/halation + film grain + vignette (finish pass), real DoF + light-wrap
  matte    : temporally-stable person matte (640x360, mask-propagated GrabCut + guided filter + EMA) -> no flicker
  cuts     : motivated transitions (whip w/ directional blur, zoom-through, soft dissolve, flash, dip) instead of one 6-frame dissolve
  audio    : synthesized music bed (BPM snapped to the cut grid), room tone, VO-ducked, hit/whoosh family, 3-bus mix -> -14 LUFS
"""
from __future__ import annotations

import math
import wave
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional, Tuple

import cv2
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

import style_engine as se
import viral_editor_engine as vee

W, H, SR = 1280, 720, 48000
POPS: set = set()                      # timestamps of pop-ups (for 1:1 SFX)
STATE: Dict[str, Any] = {"beat_end": None, "exit_on": False, "exit_dur": 0.24}


def clamp(x: float, a: float = 0.0, b: float = 1.0) -> float:
    return max(a, min(b, x))


def expo_out(p: float) -> float:
    p = clamp(p)
    return 1.0 if p >= 1 else 1.0 - 2.0 ** (-10.0 * p)


def ease_io(p: float) -> float:
    p = clamp(p)
    return 4 * p ** 3 if p < 0.5 else 1 - (-2 * p + 2) ** 3 / 2


def font(key: str, px: float):
    return vee.load_mve_font(key, int(max(8, round(px))))


# ============================================================================
# 1. Supersampled kinetic text (replaces v1 per-frame int-size scaling)
# ============================================================================
_TEXT_CACHE: Dict[tuple, Tuple[Image.Image, int, int]] = {}


def _blit(canvas: Image.Image, small: Image.Image, ix: int, iy: int) -> None:
    if canvas.mode == "RGBA":
        x0, y0 = max(0, ix), max(0, iy)
        x1, y1 = min(canvas.width, ix + small.width), min(canvas.height, iy + small.height)
        if x1 <= x0 or y1 <= y0:
            return
        crop = small.crop((x0 - ix, y0 - iy, x1 - ix, y1 - iy))
        canvas.alpha_composite(crop, dest=(x0, y0))
    else:
        canvas.paste(small, (ix, iy), small)


def text(canvas: Image.Image, x: float, y: float, s: str, fkey: str, px: float, rgb, t: float = 99.0, t0: float = 0.0,
         align: str = "m", track: float = 0.04, glow=None, shadow: bool = False, stagger: float = 0.055, rise: float = 0.42) -> bool:
    """Kinetic text: per-word stagger + expo-out rise + blur-in + (optional) exit. Rendered at 2x then box-downsampled."""
    if t < t0 or not s:
        return False
    S = 2
    f = font(fkey, px * S)
    words = s.split(" ")
    sp = f.getlength(" ") + f.size * track
    ws = [se._spaced_width(f, w, track) for w in words]
    total = sum(ws) + sp * (len(words) - 1)
    pad = int(px * S * 0.9)
    lh = int(f.size * 1.5)
    Wl = (int(total) + 2 * pad + S) // S * S
    Hl = (lh + 2 * pad + S) // S * S
    ax = x - (total / S / 2 if align == "m" else (total / S if align == "r" else 0.0))
    ox, oy = ax - pad / S, y - Hl / S / 2
    ix, iy = math.floor(ox), math.floor(oy)
    fx, fy = (ox - ix) * S, (oy - iy) * S

    ex = 0.0
    if STATE["exit_on"] and STATE["beat_end"] is not None:
        es = STATE["beat_end"] - STATE["exit_dur"]
        if t > es:
            ex = clamp((t - es) / STATE["exit_dur"])
    settled = all((t - t0 - i * stagger) / rise >= 1.0 for i in range(len(words))) and ex == 0.0
    ck = (s, fkey, round(px, 2), tuple(rgb), align, round(track, 3), glow, shadow, round(fx), round(fy))
    if settled and ck in _TEXT_CACHE:
        small, dx, dy = _TEXT_CACHE[ck]
        _blit(canvas, small, ix + dx, iy + dy)
        return True

    layer = Image.new("RGBA", (Wl, Hl), (0, 0, 0, 0))
    cur = pad + fx
    for i, w in enumerate(words):
        p = (t - t0 - i * stagger) / rise
        if p <= 0:
            cur += ws[i] + sp
            continue
        e = expo_out(p)
        a = clamp(p * 2.4) * (1.0 - ex)
        dy_ = (1 - e) * px * S * 0.55 - ex * px * S * 0.30
        bl = (1 - e) * px * S * 0.14 + ex * px * S * 0.05
        wpad = int(px * S * 0.4)
        wl = Image.new("RGBA", (int(ws[i]) + 2 * wpad, Hl), (0, 0, 0, 0))
        dd = ImageDraw.Draw(wl)
        se._draw_spaced(dd, wpad, Hl / 2 + fy, w, f, (rgb[0], rgb[1], rgb[2], 255), track=track, align="l")
        if bl > 0.5:
            wl = wl.filter(ImageFilter.GaussianBlur(bl))
        if a < 0.999:
            wl.putalpha(wl.getchannel("A").point(lambda v, a=a: int(v * a)))
        layer.paste(wl, (int(cur - wpad), int(dy_)), wl)
        cur += ws[i] + sp

    out = layer
    if glow is not None or shadow:
        al = layer.getchannel("A")
        under = Image.new("RGBA", layer.size, (0, 0, 0, 0))
        if glow is not None:
            g = al.filter(ImageFilter.GaussianBlur(10 * S / 2 * 1.4)).point(lambda v: int(min(255, v * 1.15)))
            gl = Image.new("RGBA", layer.size, (glow[0], glow[1], glow[2], 255))
            gl.putalpha(g)
            under = Image.alpha_composite(under, gl)
        if shadow:
            sh = al.filter(ImageFilter.GaussianBlur(4 * S / 2)).point(lambda v: int(v * 0.42))
            shl = Image.new("RGBA", layer.size, (14, 19, 41, 255))
            shl.putalpha(ImageChops.offset(sh, 0, 3 * S))
            under = Image.alpha_composite(under, shl)
        out = Image.alpha_composite(under, layer)
    small = out.resize((Wl // S, Hl // S), Image.Resampling.BOX)
    if settled:
        _TEXT_CACHE[ck] = (small, 0, 0)
        if len(_TEXT_CACHE) > 600:
            _TEXT_CACHE.pop(next(iter(_TEXT_CACHE)))
    _blit(canvas, small, ix, iy)
    if t0 > 0:
        POPS.add(round(t0, 3))
    return True


def pop(t: float, t0: float, dur: float = 0.36) -> Tuple[float, float]:
    """Card/shape pop: gentle overshoot spring + alpha."""
    if t < t0:
        return 0.0, 0.0
    w = clamp((t - t0) / dur)
    return se.ease_out_back(w, 1.15), clamp(w * 2.8)


def soft_shadow(canvas: Image.Image, box, radius: int = 18, blur: int = 16, offset=(0, 12), alpha: int = 105) -> None:
    x0, y0, x1, y1 = [int(v) for v in box]
    pad = blur * 3
    lay = Image.new("RGBA", (x1 - x0 + pad * 2, y1 - y0 + pad * 2), (0, 0, 0, 0))
    ImageDraw.Draw(lay).rounded_rectangle((pad, pad, pad + x1 - x0, pad + y1 - y0), radius=radius, fill=(6, 10, 18, alpha))
    lay = lay.filter(ImageFilter.GaussianBlur(blur))
    _blit(canvas, lay, x0 - pad + offset[0], y0 - pad + offset[1])


# ============================================================================
# 2. Filmic grade + finishing pass
# ============================================================================
_LUMA = np.array([0.2126, 0.7152, 0.0722], np.float32)


def grade(img: Image.Image, mul=(1.0, 1.0, 1.0), add=(0, 0, 0), contrast: float = 1.0, sat: float = 1.0, gamma: float = 1.0, filmic: float = 0.55) -> Image.Image:
    a = np.asarray(img.convert("RGB")).astype(np.float32) / 255.0
    if sat != 1.0:
        g = (a @ _LUMA)[..., None]
        a = g + (a - g) * sat
    a = np.clip(a * np.array(mul, np.float32) + np.array(add, np.float32) / 255.0, 0, 1.6)
    if filmic > 0:
        x = a * 0.92
        aces = np.clip((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0, 1)
        a = a * (1 - filmic) + aces * filmic
    c = 1.0 + (contrast - 1.0) * (0.6 if filmic > 0 else 1.0)
    a = np.clip((a - 0.5) * c + 0.5, 0, 1)
    if gamma != 1.0:
        a = a ** (1.0 / gamma)
    return Image.fromarray((a * 255 + 0.5).astype(np.uint8))


def vignette(img: Image.Image, strength: float = 0.55) -> Image.Image:
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
    m = np.clip(1.0 - strength * np.clip(d - 0.35, 0, None) ** 1.4, 0.2, 1.0)[..., None]
    return Image.fromarray((np.asarray(img).astype(np.float32) * m).astype(np.uint8))


FINISH: Dict[str, Dict[str, Any]] = {
    "pin01_arch_blueprint": dict(bloom=0.16, thr=0.70, halo=(1.0, 0.72, 0.42), grain=0.013, vig=0.20, shadow=(0.10, 0.16, 0.20), high=(1.0, 0.84, 0.60), tone=0.05, ca=0.0),
    "pin02_amber_polaroid": dict(bloom=0.18, thr=0.66, halo=(1.0, 0.66, 0.30), grain=0.017, vig=0.28, shadow=(0.20, 0.12, 0.08), high=(1.0, 0.80, 0.55), tone=0.06, ca=0.0),
    "pin03_museum_spotlight": dict(bloom=0.12, thr=0.70, halo=(1.0, 0.70, 0.38), grain=0.013, vig=0.32, shadow=(0.10, 0.10, 0.08), high=(1.0, 0.85, 0.62), tone=0.05, ca=0.0),
    "pin04_swiss_kinetic_invert": dict(bloom=0.10, thr=0.76, halo=(1.0, 0.35, 0.42), grain=0.010, vig=0.14, shadow=(0.45, 0.45, 0.48), high=(1.0, 0.96, 0.94), tone=0.03, ca=0.0),
    "pin05_masked_depth_scribble": dict(bloom=0.08, thr=0.74, halo=(1.0, 0.82, 0.60), grain=0.011, vig=0.16, shadow=(0.10, 0.14, 0.20), high=(1.0, 0.90, 0.75), tone=0.04, ca=0.0),
    "pin06_dark_bracket_neon": dict(bloom=0.20, thr=0.62, halo=(1.0, 0.40, 0.30), grain=0.019, vig=0.38, shadow=(0.06, 0.10, 0.18), high=(1.0, 0.80, 0.50), tone=0.07, ca=1.0),
    "pin07_pixallow_widescreen": dict(bloom=0.10, thr=0.72, halo=(0.55, 0.78, 1.0), grain=0.009, vig=0.12, shadow=(0.06, 0.14, 0.30), high=(0.85, 0.93, 1.0), tone=0.05, ca=0.0),
    "pin08_gridbox_cutout": dict(bloom=0.05, thr=0.80, halo=(1.0, 0.95, 0.90), grain=0.0065, vig=0.07, shadow=(0.5, 0.5, 0.5), high=(0.5, 0.5, 0.5), tone=0.0, ca=0.0),
}

_VIG_CACHE: Dict[float, np.ndarray] = {}


def finish(img: Image.Image, sid: str, fi: int) -> Image.Image:
    cfg = FINISH.get(sid)
    if not cfg:
        return img
    a = np.asarray(img).astype(np.float32) / 255.0
    lum = a @ _LUMA
    if cfg["tone"] > 0:                                   # split-tone: cool/teal shadows, warm highlights
        sh = np.array(cfg["shadow"], np.float32) - 0.5
        hi = np.array(cfg["high"], np.float32) - 0.5
        ws = ((1 - lum) ** 2)[..., None]
        wh = (lum ** 2)[..., None]
        a = a + cfg["tone"] * (sh * ws + hi * wh)
    if cfg["bloom"] > 0:                                  # highlight bloom / halation (screen blend, tinted)
        small = cv2.resize(a, (W // 4, H // 4), interpolation=cv2.INTER_AREA)
        hl = np.clip(small - cfg["thr"], 0, 1) / max(1e-3, 1 - cfg["thr"])
        bl = cv2.GaussianBlur(hl, (0, 0), 5.5)
        bl = cv2.resize(bl, (W, H), interpolation=cv2.INTER_LINEAR)
        a = 1 - (1 - np.clip(a, 0, 1)) * (1 - np.clip(bl * cfg["bloom"] * np.array(cfg["halo"], np.float32), 0, 1))
    if cfg["vig"] > 0:
        v = _VIG_CACHE.get(cfg["vig"])
        if v is None:
            yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
            d = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
            v = np.clip(1.0 - cfg["vig"] * np.clip(d - 0.4, 0, None) ** 1.6, 0.35, 1.0)[..., None].astype(np.float32)
            _VIG_CACHE[cfg["vig"]] = v
        a = a * v
    if cfg["ca"] > 0:                                     # 1px lateral chroma aberration (noir)
        a[..., 0] = np.roll(a[..., 0], -1, axis=1) * 0.6 + a[..., 0] * 0.4
        a[..., 2] = np.roll(a[..., 2], 1, axis=1) * 0.6 + a[..., 2] * 0.4
    if cfg["grain"] > 0:                                  # luma-weighted, per-frame film grain (deterministic)
        rng = np.random.default_rng(9173 + fi)
        n = rng.standard_normal((H // 1, W // 1)).astype(np.float32)
        n = cv2.GaussianBlur(n, (0, 0), 0.65) * 1.9
        l2 = a @ _LUMA
        wgt = 0.30 + 0.70 * 4 * l2 * (1 - l2)
        a = a + (n * cfg["grain"] * wgt)[..., None]
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))


# ============================================================================
# 3. Temporally-stable person matte (+ DoF & light-wrap compositing)
# ============================================================================
def _guided(gray: np.ndarray, src: np.ndarray, r: int = 5, eps: float = 2e-3) -> np.ndarray:
    k = (2 * r + 1, 2 * r + 1)
    mi, mp = cv2.boxFilter(gray, -1, k), cv2.boxFilter(src, -1, k)
    cov = cv2.boxFilter(gray * src, -1, k) - mi * mp
    var = cv2.boxFilter(gray * gray, -1, k) - mi * mi
    a = cov / (var + eps)
    b = mp - a * mi
    return cv2.boxFilter(a, -1, k) * gray + cv2.boxFilter(b, -1, k)


class PersonMatte:
    """GrabCut @640x360, previous-mask propagation, guided-filter edge snap, EMA smoothing => stable, soft, flicker-free alpha."""

    def __init__(self, rect=(0.27, 0.0, 0.47, 1.0), ema: float = 0.5):
        self.rect, self.ema = rect, ema
        self.prev: Optional[np.ndarray] = None
        self.soft: Optional[np.ndarray] = None
        self.bgd = np.zeros((1, 65), np.float64)
        self.fgd = np.zeros((1, 65), np.float64)

    def __call__(self, img: Image.Image) -> Image.Image:
        sw, sh = 640, 360
        sm = np.asarray(img.resize((sw, sh), Image.Resampling.BILINEAR))[:, :, ::-1].copy()
        if self.prev is None:
            m = np.zeros((sh, sw), np.uint8)
            rx, ry, rw, rh = self.rect
            rect = (int(rx * sw), max(1, int(ry * sh)), int(rw * sw), min(sh - 2, int(rh * sh)) - 1)
            try:
                cv2.grabCut(sm, m, rect, self.bgd, self.fgd, 4, cv2.GC_INIT_WITH_RECT)
            except Exception:
                m[:, rect[0]:rect[0] + rect[2]] = 1
        else:
            p = self.prev.astype(np.uint8)
            m = np.full((sh, sw), cv2.GC_BGD, np.uint8)
            m[cv2.dilate(p, np.ones((21, 21), np.uint8)) > 0] = cv2.GC_PR_BGD
            m[p > 0] = cv2.GC_PR_FGD
            m[cv2.erode(p, np.ones((15, 15), np.uint8)) > 0] = cv2.GC_FGD
            try:
                cv2.grabCut(sm, m, None, self.bgd, self.fgd, 1, cv2.GC_INIT_WITH_MASK)
            except Exception:
                pass
        fg = ((m == 1) | (m == 3)).astype(np.uint8)
        fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
        n, lab, st, _ = cv2.connectedComponentsWithStats(fg)
        if n > 1:
            big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
            fg = (lab == big).astype(np.uint8)
        cnts, _ = cv2.findContours(fg, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        fg = cv2.drawContours(np.zeros_like(fg), cnts, -1, 1, thickness=cv2.FILLED)
        self.prev = fg
        gray = cv2.cvtColor(sm, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255.0
        soft = np.clip(_guided(gray, fg.astype(np.float32), r=4, eps=2.5e-3), 0, 1)
        if self.soft is not None:
            soft = self.ema * self.soft + (1 - self.ema) * soft
        self.soft = soft
        up = cv2.resize(soft, (W, H), interpolation=cv2.INTER_CUBIC)
        return Image.fromarray((np.clip(up, 0, 1) * 255).astype(np.uint8))


def behind_head(g: Image.Image, draw_back: Callable[[Image.Image], None], alpha: Image.Image, dof: float = 1.6, wrap: float = 0.32) -> Image.Image:
    """Text/graphics BEHIND the subject: soft DoF on the back layer + light-wrap on the subject edge (no cut-out look)."""
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw_back(lay)
    lay = lay.filter(ImageFilter.GaussianBlur(dof))
    back = Image.alpha_composite(g.convert("RGBA"), lay).convert("RGB")
    a = (np.asarray(alpha).astype(np.float32) / 255.0)[..., None]
    gb = np.asarray(g).astype(np.float32)
    bb = np.asarray(back).astype(np.float32)
    blur_bb = cv2.GaussianBlur(bb, (0, 0), 9)
    edge = np.clip(cv2.GaussianBlur(1 - a[..., 0], (0, 0), 5) * a[..., 0] * 2.2, 0, 1)[..., None] * wrap
    person = gb * (1 - edge) + blur_bb * edge
    out = person * a + bb * (1 - a)
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))


# ============================================================================
# 4. Motivated transitions
# ============================================================================
def _zoom(a: np.ndarray, z: float) -> np.ndarray:
    cw, ch = int(W / z), int(H / z)
    x0, y0 = (W - cw) // 2, (H - ch) // 2
    return cv2.resize(a[y0:y0 + ch, x0:x0 + cw], (W, H), interpolation=cv2.INTER_LINEAR)


TRANS_FRAMES = {"whip": 8, "zoomthru": 10, "dissolve": 10, "flash": 4, "dip": 8, "match": 8, "cut": 0}


def directional_blur(img: Image.Image, vx: float, vy: float) -> Image.Image:
    """Directional velocity motion blur (motionmaxxing R4.2 & bang-motion §2): blur_px = clamp(0.55 * speed_px_per_frame, 0, 65)."""
    spd = math.hypot(vx, vy)
    ksize = int(min(65, max(0, round(0.55 * spd))))
    if ksize < 3:
        return img
    ksize |= 1
    ker = np.zeros((ksize, ksize), np.float32)
    c = ksize // 2
    ux, uy = vx / max(1e-6, spd), vy / max(1e-6, spd)
    for s in np.linspace(-c, c, ksize * 2):
        ix, iy = int(round(c + ux * s)), int(round(c + uy * s))
        if 0 <= ix < ksize and 0 <= iy < ksize:
            ker[iy, ix] = 1.0
    ker /= max(1e-6, float(ker.sum()))
    arr = np.asarray(img)
    return Image.fromarray(cv2.filter2D(arr, -1, ker))


def speed_ramp_u(u: float, focus_u: float = 0.48) -> float:
    """Cubic-Bezier B-Roll speed ramp (beat-sync-editing & anidoodle): 145% travel -> 32% slow-mo around focus_u -> 100% settle."""
    u = clamp(u)
    return clamp(u + 0.14 * math.sin(2.0 * math.pi * (u - focus_u + 0.25)) - 0.14 * math.sin(2.0 * math.pi * (0.25 - focus_u)))


def transition(prev: Image.Image, cur: Image.Image, k: int, n: int, kind: str) -> Image.Image:
    p = ease_io((k + 1) / (n + 1))
    a, b = np.asarray(prev), np.asarray(cur)
    if kind == "match":
        ao = _zoom(a, 1.0 + 0.18 * p)
        bi = _zoom(b, 1.18 - 0.18 * p)
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        r = np.sqrt(((xx - W / 2) / (W * 0.55)) ** 2 + ((yy - H / 2) / (H * 0.55)) ** 2)
        mask = np.clip((p * 1.45 - r * 0.65) * 2.2, 0.0, 1.0)[..., None]
        out = ao.astype(np.float32) * (1.0 - mask) + bi.astype(np.float32) * mask
        return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
    if kind == "whip":
        s = int(p * W)
        cv_ = np.empty_like(a)
        cv_[:, : W - s] = a[:, s:]
        cv_[:, W - s:] = b[:, :s]
        amt = int(3 + 110 * math.sin(math.pi * p))
        if amt > 2:
            cv_ = cv2.blur(cv_, (amt | 1, 1))
        return Image.fromarray(cv_)
    if kind == "zoomthru":
        ao = _zoom(a, 1.0 + 0.55 * p)
        bi = _zoom(b, 1.35 - 0.35 * p)
        amt = int(1 + 9 * math.sin(math.pi * p))
        ao = cv2.GaussianBlur(ao, (0, 0), amt)
        bi = cv2.GaussianBlur(bi, (0, 0), amt * 0.7)
        out = ao.astype(np.float32) * (1 - p) + bi.astype(np.float32) * p
        return Image.fromarray(out.astype(np.uint8))
    if kind == "flash":
        w = 1 - abs(2 * p - 1)
        mix = (a if p < 0.5 else b).astype(np.float32)
        out = mix * (1 - 0.9 * w) + 255 * 0.9 * w
        return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
    if kind == "dip":
        w = 1 - abs(2 * p - 1)
        mix = (a if p < 0.5 else b).astype(np.float32) * (1 - w)
        return Image.fromarray(mix.astype(np.uint8))
    out = a.astype(np.float32) * (1 - p) + b.astype(np.float32) * p     # soft dissolve
    return Image.fromarray(out.astype(np.uint8))


def push_in(img: Image.Image, z: float, cx: float = 0.5, cy: float = 0.5) -> Image.Image:
    if z <= 1.001:
        return img
    cw, ch = int(W / z), int(H / z)
    x0 = int(min(max(0, cx * W - cw / 2), W - cw))
    y0 = int(min(max(0, cy * H - ch / 2), H - ch))
    return img.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.Resampling.BICUBIC)


# ============================================================================
# 5. Vector props (gold ingots, icons) drawn at 3x and downsampled
# ============================================================================
def _grad_rect(w: int, h: int, top, bot) -> Image.Image:
    t = np.linspace(0, 1, h, dtype=np.float32)[:, None, None]
    arr = (np.array(top, np.float32) * (1 - t) + np.array(bot, np.float32) * t) * np.ones((1, w, 1), np.float32)
    return Image.fromarray(arr.astype(np.uint8))


def gold_bar(canvas: Image.Image, cx: int, cy: int, w: int, h: int, scale: float = 1.0, shine: float = 0.0, alpha: float = 1.0) -> None:
    """Faceted 3D ingot: top bevel face, front gradient face, dark side face, specular edge + moving shine sweep."""
    S = 3
    w, h = int(w * scale), int(h * scale)
    if w < 8 or h < 6:
        return
    d_ = int(h * 0.55)                                    # visual depth
    pw, ph = (w + d_ + 24) * S, (h + d_ + 24) * S
    lay = Image.new("RGBA", (pw, ph), (0, 0, 0, 0))
    dr = ImageDraw.Draw(lay)
    x0, y0 = 12 * S, (d_ + 12) * S
    fw, fh = w * S, h * S
    ds = d_ * S
    top = [(x0 + int(ds * 0.5), y0 - ds), (x0 + fw + int(ds * 0.5), y0 - ds), (x0 + fw, y0), (x0, y0)]
    dr.polygon(top, fill=(255, 232, 140, 255))
    side = [(x0 + fw, y0), (x0 + fw + int(ds * 0.5), y0 - ds), (x0 + fw + int(ds * 0.5), y0 - ds + fh), (x0 + fw, y0 + fh)]
    dr.polygon(side, fill=(138, 98, 22, 255))
    front = _grad_rect(fw, fh, (252, 214, 96), (176, 126, 30)).convert("RGBA")
    m = Image.new("L", (fw, fh), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, fw - 1, fh - 1), radius=int(fh * 0.12), fill=255)
    lay.paste(front, (x0, y0), m)
    dr.line([(x0 + int(fw * 0.04), y0 + int(fh * 0.12)), (x0 + int(fw * 0.96), y0 + int(fh * 0.12))], fill=(255, 250, 205, 230), width=max(2, S))
    dr.line(top[:2] + [top[2]], fill=(255, 250, 215, 255), width=max(2, S))
    if 0.0 < shine < 1.0:                                  # diagonal specular sweep
        sx = x0 + int((shine * 1.5 - 0.25) * fw)
        sw_ = int(fw * 0.12)
        sweep = Image.new("RGBA", lay.size, (0, 0, 0, 0))
        ImageDraw.Draw(sweep).polygon([(sx, y0 + fh), (sx + sw_, y0 + fh), (sx + sw_ + int(fh * 0.5), y0), (sx + int(fh * 0.5), y0)], fill=(255, 255, 255, 120))
        mask_all = Image.new("L", lay.size, 0)
        mask_all.paste(m, (x0, y0))
        sweep.putalpha(ImageChops.multiply(sweep.getchannel("A"), mask_all))
        lay = Image.alpha_composite(lay, sweep)
    if alpha < 0.999:
        lay.putalpha(lay.getchannel("A").point(lambda v: int(v * alpha)))
    small = lay.resize((pw // S, ph // S), Image.Resampling.LANCZOS)
    soft_shadow(canvas, (cx - w // 2, cy - h // 2, cx + w // 2, cy + h // 2), radius=6, blur=10, offset=(8, 14), alpha=int(110 * alpha))
    _blit(canvas, small, cx - w // 2 - 12, cy - h // 2 - d_ - 12)


def icon(kind: str, size: int, fg=(24, 52, 44), acc=(217, 155, 78)) -> Image.Image:
    """Flat vector icons (bars / magnifier+doc / database / target+arrow) for evidence cards."""
    S = 4
    n = size * S
    im = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    lw = max(3, int(n * 0.055))
    if kind == "bars":
        for i, hh in enumerate((0.34, 0.56, 0.80)):
            x0 = int(n * (0.20 + i * 0.22))
            d.rounded_rectangle((x0, int(n * (0.82 - hh)), x0 + int(n * 0.15), int(n * 0.82)), radius=int(n * 0.03), fill=fg if i < 2 else acc)
        d.line([(int(n * 0.12), int(n * 0.86)), (int(n * 0.88), int(n * 0.86))], fill=fg, width=lw)
    elif kind == "magnify":
        d.rounded_rectangle((int(n * 0.14), int(n * 0.12), int(n * 0.60), int(n * 0.80)), radius=int(n * 0.05), outline=fg, width=lw)
        for i in range(3):
            y = int(n * (0.28 + i * 0.16))
            d.line([(int(n * 0.24), y), (int(n * 0.50), y)], fill=fg, width=max(2, lw // 2))
        d.ellipse((int(n * 0.44), int(n * 0.44), int(n * 0.80), int(n * 0.80)), outline=acc, width=lw, fill=(255, 255, 255, 190))
        d.line([(int(n * 0.76), int(n * 0.76)), (int(n * 0.90), int(n * 0.90))], fill=acc, width=lw + 2)
    elif kind == "database":
        for i, yy in enumerate((0.22, 0.44, 0.66)):
            d.rectangle((int(n * 0.20), int(n * yy), int(n * 0.80), int(n * (yy + 0.22))), fill=fg if i != 1 else (40, 84, 70))
            d.ellipse((int(n * 0.20), int(n * (yy + 0.17)), int(n * 0.80), int(n * (yy + 0.27))), fill=fg if i != 1 else (40, 84, 70))
        d.ellipse((int(n * 0.20), int(n * 0.12), int(n * 0.80), int(n * 0.32)), fill=acc)
    else:  # target + arrow
        for r_, col in ((0.40, fg), (0.28, (255, 255, 255, 255)), (0.17, acc), (0.06, fg)):
            d.ellipse((int(n * (0.5 - r_)), int(n * (0.56 - r_)), int(n * (0.5 + r_)), int(n * (0.56 + r_))), fill=col)
        d.line([(int(n * 0.50), int(n * 0.56)), (int(n * 0.86), int(n * 0.16))], fill=fg, width=lw)
        d.polygon([(int(n * 0.86), int(n * 0.16)), (int(n * 0.74), int(n * 0.18)), (int(n * 0.84), int(n * 0.30))], fill=fg)
    return im.resize((size, size), Image.Resampling.LANCZOS)


# ============================================================================
# 6. Music bed + room tone + SFX family (all synthesized in-house, Rp 0)
# ============================================================================
def write_wav(path: Path, arr: np.ndarray, sr: int = SR) -> None:
    a = np.clip(arr, -1, 1)
    if a.ndim == 1:
        a = a[None, :]
    pcm = (a.T * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(pcm.shape[1])
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def hz(m: float) -> float:
    return 440.0 * 2 ** ((m - 69) / 12.0)


MOODS: Dict[str, Dict[str, Any]] = {
    "pin01_arch_blueprint":      dict(bpm=(88, 104), chords=[[50, 57, 61, 66], [47, 54, 57, 62], [43, 50, 54, 59], [45, 52, 57, 61]], pad=1.0, pluck=0.55, kick=0.0, hat=0.0, sub=0.5),
    "pin02_amber_polaroid":      dict(bpm=(68, 80), chords=[[45, 52, 55, 60], [41, 48, 52, 57], [48, 52, 55, 60], [43, 50, 55, 59]], pad=0.9, pluck=0.42, kick=0.0, hat=0.0, sub=0.55),
    "pin03_museum_spotlight":    dict(bpm=(62, 72), chords=[[50, 57, 62, 65], [46, 53, 58, 62], [41, 48, 53, 57], [48, 52, 55, 60]], pad=1.1, pluck=0.22, kick=0.0, hat=0.0, sub=0.7),
    "pin04_swiss_kinetic_invert": dict(bpm=(104, 116), chords=[[41, 48, 53, 56]], pad=0.15, pluck=0.65, kick=0.55, hat=0.35, sub=0.25),
    "pin05_masked_depth_scribble": dict(bpm=(80, 92), chords=[[40, 47, 52, 55], [48, 52, 55, 60], [43, 50, 55, 59], [50, 54, 57, 62]], pad=0.8, pluck=0.5, kick=0.4, hat=0.2, sub=0.6),
    "pin06_dark_bracket_neon":   dict(bpm=(66, 76), chords=[[45, 52, 57, 60], [41, 48, 52, 57], [50, 53, 57, 62], [40, 47, 52, 56]], pad=0.85, pluck=0.28, kick=0.25, hat=0.0, sub=0.95),
    "pin07_pixallow_widescreen": dict(bpm=(108, 120), chords=[[48, 55, 60, 64], [43, 50, 55, 59], [45, 52, 57, 60], [41, 48, 53, 57]], pad=0.75, pluck=0.7, kick=0.35, hat=0.25, sub=0.4),
    "pin08_gridbox_cutout":      dict(bpm=(96, 108), chords=[[43, 50, 55, 59], [40, 47, 52, 55], [48, 52, 55, 59], [50, 54, 57, 62]], pad=0.45, pluck=0.8, kick=0.3, hat=0.3, sub=0.4),
}


def plan_bpm(rng: Tuple[float, float], cuts: List[float]) -> float:
    """Pick the BPM whose beat grid lies closest to the picture cuts (cut-on-beat, per beat-sync-editing)."""
    best, bb = 1e9, rng[0]
    for bpm in np.arange(rng[0], rng[1] + 0.01, 0.25):
        spb = 60.0 / bpm
        err = sum(abs(c / spb - round(c / spb)) for c in cuts if c > 0.5)
        if err < best - 1e-6:
            best, bb = err, float(bpm)
    return bb


def _pad_note(freqs: List[float], dur: float, seed: int) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rs = np.random.default_rng(seed)
    sig = np.zeros(n, np.float32)
    for f in freqs:
        for c in (-9, 0, 8):
            ff = f * 2 ** (c / 1200.0)
            ph = rs.uniform(0, 6.28)
            for h in range(1, 7):
                sig += np.sin(2 * np.pi * h * ff * t + ph * h) / (h ** 1.7)
    atk, rel = 0.45, 0.8
    env = np.minimum(t / atk, 1.0) * np.clip((dur - t) / rel, 0, 1)
    return sig * env


def synth_music(dur: float, sid: str, cuts: List[float]) -> Tuple[np.ndarray, float]:
    mood = MOODS[sid]
    bpm = plan_bpm(mood["bpm"], cuts)
    spb = 60.0 / bpm
    n = int(dur * SR)
    L, R = np.zeros(n, np.float32), np.zeros(n, np.float32)
    bar = spb * 4
    nb = int(math.ceil(dur / bar)) + 1
    rs = np.random.default_rng(7)
    for b in range(nb):
        ch = mood["chords"][b % len(mood["chords"])]
        t0 = b * bar
        seg = bar + 0.9
        fr = [hz(m) for m in ch]
        for side, buf, seed in (("L", L, 11 + b), ("R", R, 53 + b)):
            pad = _pad_note(fr, seg, seed) * 0.05 * mood["pad"]
            sub = np.sin(2 * np.pi * hz(ch[0] - 12) * np.arange(len(pad)) / SR).astype(np.float32)
            env = np.minimum(np.arange(len(pad)) / SR / 0.3, 1.0) * np.clip((seg - np.arange(len(pad)) / SR) / 0.7, 0, 1)
            pad = pad + sub * env * 0.16 * mood["sub"]
            i0 = int(t0 * SR)
            if i0 < n:
                m_ = min(len(pad), n - i0)
                buf[i0:i0 + m_] += pad[:m_]
    pat = [0, 2, 1, 3, 2, 1, 3, 2]
    sub_div = spb / 2
    for k in range(int(dur / sub_div)):
        t = k * sub_div
        ch = mood["chords"][int(t // bar) % len(mood["chords"])]
        note = ch[pat[k % len(pat)]] + 24
        if mood["pluck"] <= 0 or (k % 2 == 1 and mood["pluck"] < 0.4):
            continue
        d_ = 0.55
        tt = np.arange(int(d_ * SR), dtype=np.float32) / SR
        f = hz(note)
        w = (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 6.5) + 0.35 * np.sin(4 * np.pi * f * tt) * np.exp(-tt * 10) + 0.12 * np.sin(6 * np.pi * f * tt) * np.exp(-tt * 14))
        w *= np.minimum(tt / 0.004, 1.0) * 0.07 * mood["pluck"] * (1.0 if k % 2 == 0 else 0.7)
        i0 = int(t * SR)
        m_ = min(len(w), n - i0)
        if m_ <= 0:
            continue
        pan = 0.35 if k % 2 == 0 else 0.65
        L[i0:i0 + m_] += w[:m_] * (1 - pan) * 1.4
        R[i0:i0 + m_] += w[:m_] * pan * 1.4
    if mood["kick"] > 0:
        for k in range(int(dur / spb)):
            if mood["kick"] < 0.3 and k % 2:
                continue
            tt = np.arange(int(0.22 * SR), dtype=np.float32) / SR
            fr_ = 48 + 70 * np.exp(-tt * 28)
            ph = 2 * np.pi * np.cumsum(fr_) / SR
            w = np.sin(ph) * np.exp(-tt * 15) * 0.22 * mood["kick"]
            i0 = int(k * spb * SR)
            m_ = min(len(w), n - i0)
            if m_ > 0:
                L[i0:i0 + m_] += w[:m_]
                R[i0:i0 + m_] += w[:m_]
    if mood["hat"] > 0:
        for k in range(int(dur / sub_div)):
            if k % 2 == 0:
                continue
            nz = rs.standard_normal(int(0.03 * SR)).astype(np.float32)
            nz = np.diff(nz, prepend=0) * np.exp(-np.arange(len(nz)) / SR * 140) * 0.05 * mood["hat"]
            i0 = int(k * sub_div * SR)
            m_ = min(len(nz), n - i0)
            if m_ > 0:
                L[i0:i0 + m_] += nz[:m_] * 0.8
                R[i0:i0 + m_] += nz[:m_] * 1.1
    fin = np.minimum(np.arange(n) / SR / 0.6, 1.0)
    fout = np.clip((dur - np.arange(n) / SR) / 1.1, 0, 1)
    env = (fin * fout).astype(np.float32)
    return np.stack([L * env, R * env]), bpm


def room_tone(n: int, seed: int = 3) -> np.ndarray:
    """Pink-ish noise floor so pauses never go digital-dead (professional 'room tone')."""
    rs = np.random.default_rng(seed)
    w = rs.standard_normal(n).astype(np.float32)
    spec = np.fft.rfft(w)
    f = np.fft.rfftfreq(n, 1 / SR)
    spec /= np.sqrt(np.maximum(f, 40.0) / 40.0)
    spec[f > 9000] *= 0.2
    p = np.fft.irfft(spec, n).astype(np.float32)
    return p / (np.sqrt(np.mean(p ** 2)) + 1e-9)


def sfx_hit(sr: int = SR, gain_peak: float = 0.2) -> np.ndarray:
    """Soft cinematic sub-hit (used 1-2x per video max, after a silence): 55 Hz thump + filtered noise tail."""
    n = int(0.55 * sr)
    t = np.arange(n, dtype=np.float32) / sr
    fr = 52 + 46 * np.exp(-t * 22)
    body = np.sin(2 * np.pi * np.cumsum(fr) / sr) * np.exp(-t * 7.5)
    rs = np.random.default_rng(5)
    nz = rs.standard_normal(n).astype(np.float32)
    nz = np.convolve(nz, np.ones(24) / 24, mode="same") * np.exp(-t * 11) * 0.5
    w = body + nz
    return w / (np.abs(w).max() + 1e-9) * gain_peak
