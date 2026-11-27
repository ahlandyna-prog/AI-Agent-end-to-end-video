#!/usr/bin/env python3
"""Rakit hf/index.html dari head.html (gaya) + body.html (adegan, ditulis per video) + timing.json (subtitle).
Pakai: python3 build.py --body src/body.html --timing vo/timing.json --out hf/index.html [--dur 107.5]
Makro di body.html:
  %%DUR%%                      durasi komposisi (default: durasi VO + 1.4 s)
  %%CAPS%%                     elemen subtitle
  %%CAPJS%%                    jadwal subtitle (dipakai di <script>)
  %%MOTION%%                   isi motion.js (stamp, slide, pop, out, push, wipe, draw, count, boilAll)
  %%CLIP:torn:x,y,w,h%%        clip-path px untuk <video> agar pas di dalam bingkai kertas sobek (torn / torn2 / rect)
"""
import argparse, html, json, re
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
TORN = [(4,8),(12,2),(22,6),(35,0),(48,5),(60,1),(74,6),(86,2),(97,9),(100,24),(95,38),(99,52),(96,68),(100,84),(93,97),(78,94),(64,100),(50,95),(36,99),(22,94),(9,98),(2,86),(5,70),(0,55),(4,40),(1,24)]
TORN2 = [(2,5),(15,0),(30,4),(45,1),(58,6),(72,0),(88,5),(100,2),(97,18),(100,34),(96,50),(100,66),(97,82),(100,98),(85,95),(70,100),(55,96),(40,100),(25,95),(10,100),(0,96),(3,80),(0,64),(4,48),(0,32),(3,16)]
RECT = [(0,0),(100,0),(100,100),(0,100)]
def clip(shape, x, y, w, h, ins=14):
    pts = {"torn": TORN, "torn2": TORN2, "rect": RECT}[shape]
    return "polygon(" + ",".join(f"{x+ins+(w-2*ins)*a/100:.0f}px {y+ins+(h-2*ins)*b/100:.0f}px" for a, b in pts) + ")"
ap = argparse.ArgumentParser()
ap.add_argument("--body", required=True); ap.add_argument("--timing", required=True)
ap.add_argument("--out", required=True); ap.add_argument("--dur", type=float)
ap.add_argument("--head", default=str(ROOT / "assets/template/head.html"))
a = ap.parse_args()
t = json.load(open(a.timing)); cues = t["cues"]
dur = a.dur or round(t["duration"] + 1.4, 1)
caps = "\n".join(f'<div class="cap" id="cap{i}"><span>{html.escape(c["text"])}</span></div>' for i, c in enumerate(cues))
capjs = json.dumps([[round(c["start"], 2), round(c["end"], 2)] for c in cues])
body = Path(a.body).read_text()
body = re.sub(r"%%CLIP:(\w+):([\d.]+),([\d.]+),([\d.]+),([\d.]+)%%", lambda m: clip(m.group(1), *map(float, m.groups()[1:])), body)
body = (body.replace("%%MOTION%%", (ROOT / "assets/template/motion.js").read_text())
            .replace("%%CAPS%%", caps).replace("%%CAPJS%%", capjs).replace("%%DUR%%", str(dur)))
Path(a.out).write_text(Path(a.head).read_text() + body)
print(f"ok {a.out} dur={dur}s cues={len(cues)}")
