"""Put a folder of stills on one labelled sheet, in time or scene order, for reviewing a SOGTM Frame video.

Supports both `<seconds>.png/.jpg` (from `sogtm-frame stills`) and `<nn>-<scene>.jpg` (from 1-click Storyboard Sheet).

    python3 contact_sheet.py <stills dir> <out.jpg> [--cols 4] [--width 640]
"""
import argparse
import math
import os
import re

from PIL import Image, ImageDraw

NUM_NAME = re.compile(r'^(\d+(?:\.\d+)?)\.(png|jpe?g)$', re.I)
SCENE_NAME = re.compile(r'^(\d+)-(.+)\.(png|jpe?g)$', re.I)


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument('folder')
    ap.add_argument('out')
    ap.add_argument('--cols', type=int, default=4)
    ap.add_argument('--width', type=int, default=640, help='width of one tile in pixels')
    args = ap.parse_args()

    stills = []
    for name in os.listdir(args.folder):
        p = os.path.join(args.folder, name)
        if not os.path.isfile(p):
            continue
        m = NUM_NAME.match(name)
        if m:
            stills.append(((0, float(m.group(1))), f'{m.group(1)} s', p))
            continue
        sm = SCENE_NAME.match(name)
        if sm:
            idx = int(sm.group(1))
            stills.append(((1, idx), f'S{idx:02d} · {sm.group(2)}', p))
    if not stills:
        raise SystemExit(f'no stills in {args.folder}')
    stills.sort(key=lambda x: x[0])

    first = Image.open(stills[0][2])
    cols = max(1, min(args.cols, len(stills)))
    tw = args.width
    th = round(tw * first.height / first.width)
    rows = math.ceil(len(stills) / cols)
    gap = 10
    sheet = Image.new('RGB', (cols * (tw + gap) + gap, rows * (th + gap) + gap), (9, 13, 20))
    pen = ImageDraw.Draw(sheet)

    for n, (_, label, path) in enumerate(stills):
        x = gap + (n % cols) * (tw + gap)
        y = gap + (n // cols) * (th + gap)
        sheet.paste(Image.open(path).convert('RGB').resize((tw, th), Image.LANCZOS), (x, y))
        pen.rounded_rectangle((x + 10, y + 10, x + 16 + len(label) * 7, y + 30), radius=5, fill=(9, 13, 20))
        pen.text((x + 16, y + 14), label, fill=(92, 225, 230))

    sheet.save(args.out, quality=90)
    print(f'{args.out}: {len(stills)} stills, {cols} per row')


if __name__ == '__main__':
    main()
