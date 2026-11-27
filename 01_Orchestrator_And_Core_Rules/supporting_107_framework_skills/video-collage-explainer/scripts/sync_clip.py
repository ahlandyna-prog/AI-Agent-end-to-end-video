#!/usr/bin/env python3
"""Susun ulang rekaman layar agar sinkron dengan VO: ambil beberapa potongan sumber dan regangkan
tiap potongan ke durasi target (saat VO menyebut bagian itu).
Pakai: python3 sync_clip.py rekaman.mp4 out.mp4 --seg "0-4.5:9.9" --seg "14.5-20:3" [--crop 1150:650:0:0] [--size 1012:572]
  --seg  "awal-akhir:durasi_target" (detik sumber -> detik di video). Urutan --seg = urutan tampil.
Tip: cari titik ganti layar dengan OCR judul jendela per 0,5 detik, lalu cocokkan dengan cue di timing.json."""
import argparse, subprocess, tempfile, os
ap = argparse.ArgumentParser(); ap.add_argument("src"); ap.add_argument("out")
ap.add_argument("--seg", action="append", required=True); ap.add_argument("--crop"); ap.add_argument("--size")
a = ap.parse_args(); d = tempfile.mkdtemp(); parts = []
for i, s in enumerate(a.seg):
    rng, tgt = s.split(":"); s0, s1 = map(float, rng.split("-")); f = float(tgt) / (s1 - s0)
    vf = ([f"crop={a.crop}"] if a.crop else []) + ([f"scale={a.size}"] if a.size else []) + [f"setpts=(PTS-STARTPTS)*{f:.4f}", "fps=30"]
    p = os.path.join(d, f"{i}.mp4"); parts.append(p)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", str(s0), "-to", str(s1), "-i", a.src, "-vf", ",".join(vf), "-an", "-c:v", "libx264", "-crf", "20", p], check=True)
lst = os.path.join(d, "l.txt"); open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", a.out], check=True)
print("ok", a.out)
