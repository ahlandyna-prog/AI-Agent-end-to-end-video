#!/usr/bin/env python3
"""
Build vo/vo_master_KB1V1.wav & vo/VO_KB1V1_master.json from the new Female 165 WPM
Gemini TTS voice over (TC032_L3_KB1_LU1/vo/VO 1..3.wav) and compute exact 1:1
word-level timestamps for all 31 shots (01A..10D) of the "Kebun Hubungan" pilot.
"""
import json
import math
import subprocess
import wave
from pathlib import Path
import numpy as np

SRC_DIR = Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC032_L3_KB1_LU1")
DST_DIR = Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC032_L3/KB1_LU1")
VO_OUT_DIR = DST_DIR / "vo"
VO_OUT_DIR.mkdir(parents=True, exist_ok=True)

SR = 48000
FPS = 30
FFMPEG = "/opt/homebrew/bin/ffmpeg"


def load_wav_stereo(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as wf:
        ch = wf.getnchannels()
        sr = wf.getframerate()
        raw = wf.readframes(wf.getnframes())
    arr = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if ch == 1:
        arr = np.column_stack([arr, arr])
    else:
        arr = arr.reshape(-1, ch)[:, :2]
    if sr != SR:
        raise RuntimeError(f"Expected {SR}Hz, got {sr}Hz in {path}")
    return arr


def main():
    p1 = load_wav_stereo(SRC_DIR / "vo" / "VO 1.wav")
    p2 = load_wav_stereo(SRC_DIR / "vo" / "VO 2.wav")
    p3 = load_wav_stereo(SRC_DIR / "vo" / "VO 3.wav")

    w1 = json.loads((SRC_DIR / "transcripts" / "VO_1_parsed.json").read_text())["words"]
    w2 = json.loads((SRC_DIR / "transcripts" / "VO_2_parsed.json").read_text())["words"]
    w3 = json.loads((SRC_DIR / "transcripts" / "VO_3_parsed.json").read_text())["words"]

    d1 = len(p1) / SR
    d2 = len(p2) / SR
    d3 = len(p3) / SR

    intro_pad = 3.50
    pause_1_2 = 0.55
    pause_2_3 = 0.55
    outro_pad = 3.50

    off1 = intro_pad
    off2 = off1 + d1 + pause_1_2
    off3 = off2 + d2 + pause_2_3
    raw_total = off3 + d3 + outro_pad
    total_frames = int(math.ceil(raw_total * FPS))
    total_dur = round(total_frames / FPS, 2)
    actual_outro = total_dur - (off3 + d3)

    pcm_intro = np.zeros((int(round(intro_pad * SR)), 2), dtype=np.float32)
    pcm_g12 = np.zeros((int(round(pause_1_2 * SR)), 2), dtype=np.float32)
    pcm_g23 = np.zeros((int(round(pause_2_3 * SR)), 2), dtype=np.float32)
    pcm_outro = np.zeros((int(round(actual_outro * SR)), 2), dtype=np.float32)

    full_pcm = np.concatenate([pcm_intro, p1, pcm_g12, p2, pcm_g23, p3, pcm_outro], axis=0)
    target_samples = int(round(total_dur * SR))
    if len(full_pcm) < target_samples:
        full_pcm = np.concatenate([full_pcm, np.zeros((target_samples - len(full_pcm), 2), dtype=np.float32)], axis=0)
    elif len(full_pcm) > target_samples:
        full_pcm = full_pcm[:target_samples]

    tmp_wav = VO_OUT_DIR / "_tmp_vo_raw.wav"
    out_wav = VO_OUT_DIR / "vo_master_KB1V1.wav"
    pcm16 = np.clip(np.round(full_pcm * 32767.0), -32767, 32767).astype(np.int16)
    with wave.open(str(tmp_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm16.tobytes())

    subprocess.run(
        [
            FFMPEG, "-y", "-v", "error", "-i", str(tmp_wav),
            "-af", f"highpass=f=75,loudnorm=I=-14.0:TP=-1.5:LRA=11,apad=whole_dur={total_dur:.3f}",
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(out_wav),
        ],
        check=True,
    )
    tmp_wav.unlink(missing_ok=True)
    # Also copy to vo_master_kb1lu1.wav and vo_master_kb1_lu1.wav
    for alias in [DST_DIR / "vo_master_kb1lu1.wav", DST_DIR / "vo_master_kb1_lu1.wav"]:
        alias.write_bytes(out_wav.read_bytes())

    all_words = []
    for part_idx, (w_list, off) in enumerate([(w1, off1), (w2, off2), (w3, off3)], start=1):
        for w in w_list:
            ws = round(off + float(w["s"]), 3)
            we = round(off + float(w["e"]), 3)
            if we <= ws:
                we = round(ws + 0.06, 3)
            all_words.append({
                "word": w["w"],
                "start": ws,
                "end": we,
                "part": f"VO_{part_idx}",
            })

    master_json = {
        "voice": "Gemini_Kore_Female_165WPM",
        "duration": total_dur,
        "frames": total_frames,
        "fps": FPS,
        "sampleRate": SR,
        "introPad": intro_pad,
        "outroPad": round(actual_outro, 3),
        "words": all_words,
    }
    (VO_OUT_DIR / "VO_KB1V1_master.json").write_text(
        json.dumps(master_json, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    print(f"[OK] Built vo_master_KB1V1.wav & VO_KB1V1_master.json: total_dur={total_dur:.2f}s ({total_frames} frames), {len(all_words)} words")
    for i, w in enumerate(all_words):
        print(f"{i:3d}: [{w['start']:6.2f}..{w['end']:6.2f}] {w['word']}")


if __name__ == "__main__":
    main()
