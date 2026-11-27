#!/usr/bin/env python3
"""Ubah foto (orang/tangan/objek) menjadi potongan collage: latar dihapus, hitam-putih kontras + grain,
pinggiran stiker gading. Wajah orang diblur secara default (gaya ini memakai karakter tanpa wajah).
Pakai: python3 collage_cutout.py foto.jpg out.png [--keep-face] [--outline 9] [--face-box x0,y0,x1,y1]
Butuh: npx hyperframes (remove-background), Pillow, swift (macOS, untuk deteksi wajah otomatis).
"""
import argparse, subprocess, tempfile, os, json
from pathlib import Path
from PIL import Image, ImageOps, ImageFilter, ImageEnhance, ImageChops, ImageDraw
HERE = Path(__file__).resolve().parent
FACE_SWIFT = r'''
import Vision; import AppKit
let p=CommandLine.arguments[1]
guard let im=NSImage(contentsOfFile:p), let cg=im.cgImage(forProposedRect:nil,context:nil,hints:nil) else {print("[]");exit(0)}
let r=VNDetectFaceRectanglesRequest(); try? VNImageRequestHandler(cgImage:cg).perform([r])
let W=Double(cg.width),H=Double(cg.height)
let a=(r.results ?? []).map{ f->[Double] in let b=f.boundingBox; return [b.minX*W,(1-b.maxY)*H,b.maxX*W,(1-b.minY)*H] }
print(a)
'''
def faces(png):
    exe = HERE / ".facedetect"
    if not exe.exists():
        src = HERE / ".facedetect.swift"; src.write_text(FACE_SWIFT)
        subprocess.run(["swiftc", "-O", str(src), "-o", str(exe)], check=True, capture_output=True)
    out = subprocess.run([str(exe), png], capture_output=True, text=True).stdout.strip() or "[]"
    return json.loads(out)
ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("out")
ap.add_argument("--keep-face", action="store_true"); ap.add_argument("--outline", type=int, default=9)
ap.add_argument("--face-box"); ap.add_argument("--no-bg-removal", action="store_true", help="src sudah PNG transparan")
a = ap.parse_args()
tmp = tempfile.mkdtemp()
if a.no_bg_removal: cut = a.src
else:
    small = os.path.join(tmp, "in.jpg"); Image.open(a.src).convert("RGB").save(small, quality=95) if Image.open(a.src).width <= 2000 else Image.open(a.src).convert("RGB").resize((2000, int(2000*Image.open(a.src).height/Image.open(a.src).width))).save(small, quality=95)
    cut = os.path.join(tmp, "cut.png")
    subprocess.run(["npx", "hyperframes", "remove-background", small, "-o", cut], check=True, capture_output=True)
im = Image.open(cut).convert("RGBA")
A = im.getchannel("A").point(lambda v: 255 if v > 110 else 0)
# buang sisa kecil (orang lain di latar): simpan komponen terbesar secara kasar lewat bbox kolom
im = im.crop(A.getbbox()); A = im.getchannel("A").point(lambda v: 255 if v > 110 else 0)
# bersihkan bintik kecil sisa potongan (opening morfologi: kikis lalu tebalkan)
k = max(3, (min(im.size) // 150) | 1)
A = A.filter(ImageFilter.MinFilter(k)).filter(ImageFilter.MaxFilter(k))
def keep_main(mask, frac=0.04):
    """Buang potongan terpisah yang kecil (<4% potongan terbesar). Tanpa numpy: labeling di versi kecil."""
    sw = 320; sh = max(1, round(mask.height * sw / mask.width)); m = mask.resize((sw, sh)); px = m.load()
    lab = [[0]*sw for _ in range(sh)]; sizes = {}; n = 0
    for y in range(sh):
        for x in range(sw):
            if px[x, y] > 127 and not lab[y][x]:
                n += 1; st = [(x, y)]; lab[y][x] = n; c = 0
                while st:
                    cx, cy = st.pop(); c += 1
                    for nx, ny in ((cx+1, cy), (cx-1, cy), (cx, cy+1), (cx, cy-1)):
                        if 0 <= nx < sw and 0 <= ny < sh and not lab[ny][nx] and px[nx, ny] > 127:
                            lab[ny][nx] = n; st.append((nx, ny))
                sizes[n] = c
    if not sizes: return mask
    big = max(sizes.values()); keep = {i for i, c in sizes.items() if c >= big * frac}
    km = Image.new("L", (sw, sh), 0); kp = km.load()
    for y in range(sh):
        for x in range(sw):
            if lab[y][x] in keep: kp[x, y] = 255
    km = km.resize(mask.size).filter(ImageFilter.MaxFilter(5))
    return ImageChops.multiply(mask, km.point(lambda v: 255 if v > 0 else 0))
A = keep_main(A)
if not a.keep_face:
    boxes = [list(map(int, a.face_box.split(",")))] if a.face_box else []
    if not boxes:
        p = os.path.join(tmp, "f.png"); bg = Image.new("RGB", im.size, (200, 200, 200)); bg.paste(im, mask=im.getchannel("A")); bg.save(p)
        boxes = faces(p)
    for b in boxes:
        x0, y0, x1, y1 = [int(v) for v in b]; pad = int((x1 - x0) * 0.35)
        box = (max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad))
        reg = im.crop(box); bl = reg.filter(ImageFilter.GaussianBlur(max(8, (x1 - x0) // 8)))
        m = Image.new("L", reg.size, 0); ImageDraw.Draw(m).ellipse((0, 0) + reg.size, 255); m = m.filter(ImageFilter.GaussianBlur(8))
        reg.paste(bl, (0, 0), m); im.paste(reg, box)
    if not boxes: print("PERINGATAN: wajah tidak terdeteksi; cek manual atau pakai --face-box")
g = ImageOps.grayscale(im.convert("RGB")); g = ImageOps.autocontrast(g, cutoff=2); g = ImageEnhance.Contrast(g).enhance(1.35)
n = Image.effect_noise(g.size, 40).convert("L"); g = Image.blend(g, ImageChops.multiply(g, n.point(lambda v: 200 + v // 5)), 0.6)
g = g.point(lambda v: int(30 + v * 0.85))
rgb = Image.merge("RGB", [g.point(lambda v: int(v*.94+14)), g.point(lambda v: int(v*.92+16)), g.point(lambda v: int(v*.88+18))])
pad = a.outline * 3
c = Image.new("RGBA", (im.width + 2*pad, im.height + 2*pad), (0, 0, 0, 0))
big = Image.new("L", c.size, 0); big.paste(A, (pad, pad))
c.paste(Image.new("RGBA", c.size, (239, 233, 221, 255)), (0, 0), big.filter(ImageFilter.MaxFilter(a.outline*2 + 1)))
body = Image.new("RGBA", im.size); body.paste(rgb); body.putalpha(A); c.alpha_composite(body, (pad, pad))
c.save(a.out); print("ok", a.out, c.size, "wajah diblur:", (not a.keep_face))
