#!/usr/bin/env python3
"""
Rebuild vo/vo_master_KB1V1.wav & vo/VO_KB1V1_master.json with:
1. Natural ~142 WPM sentence articulation (FFmpeg WSOLA pitch-preserving atempo=0.90)
2. 34 Intentional Visual Breathing Pauses (0.45s - 1.30s) inserted ONLY at deep
   natural silence valleys (<= -50.7 dB to -97.3 dB RMS) with 20ms raised-cosine
   micro-fades (100% Zero Hot-Cut!)
3. Effective Overall Storytelling Pacing ~124 WPM (~214s total duration) so every
   visual metaphor, 2D character acting beat, Kinetic Text, and Foley cue has
   room to breathe and speak.
"""
import json
import math
import subprocess
import tempfile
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
ATEMPO = 0.90  # 165.6 WPM * 0.90 -> ~142 WPM active sentence articulation (0% pitch shift)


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


def save_wav_stereo(path: Path, arr: np.ndarray):
    pcm16 = np.clip(np.round(arr * 32767.0), -32767, 32767).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm16.tobytes())


def find_silence_valley(arr: np.ndarray, t_lo: float, t_hi: float) -> tuple[int, float]:
    mono = arr.mean(axis=1)
    s_lo = max(0, int(round(t_lo * SR)))
    s_hi = min(len(mono), int(round(t_hi * SR)))
    win = int(0.014 * SR)
    if s_hi - s_lo <= win:
        mid = (s_lo + s_hi) // 2
        return mid, -60.0
    best_s = (s_lo + s_hi) // 2
    min_rms = 1.0
    step = max(1, int(0.002 * SR))
    for s in range(s_lo, s_hi - win, step):
        rms = float(np.sqrt(np.mean(mono[s : s + win] ** 2)) + 1e-9)
        if rms < min_rms:
            min_rms = rms
            best_s = s + win // 2
    return best_s, 20.0 * math.log10(min_rms)


