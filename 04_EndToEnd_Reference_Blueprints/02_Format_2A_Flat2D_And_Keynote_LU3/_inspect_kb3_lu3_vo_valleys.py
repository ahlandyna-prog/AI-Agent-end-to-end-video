import json, wave, math
from pathlib import Path
import numpy as np

DIR = Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC002_L3_KB3_LU3")

for idx in [1, 2, 3]:
    p = json.loads((DIR / "transcripts" / f"VO_{idx}_parsed.json").read_text(encoding="utf-8"))
    with wave.open(str(DIR / "vo" / f"VO {idx}.wav"), "rb") as wf:
        sr = wf.getframerate()
        arr = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0

    # Check high-ZCR bursts
    win = int(sr * 0.020)
    sus = 0
    for s in range(0, len(arr) - win, win // 2):
        seg = arr[s:s+win]
        if float(np.max(np.abs(seg))) > 0.65 and float(np.mean(np.abs(np.diff(np.signbit(seg))))) > 0.25:
            sus += 1

    print(f"=== VO {idx} (dur={p['duration']}s, medF0={p['med_f0_hz']}Hz, highZCR={sus}) ===")
    words = p["words"]
    for i, w in enumerate(words):
        txt = w["w"]
        if txt.endswith(".") or txt.endswith(":") or txt.endswith("?") or i == len(words) - 1:
            e = w["e"]
            nxt_s = words[i+1]["s"] if i + 1 < len(words) else p["duration"]
            mid = 0.5 * (e + nxt_s)
            i0 = max(0, int((mid - 0.025) * sr))
            i1 = min(len(arr), int((mid + 0.025) * sr))
            rms = float(np.sqrt(np.mean(arr[i0:i1]**2)) + 1e-12) if i1 > i0 else 0.0
            db = round(20 * math.log10(rms), 1)
            prev_ctx = " ".join(x["w"] for x in words[max(0, i-4):i+1])
            nxt_ctx = " ".join(x["w"] for x in words[i+1:min(len(words), i+5)])
            print(f"  [{e:6.3f} .. {nxt_s:6.3f} | mid={mid:6.3f}s | {db:5.1f}dB] ...{prev_ctx}  ||  {nxt_ctx}...")
