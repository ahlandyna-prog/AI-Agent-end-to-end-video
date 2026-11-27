#!/usr/bin/env python3
import json
from pathlib import Path

tr = Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC002_L3_KB1_LU2/transcripts")
for idx in (1, 2, 3):
    d = json.loads((tr / f"VO_{idx}_parsed.json").read_text(encoding="utf-8"))
    dur = d["duration"]
    f0 = d["f0_hz"]
    print(f"=== VO_{idx} ({dur}s | F0={f0}Hz | {len(d['words'])} tokens) ===")
    line = []
    for w in d["words"]:
        wd = w["word"]
        line.append(f"{wd}@{w['start']:.2f}-{w['end']:.2f}")
        if wd.endswith((".", "?", "!")) or len(line) >= 14:
            print("  " + " ".join(line))
            line = []
    if line:
        print("  " + " ".join(line))
    vals = [
        f"{v['start']:.2f}..{v['end']:.2f}(mid={v['mid']:.2f},{v['min_db']}dB)"
        for v in d["valleys"]
        if v["dur"] >= 0.10
    ]
    print("  VALLEYS (>=0.10s):", vals)
    print()