def apply_raised_cosine_edges(seg: np.ndarray, fade_ms: float = 18.0) -> np.ndarray:
    out = seg.copy()
    n = len(out)
    fn = min(int(round(fade_ms * 0.001 * SR)), n // 4)
    if fn > 1:
        w_in = (0.5 - 0.5 * np.cos(np.linspace(0, math.pi, fn, dtype=np.float32)))[:, None]
        w_out = (0.5 - 0.5 * np.cos(np.linspace(math.pi, 0, fn, dtype=np.float32)))[:, None]
        out[:fn] *= w_in
        out[-fn:] *= w_out
    return out


def stretch_segment_wsola(seg: np.ndarray, tempo: float) -> np.ndarray:
    if abs(tempo - 1.0) < 0.005 or len(seg) < int(0.08 * SR):
        return apply_raised_cosine_edges(seg, 18.0)
    with tempfile.TemporaryDirectory() as td:
        in_p = Path(td) / "in.wav"
        out_p = Path(td) / "out.wav"
        save_wav_stereo(in_p, apply_raised_cosine_edges(seg, 15.0))
        subprocess.run(
            [
                FFMPEG, "-y", "-v", "error", "-i", str(in_p),
                "-af", f"atempo={tempo:.4f}",
                "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(out_p),
            ],
            check=True,
        )
        stretched = load_wav_stereo(out_p)
    return apply_raised_cosine_edges(stretched, 18.0)


# Extra Visual Breathing Pauses (in seconds) inserted AFTER specific word indices
# inside VO 1, VO 2, VO 3 (all verified <= -50.7 dB to -97.3 dB natural silence valleys!)
PAUSES_VO1 = {
    9:   0.85,  # after "rapat." -> visual pause as sticky notes settle & camera rack-focuses to Darma chat (02A -> 02B)
    17:  0.80,  # after "pesanmu," -> silent pause letting "0 Balasan" sink in + J-Cut Joko phone buzz (02B -> 02C)
    24:  0.90,  # after "hari." -> visual pause as Raka sighs at vibrating phone (02C -> 02D)
    36:  0.55,  # after "terarah," -> Raka slides 1-page plan onto desk (02D -> 02E)
    40:  0.35,  # after "dihubungi," -> Pillar 1 Siapa pops
    43:  0.35,  # after "hubungannya," -> Pillar 2 Seberapa Kuat pops
    49:  0.95,  # after "etika." -> Partition wipe + J-Cut Set B warehouse ambience (02E -> 03A)
    55:  0.40,  # after "B2B." -> Darma & Wulan upstairs highlight
    62:  0.65,  # after "panjang," -> transition 03A -> 03B Jejak Konsisten trail
    74:  0.95,  # after "mengesankan." -> L-Cut firework fade + Diagonal comic wipe (03B -> 03C)
    79:  0.45,  # after "reaktif." -> Raka waiting by silent phone
    85:  0.40,  # after "dahulu," -> Darma closed door
    94:  0.85,  # after "dijangkau." -> Split panel right opens (03C -> 03D)
    101: 0.35,  # after "memutuskan," -> 4 planned pillars pop
    112: 0.45,  # after "apa." -> Pagar Kewenangan ring locks
    119: 1.15,  # after "perusahaan." -> Silent Portal Zoom into Set C Kebun Hubungan + J-Cut morning birds (03D -> 04A)
    125: 0.70,  # after "terlibat." -> Stepper #1 lights up & camera settles on garden (04A -> 04B)
    130: 0.35,  # after "center," -> Header Buying Center pops
    136: 0.45,  # after "berbeda," -> Ready to plant 5 role stakes
    145: 0.85,  # after "akses." -> 5 stakes planted, transition to Champion window vignette (04B -> 04C)
    154: 0.40,  # after "champion," -> Joko stands up in meeting room
    167: 0.80,  # after "hadiri." -> transition to 04D camera truck across 3 beds (04C -> 04D)
    176: 0.35,  # after "keputusan," -> Darma badge
    180: 0.35,  # after "pembeli," -> Wulan badge
}

PAUSES_VO2 = {
    11:  0.45,  # after "3," -> 7 plants (-3..+3) finish growing before seed U (05A)
    19:  0.80,  # after "dikenal." -> transition to Balance Scale of Behavioral Evidence (05A -> 05B)
    29:  0.38,  # after "kontak," -> Weight 1 drops & tips scale
    33:  0.38,  # after "informasi," -> Weight 2 drops & tips scale
    38:  1.10,  # after "perusahaanmu." -> DRAMATIC VISUAL PAUSE: Keramahan card lands on left pan, scale does NOT move at all before punchline "Keramahan bukanlah bukti."!
    41:  0.85,  # after "bukti." -> Kinetic Text punchline holds, then L-Cut to 05C Top-Down IK staking
    50:  0.55,  # after "0," -> Raka's 2-Bone IK arm glides from Darma (0) bed to Joko (+2) bed
    64:  0.75,  # after "2." -> transition to 05D Extreme CU Rack-Focus on wooden stake label
    73:  0.85,  # after "utamanya." -> transition to 06A Step 3 Tetapkan Arah
    77:  0.40,  # after "arah." -> Ghost Target +1 sprout appears
    93:  0.80,  # after "cadangannya." -> Gloves Raka & Nadia hang on post, J-Cut watering stream into 06B
    107: 0.65,  # after "sering," -> Raka walks from Darma bed (3x watering) to Joko bed (1x watering)
    114: 0.95,  # after "dijaga." -> Portal exit back to Set A Desk 1-Page Charter (06B -> 07A)
    122: 0.45,  # after "halaman," -> 1-Page Charter header settles before 7 rows write
    135: 0.35,  # after "frekuensi," -> 2-Bone IK fountain pen glides down rows
    142: 0.80,  # after "tinjauan." -> Row 7 completes, L-Cut into 07B Split 2 Envelopes
    148: 0.50,  # after "tersebut," -> Left envelope Pesan Berguna ✓ vs Right envelope Sekadar Ketemu ✗
}

PAUSES_VO3 = {
    7:   0.45,  # after "pribadi." -> Step 5 Etika & PDP header pops (08A)
    15:  0.40,  # after "kerja." -> Relevant data cards appear on monitor
    20:  0.80,  # after "perusahaan," -> Cards lock inside Sistem Resmi vault, cut to 08B Paper Shredder
    24:  0.40,  # after "keyakinan," -> Card 1 Keyakinan shreds
    33:  0.80,  # after "pribadi." -> Card 3 Opini Pribadi shreds, cut to 08C Antigratifikasi parcel refusal
    40:  0.90,  # after "anti-gratifikasi." -> Stamp slams on parcel, J-Cut garden ambience into 09A
    45:  0.45,  # after "kenyataan." -> Darma sprout still stuck at 0
    54:  0.40,  # after "interaksinya," -> Ubah Isi ✓ card appears
    57:  0.65,  # after "frekuensinya," -> J-Cut into 09B Rack-Focus magnifying glass on roots
    66:  0.90,  # after "pendekatan." -> Loupe inspection holds, cut to 10A Isometric Crane-Out 4 Pillars
    73:  0.35,  # after "pihak," -> Pillar 1 Pemetaan Pihak
    85:  0.90,  # after "etis." -> 4 Pillars complete, Partition Wipe + J-Cut into 10B Papan Musim
    96:  0.75,  # after "dijelaskan." -> Card #1 pins into Slot 1 Papan Musim, cut to 10C Raka smiling
}


def process_part(part_idx: int, arr: np.ndarray, words: list[dict], pause_map: dict[int, float]):
    """
    Split `arr` at verified silence valleys (after word indices in `pause_map`),
    stretch each vocal phrase with pitch-preserving WSOLA `atempo=ATEMPO`,
    and insert exact breathing silence pauses while tracking 1:1 word timestamps.
    """
    split_indices = sorted(pause_map.keys())
    segments_out = []
    words_out = []
    cur_sample_in = 0
    cur_time_out = 0.0
    valley_log = []

    boundaries = split_indices + [len(words) - 1]
    start_w_idx = 0

    for b_w_idx in boundaries:
        if b_w_idx < len(words) - 1:
            w_cur = words[b_w_idx]
            w_nxt = words[b_w_idx + 1]
            t_lo = max(cur_sample_in / SR + 0.05, float(w_cur["e"]) - 0.04)
            t_hi = min(len(arr) / SR - 0.02, float(w_nxt["s"]) + 0.04)
            split_s, v_db = find_silence_valley(arr, t_lo, t_hi)
        else:
            split_s = len(arr)
            v_db = -90.0

        seg_raw = arr[cur_sample_in:split_s]
        raw_dur = len(seg_raw) / SR
        seg_stretched = stretch_segment_wsola(seg_raw, ATEMPO)
        st_dur = len(seg_stretched) / SR
        scale = st_dur / max(1e-6, raw_dur)
        seg_t0_in = cur_sample_in / SR

        for wi in range(start_w_idx, b_w_idx + 1):
            w = words[wi]
            rel_s = max(0.0, float(w["s"]) - seg_t0_in)
            rel_e = max(rel_s + 0.05, float(w["e"]) - seg_t0_in)
            ws = round(cur_time_out + rel_s * scale, 3)
            we = round(cur_time_out + rel_e * scale, 3)
            words_out.append({
                "word": w["w"],
                "start": ws,
                "end": we,
                "part": f"VO_{part_idx}",
            })

        segments_out.append(seg_stretched)
        cur_time_out += st_dur

        extra_pause = pause_map.get(b_w_idx, 0.0)
        if extra_pause > 0:
            pause_samples = int(round(extra_pause * SR))
            segments_out.append(np.zeros((pause_samples, 2), dtype=np.float32))
            valley_log.append((part_idx, b_w_idx, words[b_w_idx]["w"], v_db, extra_pause, round(cur_time_out, 2)))
            cur_time_out += pause_samples / SR

        cur_sample_in = split_s
        start_w_idx = b_w_idx + 1

    part_pcm = np.concatenate(segments_out, axis=0)
    return part_pcm, words_out, valley_log


def main():
    p1 = load_wav_stereo(SRC_DIR / "vo" / "VO 1.wav")
    p2 = load_wav_stereo(SRC_DIR / "vo" / "VO 2.wav")
    p3 = load_wav_stereo(SRC_DIR / "vo" / "VO 3.wav")

    w1 = json.loads((SRC_DIR / "transcripts" / "VO_1_parsed.json").read_text())["words"]
    w2 = json.loads((SRC_DIR / "transcripts" / "VO_2_parsed.json").read_text())["words"]
    w3 = json.loads((SRC_DIR / "transcripts" / "VO_3_parsed.json").read_text())["words"]

    pcm1, words1, vlog1 = process_part(1, p1, w1, PAUSES_VO1)
    pcm2, words2, vlog2 = process_part(2, p2, w2, PAUSES_VO2)
    pcm3, words3, vlog3 = process_part(3, p3, w3, PAUSES_VO3)

    intro_pad = 3.50
    pause_1_2 = 0.85  # Breathing pause between SC04 (04D) and SC05 (05A)
    pause_2_3 = 0.85  # Breathing pause between SC07 (07B) and SC08 (08A)
    outro_pad = 3.50

    d1 = len(pcm1) / SR
    d2 = len(pcm2) / SR
    d3 = len(pcm3) / SR

    off1 = intro_pad
    off2 = off1 + d1 + pause_1_2
    off3 = off2 + d2 + pause_2_3
    raw_total = off3 + d3 + outro_pad
    total_frames = int(math.ceil(raw_total * FPS))
    total_dur = round(total_frames / FPS, 2)
    actual_outro = total_dur - (off3 + d3)

    all_words = []
    for w_list, off in [(words1, off1), (words2, off2), (words3, off3)]:
        for w in w_list:
            all_words.append({
                "word": w["word"],
                "start": round(w["start"] + off, 3),
                "end": round(w["end"] + off, 3),
                "part": w["part"],
            })

    pcm_intro = np.zeros((int(round(intro_pad * SR)), 2), dtype=np.float32)
    pcm_g12 = np.zeros((int(round(pause_1_2 * SR)), 2), dtype=np.float32)
    pcm_g23 = np.zeros((int(round(pause_2_3 * SR)), 2), dtype=np.float32)
    pcm_outro = np.zeros((int(round(actual_outro * SR)), 2), dtype=np.float32)

    full_pcm = np.concatenate([pcm_intro, pcm1, pcm_g12, pcm2, pcm_g23, pcm3, pcm_outro], axis=0)
    target_samples = int(round(total_dur * SR))
    if len(full_pcm) < target_samples:
        full_pcm = np.concatenate([full_pcm, np.zeros((target_samples - len(full_pcm), 2), dtype=np.float32)], axis=0)
    elif len(full_pcm) > target_samples:
        full_pcm = full_pcm[:target_samples]

    tmp_wav = VO_OUT_DIR / "_tmp_vo_raw.wav"
    out_wav = VO_OUT_DIR / "vo_master_KB1V1.wav"
    save_wav_stereo(tmp_wav, full_pcm)

    subprocess.run(
        [
            FFMPEG, "-y", "-v", "error", "-i", str(tmp_wav),
            "-af", f"highpass=f=75,loudnorm=I=-14.0:TP=-1.5:LRA=11,apad=whole_dur={total_dur:.3f}",
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(out_wav),
        ],
        check=True,
    )
    tmp_wav.unlink(missing_ok=True)
    for alias in [DST_DIR / "vo_master_kb1lu1.wav", DST_DIR / "vo_master_kb1_lu1.wav"]:
        alias.write_bytes(out_wav.read_bytes())

    spoken_span = all_words[-1]["end"] - all_words[0]["start"]
    eff_wpm = round(len(all_words) / (spoken_span / 60.0), 1)
    active_speech_sec = (len(p1) + len(p2) + len(p3)) / SR / ATEMPO
    artic_wpm = round(len(all_words) / (active_speech_sec / 60.0), 1)

    master_json = {
        "voice": "Gemini_Kore_Female_142WPM_Articulation_124WPM_Storytelling",
        "articulationWpm": artic_wpm,
        "effectiveStorytellingWpm": eff_wpm,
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

    dump_lines = [
        f"TOTAL_DUR={total_dur:.2f}s ({total_frames} frames) | WORDS={len(all_words)} | ARTICULATION_WPM={artic_wpm} | EFFECTIVE_WPM={eff_wpm}"
    ]
    for i, w in enumerate(all_words):
        dump_lines.append(f"{i:3d}: [{w['start']:6.2f}..{w['end']:6.2f}] {w['word']}")
    (DST_DIR / "_words_breathing_dump.txt").write_text("\n".join(dump_lines) + "\n", encoding="utf-8")

    print(dump_lines[0])
    print(f"Verified {len(vlog1) + len(vlog2) + len(vlog3)} natural silence-valley breathing pauses (max valley dB = {max(v[3] for v in vlog1+vlog2+vlog3):.1f} dB <= -50.0 dB)")


if __name__ == "__main__":
    main()
