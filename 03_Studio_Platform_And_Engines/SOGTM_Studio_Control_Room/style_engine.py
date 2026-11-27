"""style_engine.py - real per-style scene renderer + per-frame motion for SOGTM Personal Studio.

Pure PIL + stdlib.  Public API
-----------------------------
    SUPPORTED_STYLES : list[str]
    DEFAULT_PALETTES : dict[str, list[str]]
    render_scene(style_id, palette, label, vo, shot_idx, total_shots, width, height, stage="after") -> Image (RGB)
    apply_frame_fx(style_id, scene, u, t, width, height, label="", palette=None, shot_idx=0) -> Image (RGB)
    draw_label_pill(img, label, palette, scale=1.0, alpha=1.0, style_id=None, shot_idx=0) -> Image (RGB)
    effective_label(style_id, label, vo) -> str

Recommended integration (label pop-in animated by the fx layer):
    lab   = effective_label(sid, label, vo)
    scene = render_scene(sid, pal, "", vo, i, n, w, h)            # label left empty
    frame = apply_frame_fx(sid, scene, u, t, w, h, label=lab, palette=pal, shot_idx=i)
Static stills: render_scene(sid, pal, lab, vo, i, n, w, h).

Design coordinates: landscape scenes are authored in a virtual 1280x562 "safe stage"
(the top 78% of a 1280x720 frame).  Nothing but background is drawn below 78% of the
frame height (subtitle zone).  Portrait frames map the stage centred in the upper area.
"""
from __future__ import annotations

import functools
import math
import random
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps

try:
    import nusanet_25_catalog as _n25
except Exception:
    _n25 = None


def _b_spec(style_id: str, shot_zero_idx: int) -> dict:
    if _n25 is not None and style_id in _n25.NUSANET_25_STYLES:
        b_list = _n25.NUSANET_25_STYLES[style_id].get("babak") or []
        if b_list:
            return b_list[int(shot_zero_idx) % len(b_list)]
    return {}

HERE = Path(__file__).resolve().parent
FONT_DIR = HERE / "fonts"
SS = 2                      # supersampling factor for scene rendering
SAFE_FRAC = 0.78            # bottom 22% reserved for subtitles
BICUBIC = Image.Resampling.BICUBIC
BILINEAR = Image.Resampling.BILINEAR
LANCZOS = Image.Resampling.LANCZOS

DEFAULT_PALETTES: dict[str, list[str]] = {
    "sogtm_level3": ["#0B1120", "#1E293B", "#057A7C", "#F59E0B", "#FFFFFF"],
    "flat2d_story": ["#0F1E3A", "#15254E", "#057A7C", "#5CE1E6", "#F8FAFC"],
    "lemo_lighttable": ["#181615", "#292524", "#EF4444", "#FBBF24", "#F5F5F4"],
    "lemo_watercolor": ["#FBF9F5", "#2D3A3A", "#2A9D8F", "#E76F51", "#E9C46A"],
    "cartoon_3d_flow": ["#1E3A2F", "#3B7A57", "#F4C430", "#E05A47", "#FFFDF7"],
    "kokbisa_metaphor": ["#121638", "#272F6B", "#00C2CB", "#FF6B6B", "#FFE66D"],
    "halftone_collage": ["#F4EFE6", "#1F2421", "#D94E34", "#2B6CB0", "#E9C46A"],
    "gsap_kinetic": ["#090D16", "#131C2E", "#10B981", "#34D399", "#FFFFFF"],
    "lemo_risograph": ["#F6F1E7", "#111827", "#FF4D4D", "#0066FF", "#FFB800"],
    "whiteboard_doodle": ["#FCFBF7", "#1E293B", "#0F766E", "#EA580C", "#E2E8F0"],
    "hpl_teal": ["#FFFFFF", "#E6F4F4", "#0F8B8D", "#14B8A6", "#0F172A"],
    "ui_walkthrough_4x": ["#090D16", "#162033", "#38BDF8", "#818CF8", "#F8FAFC"],
    "onetake_carry": ["#F7F4EB", "#1E2430", "#2563EB", "#EA580C", "#0F172A"],
    "lemo_blueprint": ["#0A2540", "#103B66", "#60A5FA", "#FFFFFF", "#BAE6FD"],
    "lemo_papercut": ["#2B192E", "#512D4D", "#E85D04", "#FAA307", "#FFF8F0"],
    "lemo_satellite": ["#040B14", "#0B1D30", "#06B6D4", "#22C55E", "#E2E8F0"],
    "lemo_teardown": ["#0F172A", "#1E293B", "#F97316", "#38BDF8", "#F8FAFC"],
    "isometric_tech": ["#0B132B", "#1C2541", "#3A506B", "#5BC0BE", "#FFFFFF"],
    "manim_science": ["#050811", "#111827", "#60A5FA", "#FBBF24", "#F9FAFB"],
    "motionmaxxing_keynote": ["#07090E", "#121722", "#14B8A6", "#F8FAFC", "#94A3B8"],
    "openmontage_doc": ["#0B0F17", "#1C2434", "#D97706", "#38BDF8", "#F1F5F9"],
    "vertical_shorts": ["#0F172A", "#1E1B4B", "#06B6D4", "#F43F5E", "#FFFFFF"],
    "chat_scenario": ["#0B141A", "#1F2C34", "#25A18E", "#F59E0B", "#F8FAFC"],
    "data_infographic": ["#F8FAFC", "#E2E8F0", "#0F8B8D", "#F59E0B", "#0F172A"],
    "chalkboard": ["#1F3B2D", "#2A4D3A", "#F5F5DC", "#F2C94C", "#FFFFFF"],
}
SUPPORTED_STYLES: list[str] = list(DEFAULT_PALETTES)
GENERIC_PALETTE = ["#0F172A", "#1E293B", "#14B8A6", "#F59E0B", "#F8FAFC"]

# ----------------------------------------------------------------------------- utils

def _clamp(x, a=0.0, b=1.0):
    return a if x < a else b if x > b else x


def ease_io(x):
    """easeInOutCubic"""
    x = _clamp(x)
    return 4 * x * x * x if x < 0.5 else 1 - ((-2 * x + 2) ** 3) / 2


def ease_out_cubic(x):
    x = _clamp(x)
    return 1 - (1 - x) ** 3


def ease_out_back(x, s=1.70158):
    x = _clamp(x)
    c3 = s + 1
    return 1 + c3 * (x - 1) ** 3 + s * (x - 1) ** 2


def rgb(c):
    if isinstance(c, (tuple, list)):
        return tuple(int(v) for v in c[:3])
    s = str(c).strip().lstrip("#")
    if len(s) == 3:
        s = "".join(ch * 2 for ch in s)
    try:
        return tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))
    except ValueError:
        return (128, 128, 128)


def rgba(c, a=255):
    r = rgb(c)
    return (r[0], r[1], r[2], int(_clamp(a, 0, 255)))


def mix(a, b, t):
    a, b = rgb(a), rgb(b)
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def lum(c):
    def ch(v):
        v /= 255.0
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = rgb(c)
    return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b)


