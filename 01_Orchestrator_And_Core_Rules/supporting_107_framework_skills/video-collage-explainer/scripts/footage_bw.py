#!/usr/bin/env python3
"""Olah stock footage ke gaya collage: hitam-putih kontras + grain, 1920x1080, tanpa audio.
Pakai: python3 footage_bw.py in.mp4 out.mp4 [--t 8] [--ss 0]"""
import argparse, subprocess
ap = argparse.ArgumentParser(); ap.add_argument("src"); ap.add_argument("out")
ap.add_argument("--t", type=float, default=8); ap.add_argument("--ss", type=float, default=0)
a = ap.parse_args()
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", str(a.ss), "-i", a.src, "-t", str(a.t), "-vf",
    "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,hue=s=0,eq=contrast=1.35:brightness=0.02,noise=alls=14:allf=t,fps=30",
    "-an", "-c:v", "libx264", "-crf", "20", a.out], check=True)
print("ok", a.out)
