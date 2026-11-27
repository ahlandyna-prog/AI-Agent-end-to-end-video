#!/usr/bin/env python3
"""Cek bahwa vo_tts hanya menambah tag/penekanan tanpa mengubah kata dari vo.
Juga menampilkan jumlah kata & estimasi durasi per episode.
Pemakaian: python verify_tts.py script.json [--wpm 120]"""
import json, re, sys

def words(s):
    s = re.sub(r"\[[^\]]*\]", " ", s)
    return re.sub(r"[^\w]+", " ", s.lower()).split()

def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    wpm = 120
    if "--wpm" in sys.argv:
        wpm = float(sys.argv[sys.argv.index("--wpm") + 1])
    data = json.load(open(sys.argv[1], encoding="utf-8"))
    ok = True
    for e in data["episodes"]:
        total = 0
        for i, s in enumerate(e["scenes"], 1):
            total += len(words(s["vo"]))
            if s.get("vo_tts"):
                a, b = words(s["vo"]), words(s["vo_tts"])
                if a != b:
                    ok = False
                    diff = [(x, y) for x, y in zip(a, b) if x != y][:3]
                    print(f"[GAGAL] Episode {e['no']} scene {i}: kata berubah {diff} (asli {len(a)} kata, TTS {len(b)} kata)")
        sec = total / wpm * 60
        print(f"Episode {e['no']}: {total} kata ≈ {int(sec//60)}:{int(sec%60):02d} @ {wpm:g} kata/menit (belum termasuk jeda)")
    print("OK: semua naskah TTS mempertahankan kata asli." if ok else "Ada naskah TTS yang mengubah kata — perbaiki.")
    sys.exit(0 if ok else 1)

if __name__ == "__main__":
    main()