def contrast(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def best_text(bg, cands):
    best, bc = None, -1
    for c in cands:
        cc = contrast(bg, c)
        if cc > bc:
            best, bc = rgb(c), cc
    return best


def _norm_pal(style_id, palette):
    base = DEFAULT_PALETTES.get(style_id, GENERIC_PALETTE)
    pal = list(palette or [])
    pal = [p for p in pal if p]
    while len(pal) < 5:
        pal.append(base[len(pal)])
    return [rgb(p) for p in pal[:5]]


@functools.lru_cache(maxsize=256)
def _font(weight, px):
    name = {"r": "Regular", "m": "Medium", "s": "SemiBold", "b": "Bold", "x": "ExtraBold"}.get(weight, "SemiBold")
    try:
        return ImageFont.truetype(str(FONT_DIR / f"Poppins-{name}.ttf"), max(6, int(round(px))))
    except OSError:
        try:
            return ImageFont.load_default(size=max(6, int(round(px))))
        except TypeError:
            return ImageFont.load_default()


def _spaced_width(font, s, track):
    if not s:
        return 0.0
    return sum(font.getlength(ch) for ch in s) + font.size * track * (len(s) - 1)


def _draw_spaced(d, x, y, s, font, fill, track=0.04, align="l"):
    """draw text with positive tracking; (x,y) = anchor x, vertical middle."""
    tw = _spaced_width(font, s, track)
    if align == "m":
        x -= tw / 2
    elif align == "r":
        x -= tw
    tr = font.size * track
    for ch in s:
        d.text((x, y), ch, font=font, fill=fill, anchor="lm")
        x += font.getlength(ch) + tr
    return tw


@functools.lru_cache(maxsize=4)
def _radial_falloff():
    """256x256 L: 255 in the centre falling smoothly to 0 at the inscribed circle."""
    g = Image.radial_gradient("L")
    lut = []
    for v in range(256):
        x = 1.0 - min(1.0, v / 181.0)
        lut.append(int(255 * (x ** 1.8)))
    return g.point(lut)


@functools.lru_cache(maxsize=4)
def _radial_dist():
    """256x256 L: 0 at centre, 255 at the inscribed circle (clipped beyond)."""
    g = Image.radial_gradient("L")
    return g.point([min(255, int(v * 255 / 181)) for v in range(256)])


@functools.lru_cache(maxsize=16)
def _lin_mask(w, h, horizontal=False):
    g = Image.linear_gradient("L")
    if horizontal:
        g = g.rotate(90, expand=True).transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    return g.resize((max(1, w), max(1, h)), BILINEAR)


def grad_img(w, h, c0, c1, horizontal=False):
    w, h = max(1, int(w)), max(1, int(h))
    return Image.composite(Image.new("RGB", (w, h), rgb(c1)), Image.new("RGB", (w, h), rgb(c0)), _lin_mask(w, h, horizontal))


def _scale_alpha(mask, a):
    a = _clamp(a)
    if a >= 0.999:
        return mask
    return mask.point([int(v * a) for v in range(256)])


# ----------------------------------------------------------------------------- canvas

class Ctx:
    """Supersampled drawing canvas with a virtual 1280x562 stage coordinate system."""

    def __init__(self, w, h, pal, shot_idx=0, total=1, ss=SS, make_img=True):
        self.w, self.h = int(w), int(h)
        self.ss = ss
        self.W, self.H = self.w * ss, self.h * ss
        self.pal = [rgb(c) for c in pal]
        self.vert = self.h > self.w
        self.unit = min(self.w, self.h) / 720.0 * ss
        self.DW = self.W / self.unit
        self.DH = self.H / self.unit
        self.SAFE = self.DH * SAFE_FRAC
        self.i = int(shot_idx)
        self.n = max(1, int(total))
        self.rng = random.Random(7919 * (self.i + 1) + 13)
        self.virtual()
        self._stack = []
        if make_img:
            self.img = Image.new("RGB", (self.W, self.H), self.pal[0])
            self.d = ImageDraw.Draw(self.img, "RGBA")

    # --- coordinate systems
    def virtual(self, fv=0.66):
        if self.vert:
            self.f = fv
            self.ox = (self.DW - 1280 * self.f) / 2
            self.oy = self.DH * 0.40 - 281 * self.f
        else:
            self.f = 1.0
            self.ox = (self.DW - 1280) / 2
            self.oy = (self.SAFE - 562) / 2
        self._ext()

    def direct(self):
        self.f, self.ox, self.oy = 1.0, 0.0, 0.0
        self._ext()

    def _ext(self):
        self.VL = -self.ox / self.f
        self.VR = (self.DW - self.ox) / self.f
        self.VT = -self.oy / self.f
        self.VB = (self.DH - self.oy) / self.f
        self.VS = (self.SAFE - self.oy) / self.f      # virtual y of the subtitle line

    def X(self, x):
        return (self.ox + x * self.f) * self.unit

    def Y(self, y):
        return (self.oy + y * self.f) * self.unit

    def S(self, v):
        return v * self.f * self.unit

    def P(self, pts):
        return [(self.X(x), self.Y(y)) for x, y in pts]

    def B(self, x0, y0, x1, y1):
        a, b, c, d = self.X(x0), self.Y(y0), self.X(x1), self.Y(y1)
        return [min(a, c), min(b, d), max(a, c), max(b, d)]

    def final_px(self, x, y):
        return (self.X(x) / self.ss, self.Y(y) / self.ss)

    # --- primitives (virtual coords)
    def rect(self, x0, y0, x1, y1, fill, r=0):
        b = self.B(x0, y0, x1, y1)
        if b[2] - b[0] < 0.5 or b[3] - b[1] < 0.5:
            return
        if r > 0:
            rr = min(self.S(r), (b[2] - b[0]) / 2 - 0.01, (b[3] - b[1]) / 2 - 0.01)
            self.d.rounded_rectangle(b, radius=max(0, rr), fill=_cc(fill))
        else:
            self.d.rectangle(b, fill=_cc(fill))

    def ell(self, cx, cy, rx, ry=None, fill=(255, 255, 255)):
        ry = rx if ry is None else ry
        self.d.ellipse(self.B(cx - rx, cy - ry, cx + rx, cy + ry), fill=_cc(fill))

    def poly(self, pts, fill):
        if len(pts) >= 3:
            self.d.polygon(self.P(pts), fill=_cc(fill))

    def line(self, pts, fill, w=2, cap=True):
        pp = self.P(pts)
        ww = max(1, int(round(self.S(w))))
        self.d.line(pp, fill=_cc(fill), width=ww, joint="curve")
        if cap and ww > 3:
            r = ww / 2
            for (x, y) in (pp[0], pp[-1]):
                self.d.ellipse((x - r, y - r, x + r, y + r), fill=_cc(fill))

    def dashed(self, p0, p1, fill, w=2, dash=10, gap=8):
        x0, y0 = p0
        x1, y1 = p1
        L = math.hypot(x1 - x0, y1 - y0)
        if L < 1:
            return
        ux, uy = (x1 - x0) / L, (y1 - y0) / L
        s = 0.0
        while s < L:
            e = min(L, s + dash)
            self.line([(x0 + ux * s, y0 + uy * s), (x0 + ux * e, y0 + uy * e)], fill, w, cap=False)
            s = e + gap

    def arc(self, cx, cy, r, a0, a1, fill, w=3):
        self.d.arc(self.B(cx - r, cy - r, cx + r, cy + r), a0, a1, fill=_cc(fill), width=max(1, int(self.S(w))))

    def pie(self, cx, cy, r, a0, a1, fill):
        self.d.pieslice(self.B(cx - r, cy - r, cx + r, cy + r), a0, a1, fill=_cc(fill))

    def limb(self, p0, p1, w, fill):
        self.line([p0, p1], fill, w, cap=True)

    def text(self, x, y, s, size, fill, wt="s", align="l", track=0.04):
        font = _font(wt, self.S(size))
        tw = _draw_spaced(self.d, self.X(x), self.Y(y), s, font, _cc(fill), track, align)
        return tw / (self.f * self.unit)

    def text_w(self, s, size, wt="s", track=0.04):
        font = _font(wt, self.S(size))
        return _spaced_width(font, s, track) / (self.f * self.unit)

    # --- compositing helpers
    def _shape_px(self, s):
        k = s[0]
        if k == "r":
            return ("r", self.B(*s[1:5]), self.S(s[5]) if len(s) > 5 else 0)
        if k == "e":
            cx, cy, rx = s[1], s[2], s[3]
            ry = s[4] if len(s) > 4 else rx
            return ("e", self.B(cx - rx, cy - ry, cx + rx, cy + ry), 0)
        return ("p", self.P(s[1]), 0)

    def shadow(self, shapes, blur=14, alpha=90, dx=0, dy=8, color=(0, 0, 0)):
        px = [self._shape_px(s) for s in shapes]
        xs, ys = [], []
        for k, g, _ in px:
            if k == "p":
                xs += [p[0] for p in g]
                ys += [p[1] for p in g]
            else:
                xs += [g[0], g[2]]
                ys += [g[1], g[3]]
        bl = max(1.0, self.S(blur))
        pad = int(bl * 3) + 4
        ox, oy = self.S(dx), self.S(dy)
        x0 = int(max(0, min(xs) + ox - pad))
        y0 = int(max(0, min(ys) + oy - pad))
        x1 = int(min(self.W, max(xs) + ox + pad))
        y1 = int(min(self.H, max(ys) + oy + pad))
        if x1 - x0 < 2 or y1 - y0 < 2:
            return
        m = Image.new("L", (x1 - x0, y1 - y0), 0)
        md = ImageDraw.Draw(m)
        sx, sy = ox - x0, oy - y0
        for k, g, r in px:
            if k == "p":
                md.polygon([(p[0] + sx, p[1] + sy) for p in g], fill=255)
            else:
                bb = [g[0] + sx, g[1] + sy, g[2] + sx, g[3] + sy]
                if k == "e":
                    md.ellipse(bb, fill=255)
                elif r > 0:
                    md.rounded_rectangle(bb, radius=min(r, (bb[2] - bb[0]) / 2 - .01, (bb[3] - bb[1]) / 2 - .01), fill=255)
                else:
                    md.rectangle(bb, fill=255)
        m = m.filter(ImageFilter.GaussianBlur(bl))
        m = _scale_alpha(m, alpha / 255.0)
        self.img.paste(rgb(color), (x0, y0, x1, y1), m)

    def glow(self, cx, cy, r, color, alpha=120, ry=None):
        R = int(self.S(r))
        Ry = int(self.S(ry)) if ry else R
        if R < 2 or Ry < 2:
            return
        m = _radial_falloff().resize((2 * R, 2 * Ry), BILINEAR)
        m = _scale_alpha(m, alpha / 255.0)
        self.img.paste(rgb(color), (int(self.X(cx)) - R, int(self.Y(cy)) - Ry), m)

    def grad_rect(self, x0, y0, x1, y1, c0, c1, horizontal=False, r=0):
        b = [int(round(v)) for v in self.B(x0, y0, x1, y1)]
        w, h = b[2] - b[0], b[3] - b[1]
        if w < 1 or h < 1:
            return
        g = grad_img(w, h, c0, c1, horizontal)
        if r > 0:
            m = Image.new("L", (w, h), 0)
            ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), radius=min(self.S(r), w / 2 - .01, h / 2 - .01), fill=255)
            self.img.paste(g, (b[0], b[1]), m)
        else:
            self.img.paste(g, (b[0], b[1]))

    def fill_v(self, c0, c1, y0=None, y1=None):
        """vertical gradient across the full canvas width between virtual y0..y1 (None = canvas edge)."""
        py0 = 0 if y0 is None else int(max(0, self.Y(y0)))
        py1 = self.H if y1 is None else int(min(self.H, self.Y(y1)))
        if py1 - py0 < 1:
            return
        self.img.paste(grad_img(self.W, py1 - py0, c0, c1), (0, py0))

    def shaded(self, box, color, shape="e", r=0, hl=(0.34, 0.28), light=0.38, dark=0.42):
        b = [int(round(v)) for v in self.B(*box)]
        w, h = b[2] - b[0], b[3] - b[1]
        if w < 2 or h < 2:
            return
        g = _radial_dist().resize((2 * w, 2 * h), BILINEAR)
        cx, cy = int(w - hl[0] * w), int(h - hl[1] * h)
        g = g.crop((cx, cy, cx + w, cy + h))
        col = ImageOps.colorize(g, black=mix(color, (255, 255, 255), light), white=mix(color, (0, 0, 0), dark))
        m = Image.new("L", (w, h), 0)
        md = ImageDraw.Draw(m)
        if shape == "e":
            md.ellipse((0, 0, w - 1, h - 1), fill=255)
        else:
            md.rounded_rectangle((0, 0, w - 1, h - 1), radius=min(self.S(r), w / 2 - .01, h / 2 - .01), fill=255)
        self.img.paste(col, (b[0], b[1]), m)

    def set_img(self, im):
        self.img = im
        self.d = ImageDraw.Draw(self.img, "RGBA")

    def grain(self, amt=10, scale=1):
        n = Image.effect_noise((max(1, self.W // scale), max(1, self.H // scale)), amt)
        if scale > 1:
            n = n.resize((self.W, self.H), BICUBIC)
        self.set_img(ImageChops.add(self.img, Image.merge("RGB", (n, n, n)), 1.0, -128))

    def begin_layer(self):
        self._stack.append((self.img, self.d))
        lay = Image.new("RGBA", (self.W, self.H), (0, 0, 0, 0))
        self.img = lay
        self.d = ImageDraw.Draw(lay)

    def end_layer(self, clip=None, clip_r=0, opacity=1.0, blur=0):
        lay = self.img
        self.img, self.d = self._stack.pop()
        a = lay.getchannel("A")
        if clip is not None:
            cm = Image.new("L", (self.W, self.H), 0)
            b = self.B(*clip)
            ImageDraw.Draw(cm).rounded_rectangle(b, radius=min(self.S(clip_r), (b[2] - b[0]) / 2 - .01, (b[3] - b[1]) / 2 - .01), fill=255)
            a = ImageChops.multiply(a, cm)
        if blur:
            a = a.filter(ImageFilter.GaussianBlur(self.S(blur)))
            lay = lay.filter(ImageFilter.GaussianBlur(self.S(blur)))
        if opacity < 1:
            a = _scale_alpha(a, opacity)
        self.img.paste(lay.convert("RGB"), (0, 0), a)

    def paste_sprite(self, sprite, cx, cy, angle=0.0, shadow=None):
        """sprite: RGBA px image; (cx,cy) virtual centre; shadow=(blur, alpha, dx, dy)."""
        sp = sprite.rotate(angle, resample=BICUBIC, expand=True) if angle else sprite
        x = int(self.X(cx) - sp.width / 2)
        y = int(self.Y(cy) - sp.height / 2)
        if shadow:
            bl, al, dx, dy = shadow
            pad = int(self.S(bl) * 3) + 2
            a = sp.getchannel("A")
            m = Image.new("L", (sp.width + 2 * pad, sp.height + 2 * pad), 0)
            m.paste(a, (pad, pad))
            m = _scale_alpha(m.filter(ImageFilter.GaussianBlur(self.S(bl))), al / 255.0)
            self.img.paste((0, 0, 0), (x - pad + int(self.S(dx)), y - pad + int(self.S(dy))), m)
        self.img.paste(sp.convert("RGB"), (x, y), sp.getchannel("A"))

    def sprite(self, vw, vh):
        """new transparent sprite sized in virtual units; returns (img, draw, k=px per virtual unit)."""
        im = Image.new("RGBA", (max(2, int(self.S(vw))), max(2, int(self.S(vh)))), (0, 0, 0, 0))
        return im, ImageDraw.Draw(im, "RGBA"), self.S(1)


def _cc(c):
    if isinstance(c, (tuple, list)):
        return tuple(int(v) for v in c)
    return rgb(c)


# ----------------------------------------------------------------------------- glyph icons

def glyph(c: Ctx, kind, cx, cy, s, col, bg):
    """flat icon glyphs (no strokes), s = nominal size in virtual units."""
    h = s / 2
    if kind == "chat":
        c.rect(cx - h, cy - h * 0.72, cx + h, cy + h * 0.5, col, r=s * 0.2)
        c.poly([(cx - h * 0.55, cy + h * 0.35), (cx - h * 0.62, cy + h * 0.9), (cx - h * 0.05, cy + h * 0.42)], col)
        for k in (-1, 0, 1):
            c.ell(cx + k * h * 0.42, cy - h * 0.1, s * 0.07, fill=bg)
    elif kind == "mail":
        c.rect(cx - h, cy - h * 0.66, cx + h, cy + h * 0.66, col, r=s * 0.08)
        c.line([(cx - h * 0.82, cy - h * 0.45), (cx, cy + h * 0.12), (cx + h * 0.82, cy - h * 0.45)], bg, s * 0.08)
    elif kind == "ticket":
        c.rect(cx - h, cy - h * 0.55, cx + h, cy + h * 0.55, col, r=s * 0.08)
        c.ell(cx - h, cy, s * 0.13, fill=bg)
        c.ell(cx + h, cy, s * 0.13, fill=bg)
        for k in range(4):
            yy = cy - h * 0.42 + k * h * 0.28
            c.rect(cx + h * 0.28, yy, cx + h * 0.36, yy + h * 0.14, bg)
        c.rect(cx - h * 0.6, cy - h * 0.2, cx + h * 0.05, cy - h * 0.06, bg, r=2)
        c.rect(cx - h * 0.6, cy + h * 0.08, cx - h * 0.1, cy + h * 0.22, bg, r=2)
    elif kind == "check":
        c.ell(cx, cy, h, fill=col)
        c.line([(cx - h * 0.45, cy + h * 0.02), (cx - h * 0.1, cy + h * 0.36), (cx + h * 0.48, cy - h * 0.34)], bg, s * 0.11)
    elif kind == "cross":
        c.ell(cx, cy, h, fill=col)
        c.line([(cx - h * 0.36, cy - h * 0.36), (cx + h * 0.36, cy + h * 0.36)], bg, s * 0.11)
        c.line([(cx + h * 0.36, cy - h * 0.36), (cx - h * 0.36, cy + h * 0.36)], bg, s * 0.11)
    elif kind == "clock":
        c.ell(cx, cy, h, fill=col)
        c.line([(cx, cy), (cx, cy - h * 0.6)], bg, s * 0.09)
        c.line([(cx, cy), (cx + h * 0.42, cy + h * 0.15)], bg, s * 0.09)
        c.ell(cx, cy, s * 0.07, fill=bg)
    elif kind == "gear":
        pts = []
        for k in range(32):
            a = k / 32 * math.tau
            r = h if (k // 2) % 2 == 0 else h * 0.76
            pts.append((cx + math.cos(a) * r, cy + math.sin(a) * r))
        c.poly(pts, col)
        c.ell(cx, cy, h * 0.34, fill=bg)
    elif kind == "people":
        c.ell(cx - h * 0.38, cy - h * 0.38, h * 0.27, fill=col)
        c.ell(cx + h * 0.38, cy - h * 0.38, h * 0.27, fill=col)
        c.pie(cx - h * 0.38, cy + h * 0.5, h * 0.48, 180, 360, col)
        c.pie(cx + h * 0.38, cy + h * 0.5, h * 0.48, 180, 360, col)
    elif kind == "doc":
        c.poly([(cx - h * 0.7, cy - h), (cx + h * 0.35, cy - h), (cx + h * 0.7, cy - h * 0.65), (cx + h * 0.7, cy + h), (cx - h * 0.7, cy + h)], col)
        c.poly([(cx + h * 0.35, cy - h), (cx + h * 0.7, cy - h * 0.65), (cx + h * 0.35, cy - h * 0.65)], bg)
        for k in range(3):
            yy = cy - h * 0.25 + k * h * 0.38
            c.rect(cx - h * 0.45, yy, cx + h * (0.45 - 0.2 * (k == 2)), yy + h * 0.13, bg, r=2)
    elif kind == "phone":
        c.rect(cx - h * 0.56, cy - h, cx + h * 0.56, cy + h, col, r=s * 0.12)
        c.rect(cx - h * 0.44, cy - h * 0.8, cx + h * 0.44, cy + h * 0.66, bg, r=s * 0.04)
        c.ell(cx, cy + h * 0.83, s * 0.05, fill=bg)
    elif kind == "warn":
        c.poly([(cx, cy - h), (cx + h, cy + h * 0.8), (cx - h, cy + h * 0.8)], col)
        c.rect(cx - s * 0.05, cy - h * 0.35, cx + s * 0.05, cy + h * 0.3, bg, r=2)
        c.ell(cx, cy + h * 0.55, s * 0.06, fill=bg)
    elif kind == "bolt":
        c.poly([(cx + h * 0.15, cy - h), (cx - h * 0.55, cy + h * 0.12), (cx - h * 0.02, cy + h * 0.12),
                (cx - h * 0.2, cy + h), (cx + h * 0.55, cy - h * 0.15), (cx + h * 0.02, cy - h * 0.15)], col)
    elif kind == "heart":
        c.ell(cx - h * 0.45, cy - h * 0.25, h * 0.5, fill=col)
        c.ell(cx + h * 0.45, cy - h * 0.25, h * 0.5, fill=col)
        c.poly([(cx - h * 0.93, cy - h * 0.1), (cx + h * 0.93, cy - h * 0.1), (cx, cy + h * 0.9)], col)
    elif kind == "funnel":
        c.poly([(cx - h, cy - h * 0.7), (cx + h, cy - h * 0.7), (cx + h * 0.2, cy + h * 0.15), (cx + h * 0.2, cy + h * 0.8),
                (cx - h * 0.2, cy + h * 0.95), (cx - h * 0.2, cy + h * 0.15)], col)
    elif kind == "pin":
        c.ell(cx, cy - h * 0.25, h * 0.62, fill=col)
        c.poly([(cx - h * 0.52, cy - h * 0.05), (cx + h * 0.52, cy - h * 0.05), (cx, cy + h)], col)
        c.ell(cx, cy - h * 0.25, h * 0.24, fill=bg)
    elif kind == "chart":
        for k, hh in enumerate((0.4, 0.7, 1.0)):
            x0 = cx - h + k * h * 0.72
            c.rect(x0, cy + h - 2 * h * hh, x0 + h * 0.5, cy + h, col, r=2)
    elif kind == "shield":
        c.poly([(cx, cy - h), (cx + h * 0.85, cy - h * 0.6), (cx + h * 0.7, cy + h * 0.3), (cx, cy + h),
                (cx - h * 0.7, cy + h * 0.3), (cx - h * 0.85, cy - h * 0.6)], col)
        c.line([(cx - h * 0.35, cy), (cx - h * 0.05, cy + h * 0.3), (cx + h * 0.4, cy - h * 0.3)], bg, s * 0.1)
    else:  # dot
        c.ell(cx, cy, h * 0.6, fill=col)


# ----------------------------------------------------------------------------- characters

SKINS = [(232, 180, 140), (196, 134, 96), (242, 200, 166), (170, 113, 80)]
HAIRS = [(28, 25, 23), (60, 40, 30), (20, 20, 28)]


def flat_person(c: Ctx, x, fy, sc, shirt, pants, skin, hair, facing=1, pose="stand", hijab=None, sit=False, folder=None):
    """Flat 2D office character, no strokes. (x, fy) = feet position (virtual)."""
    F = 1 if facing >= 0 else -1

    def P(dx, dy):
        return (x + dx * sc * F, fy + dy * sc)

    dark = (31, 41, 55)
    hip = -150 if sit else -122
    sh = hip - 108
    hc = sh - 46
    back_shirt = mix(shirt, (0, 0, 0), 0.18)
    # legs
    if sit:
        c.limb(P(-6, hip + 4), P(68, hip + 6), 28 * sc, mix(pants, (0, 0, 0), 0.15))
        c.limb(P(68, hip + 6), P(72, -10), 25 * sc, mix(pants, (0, 0, 0), 0.15))
        c.limb(P(6, hip + 2), P(78, hip + 2), 28 * sc, pants)
        c.limb(P(78, hip + 2), P(84, -10), 25 * sc, pants)
        c.ell(*P(92, -6), 19 * sc, 8 * sc, fill=dark)
        c.ell(*P(80, -6), 19 * sc, 8 * sc, fill=mix(dark, (0, 0, 0), .3))
    else:
        c.limb(P(-12, hip), P(-14, -12), 26 * sc, mix(pants, (0, 0, 0), 0.15))
        c.limb(P(10, hip), P(12, -12), 26 * sc, pants)
        c.ell(*P(-6, -6), 19 * sc, 8 * sc, fill=mix(dark, (0, 0, 0), .3))
        c.ell(*P(20, -6), 19 * sc, 8 * sc, fill=dark)
    arms = {
        "stand": ((-4, 54, -2, 102), (6, 54, 8, 102)),
        "point": ((-4, 54, -2, 102), (46, -16, 90, -46)),
        "present": ((-4, 54, -2, 102), (44, 34, 88, 14)),
        "type": ((26, 54, 70, 62), (32, 52, 80, 58)),
        "hold": ((16, 56, 54, 44), (22, 56, 64, 40)),
        "chest": ((-4, 54, -2, 102), (24, 56, 14, 30)),
    }[pose]
    bsh = (-20, sh + 12)
    fsh = (20, sh + 12)
    (be_x, be_y, bh_x, bh_y), (fe_x, fe_y, fh_x, fh_y) = arms
    # back arm
    c.limb(P(*bsh), P(bsh[0] + be_x, bsh[1] + be_y), 20 * sc, back_shirt)
    c.limb(P(bsh[0] + be_x, bsh[1] + be_y), P(bsh[0] + bh_x, bsh[1] + bh_y), 18 * sc, back_shirt)
    c.ell(*P(bsh[0] + bh_x, bsh[1] + bh_y), 10 * sc, fill=mix(skin, (0, 0, 0), .1))
    # torso
    c.rect(x - 38 * sc, fy + (sh - 8) * sc, x + 38 * sc, fy + (hip + 12) * sc, shirt, r=26 * sc)
    c.poly([P(-12, sh - 6), P(12, sh - 6), P(0, sh + 14)], mix(shirt, (255, 255, 255), 0.55))
    # neck + hijab back
    if hijab is not None:
        c.ell(*P(2, hc + 4), 41 * sc, 44 * sc, fill=hijab)
        c.poly([P(-36, hc + 10), P(38, hc + 10), P(42, sh + 18), P(-40, sh + 18)], hijab)
    else:
        c.rect(x - 8 * sc, fy + (sh - 18) * sc, x + 8 * sc, fy + (sh + 2) * sc, mix(skin, (0, 0, 0), .12))
    # front arm
    c.limb(P(*fsh), P(fsh[0] + fe_x, fsh[1] + fe_y), 20 * sc, shirt)
    c.limb(P(fsh[0] + fe_x, fsh[1] + fe_y), P(fsh[0] + fh_x, fsh[1] + fh_y), 18 * sc, shirt)
    hand = P(fsh[0] + fh_x, fsh[1] + fh_y)
    c.ell(*hand, 10.5 * sc, fill=skin)
    # head
    if hijab is not None:
        c.ell(*P(6, hc), 25 * sc, 28 * sc, fill=skin)
    else:
        c.ell(*P(0, hc), 31 * sc, fill=skin)
        c.ell(*P(-28, hc + 2), 7 * sc, 9 * sc, fill=mix(skin, (0, 0, 0), .08))
        c.pie(*P(0, hc - 4), 33 * sc, 180, 360, hair)
        c.ell(*P(-14 if F > 0 else 14, hc - 14), 22 * sc, 16 * sc, fill=hair) if False else None
        c.poly([P(-33, hc - 4), P(-18, hc - 4), P(-26, hc + 14)], hair)
    ex = 12 if hijab is None else 16
    c.ell(*P(ex, hc - 3), 3.4 * sc, 3.8 * sc, fill=(30, 30, 40))
    c.ell(*P(ex + 14, hc - 3), 3.4 * sc, 3.8 * sc, fill=(30, 30, 40))
    mx_, my_ = P(ex + 8, hc + 11)
    c.d.chord(c.B(mx_ - 7 * sc, my_ - 6 * sc, mx_ + 7 * sc, my_ + 6 * sc), 0, 180, fill=(150, 60, 60))
    if folder is not None:
        fx_, fy_ = hand
        c.rect(fx_ - 6 * sc, fy_ - 34 * sc, fx_ + 56 * sc * F if F > 0 else fx_ + 6 * sc, fy_ + 8 * sc, folder, r=4 * sc) if F > 0 else \
            c.rect(fx_ - 56 * sc, fy_ - 34 * sc, fx_ + 6 * sc, fy_ + 8 * sc, folder, r=4 * sc)
        c.ell(fx_, fy_ - 4 * sc, 7 * sc, 6 * sc, fill=skin)   # fingertips over the folder edge
    return hand


def toon_person(c: Ctx, x, fy, sc, body, skin, hair, facing=1, elder=False, waist_only=False, arm="down"):
    """Soft-shaded rounded "3D-ish" character with ground shadow."""
    F = 1 if facing >= 0 else -1
    if not waist_only:
        c.shadow([("e", x, fy, 70 * sc, 14 * sc)], blur=8, alpha=120, dy=0)
        c.shaded((x - 34 * sc, fy - 78 * sc, x - 6 * sc, fy), mix(body, (20, 20, 30), .55), shape="r", r=13 * sc)
        c.shaded((x + 6 * sc, fy - 78 * sc, x + 34 * sc, fy), mix(body, (20, 20, 30), .55), shape="r", r=13 * sc)
        c.ell(x - 16 * sc + 6 * F * sc, fy - 4 * sc, 24 * sc, 11 * sc, fill=(40, 34, 40))
        c.ell(x + 22 * sc + 6 * F * sc, fy - 4 * sc, 24 * sc, 11 * sc, fill=(40, 34, 40))
    # body capsule
    c.shaded((x - 54 * sc, fy - 214 * sc, x + 54 * sc, fy - 60 * sc), body, shape="r", r=50 * sc, hl=(0.3, 0.2))
    # arms
    if arm == "wave":
        c.shaded((x + F * 40 * sc - 16 * sc, fy - 250 * sc, x + F * 40 * sc + 16 * sc, fy - 170 * sc), body, shape="r", r=16 * sc)
        c.shaded((x + F * 40 * sc - 15 * sc, fy - 276 * sc, x + F * 40 * sc + 15 * sc, fy - 246 * sc), skin)
    else:
        ax = x + F * 52 * sc
        c.shaded((ax - 16 * sc, fy - 196 * sc, ax + 16 * sc, fy - 112 * sc), mix(body, (0, 0, 0), .08), shape="r", r=16 * sc)
        c.shaded((ax - 15 * sc, fy - 124 * sc, ax + 15 * sc, fy - 94 * sc), skin)
    # head
    hy = fy - 268 * sc
    c.shaded((x - 60 * sc, hy - 60 * sc, x + 60 * sc, hy + 58 * sc), skin, hl=(0.36, 0.3), light=0.3, dark=0.3)
    if elder:
        c.shaded((x - 64 * sc, hy - 66 * sc, x + 64 * sc, hy - 8 * sc), (205, 205, 210), hl=(0.4, 0.3))
        c.shaded((x - F * 20 * sc - 24 * sc, hy - 98 * sc, x - F * 20 * sc + 24 * sc, hy - 52 * sc), (215, 215, 220))
    else:
        c.shaded((x - 63 * sc, hy - 66 * sc, x + 63 * sc, hy - 4 * sc), hair, hl=(0.4, 0.3), light=0.25)
    ex = x + F * 18 * sc
    for k in (-1, 1):
        ecx = ex + k * 22 * sc
        c.ell(ecx, hy + 6 * sc, 12 * sc, 15 * sc, fill=(255, 255, 255))
        c.ell(ecx + F * 3 * sc, hy + 8 * sc, 7.5 * sc, 9 * sc, fill=(35, 30, 40))
        c.ell(ecx + F * 3 * sc - 2.5 * sc, hy + 4 * sc, 2.6 * sc, fill=(255, 255, 255))
    c.glow(ex - 34 * sc, hy + 30 * sc, 16 * sc, (255, 120, 120), 90)
    c.glow(ex + 34 * sc, hy + 30 * sc, 16 * sc, (255, 120, 120), 90)
    mxp, myp = ex, hy + 32 * sc
    c.d.chord(c.B(mxp - 13 * sc, myp - 10 * sc, mxp + 13 * sc, myp + 10 * sc), 0, 180, fill=(120, 40, 50))
    if elder:
        c.rect(ex - 40 * sc, hy - 2 * sc, ex + 40 * sc, hy + 1.5 * sc, (90, 80, 80))   # glasses bridge



# ----------------------------------------------------------------------------- scene renderers per style

def _draw_sogtm_level3(c: Ctx, pal, label, vo):
    b = _b_spec("sogtm_level3", c.i)
    c.fill_v(pal[0], pal[1])
    c.glow(320, 290, 260, pal[2], 70)
    c.glow(910, 270, 290, pal[3], 55)
    # Left presenter frame (CleanTH card)
    c.shadow([("r", 70, 95, 470, 515, 22)], blur=16, alpha=110, dy=10)
    c.grad_rect(70, 95, 470, 515, mix(pal[1], (255, 255, 255), 0.08), mix(pal[0], (0, 0, 0), 0.2), r=22)
    c.begin_layer()
    toon_person(c, 270, 575, 0.95, pal[2], SKINS[0], HAIRS[0], facing=1, waist_only=True, arm="wave" if (c.i % 2 == 1) else "down")
    c.end_layer(clip=(70, 95, 470, 515), clip_r=22)
    c.rect(92, 462, 260, 496, pal[0], r=10)
    c.text(110, 479, "PRESENTER · 1.00x", 13, pal[4], wt="s", track=0.05)

    # Right 2.5D Editorial Document Proof + Yellow Highlighter Sweep
    c.shadow([("r", 520, 92, 1205, 365, 20)], blur=18, alpha=115, dy=10)
    c.rect(520, 92, 1205, 365, (248, 250, 252), r=20)
    c.rect(520, 92, 1205, 144, pal[2], r=20)
    c.rect(520, 122, 1205, 144, pal[2])
    glyph(c, "doc", 558, 118, 28, (255, 255, 255), pal[2])
    c.text(584, 118, b.get("doc_header", "KASUS NUSANET · KLAIM PESAING 24 JAM"), 15, (255, 255, 255), wt="s", track=0.04)
    doc_rows = (
        "1. Klaim Pesaing: Aktivasi Layanan 24 Jam",
        "2. Pertanyaan Pimpinan: Perlukah Mengikuti?",
        "3. Ubah ke Pertanyaan Berbasis Bukti Data",
    )
    hi_row = c.i % 3
    for r_i in range(3):
        ry = 172 + r_i * 58
        if r_i == hi_row:
            c.rect(548, ry - 12, 1165, ry + 28, (254, 240, 138), r=8)
            glyph(c, "check", 572, ry + 8, 26, pal[2], (255, 255, 255))
        else:
            c.ell(572, ry + 8, 9, fill=(148, 163, 184))
        c.text(600, ry + 6, doc_rows[r_i], 15, (15, 23, 42) if r_i == hi_row else (100, 116, 139), wt="s" if r_i == hi_row else "r")

    # Dual contrast split-cards below document
    c.shadow([("r", 520, 388, 848, 515, 16), ("r", 874, 388, 1205, 515, 16)], blur=12, alpha=95, dy=6)
    c.rect(520, 388, 848, 515, mix(pal[1], (220, 38, 38), 0.22), r=16)
    glyph(c, "cross", 560, 451, 38, (239, 68, 68), (255, 255, 255))
    c.text(592, 436, b.get("left_card", "Reaksi Tanpa Data"), 17, (255, 255, 255), wt="s")
    c.rect(592, 458, 812, 470, (203, 213, 225), r=5)

    c.rect(874, 388, 1205, 515, mix(pal[1], pal[2], 0.35), r=16)
    glyph(c, "check", 914, 451, 38, pal[3], (15, 23, 42))
    c.text(946, 436, b.get("right_card", "Uji Bukti Fungsi"), 17, (255, 255, 255), wt="s")
    c.rect(946, 458, 1170, 470, pal[3], r=5)


def _draw_flat2d_story(c: Ctx, pal, label, vo):
    b = _b_spec("flat2d_story", c.i)
    # 2.5D Real-World Workspace (0% stroke)
    c.fill_v(pal[0], pal[1], y0=c.VT, y1=430)
    c.fill_v(mix(pal[0], (0, 0, 0), 0.35), mix(pal[0], (0, 0, 0), 0.55), y0=430, y1=c.VB)
    c.rect(c.VL, 422, c.VR, 434, mix(pal[2], (255, 255, 255), 0.15))
    c.glow(680, 240, 320, pal[2], 65)

    # Background SOP / CRM Wall Screen
    c.shadow([("r", 430, 88, 960, 365, 20)], blur=16, alpha=105, dy=8)
    c.rect(430, 88, 960, 365, (245, 248, 252), r=20)
    c.rect(454, 112, 936, 152, pal[1], r=10)
    c.text(476, 132, b.get("board_title", "PERTANYAAN BERBASIS DATA NUSANET"), 15, (255, 255, 255), wt="s", track=0.04)
    steps_x = (528, 695, 862)
    c.line([(steps_x[0], 238), (steps_x[2], 238)], pal[2], w=6)
    icons = ("warn", "chart", "check") if (c.i % 2 == 0) else ("chart", "doc", "check")
    step_lbls = b.get("steps", ("1. Hindari Kesan", "2. Cek Tren Fungsi", "3. Uji Kuat Bukti"))
    active_step = c.i % 3
    for idx, sx in enumerate(steps_x):
        col = pal[3] if idx == active_step else pal[2]
        c.ell(sx, 238, 46 if idx == active_step else 42, fill=col)
        glyph(c, icons[idx], sx, 238, 40, (255, 255, 255) if lum(col) < 0.5 else (15, 23, 42), col)
        c.rect(sx - 72, 298, sx + 72, 334, pal[1], r=12)
        c.text(sx, 316, step_lbls[idx], 13, (255, 255, 255), wt="s", align="m")

    # Characters Raka & Nadia (0% stroke) + Desk
    raka_pose = "point" if (c.i % 2 == 0) else "present"
    nadia_pose = "present" if (c.i % 2 == 0) else "point"
    flat_person(c, 260 + (c.i % 3) * 18, 488, 0.88, pal[2], (20, 30, 55), SKINS[0], HAIRS[0], facing=1, pose=raka_pose, folder=pal[3])
    flat_person(c, 1065 - (c.i % 3) * 14, 488, 0.86, (37, 99, 235), (25, 35, 60), SKINS[2], HAIRS[1], facing=-1, pose=nadia_pose, hijab=pal[2])


def _draw_lemo_lighttable(c: Ctx, pal, label, vo):
    b = _b_spec("lemo_lighttable", c.i)
    c.fill_v(pal[0], pal[1])
    # Subtle grid lines on investigation board
    for gx in range(80, 1220, 90):
        c.line([(gx, 60), (gx, 520)], mix(pal[1], (255, 255, 255), 0.06), w=1)
    for gy in range(80, 520, 90):
        c.line([(60, gy), (1220, gy)], mix(pal[1], (255, 255, 255), 0.06), w=1)
    c.glow(640, 285, 360, pal[3], 75)

    ctitles = b.get("cards", ("1. Ukuran Fungsi?", "2. Bukti Kredibel?", "3. Dampak Besar?", "4. Waktu Dekat?", "SARINGAN TREN"))
    cards = [
        (240, 195, -5.5, ctitles[0], "chart"),
        (1030, 190, 4.5, ctitles[1], "doc"),
        (260, 415, 3.8, ctitles[2], "bolt"),
        (1015, 415, -4.2, ctitles[3], "clock"),
        (640, 295, 0.0, ctitles[4], "check" if (c.i % 2 == 1) else "funnel"),
    ]
    # Red investigation strings connecting outer evidence to center
    for cx_, cy_, _, _, _ in cards[:-1]:
        c.line([(cx_, cy_ - 48), (640, 235)], pal[2], w=4)

    for idx, (cx_, cy_, ang, title, ic) in enumerate(cards):
        is_center = idx == 4
        vw, vh = (290, 175) if is_center else (240, 142)
        sp, sd, k = c.sprite(vw, vh)
        bg = (252, 250, 245, 255) if not is_center else (255, 248, 235, 255)
        sd.rounded_rectangle((0, 0, sp.width - 1, sp.height - 1), radius=int(14 * k), fill=bg)
        hdr_c = pal[2] if is_center else pal[1]
        sd.rounded_rectangle((int(14 * k), int(14 * k), sp.width - int(14 * k), int(46 * k)), radius=int(8 * k), fill=rgba(hdr_c, 255))
        c.paste_sprite(sp, cx_, cy_, angle=ang, shadow=(12, 130, 0, 8))
        glyph(c, ic, cx_ - vw * 0.26, cy_ + 16, 40 if is_center else 32, pal[2] if is_center else pal[1], (252, 250, 245))
        c.text(cx_ + 18, cy_ + 6, title, 17 if is_center else 14, (20, 20, 25), wt="b" if is_center else "s", align="m")
        c.rect(cx_ - 30, cy_ + 28, cx_ + 78, cy_ + 38, (180, 180, 175), r=4)
        # Red pushpin
        c.ell(cx_, cy_ - vh * 0.38, 10, fill=pal[2])
        c.ell(cx_ - 2, cy_ - vh * 0.38 - 2, 3.5, fill=(255, 200, 200))


def _draw_lemo_watercolor(c: Ctx, pal, label, vo):
    c.fill_v(pal[0], mix(pal[0], pal[4], 0.22))
    # Soft layered watercolor wash blobs (sky & terraced pematang horizon)
    c.glow(380, 270, 280, pal[2], 95, ry=210)
    c.glow(870, 290, 290, pal[3], 85, ry=220)
    c.glow(640, 220, 250, pal[4], 90, ry=180)
    # Soft arched horizon frame & reflective terrace
    c.rect(485, 95, 795, 390, mix(pal[0], (255, 255, 255), 0.68), r=110)
    c.rect(180, 435, 1100, 452, mix(pal[1], pal[0], 0.65), r=8)
    # Two reflective characters discussing the horizon & 5 steps
    flat_person(c, 405, 445, 0.86, pal[2], pal[1], SKINS[2], HAIRS[0], facing=1, pose="point" if (c.i % 2 == 0) else "present", hijab=pal[2])
    toon_person(c, 865, 445, 0.78, pal[3], SKINS[0], HAIRS[1], facing=-1, elder=True, arm="wave" if (c.i % 2 == 1) else "down")
    # Center reflective emblem (Pematang & Langit -> 5 Langkah Mandiri)
    c.ell(640, 215, 44, fill=(255, 255, 255))
    glyph(c, "chart" if (c.i % 2 == 1) else "shield", 640, 215, 46, pal[2], (255, 255, 255))
    c.rect(510, 276, 770, 316, pal[1], r=14)
    c.text(640, 296, "5 LANGKAH GARIS DASAR" if (c.i % 2 == 1) else "RAWAT PEMATANG · BACA LANGIT", 13, (255, 255, 255), wt="s", align="m")
    c.grain(amt=5, scale=2)


def _draw_cartoon_3d_flow(c: Ctx, pal, label, vo):
    b = _b_spec("cartoon_3d_flow", c.i)
    c.fill_v(pal[0], pal[1])
    c.glow(640, 220, 380, pal[2], 75)
    # Warm 3D strategy lounge wall panels & floor
    c.grad_rect(c.VL, 430, c.VR, c.VB, mix(pal[1], (0, 0, 0), 0.25), mix(pal[0], (0, 0, 0), 0.55))
    c.shadow([("r", 455, 100, 825, 278, 24)], blur=16, alpha=110, dy=8)
    c.shaded((455, 100, 825, 278), mix(pal[1], (255, 255, 255), 0.15), shape="r", r=24)
    glyph(c, "chart", 525, 188, 52, pal[2], pal[1])
    c.text(672, 170, b.get("sign_title", "3 SISI KINERJA"), 19, pal[4], wt="b", align="m")
    c.text(672, 206, b.get("sign_sub", "Balanced Scorecard"), 15, pal[2], wt="s", align="m")

    # Strategy table with 3 glowing perspective badges
    c.shaded((465, 355, 815, 455), (180, 135, 92), shape="r", r=18)
    for idx_p, p_lbl in enumerate(("ORGANISASI", "OPERASIONAL", "KARYAWAN")):
        px = 535 + idx_p * 105
        c.rect(px - 46, 382, px + 46, 416, pal[2] if idx_p == (c.i % 3) else pal[0], r=10)
        c.text(px, 399, p_lbl, 11, (15, 23, 42) if idx_p == (c.i % 3) else pal[4], wt="b", align="m")
    # 3D soft-shaded characters
    toon_person(c, 320, 470, 0.92, pal[2], SKINS[2], HAIRS[0], facing=1, elder=False, arm="wave")
    toon_person(c, 955, 470, 0.90, pal[3], SKINS[0], HAIRS[1], facing=-1, elder=False, arm="down" if (c.i % 2 == 0) else "wave")


def _kokbisa_chibi(c: Ctx, x, fy, sc, coat, skin, hair, facing=1, expr="curious"):
    """Authentic Kok Bisa / Gamadodo 2D Chibi: 1:2 head-to-body, wide capsule head, soft airbrush shading, wide-set eyes, mitten limbs (0% stroke)."""
    F = 1 if facing >= 0 else -1
    c.shadow([("e", x, fy, 64 * sc, 12 * sc)], blur=8, alpha=110, dy=0)
    # Stub legs
    c.rect(x - 24 * sc, fy - 58 * sc, x - 4 * sc, fy, (30, 35, 48), r=9 * sc)
    c.rect(x + 4 * sc, fy - 58 * sc, x + 24 * sc, fy, (22, 26, 38), r=9 * sc)
    # Rounded trapezoid coat/torso + V-collar
    c.shaded((x - 48 * sc, fy - 165 * sc, x + 48 * sc, fy - 50 * sc), coat, shape="r", r=32 * sc, hl=(0.35, 0.25), light=0.22, dark=0.28)
    c.poly([(x - 16 * sc, fy - 164 * sc), (x + 16 * sc, fy - 164 * sc), (x, fy - 132 * sc)], (245, 245, 248))
    # Mitten arms (stub hands, no fingers)
    c.limb((x - F * 40 * sc, fy - 142 * sc), (x - F * 62 * sc, fy - 92 * sc), 22 * sc, mix(coat, (0, 0, 0), 0.16))
    c.ell(x - F * 62 * sc, fy - 90 * sc, 11 * sc, fill=skin)
    c.limb((x + F * 40 * sc, fy - 142 * sc), (x + F * 82 * sc, fy - 118 * sc), 22 * sc, coat)
    c.ell(x + F * 84 * sc, fy - 118 * sc, 11.5 * sc, fill=skin)
    # Wide horizontal capsule head (signature ~45% height ratio)
    hy = fy - 228 * sc
    c.ell(x - 66 * sc, hy, 12 * sc, 14 * sc, fill=mix(skin, (0, 0, 0), 0.08))
    c.ell(x + 66 * sc, hy, 12 * sc, 14 * sc, fill=mix(skin, (0, 0, 0), 0.08))
    c.shaded((x - 68 * sc, hy - 56 * sc, x + 68 * sc, hy + 54 * sc), skin, shape="r", r=52 * sc, hl=(0.38, 0.28), light=0.18, dark=0.22)
    # Hair cap
    c.pie(x, hy - 6 * sc, 69 * sc, 182, 358, hair)
    # Soft airbrush cheek blush / smudge
    ex = x + F * 10 * sc
    c.glow(ex - 34 * sc, hy + 18 * sc, 16 * sc, (235, 130, 120), 85)
    c.glow(ex + 34 * sc, hy + 18 * sc, 16 * sc, (235, 130, 120), 85)
    # Wide-set minimalist eyes
    for side in (-1, 1):
        ecx = ex + side * 24 * sc
        ecy = hy + 6 * sc
        if expr == "happy":
            c.arc(ecx, ecy + 3 * sc, 7 * sc, 195, 345, (28, 25, 28), w=3.2 * sc)
        elif expr == "stress":
            d_ = -side * 6 * sc
            c.line([(ecx - d_, ecy - 5 * sc), (ecx + d_, ecy), (ecx - d_, ecy + 5 * sc)], (28, 25, 28), w=3.2 * sc)
        else:
            c.ell(ecx, ecy, 4.8 * sc, 5.8 * sc, fill=(28, 25, 28))
            c.line([(ecx - 6 * sc, ecy - 11 * sc), (ecx + 6 * sc, ecy - 9 * sc)], hair, w=2.2 * sc)
    c.arc(ex, hy + 18 * sc, 7 * sc, 15, 165, (110, 50, 50), w=2.5 * sc)


def _draw_kokbisa_metaphor(c: Ctx, pal, label, vo):
    b = _b_spec("kokbisa_metaphor", c.i)
    # 3-Plane 2.5D "Kok Bisa?" Style: Blurred Background + Sharp Midground Metaphor & Chibi + Foreground Silhouette
    water_y = 238
    c.fill_v(mix(pal[1], (255, 255, 255), 0.16), pal[2], y0=c.VT, y1=water_y)
    c.fill_v(pal[1], pal[0], y0=water_y, y1=c.VB)
    c.glow(640, 370, 360, pal[2], 70)

    # Plane 1 (Background with Gaussian DoF Blur): Distant silhouettes & depth-layered bold typography
    c.begin_layer()
    c.poly([(80, water_y), (165, 150), (245, water_y)], mix(pal[1], (255, 255, 255), 0.25))
    c.poly([(980, water_y), (1065, 142), (1155, water_y)], mix(pal[1], (255, 255, 255), 0.22))
    c.end_layer(blur=4.5, opacity=0.75)

    # Clean subtle horizon badge on upper-left sky (zero overlap with iceberg tip)
    c.rect(365, 148, 525, 192, pal[1], r=14)
    c.text(445, 170, b.get("depth_title", "88% AI vs 39% LABA"), 13, (255, 255, 255), wt="b", align="m")

    # Plane 2 (Sharp Midground): Visible Tip + Steaming Pressure Cooker ("Panci Presto") + Submerged Iceberg
    c.poly([(545, water_y), (605, 132), (655, 156), (690, 124), (745, water_y)], (240, 249, 255))
    c.poly([(645, 152), (690, 124), (745, water_y), (665, water_y)], (186, 230, 253))

    # Left Midground: Chibi character on cliffledge observing with steaming "Panci Presto" metaphor
    c.poly([(c.VL, 215), (345, 215), (315, water_y + 18), (c.VL, water_y + 18)], mix(pal[0], (255, 255, 255), 0.15))
    chibi_expr = ("curious", "happy", "stress")[c.i % 3]
    _kokbisa_chibi(c, 185 + (c.i % 3) * 10, 218, 0.62, pal[3], SKINS[2], HAIRS[0], facing=1, expr=chibi_expr)
    # Mini Pressure Cooker ("Panci Presto") venting white steam puffs on the ledge
    c.shaded((272, 168, 332, 214), (203, 213, 225), shape="r", r=10)
    c.rect(284, 158, 320, 170, (100, 116, 139), r=4)
    for sx, sy, sr in ((302, 142, 10), (314, 124, 15), (330, 104, 19)):
        c.ell(sx, sy, sr, fill=(255, 255, 255))

    # Right callout pill above water
    c.rect(760, 148, 1065, 192, pal[3], r=14)
    c.text(912, 170, b.get("surface_tag", "Permukaan: 88% Adopsi Alat AI"), 14, (255, 255, 255), wt="s", align="m")

    # Submerged Giant Root-Cause Mass (Below Water)
    sub_pts = [(495, water_y + 4), (785, water_y + 4), (915, 365), (845, 498), (640, 532), (425, 492), (365, 355)]
    c.poly(sub_pts, mix(pal[2], pal[1], 0.42))
    c.poly([(640, water_y + 4), (785, water_y + 4), (915, 365), (845, 498), (640, 532)], mix(pal[2], pal[0], 0.58))

    r_lbls = b.get("roots", ("55% Rombak Alur", "20% Engagement", "40% Stres Kerja"))
    nodes = [(515, 355, "gear", r_lbls[0]), (660, 435, "people", r_lbls[1]), (790, 348, "warn", r_lbls[2])]
    c.line([(nodes[0][0], nodes[0][1]), (nodes[1][0], nodes[1][1]), (nodes[2][0], nodes[2][1])], pal[4], w=3)
    active_n = c.i % 3
    for idx_n, (nx, ny, ic, txt) in enumerate(nodes):
        c.ell(nx, ny, 36 if idx_n == active_n else 32, fill=pal[3] if idx_n == active_n else pal[0])
        glyph(c, ic, nx, ny, 34, (255, 255, 255) if idx_n == active_n else pal[4], pal[3] if idx_n == active_n else pal[0])
        c.rect(nx - 82, ny + 38, nx + 82, ny + 66, pal[0], r=10)
        c.text(nx, ny + 52, txt, 13, pal[4], wt="s", align="m")

    c.rect(c.VL, water_y - 3, c.VR, water_y + 4, (255, 255, 255))

    # Plane 3 (Foreground Silhouette framing "Dirtying the Lens")
    c.poly([(c.VL, c.VB), (c.VL, 465), (145, 515), (235, c.VB)], mix(pal[0], (0, 0, 0), 0.55))
    c.poly([(c.VR, c.VB), (c.VR, 455), (1120, 510), (1035, c.VB)], mix(pal[0], (0, 0, 0), 0.55))


def _draw_halftone_collage(c: Ctx, pal, label, vo):
    c.fill_v(pal[0], mix(pal[0], (210, 195, 170), 0.35))
    # Halftone dot matrix field on left
    for gx in range(95, 520, 22):
        for gy in range(110, 470, 22):
            c.ell(gx, gy, 3.2, fill=mix(pal[0], pal[1], 0.22))
    # Constructivist angled paper cutouts with cream keylines
    c.poly([(165, 135), (610, 105), (575, 475), (140, 445)], (255, 253, 247))
    c.poly([(175, 145), (598, 117), (565, 463), (152, 435)], pal[3])
    c.poly([(530, 150), (1115, 118), (1085, 488), (505, 455)], (255, 253, 247))
    c.poly([(542, 162), (1103, 130), (1073, 476), (517, 443)], pal[2])

    # Vintage halftone document & employee survey collage elements
    c.rect(225, 185, 505, 405, pal[0], r=8)
    glyph(c, "people" if (c.i % 2 == 0) else "doc", 365, 252, 68, pal[1], pal[0])
    c.text(365, 322, "ENGAGEMENT 20%" if (c.i % 2 == 0) else "ANGKA GLOBAL", 17, pal[1], wt="b", align="m")
    c.text(365, 352, "Stres Kerja 40%" if (c.i % 2 == 0) else "Pertanyaan Awal", 15, pal[2], wt="s", align="m")

    c.ell(815, 285, 105, fill=pal[4])
    glyph(c, "warn" if (c.i % 2 == 0) else "check", 815, 285, 96, pal[1], pal[4])
    c.rect(685, 405, 945, 445, pal[1], r=10)
    c.text(815, 425, "KONDISI KARYAWAN" if (c.i % 2 == 0) else "CEK DATA FUNGSI", 15, pal[0], wt="b", align="m")
    c.grain(amt=9, scale=2)


def _draw_gsap_kinetic(c: Ctx, pal, label, vo):
    b = _b_spec("gsap_kinetic", c.i)
    c.fill_v(pal[0], pal[1])
    c.glow(640, 280, 360, pal[2], 70)
    for r_ in (140, 240, 340):
        c.arc(640, 285, r_, 0, 360, mix(pal[1], pal[2], 0.22), w=2)
    hero = b.get("hero") or (label or "AKTIVASI CEPAT").upper()[:24]
    c.text(640, 165, "KEPUTUSAN SARINGAN TREN · NUSANET", 16, pal[3], wt="s", align="m", track=0.14)
    c.text(640, 275, hero, 60 if len(hero) > 13 else 70, pal[4], wt="b", align="m", track=0.06)
    c.rect(410, 340, 870, 352, pal[2], r=6)
    pills = b.get("pills", ("TERUSKAN", "PANTAU AI", "CATAT BIAYA"))
    for idx, ptxt in enumerate(pills):
        px = 390 + idx * 250
        c.rect(px - 102, 392, px + 102, 444, mix(pal[1], pal[2], 0.34 if idx == (c.i % 3) else 0.14), r=22)
        c.text(px, 418, ptxt, 17, pal[4] if idx == (c.i % 3) else pal[3], wt="s", align="m", track=0.06)


def _draw_lemo_risograph(c: Ctx, pal, label, vo):
    b = _b_spec("lemo_risograph", c.i)
    c.fill_v(pal[0], mix(pal[0], (230, 220, 200), 0.3))
    ctitles = b.get("cards", ("3 SISI KINERJA", "SARING BUKTI", "GARIS DASAR"))
    icons = ("chart", "funnel", "check") if (c.i % 2 == 0) else ("cross", "warn", "shield")
    cards = [
        (135, 130, 425, 455, pal[2], icons[0], ctitles[0]),
        (495, 130, 785, 455, pal[3], icons[1], ctitles[1]),
        (855, 130, 1145, 455, pal[4], icons[2], ctitles[2]),
    ]
    for x0, y0, x1, y1, col, ic, title in cards:
        # Misregistration offset shadow in ink color
        c.rect(x0 + 10, y0 + 10, x1 + 10, y1 + 10, mix(col, pal[0], 0.35), r=16)
        c.rect(x0, y0, x1, y1, (255, 253, 248), r=16)
        c.rect(x0, y0, x1, y0 + 18, col, r=8)
        cx_ = (x0 + x1) / 2
        c.ell(cx_, y0 + 125, 58, fill=col)
        glyph(c, ic, cx_, y0 + 125, 62, (255, 255, 255) if lum(col) < 0.55 else pal[1], col)
        c.text(cx_, y0 + 228, title, 19, pal[1], wt="b", align="m", track=0.04)
        c.rect(x0 + 44, y0 + 262, x1 - 44, y0 + 274, mix(pal[1], pal[0], 0.55), r=5)
        c.rect(x0 + 68, y0 + 286, x1 - 68, y0 + 296, col, r=5)
    c.grain(amt=8, scale=2)


def _draw_whiteboard_doodle(c: Ctx, pal, label, vo):
    b = _b_spec("whiteboard_doodle", c.i)
    c.fill_v(pal[0], mix(pal[0], pal[4], 0.35))
    # Marker board frame
    c.rect(75, 82, 1205, 505, (255, 255, 255), r=20)
    c.line([(75, 495), (1205, 495)], (203, 213, 225), w=6)
    xs = (275, 640, 1005)
    icons = ("doc", "funnel", "chart") if (c.i % 2 == 0) else ("people", "check", "gear")
    titles = b.get("titles", ("1. Fungsi & Batas", "2. Tren Lolos", "3. Tren Dipantau"))
    for idx, cx_ in enumerate(xs):
        col = pal[2] if idx < 2 else pal[3]
        c.rect(cx_ - 140, 175, cx_ + 140, 395, mix(col, (255, 255, 255), 0.88), r=18)
        c.line([(cx_ - 140, 175), (cx_ + 140, 175), (cx_ + 140, 395), (cx_ - 140, 395), (cx_ - 140, 175)], pal[1], w=3.5)
        c.ell(cx_, 255, 46, fill=col)
        glyph(c, icons[idx], cx_, 255, 48, (255, 255, 255), col)
        c.text(cx_, 342, titles[idx], 18, pal[1], wt="s", align="m")
        if idx < 2:
            c.dashed((cx_ + 150, 285), (xs[idx + 1] - 150, 285), pal[3], w=4, dash=12, gap=8)
            c.poly([(xs[idx + 1] - 150, 285), (xs[idx + 1] - 168, 274), (xs[idx + 1] - 168, 296)], pal[3])


def _draw_hpl_teal(c: Ctx, pal, label, vo):
    b = _b_spec("hpl_teal", c.i)
    c.fill_v(pal[0], pal[1])
    c.glow(1080, 120, 240, pal[3], 60)
    c.rect(85, 130, 1195, 485, (255, 255, 255), r=24)
    c.shadow([("r", 115, 165, 445, 450, 18), ("r", 475, 165, 805, 450, 18), ("r", 835, 165, 1165, 450, 18)], blur=14, alpha=70, dy=6)
    items = b.get("pillars", (("people", "39% Skill", "Berubah Hingga 2030"), ("chart", "63% Pemberi Kerja", "Hambatan Skill Gap"), ("shield", "Fungsi Kita", "Ubah Jadi Pertanyaan")))
    for idx, (ic, t1, t2) in enumerate(items):
        x0 = 115 + idx * 360
        x1 = x0 + 330
        cx_ = (x0 + x1) / 2
        c.rect(x0, 165, x1, 450, (255, 255, 255), r=18)
        c.rect(x0, 165, x1, 222, pal[2] if idx != 1 else pal[3], r=18)
        c.rect(x0, 198, x1, 222, pal[2] if idx != 1 else pal[3])
        c.text(cx_, 194, f"TREN SDM 0{idx + 1}", 15, (255, 255, 255), wt="s", align="m", track=0.08)
        c.ell(cx_, 286, 42, fill=pal[1])
        glyph(c, ic, cx_, 286, 44, pal[2], pal[1])
        c.text(cx_, 362, t1, 21, pal[4], wt="b", align="m")
        c.text(cx_, 396, t2, 15, (100, 116, 139), wt="r", align="m")


def _draw_ui_walkthrough_4x(c: Ctx, pal, label, vo):
    b = _b_spec("ui_walkthrough_4x", c.i)
    c.fill_v(pal[0], pal[1])
    c.glow(680, 290, 340, pal[2], 70)
    # Crisp 4x App Window
    c.shadow([("r", 140, 88, 1140, 505, 20)], blur=18, alpha=130, dy=10)
    c.rect(140, 88, 1140, 505, (17, 24, 39), r=20)
    c.rect(140, 88, 1140, 134, (30, 41, 59), r=20)
    c.rect(140, 114, 1140, 134, (30, 41, 59))
    for i, dc in enumerate(((244, 63, 94), (245, 158, 11), (16, 185, 129))):
        c.ell(174 + i * 22, 111, 6.5, fill=dc)
    c.text(640, 111, b.get("app_title", "NusaNet Performance Baseline · Log Keputusan Tren"), 15, (203, 213, 225), wt="s", align="m")

    # Sidebar + 3 Baseline / Decision rows
    c.rect(158, 150, 330, 485, (15, 23, 42), r=12)
    for k in range(4):
        c.rect(176, 172 + k * 46, 312, 202 + k * 46, pal[2] if k == (c.i % 2) else (30, 41, 59), r=8)
    rows = b.get("rows", ("Aktivasi Cepat (Lolos Uji)", "Asisten Virtual AI (Dipantau)", "Kenaikan Biaya Hidup (Dicatat)"))
    badges = ("TERCATAT", "DIPANTAU", "ARSIP") if (c.i % 2 == 0) else ("TARGET 80", "TARGET 3H", "TARGET 10J")
    for r_i in range(3):
        ry = 156 + r_i * 108
        active = r_i == (c.i % 2)
        c.rect(352, ry, 1116, ry + 92, (30, 58, 95) if active else (24, 33, 52), r=14)
        glyph(c, "doc" if (c.i % 2 == 0) else "chart", 398, ry + 46, 38, pal[2] if active else (148, 163, 184), (30, 58, 95) if active else (24, 33, 52))
        c.text(436, ry + 34, rows[r_i], 17, (248, 250, 252) if active else (203, 213, 225), wt="s")
        c.text(436, ry + 60, "Sumber + Tanggal + Alasan Terverifikasi · Periode Kuartal", 13, (148, 163, 184), wt="r")
        badge_col = (16, 185, 129) if active else pal[3]
        c.rect(940, ry + 26, 1096, ry + 66, badge_col, r=18)
        c.text(1018, ry + 46, badges[r_i], 13, (255, 255, 255) if not active else (6, 24, 18), wt="b", align="m")

    # Click ripple + cursor on active button
    c.arc(1018, 202 + (c.i % 2) * 108, 44, 0, 360, pal[2], w=3)


def _draw_onetake_carry(c: Ctx, pal, label, vo):
    b = _b_spec("onetake_carry", c.i)
    c.fill_v(pal[0], mix(pal[0], (225, 220, 205), 0.4))
    # Continuous unbroken ribbon line across the whole stage
    pts = [(c.VL, 320), (260, 320), (440, 220), (840, 220), (1020, 320), (c.VR, 320)]
    c.line(pts, mix(pal[2], pal[0], 0.7), w=26)
    c.line(pts, pal[2], w=10)
    st_lbls = b.get("stations", ("1. Semua Penting?", "2. Terapkan 4 Filter", "3. Cek Data Internal"))
    stations = [(260, 320, "warn", st_lbls[0]), (640, 220, "funnel", st_lbls[1]), (1020, 320, "check", st_lbls[2])]
    for sx, sy, ic, title in stations:
        c.shadow([("e", sx, sy, 58, 58)], blur=12, alpha=85, dy=6)
        c.ell(sx, sy, 58, fill=(255, 255, 255))
        c.ell(sx, sy, 46, fill=pal[2] if ic != "check" else pal[3])
        glyph(c, ic, sx, sy, 46, (255, 255, 255), pal[2] if ic != "check" else pal[3])
        c.rect(sx - 108, sy + 72, sx + 108, sy + 112, pal[1], r=14)
        c.text(sx, sy + 92, title, 15, (255, 255, 255), wt="s", align="m")


def _draw_lemo_blueprint(c: Ctx, pal, label, vo):
    b = _b_spec("lemo_blueprint", c.i)
    c.fill_v(pal[0], pal[1])
    for gx in range(40, 1260, 40):
        c.line([(gx, 40), (gx, 530)], rgba(pal[2], 45), w=1)
    for gy in range(40, 540, 40):
        c.line([(40, gy), (1240, gy)], rgba(pal[2], 45), w=1)
    # Outer CAD border
    c.line([(70, 75), (1210, 75), (1210, 505), (70, 505), (70, 75)], pal[3], w=2.5)
    n_lbls = b.get("nodes", ("PERBAIKI ALUR", "UKURAN PENGGERAK", "DAMPAK KINERJA"))
    nodes = [(250, 295, n_lbls[0], "gear"), (640, 295, n_lbls[1], "chart"), (1030, 295, n_lbls[2], "check")]
    c.dashed((355, 295), (535, 295), pal[4], w=3.5, dash=12, gap=8)
    c.dashed((745, 295), (925, 295), pal[4], w=3.5, dash=12, gap=8)
    for nx, ny, t, ic in nodes:
        c.rect(nx - 105, ny - 75, nx + 105, ny + 75, mix(pal[1], pal[0], 0.5), r=10)
        c.line([(nx - 105, ny - 75), (nx + 105, ny - 75), (nx + 105, ny + 75), (nx - 105, ny + 75), (nx - 105, ny - 75)], pal[3], w=2.5)
        glyph(c, ic, nx, ny - 12, 50, pal[4], pal[1])
        c.text(nx, ny + 44, t, 14, pal[3], wt="s", align="m", track=0.05)
    c.text(1185, 485, "BLUEPRINT ALUR KERJA · NUSANET SLA", 13, pal[4], wt="r", align="r", track=0.08)


def _draw_lemo_papercut(c: Ctx, pal, label, vo):
    b = _b_spec("lemo_papercut", c.i)
    c.fill_v(pal[0], pal[1])
    c.glow(640, 175, 220, pal[3], 130)
    c.ell(640, 185, 76, fill=pal[3])
    # 3 Layered Paper-cut hills with deep drop shadows
    layers = [
        ([(c.VL, 360), (280, 250), (620, 320), (980, 235), (c.VR, 340), (c.VR, c.VB), (c.VL, c.VB)], mix(pal[1], pal[2], 0.35)),
        ([(c.VL, 415), (380, 310), (760, 385), (1080, 295), (c.VR, 395), (c.VR, c.VB), (c.VL, c.VB)], pal[2]),
        ([(c.VL, 470), (490, 395), (890, 445), (c.VR, 380), (c.VR, c.VB), (c.VL, c.VB)], mix(pal[2], pal[3], 0.48)),
    ]
    for pts, col in layers:
        c.shadow([("p", pts)], blur=14, alpha=125, dy=-6)
        c.poly(pts, col)
    p_lbls = b.get("pins", ("1. Daftar Hari-1", "2. Proses 6 Hari", "3. Target 3 Hari"))
    pins = [(320, 275, p_lbls[0]), (680, 345, p_lbls[1]), (1020, 275, p_lbls[2])]
    for px, py, txt in pins:
        glyph(c, "pin", px, py - 24, 52, pal[4], pal[2])
        c.rect(px - 82, py + 12, px + 82, py + 44, pal[0], r=12)
        c.text(px, py + 28, txt, 14, pal[4], wt="s", align="m")


def _draw_lemo_satellite(c: Ctx, pal, label, vo):
    b = _b_spec("lemo_satellite", c.i)
    c.fill_v(pal[0], pal[1])
    # Coastline & road vector topology
    c.poly([(110, 180), (390, 130), (590, 210), (880, 155), (1140, 240), (1080, 445), (690, 475), (260, 430)], mix(pal[1], pal[2], 0.14))
    for r_ in (95, 175, 255):
        c.arc(640, 295, r_, 0, 360, rgba(pal[2], 140), w=2)
    c.line([(340, 295), (940, 295)], rgba(pal[2], 110), w=1.5)
    c.line([(640, 65), (640, 520)], rgba(pal[2], 110), w=1.5)
    n_lbls = b.get("nodes", ("ZONA BARAT +60%", "HUB NUSANET", "ZONA TIMUR SLA"))
    pts = [(460, 235, n_lbls[0]), (640, 295, n_lbls[1]), (835, 345, n_lbls[2])]
    c.line([(460, 235), (640, 295), (835, 345)], pal[3], w=3)
    for px, py, t in pts:
        c.glow(px, py, 36, pal[3], 130)
        c.ell(px, py, 9, fill=pal[3])
        c.text(px + 18, py - 14, t, 14, pal[4], wt="s", track=0.05)
    c.text(1180, 96, " NUSANET TELEMETRY · AKSES DIGITAL +60%", 13, pal[2], wt="s", align="r", track=0.07)


def _draw_lemo_teardown(c: Ctx, pal, label, vo):
    b = _b_spec("lemo_teardown", c.i)
    c.fill_v(pal[0], pal[1])
    c.glow(640, 295, 310, pal[3], 65)
    l_lbls = b.get("layers", ("Organisasi: Kepuasan 70 -> Target 80", "Operasional: Aktivasi 6 -> Target 3 Hari", "Karyawan: Pelatihan 3 -> 10 Jam/Kuartal"))
    layers = [
        (185, mix(pal[1], (255, 255, 255), 0.18), pal[3], l_lbls[0]),
        (295, mix(pal[1], pal[3], 0.35), pal[2], l_lbls[1]),
        (405, mix(pal[0], (255, 255, 255), 0.10), pal[3], l_lbls[2]),
    ]
    c.dashed((600, 145), (600, 455), pal[3], w=2.5, dash=8, gap=6)
    for cy_, fill_c, rim_c, desc in layers:
        pts = [(580, cy_ - 58), (820, cy_), (580, cy_ + 58), (340, cy_)]
        c.shadow([("p", pts)], blur=14, alpha=110, dy=10)
        c.poly(pts, fill_c)
        c.line(pts + [pts[0]], rim_c, w=3)
        c.line([(820, cy_), (875, cy_)], rim_c, w=2.5)
        c.ell(820, cy_, 6, fill=rim_c)
        c.text(888, cy_, desc, 14, pal[4], wt="s")


def _draw_isometric_tech(c: Ctx, pal, label, vo):
    b = _b_spec("isometric_tech", c.i)
    c.fill_v(pal[0], pal[1])
    c.glow(640, 290, 340, pal[3], 70)
    n_lbls = b.get("nodes", ("ALUR ONBOARDING", "OTOMASI 58%", "CEK BUKTI DATA", "TARGET 3 HARI"))
    nodes = [
        (640, 225, 118, 58, pal[3], n_lbls[0]),
        (335, 345, 98, 46, pal[2], n_lbls[1]),
        (945, 345, 98, 46, pal[2], n_lbls[2]),
        (640, 435, 98, 46, pal[2], n_lbls[3]),
    ]
    # Glowing data pipes + packet dots
    for nx, ny, _, _, _, _ in nodes[1:]:
        c.line([(640, 255), (nx, ny)], pal[3], w=4)
        mx_, my_ = (640 + nx) / 2, (255 + ny) / 2
        c.ell(mx_, my_, 7, fill=pal[4])

    for cx_, cy_, rx, ry, col, title in nodes:
        h_box = 42
        top = [(cx_, cy_ - ry), (cx_ + rx, cy_), (cx_, cy_ + ry), (cx_ - rx, cy_)]
        left = [(cx_ - rx, cy_), (cx_, cy_ + ry), (cx_, cy_ + ry + h_box), (cx_ - rx, cy_ + h_box)]
        right = [(cx_, cy_ + ry), (cx_ + rx, cy_), (cx_ + rx, cy_ + h_box), (cx_, cy_ + ry + h_box)]
        c.poly(left, mix(col, (0, 0, 0), 0.35))
        c.poly(right, mix(col, (0, 0, 0), 0.52))
        c.poly(top, col)
        c.text(cx_, cy_ - 4, title, 13, pal[4] if lum(col) < 0.55 else pal[0], wt="b", align="m")


def _draw_manim_science(c: Ctx, pal, label, vo):
    b = _b_spec("manim_science", c.i)
    c.fill_v(pal[0], pal[1])
    for gx in range(160, 1140, 70):
        c.line([(gx, 95), (gx, 475)], rgba(pal[2], 32), w=1)
    for gy in range(115, 480, 60):
        c.line([(160, gy), (1120, gy)], rgba(pal[2], 32), w=1)
    # Axes
    c.line([(180, 445), (1100, 445)], pal[4], w=3)
    c.line([(210, 470), (210, 115)], pal[4], w=3)
    # Riemann area bars + smooth baseline-to-target curve
    curve = []
    for k in range(36):
        u = k / 35.0
        x = 220 + u * 840
        y = 435 - (270 * (1 - math.exp(-3.2 * u)) + 28 * math.sin(u * 6.0))
        curve.append((x, y))
        if k % 3 == 0 and k < 34:
            c.rect(x, y, x + 18, 444, mix(pal[2], pal[0], 0.55))
    c.line(curve, pal[2], w=5)
    c.ell(curve[24][0], curve[24][1], 9, fill=pal[3])
    # Formula card
    c.rect(240, 125, 810, 195, mix(pal[1], pal[2], 0.18), r=14)
    c.text(525, 160, b.get("formula", "Organisasi: CSAT 70 -> Target 80 (+10 Poin)"), 19, pal[3], wt="s", align="m", track=0.03)


def _draw_motionmaxxing_keynote(c: Ctx, pal, label, vo):
    b = _b_spec("motionmaxxing_keynote", c.i)
    c.fill_v(pal[0], pal[1])
    c.glow(640, 295, 380, pal[2], 65, ry=190)
    stmt = b.get("stmt") or (label or "PERTANYAAN AWAL").upper()[:22]
    c.text(640, 205, "KEYNOTE EKSEKUTIF · PRINSIP DATA NUSANET", 15, pal[2], wt="s", align="m", track=0.16)
    c.text(640, 285, stmt, 56, pal[3], wt="b", align="m", track=0.06)
    c.rect(550, 348, 730, 354, pal[2], r=3)
    c.text(640, 392, b.get("subline", "Angka survei global bukan kesimpulan otomatis bagi fungsi kita."), 17, pal[4], wt="r", align="m")


def _draw_openmontage_doc(c: Ctx, pal, label, vo):
    b = _b_spec("openmontage_doc", c.i)
    # Golden-hour field documentary plate + clean HUD telemetry
    c.fill_v(pal[0], mix(pal[1], pal[2], 0.38), y0=c.VT, y1=410)
    c.fill_v(pal[0], (5, 8, 15), y0=410, y1=c.VB)
    c.glow(880, 310, 290, pal[2], 110)
    # Telecom tower silhouette on right + field technician inspecting with tablet
    c.line([(880, 115), (835, 420)], pal[1], w=5)
    c.line([(880, 115), (925, 420)], pal[1], w=5)
    for ty in range(155, 400, 48):
        hw = (ty - 100) * 0.15
        c.line([(880 - hw, ty), (880 + hw, ty)], pal[1], w=3)
    flat_person(c, 420, 455, 0.88, pal[2], pal[0], SKINS[1], HAIRS[0], facing=1, pose="hold" if (c.i % 2 == 0) else "point", folder=pal[3])

    # Clean HUD Corner Brackets + Lower-third
    b_len, b_w = 34, 3
    for bx, by, sx, sy in ((85, 85, 1, 1), (1195, 85, -1, 1), (85, 495, 1, -1), (1195, 495, -1, -1)):
        c.line([(bx, by + sy * b_len), (bx, by), (bx + sx * b_len, by)], pal[3], w=b_w)
    c.ell(122, 114, 6, fill=(239, 68, 68))
    c.text(138, 114, "REC · OBSERVASI AKTIVASI NUSANET · 4K30", 13, pal[4], wt="s", track=0.07)
    c.rect(115, 392, 680, 468, rgba(pal[0], 225), r=12)
    c.rect(115, 392, 125, 468, pal[2], r=4)
    c.text(146, 418, b.get("hud_title", "OBSERVASI AKTIVASI NUSANET · BASELINE 6 HARI"), 16, pal[4], wt="b")
    c.text(146, 446, b.get("hud_sub", "Verifikasi titik hambat instalasi dari data internal fungsi"), 13, pal[3], wt="r")


def _draw_vertical_shorts(c: Ctx, pal, label, vo):
    b = _b_spec("vertical_shorts", c.i)
    c.fill_v(pal[0], pal[1])
    c.glow(640, 260, 320, pal[2], 85)
    c.glow(640, 410, 260, pal[3], 65)
    # High-impact 3-second hook ring + stacked cards
    c.shadow([("r", 360, 95, 920, 495, 28)], blur=18, alpha=125, dy=10)
    c.rect(360, 95, 920, 495, mix(pal[1], (255, 255, 255), 0.08), r=28)
    c.ell(640, 215, 68, fill=pal[3])
    glyph(c, "bolt" if (c.i % 2 == 0) else "check", 640, 215, 68, (255, 255, 255), pal[3])
    c.rect(415, 315, 865, 375, pal[2], r=18)
    c.text(640, 345, b.get("main_pill", "JANGAN ASAL IKUT!"), 22, (15, 23, 42), wt="b", align="m", track=0.04)
    c.rect(415, 398, 865, 452, (15, 23, 42), r=14)
    c.text(640, 425, b.get("sub_pill", "Ubah Jadi Pertanyaan Berbasis Data"), 14, pal[4], wt="s", align="m")


def _draw_chat_scenario(c: Ctx, pal, label, vo):
    b = _b_spec("chat_scenario", c.i)
    c.fill_v(pal[0], pal[1])
    c.glow(640, 280, 320, pal[2], 65)
    # Chat window container
    c.shadow([("r", 210, 82, 1070, 505, 24)], blur=18, alpha=120, dy=10)
    c.rect(210, 82, 1070, 505, (17, 27, 33), r=24)
    c.rect(210, 82, 1070, 138, pal[2], r=24)
    c.rect(210, 114, 1070, 138, pal[2])
    glyph(c, "chat", 258, 110, 32, (255, 255, 255), pal[2])
    c.text(288, 110, b.get("header", "Diskusi Tim Onboarding NusaNet · 3 Sisi Kinerja"), 15, (255, 255, 255), wt="s")

    # Alternating chat bubbles
    c.rect(245, 162, 815, 236, (32, 44, 51), r=18)
    c.text(272, 198, b.get("msg1", "Sisi Organisasi kita pantau lewat Skor Kepuasan (70/100)."), 15, pal[4], wt="r")

    c.rect(445, 258, 1035, 342, pal[2], r=18)
    c.text(472, 298, b.get("msg2", "Siap! Sisi Operasional kita kunci di Waktu Aktivasi (6 hari kerja)."), 14, (255, 255, 255), wt="s")

    c.rect(245, 366, 815, 432, (32, 44, 51), r=18)
    c.text(272, 399, b.get("msg3", "Bagaimana dengan ukuran di Sisi Karyawan?"), 15, pal[3], wt="s")


def _draw_data_infographic(c: Ctx, pal, label, vo):
    b = _b_spec("data_infographic", c.i)
    c.fill_v(pal[0], pal[1])
    c.shadow([("r", 95, 110, 445, 485, 20), ("r", 475, 110, 865, 485, 20), ("r", 895, 110, 1185, 485, 20)], blur=14, alpha=70, dy=6)
    # Left KPI Hero Card
    c.rect(95, 110, 445, 485, (255, 255, 255), r=20)
    c.text(270, 175, b.get("hero_lbl", "AI MENGUBAH BISNIS 2030"), 14, (100, 116, 139), wt="s", align="m", track=0.05)
    c.text(270, 275, b.get("hero_pct", "86%"), 68, pal[2], wt="b", align="m")
    c.rect(145, 345, 395, 388, mix(pal[2], (255, 255, 255), 0.85), r=14)
    c.text(270, 366, b.get("hero_sub", "▲ Survei Pemberi Kerja Global"), 14, pal[2], wt="s", align="m")

    # Middle Bar Chart Card
    c.rect(475, 110, 865, 485, (255, 255, 255), r=20)
    c.text(670, 158, "Survei Global Tren Bisnis 2030", 16, pal[4], wt="s", align="m")
    bars = b.get("bars", (("AI", 0.86), ("Dig", 0.60), ("Oto", 0.58), ("Biaya", 0.50)))
    for idx, (blbl, v) in enumerate(bars):
        bx = 525 + idx * 82
        bh = int(225 * v)
        col = pal[3] if idx == (c.i % 4) else pal[2]
        c.rect(bx, 425 - bh, bx + 52, 425, col, r=10)
        c.text(bx + 26, 448, blbl, 13, (100, 116, 139), wt="s", align="m")

    # Right Donut Card
    c.rect(895, 110, 1185, 485, (255, 255, 255), r=20)
    c.text(1040, 158, b.get("donut_lbl", "Hambatan Skill Gap"), 15, pal[4], wt="s", align="m")
    c.pie(1040, 305, 92, -90, 145 if (c.i % 2 == 0) else 65, pal[2])
    c.pie(1040, 305, 92, 145 if (c.i % 2 == 0) else 65, 270, pal[3])
    c.ell(1040, 305, 54, fill=(255, 255, 255))
    c.text(1040, 305, b.get("donut_txt", "63%"), 24, pal[4], wt="b", align="m")


def _draw_chalkboard(c: Ctx, pal, label, vo):
    b = _b_spec("chalkboard", c.i)
    c.fill_v(pal[0], pal[1])
    # Wooden frame border
    c.line([(65, 75), (1215, 75), (1215, 505), (65, 505), (65, 75)], (138, 92, 52), w=10)
    b_lbls = b.get("boxes", ("1. BACA 3 SISI", "2. SARING BUKTI", "3. GARIS DASAR"))
    boxes = [(275, 295, b_lbls[0], "people"), (640, 295, b_lbls[1], "funnel"), (1005, 295, b_lbls[2], "check")]
    for idx, (cx_, cy_, t, ic) in enumerate(boxes):
        c.line([(cx_ - 135, cy_ - 85), (cx_ + 135, cy_ - 85), (cx_ + 135, cy_ + 85), (cx_ - 135, cy_ + 85), (cx_ - 135, cy_ - 85)], pal[2], w=3.5)
        glyph(c, ic, cx_, cy_ - 18, 48, pal[3] if idx == (c.i % 3) else pal[2], pal[1])
        c.text(cx_, cy_ + 46, t, 17, pal[4], wt="s", align="m", track=0.04)
        if idx < 2:
            c.dashed((cx_ + 148, cy_), (boxes[idx + 1][0] - 148, cy_), pal[3], w=4, dash=10, gap=8)
    c.grain(amt=11, scale=2)


_SCENE_DRAWERS = {
    "sogtm_level3": _draw_sogtm_level3,
    "flat2d_story": _draw_flat2d_story,
    "lemo_lighttable": _draw_lemo_lighttable,
    "lemo_watercolor": _draw_lemo_watercolor,
    "cartoon_3d_flow": _draw_cartoon_3d_flow,
    "kokbisa_metaphor": _draw_kokbisa_metaphor,
    "halftone_collage": _draw_halftone_collage,
    "gsap_kinetic": _draw_gsap_kinetic,
    "lemo_risograph": _draw_lemo_risograph,
    "whiteboard_doodle": _draw_whiteboard_doodle,
    "hpl_teal": _draw_hpl_teal,
    "ui_walkthrough_4x": _draw_ui_walkthrough_4x,
    "onetake_carry": _draw_onetake_carry,
    "lemo_blueprint": _draw_lemo_blueprint,
    "lemo_papercut": _draw_lemo_papercut,
    "lemo_satellite": _draw_lemo_satellite,
    "lemo_teardown": _draw_lemo_teardown,
    "isometric_tech": _draw_isometric_tech,
    "manim_science": _draw_manim_science,
    "motionmaxxing_keynote": _draw_motionmaxxing_keynote,
    "openmontage_doc": _draw_openmontage_doc,
    "vertical_shorts": _draw_vertical_shorts,
    "chat_scenario": _draw_chat_scenario,
    "data_infographic": _draw_data_infographic,
    "chalkboard": _draw_chalkboard,
}


# ----------------------------------------------------------------------------- public API

def effective_label(style_id: str, label: str, vo: str = "") -> str:
    if style_id in ("gsap_kinetic", "motionmaxxing_keynote"):
        return ""
    lbl = (label or "").strip()
    return lbl[:28]


def draw_label_pill(
    img: Image.Image,
    label: str,
    palette: list[str] | None = None,
    scale: float = 1.0,
    alpha: float = 1.0,
    style_id: str | None = None,
    shot_idx: int = 0,
    type_progress: float = 1.0,
) -> Image.Image:
    clean_full = (label or "").strip()
    if not clean_full or alpha <= 0.02 or scale <= 0.05:
        return img
    tp = _clamp(type_progress)
    n_chars = max(1, int(round(len(clean_full) * tp))) if tp < 0.999 else len(clean_full)
    clean = clean_full[:n_chars]

    pal = _norm_pal(style_id or "sogtm_level3", palette)
    w, h = img.size
    unit = min(w, h) / 720.0
    font_px = max(14, int(round(22 * unit * scale)))
    font = _font("s", font_px)
    tw = _spaced_width(font, clean, 0.04)
    pad_x = int(round(20 * unit * scale))
    pad_y = int(round(11 * unit * scale))
    pw = int(round(tw + pad_x * 2 + (8 * unit if tp < 0.999 else 0)))
    ph = int(round(font_px + pad_y * 2))
    cx = w // 2
    cx = max(pw // 2 + int(24 * unit), min(w - pw // 2 - int(24 * unit), cx))
    cy = int(h * 0.082)
    x0, y0 = cx - pw // 2, cy - ph // 2

    bg_lum = lum(pal[0])
    pill_bg = (15, 23, 42) if bg_lum > 0.45 else (255, 255, 255)
    pill_fg = (255, 255, 255) if bg_lum > 0.45 else (15, 23, 42)

    od = ImageDraw.Draw(img, "RGBA")
    a_int = int(_clamp(alpha) * 245)
    # Solid fill without border stroke (Rule #4: stroke: none)
    od.rounded_rectangle((x0, y0, x0 + pw, y0 + ph), radius=ph // 2, fill=rgba(pill_bg, a_int))
    _draw_spaced(od, cx, cy, clean, font, rgba(pill_fg, int(_clamp(alpha) * 255)), track=0.04, align="m")
    if tp < 0.999:
        cur_x = int(cx + tw / 2 + 4 * unit)
        cur_h = int(font_px * 0.78)
        od.line([(cur_x, cy - cur_h // 2), (cur_x, cy + cur_h // 2)], fill=rgba(pal[2], a_int), width=max(2, int(2.5 * unit)))
    return img


def render_scene(
    style_id: str,
    palette: list[str] | None,
    label: str,
    vo: str,
    shot_idx: int = 1,
    total_shots: int = 3,
    width: int = 1280,
    height: int = 720,
    stage: str = "after",
) -> Image.Image:
    pal = _norm_pal(style_id, palette)
    c = Ctx(width, height, pal, shot_idx=max(0, int(shot_idx) - 1), total=total_shots, ss=SS)
    drawer = _SCENE_DRAWERS.get(style_id, _draw_flat2d_story)
    drawer(c, pal, label, vo)
    out = c.img.resize((int(width), int(height)), LANCZOS)

    if stage == "before":
        gray = ImageOps.grayscale(out)
        out = ImageOps.colorize(gray, black=(15, 23, 42), white=(148, 163, 184))

    eff = effective_label(style_id, label, vo)
    if eff:
        out = draw_label_pill(out, eff, palette or DEFAULT_PALETTES.get(style_id), scale=1.0, alpha=1.0, style_id=style_id, shot_idx=shot_idx)
    return out


def _draw_spark_burst(d: ImageDraw.ImageDraw, cx: int, cy: int, sp_u: float, sx: float, pal: list[tuple[int, int, int]]) -> None:
    """SOGTM Motion Engine v7.0 Secondary Action Spark Burst (10 radial lines + 8 particles)."""
    if sp_u <= 0.0 or sp_u >= 1.0:
        return
    sp_alpha = int((1.0 - sp_u) * 220)
    r_in = int((22 + sp_u * 62) * sx)
    r_out = int((38 + sp_u * 92) * sx)
    for k in range(10):
        ang = k * (math.tau / 10.0)
        x1 = cx + int(math.cos(ang) * r_in)
        y1 = cy + int(math.sin(ang) * (r_in * 0.58))
        x2 = cx + int(math.cos(ang) * r_out)
        y2 = cy + int(math.sin(ang) * (r_out * 0.58))
        col_sp = pal[3] if (k % 2 == 0) else (253, 254, 254)
        d.line([(x1, y1), (x2, y2)], fill=rgba(col_sp, sp_alpha), width=max(2, int(2.5 * sx)))
    for k in range(8):
        ang = (k + 0.5) * (math.tau / 8.0)
        rp = int((30 + sp_u * 78) * sx)
        px = cx + int(math.cos(ang) * rp)
        py = cy + int(math.sin(ang) * (rp * 0.58))
        pr = max(2, int((4.5 * (1.0 - sp_u * 0.5)) * sx))
        d.ellipse((px - pr, py - pr, px + pr, py + pr), fill=rgba(pal[2], sp_alpha))


def _draw_pop_badge(
    d: ImageDraw.ImageDraw,
    cx: int,
    cy: int,
    text: str,
    pop_u: float,
    sx: float,
    bg_col: tuple[int, int, int],
    fg_col: tuple[int, int, int] = (255, 255, 255),
) -> None:
    """Draws a Zero-Skew Uniform Scale scale(U) badge that pops in with ease_out_back(1.35)."""
    if pop_u <= 0.02:
        return
    sc = max(0.12, ease_out_back(_clamp(pop_u), 1.35))
    al = int(_clamp(pop_u * 2.2) * 245)
    fpx = max(11, int(round(16 * sx * sc)))
    font = _font("s", fpx)
    tw = _spaced_width(font, text, 0.036)
    pw = int(round(tw + 26 * sx * sc))
    ph = int(round(fpx + 14 * sx * sc))
    lift_y = int((1.0 - _clamp(pop_u)) * 18 * sx)
    x0, y0 = cx - pw // 2, (cy + lift_y) - ph // 2
    d.rounded_rectangle((x0, y0, x0 + pw, y0 + ph), radius=ph // 2, fill=rgba(bg_col, al))
    _draw_spaced(d, cx, cy + lift_y, text, font, rgba(fg_col, al), track=0.036, align="m")


def _draw_live_frame_motion(
    frame: Image.Image,
    style_id: str,
    u: float,
    t: float,
    pal: list[tuple[int, int, int]],
    shot_idx: int = 0,
) -> Image.Image:
    """Draws real per-frame 30fps intra-scene animation across all 25 styles (spark bursts, progressive badge pop-ins, cursor click ripples, rising steam, radar sweeps, live KPI counters)."""
    w, h = frame.size
    sx, sy = w / 1280.0, h / 720.0
    d = ImageDraw.Draw(frame, "RGBA")
    ez = ease_io(u)
    b = _b_spec(style_id, max(0, int(shot_idx) - 1))
    b_badge = b.get("badge")

    # 1. Primary Spark Burst when top label pill / main card lands (t = 0.12s .. 0.56s)
    if 0.12 <= t <= 0.56:
        _draw_spark_burst(d, w // 2, int(h * 0.082), (t - 0.12) / 0.44, sx, pal)

    # 2. Secondary Spark Burst when second-beat element pops in (u = 0.42 .. 0.68)
    if 0.42 <= u <= 0.68:
        _draw_spark_burst(d, int(w * 0.72), int(h * 0.66), (u - 0.42) / 0.26, sx, pal)

    # 3. Style-specific 30fps foreground choreography for all 25 styles
    if style_id == "kokbisa_metaphor":
        # Rising steam puffs from Panci Presto + underwater root-cause sonar pulse + traveling connector
        for idx_p in range(4):
            phase = (t * 0.95 + idx_p * 0.25) % 1.0
            px = int((304 + idx_p * 9 + phase * 18) * sx)
            py = int((155 - phase * 78) * sy)
            pr = max(3, int((7 + phase * 14) * sx))
            pa = int((1.0 - phase) * 195)
            d.ellipse((px - pr, py - pr, px + pr, py + pr), fill=(255, 255, 255, pa))
        nodes = [(515, 355), (660, 435), (790, 348)]
        seg_u = _clamp(u * 2.0)
        if seg_u > 0.02:
            p0, p1, p2 = nodes
            if seg_u <= 1.0:
                tx = p0[0] + (p1[0] - p0[0]) * seg_u
                ty = p0[1] + (p1[1] - p0[1]) * seg_u
                d.line([(int(p0[0] * sx), int(p0[1] * sy)), (int(tx * sx), int(ty * sy))], fill=rgba(pal[3], 235), width=max(3, int(4 * sx)))
            else:
                su2 = seg_u - 1.0
                tx = p1[0] + (p2[0] - p1[0]) * su2
                ty = p1[1] + (p2[1] - p1[1]) * su2
                d.line([(int(p0[0] * sx), int(p0[1] * sy)), (int(p1[0] * sx), int(p1[1] * sy)), (int(tx * sx), int(ty * sy))], fill=rgba(pal[3], 235), width=max(3, int(4 * sx)))
        act_idx = min(2, int(u * 3))
        nx, ny = int(nodes[act_idx][0] * sx), int(nodes[act_idx][1] * sy)
        pulse_r = int((34 + ((t * 2.2) % 1.0) * 28) * sx)
        pulse_a = int((1.0 - ((t * 2.2) % 1.0)) * 210)
        d.ellipse((nx - pulse_r, ny - pulse_r, nx + pulse_r, ny + pulse_r), outline=rgba(pal[3], pulse_a), width=max(2, int(3 * sx)))
        if u >= 0.42:
            badge_txt = b_badge or ("✓ Kunci Dampak: 55% Merombak Alur Kerja" if (shot_idx % 2 == 0) else "⚠ Puncak Gunung Es: 88% Pakai AI vs 39% Laba")
            _draw_pop_badge(d, int(920 * sx), int(492 * sy), badge_txt, (u - 0.42) / 0.25, sx, pal[2], (9, 21, 38))

    elif style_id == "ui_walkthrough_4x":
        # Gliding cursor + double click ripple on priority button + SLA status toast pop-in
        cur_u = ease_io(_clamp(u * 1.55))
        cx_c = int((610 + cur_u * 352) * sx)
        cy_c = int((395 - cur_u * 132) * sy)
        if u >= 0.48:
            rip_u = _clamp((u - 0.48) / 0.42)
            for mult in (1.0, 0.62):
                rr = int((12 + rip_u * 58 * mult) * sx)
                ra = int((1.0 - rip_u) * 230)
                d.ellipse((cx_c - rr, cy_c - rr, cx_c + rr, cy_c + rr), outline=rgba(pal[2], ra), width=max(2, int(3 * sx)))
        pts = [(cx_c, cy_c), (cx_c, cy_c + int(26 * sy)), (cx_c + int(8 * sx), cy_c + int(20 * sy)), (cx_c + int(18 * sx), cy_c + int(18 * sy))]
        d.polygon(pts, fill=(255, 255, 255, 248), outline=(15, 23, 42, 255))
        if u >= 0.42:
            _draw_pop_badge(d, int(640 * sx), int(495 * sy), b_badge or "✓ Sumber, Tanggal & Alasan Keputusan Tercatat", (u - 0.42) / 0.24, sx, (16, 185, 129), (6, 24, 18))

    elif style_id == "chat_scenario":
        # Bouncing typing indicator dots (u < 0.42) -> Verified SLA resolution badge pop-in (u >= 0.42)
        if u < 0.42:
            bx, by = int(850 * sx), int(385 * sy)
            d.rounded_rectangle((bx - int(44 * sx), by - int(20 * sy), bx + int(44 * sx), by + int(20 * sy)), radius=int(18 * sy), fill=(37, 161, 142, 225))
            for di in range(3):
                dy_dot = int(math.sin(t * 9.0 + di * 1.1) * 5 * sy)
                dx_dot = bx + int((di - 1) * 16 * sx)
                r_d = max(3, int(4.5 * sx))
                d.ellipse((dx_dot - r_d, by + dy_dot - r_d, dx_dot + r_d, by + dy_dot + r_d), fill=(255, 255, 255, 240))
        else:
            _draw_pop_badge(d, int(640 * sx), int(495 * sy), b_badge or "✓ Organisasi: CSAT 70 · Operasional: 6 Hari", (u - 0.42) / 0.24, sx, (37, 161, 142), (255, 255, 255))

    elif style_id in ("manim_science", "data_infographic"):
        # Sweeping KPI / curve tracker highlight + live ticking percentage badge
        tx = int((220 + ez * 840) * sx)
        ty = int((390 - math.sin(ez * math.pi * 0.85) * 155) * sy)
        d.line([(tx, int(150 * sy)), (tx, int(485 * sy))], fill=rgba(pal[3], 145), width=max(2, int(2 * sx)))
        r_dot = int(10 * sx)
        d.ellipse((tx - r_dot, ty - r_dot, tx + r_dot, ty + r_dot), fill=rgba(pal[3], 248))
        kpi_txt = b_badge or ("Survei Global 2030: 86% Bisnis Diubah oleh AI" if style_id == "data_infographic" else "CSAT: Baseline 70/100 -> Target 80/100 (+10)")
        _draw_pop_badge(d, int(640 * sx), int(495 * sy), kpi_txt, _clamp(u * 2.2), sx, pal[2], (255, 255, 255))

    elif style_id == "lemo_lighttable":
        # Investigator spotlight ring + progressive crimson yarn string + Root Cause Lock badge
        pts_inv = [(int(340 * sx), int(270 * sy)), (int(640 * sx), int(330 * sy)), (int(935 * sx), int(265 * sy))]
        p_cur = pts_inv[min(2, int(u * 3))]
        sr = int((85 + math.sin(t * 3.0) * 8) * sx)
        d.ellipse((p_cur[0] - sr, p_cur[1] - sr, p_cur[0] + sr, p_cur[1] + sr), outline=rgba(pal[3], 210), width=max(2, int(3 * sx)))
        if u > 0.08:
            mid_x = int(pts_inv[0][0] + (pts_inv[2][0] - pts_inv[0][0]) * ez)
            mid_y = int(pts_inv[0][1] + (pts_inv[2][1] - pts_inv[0][1]) * ez)
            d.line([pts_inv[0], (mid_x, mid_y)], fill=rgba(pal[2], 235), width=max(3, int(4 * sx)))
        if u >= 0.42:
            _draw_pop_badge(d, int(640 * sx), int(495 * sy), b_badge or "🎯 SARINGAN 1 & 2: UKURAN & BUKTI", (u - 0.42) / 0.24, sx, pal[2], (255, 255, 255))

    elif style_id == "lemo_satellite":
        # Rotating radar sweep beam + telemetry arc + live uptime counter
        rcx, rcy = int(430 * sx), int(305 * sy)
        rad = int(210 * sx)
        ang = t * 2.4
        bx = rcx + int(math.cos(ang) * rad)
        by = rcy + int(math.sin(ang) * rad)
        d.line([(rcx, rcy), (bx, by)], fill=rgba(pal[3], 225), width=max(2, int(3 * sx)))
        d.ellipse((bx - int(8 * sx), by - int(8 * sx), bx + int(8 * sx), by + int(8 * sx)), fill=rgba(pal[3], 245))
        _draw_pop_badge(d, int(640 * sx), int(492 * sy), b_badge or "● SURVEI GLOBAL: PERLUASAN AKSES DIGITAL 60%", _clamp(u * 2.2), sx, pal[2], (4, 11, 20))

    elif style_id == "lemo_teardown":
        # Vertical laser scanner bar across exploded hardware + spec callout badge
        scan_y = int((165 + ez * 310) * sy)
        d.line([(int(260 * sx), scan_y), (int(1020 * sx), scan_y)], fill=rgba(pal[3], 210), width=max(2, int(3 * sx)))
        if u >= 0.40:
            _draw_pop_badge(d, int(640 * sx), int(492 * sy), b_badge or "✓ 3 Lapisan Garis Dasar NusaNet Terpetakan", (u - 0.40) / 0.25, sx, pal[2], (15, 23, 42))

    elif style_id == "isometric_tech":
        # Streaming data packets along isometric conduits + API throughput badge
        iso_pts = [(int(330 * sx), int(360 * sy)), (int(640 * sx), int(250 * sy)), (int(950 * sx), int(360 * sy))]
        for pk in range(4):
            pu = (u * 1.8 + pk * 0.25) % 1.0
            if pu < 0.5:
                f_u = pu * 2.0
                px = int(iso_pts[0][0] + (iso_pts[1][0] - iso_pts[0][0]) * f_u)
                py = int(iso_pts[0][1] + (iso_pts[1][1] - iso_pts[0][1]) * f_u)
            else:
                f_u = (pu - 0.5) * 2.0
                px = int(iso_pts[1][0] + (iso_pts[2][0] - iso_pts[1][0]) * f_u)
                py = int(iso_pts[1][1] + (iso_pts[2][1] - iso_pts[1][1]) * f_u)
            pr = max(4, int(7 * sx))
            d.ellipse((px - pr, py - pr, px + pr, py + pr), fill=rgba(pal[3], 245))
        if u >= 0.42:
            _draw_pop_badge(d, int(640 * sx), int(495 * sy), b_badge or "⚡ 55% ORGANISASI TINGGI MEROMBAK ALUR KERJA", (u - 0.42) / 0.24, sx, pal[3], (11, 19, 43))

    elif style_id == "gsap_kinetic":
        # Sweeping emerald kinetic underline bar + dynamic counter pill
        bw = int(520 * ease_out_back(_clamp(u * 1.4), 1.25) * sx)
        cx_k, by_k = w // 2, int(385 * sy)
        if bw > 6:
            d.rounded_rectangle((cx_k - bw // 2, by_k, cx_k + bw // 2, by_k + max(6, int(10 * sy))), radius=int(5 * sy), fill=rgba(pal[2], 240))
        if u >= 0.42:
            _draw_pop_badge(d, w // 2, int(490 * sy), b_badge or "⚡ AKTIVASI CEPAT: LOLOS & CARI BUKTI TAMBAHAN", (u - 0.42) / 0.24, sx, pal[2], (9, 13, 22))

    elif style_id == "halftone_collage":
        # Stepped 10fps stop-motion editorial circle stamp + archive tag
        u_step = int(u * 10.0) / 10.0
        if u_step >= 0.2:
            cr = int(95 * sx)
            cx_h, cy_h = int(640 * sx), int(295 * sy)
            d.arc((cx_h - cr, cy_h - cr, cx_h + cr, cy_h + cr), start=0, end=int(360 * _clamp(u_step * 1.3)), fill=rgba(pal[2], 230), width=max(3, int(5 * sx)))
        if u_step >= 0.45:
            _draw_pop_badge(d, int(640 * sx), int(490 * sy), b_badge or "📌 SURVEI GLOBAL: 20% ENGAGED · 40% STRES", (u_step - 0.4) / 0.3, sx, pal[2], (255, 255, 255))

    elif style_id == "openmontage_doc":
        # Blinking REC dot + live SMPTE timecode + broadcast lower-third bar wipe
        if int(t * 2.5) % 2 == 0:
            rc_x, rc_y = int(118 * sx), int(78 * sy)
            rr = max(5, int(7 * sx))
            d.ellipse((rc_x - rr, rc_y - rr, rc_x + rr, rc_y + rr), fill=(239, 68, 68, 245))
        _draw_pop_badge(d, int(640 * sx), int(495 * sy), b_badge or "REC 00:01:14:08 · AUDIT LAPANGAN NUSANET", _clamp(u * 2.5), sx, pal[2], (255, 255, 255))

    elif style_id == "motionmaxxing_keynote":
        # Sweeping specular highlight sheen + executive keynote metric pill
        sh_x = int((280 + ez * 720) * sx)
        d.line([(sh_x - int(60 * sx), int(160 * sy)), (sh_x + int(60 * sx), int(460 * sy))], fill=(255, 255, 255, 75), width=max(4, int(14 * sx)))
        if u >= 0.40:
            _draw_pop_badge(d, w // 2, int(492 * sy), b_badge or "★ PRINSIP 1: ANGKA GLOBAL = PERTANYAAN AWAL", (u - 0.40) / 0.25, sx, pal[2], (7, 9, 14))

    elif style_id == "vertical_shorts":
        # 9:16 Vertical active-word progress bar + top Hook pulse badge
        _draw_pop_badge(d, w // 2, int(h * 0.16), b_badge or "⚡ HOOK: PESAING KLAIM 24 JAM, IKUT ATAU CEK DATA?", _clamp(u * 2.4), sx, pal[3], (255, 255, 255))
        pw_v = int(w * 0.72 * ez)
        bx_v = (w - int(w * 0.72)) // 2
        by_v = int(h * 0.73)
        d.rounded_rectangle((bx_v, by_v, bx_v + int(w * 0.72), by_v + max(6, int(8 * sy))), radius=4, fill=(255, 255, 255, 60))
        if pw_v > 4:
            d.rounded_rectangle((bx_v, by_v, bx_v + pw_v, by_v + max(6, int(8 * sy))), radius=4, fill=rgba(pal[2], 240))

    elif style_id in ("onetake_carry", "lemo_blueprint", "whiteboard_doodle", "chalkboard", "hpl_teal", "lemo_risograph", "lemo_papercut"):
        # Progressive 3-column / 3-node signal pulse traveling left-to-right + step completion badge
        xs = (275, 640, 1005)
        cy_p = int(295 * sy)
        px = int((xs[0] + (xs[2] - xs[0]) * ez) * sx)
        d.line([(int(xs[0] * sx), cy_p), (px, cy_p)], fill=rgba(pal[3], 195), width=max(3, int(4 * sx)))
        pr = int(12 * sx)
        d.ellipse((px - pr, cy_p - pr, px + pr, cy_p + pr), fill=rgba(pal[3], 245))
        act_step = min(3, int(u * 3) + 1)
        act_x = int(xs[act_step - 1] * sx)
        ring_r = int((56 + ((t * 1.8) % 1.0) * 26) * sx)
        ring_a = int((1.0 - ((t * 1.8) % 1.0)) * 185)
        d.rounded_rectangle((act_x - ring_r, cy_p - int(ring_r * 0.7), act_x + ring_r, cy_p + int(ring_r * 0.7)), radius=int(16 * sx), outline=rgba(pal[3], ring_a), width=max(2, int(3 * sx)))
        if u >= 0.40:
            _draw_pop_badge(d, int(640 * sx), int(495 * sy), b_badge or f"✓ Tahap {act_step}/3 Terverifikasi", (u - 0.40) / 0.24, sx, pal[2], (255, 255, 255))

    else:
        # Story & Character styles (sogtm_level3, flat2d_story, cartoon_3d_flow, lemo_watercolor):
        # Progressive focus bar + verified SOP/Story takeaway pill pop-in at u >= 0.42
        bar_w = int(w * 0.32 * ez)
        cx_b = w // 2
        by_b = int(h * 0.145)
        if bar_w > 4:
            d.rounded_rectangle((cx_b - bar_w // 2, by_b, cx_b + bar_w // 2, by_b + max(3, int(4 * sy))), radius=2, fill=rgba(pal[3], 195))
        if u >= 0.42:
            takeaway = b_badge or ("✓ Solusi Terukur & Empatik" if (shot_idx % 2 == 0) else "✓ SOP 3 Langkah Terverifikasi")
            _draw_pop_badge(d, int(640 * sx), int(495 * sy), takeaway, (u - 0.42) / 0.24, sx, pal[2], (255, 255, 255))

    return frame


def apply_frame_fx(
    style_id: str,
    scene: Image.Image,
    u: float,
    t: float,
    width: int,
    height: int,
    label: str = "",
    palette: list[str] | None = None,
    shot_idx: int = 0,
) -> Image.Image:
    u = _clamp(u)
    ez = ease_io(u)
    w, h = int(width), int(height)
    base = scene if scene.size == (w, h) else scene.resize((w, h), BILINEAR)
    pal = _norm_pal(style_id, palette)

    # Style-specific deterministic camera / frame motion (zero sinusoidal wobble!)
    if style_id == "kokbisa_metaphor":
        # Vertical camera tilt from surface tip down to root cause
        zoom = 1.12
        cw, ch = int(w / zoom), int(h / zoom)
        x0 = (w - cw) // 2
        y0 = int((h - ch) * ez)
        frame = base.crop((x0, y0, x0 + cw, y0 + ch)).resize((w, h), BILINEAR)
    elif style_id in ("onetake_carry", "lemo_papercut"):
        # Pure horizontal truck left -> right (cy locked constant!)
        zoom = 1.10
        cw, ch = int(w / zoom), int(h / zoom)
        x0 = int((w - cw) * ez)
        y0 = (h - ch) // 2
        frame = base.crop((x0, y0, x0 + cw, y0 + ch)).resize((w, h), BILINEAR)
    elif style_id == "halftone_collage":
        # Stepped 8fps stop-motion table (deterministic, not sinusoidal)
        offsets = ((0, 0), (3, -2), (-2, 3), (2, 2), (-3, -1), (1, -3), (-2, 1), (3, 1))
        dx, dy = offsets[int(t * 8.0) % len(offsets)]
        zoom = 1.03
        cw, ch = int(w / zoom), int(h / zoom)
        x0 = max(0, min(w - cw, (w - cw) // 2 + dx))
        y0 = max(0, min(h - ch, (h - ch) // 2 + dy))
        frame = base.crop((x0, y0, x0 + cw, y0 + ch)).resize((w, h), BILINEAR)
    else:
        # Linear dolly push-in or pull-back with easeInOutCubic
        zoom = 1.0 + (0.055 * ez if (shot_idx % 2 == 0) else 0.055 * (1.0 - ez))
        cw, ch = int(w / zoom), int(h / zoom)
        x0, y0 = (w - cw) // 2, (h - ch) // 2
        frame = base.crop((x0, y0, x0 + cw, y0 + ch)).resize((w, h), BILINEAR)

    frame = _draw_live_frame_motion(frame, style_id, u, t, pal, shot_idx=shot_idx)

    eff = effective_label(style_id, label, "")
    if eff:
        pop_u = _clamp(t / 0.34)
        sc = 0.82 + 0.18 * ease_out_back(pop_u, 1.35) if pop_u < 1.0 else 1.0
        al = ease_out_cubic(_clamp(t / 0.22))
        tp = _clamp((t - 0.06) / max(0.24, len(eff) * 0.028))
        frame = draw_label_pill(frame, eff, palette or DEFAULT_PALETTES.get(style_id), scale=sc, alpha=al, style_id=style_id, shot_idx=shot_idx, type_progress=tp)
    return frame
