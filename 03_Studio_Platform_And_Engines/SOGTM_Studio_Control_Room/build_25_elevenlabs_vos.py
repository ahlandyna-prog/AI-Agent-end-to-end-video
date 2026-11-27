#!/usr/bin/env python3
"""
build_25_elevenlabs_vos.py
Synthesizes 25 distinct 10.0-second Voice Over + SFX audio tracks (one unique narrative per style in the
25-style gallery) from "Membaca Tren Kinerja Sebelum Merancang Perbaikan (Kasus NusaNet)" using ElevenLabs
(`eleven_multilingual_v2` /with-timestamps) and masters each to -14.0 LUFS.
"""
from __future__ import annotations

import base64
import concurrent.futures
import json
import math
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

import nusanet_25_catalog as cat
import studio_builder as sb

VO_DIR = HERE / "ui" / "style_previews" / "vo_eleven_25"
RAW_DIR = VO_DIR / "raw"
VO_DIR.mkdir(parents=True, exist_ok=True)
RAW_DIR.mkdir(parents=True, exist_ok=True)
FFMPEG = sb.FFMPEG_BIN


def get_elevenlabs_key() -> str:
    p = Path.home() / ".config" / "elevenlabs" / "key"
    if p.is_file():
        return p.read_text(encoding="utf-8").strip().splitlines()[0].strip()
    raise RuntimeError("ElevenLabs key not found at ~/.config/elevenlabs/key")


def elevenlabs_synthesize_clause(
    text: str,
    voice_id: str,
    out_mp3: Path,
    out_json: Path,
    key: str,
) -> dict:
    if out_mp3.is_file() and out_mp3.stat().st_size > 2000 and out_json.is_file():
        cached = json.loads(out_json.read_text(encoding="utf-8"))
        if cached.get("text") == text and cached.get("voice_id") == voice_id:
            return cached

    body = {
        "text": text,
        "model_id": "eleven_multilingual_v2",
        "voice_settings": {
            "stability": 0.56,
            "similarity_boost": 0.78,
            "style": 0.14,
            "use_speaker_boost": True,
            "speed": 1.12,
        },
    }
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_128"
    last_err = None
    for attempt in range(1, 4):
        try:
            req = urllib.request.Request(
                url,
                data=json.dumps(body).encode("utf-8"),
                method="POST",
                headers={
                    "xi-api-key": key,
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                },
            )
            with urllib.request.urlopen(req, timeout=90) as r:
                res = json.load(r)
            audio_b64 = res.get("audio_base64", "")
            out_mp3.write_bytes(base64.b64decode(audio_b64))
            align = res.get("alignment") or res.get("normalized_alignment") or {}
            chars = align.get("characters", [])
            starts = align.get("character_start_times_seconds", [])
            ends = align.get("character_end_times_seconds", [])
            meta = {
                "text": text,
                "voice_id": voice_id,
                "provider": "elevenlabs",
                "model_id": "eleven_multilingual_v2",
                "raw_duration": round(float(ends[-1]), 3) if ends else 0.0,
                "char_count": len(chars),
                "starts": starts[:20],
                "ends": ends[-5:],
            }
            out_json.write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding="utf-8")
            return meta
        except Exception as e:
            last_err = e
            time.sleep(1.5 * attempt)
    raise RuntimeError(f"ElevenLabs synthesis failed for {out_mp3.name}: {last_err}")


def mp3_to_fitted_slot_samples(mp3_path: Path, slot_dur: float = 5.0, sr: int = 48000) -> tuple[list[float], float]:
    """Converts an ElevenLabs MP3 clause to 48kHz mono samples fitted cleanly inside `slot_dur` seconds with zero hot-cut."""
    max_speech = slot_dur - 0.18  # Leave at least 180ms breathing pause at end of 5.0s babak
    tmp_trim = mp3_path.with_suffix(".trim48k.wav")
    subprocess.run(
        [
            FFMPEG, "-y", "-i", str(mp3_path),
            "-af", "silenceremove=start_periods=1:start_duration=0.02:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_duration=0.04:start_threshold=-45dB,areverse",
            "-ar", str(sr), "-ac", "1", "-c:a", "pcm_s16le",
            str(tmp_trim),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    samps = sb._read_wav_mono_48k(tmp_trim)
    trim_d = len(samps) / sr
    if trim_d > max_speech:
        tempo = min(1.45, max(1.01, trim_d / (max_speech - 0.04)))
        tmp_fast = mp3_path.with_suffix(".fast48k.wav")
        subprocess.run(
            [
                FFMPEG, "-y", "-i", str(tmp_trim),
                "-af", f"atempo={tempo:.4f}",
                "-ar", str(sr), "-ac", "1", "-c:a", "pcm_s16le",
                str(tmp_fast),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        samps = sb._read_wav_mono_48k(tmp_fast)
        tmp_fast.unlink(missing_ok=True)
    tmp_trim.unlink(missing_ok=True)
    spoken_dur = round(len(samps) / sr, 3)

    target_len = int(round(slot_dur * sr))
    lead_pad = int(round(0.06 * sr))  # 60ms natural lead-in
    samps = [0.0] * lead_pad + samps
    if len(samps) > target_len:
        samps = samps[:target_len]
        fade_n = min(len(samps), int(0.045 * sr))
        for k in range(fade_n):
            samps[len(samps) - fade_n + k] *= 0.5 * (1.0 + math.cos(math.pi * k / fade_n))
    else:
        samps.extend([0.0] * (target_len - len(samps)))
    return samps, spoken_dur


def build_one_style_10s_elevenlabs_vo(sid: str, spec: dict, key: str) -> dict:
    sr = 48000
    voice_id = spec["voice_id"]
    vo_full: list[float] = []
    clause_metas = []

    for b_idx, b in enumerate(spec["babak"], start=1):
        mp3_p = RAW_DIR / f"{sid}_b{b_idx}.mp3"
        json_p = RAW_DIR / f"{sid}_b{b_idx}.json"
        meta = elevenlabs_synthesize_clause(b["tts"], voice_id, mp3_p, json_p, key)
        samps, spoken_dur = mp3_to_fitted_slot_samples(mp3_p, slot_dur=float(b["dur"]), sr=sr)
        vo_full.extend(samps)
        clause_metas.append({
            "babak": b_idx,
            "label": b["label"],
            "tts": b["tts"],
            "sub": b["sub"],
            "slot_dur": b["dur"],
            "spoken_dur": spoken_dur,
            "raw_eleven_dur": meta.get("raw_duration", spoken_dur),
        })

    total_samples = int(10.0 * sr)
    vo_full = (vo_full + [0.0] * total_samples)[:total_samples]
    sfx_full = [0.0] * total_samples

    # 1:1 Synchronized Bubble-Marimba UI Pop (-14.5 dB), Mechanical Keyboard Typewriter (-18.5 dB), & Whoosh (-20.0 dB)
    pop_wave = sb.make_ui_pop_sfx(sr=sr, dur_ms=64.0, gain_db=-14.5)
    tick_wave = sb.make_type_tick_sfx(sr=sr, gain_db=-18.5)
    whoosh_wave = sb.make_whoosh_sfx(sr=sr, gain_db=-20.0)

    def mix_at(wave_arr: list[float], t_sec: float) -> None:
        i0 = int(t_sec * sr)
        for k, v in enumerate(wave_arr):
            if 0 <= i0 + k < len(sfx_full):
                sfx_full[i0 + k] += v

    for t_base in (0.0, 5.0):
        # Top pill pop-in + typewriter ticks
        mix_at(pop_wave, t_base + 0.08)
        for ci in range(6):
            mix_at(tick_wave, t_base + 0.14 + ci * 0.068)
        # Takeaway badge pop-in at u = 0.42 (t_local = 2.10s)
        mix_at(pop_wave, t_base + 2.10)

    # Transition whoosh at Babak 1 -> Babak 2 (4.88s)
    mix_at(whoosh_wave, 4.88)

    merged = [max(-0.98, min(0.98, vo_full[i] * 0.90 + sfx_full[i] * 0.52)) for i in range(total_samples)]
    raw_wav = RAW_DIR / f"_unnorm_{sid}.wav"
    out_wav = VO_DIR / f"{sid}.wav"
    sb._write_wav_mono_48k(raw_wav, merged, sr=sr)

    subprocess.run(
        [
            FFMPEG, "-y", "-i", str(raw_wav),
            "-af", "loudnorm=I=-14:TP=-1.0:LRA=11",
            "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le",
            str(out_wav),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    raw_wav.unlink(missing_ok=True)

    summary = {
        "style_id": sid,
        "voice_id": voice_id,
        "voice_name": spec["voice_name"],
        "provider": "elevenlabs",
        "model_id": "eleven_multilingual_v2",
        "example_topic": spec["example_topic"],
        "wav_path": str(out_wav),
        "duration_s": 10.0,
        "clauses": clause_metas,
    }
    (VO_DIR / f"{sid}.json").write_text(json.dumps(summary, indent=2, ensure_ascii=False), encoding="utf-8")
    return summary


def main() -> None:
    t0 = time.time()
    key = get_elevenlabs_key()
    items = list(cat.NUSANET_25_STYLES.items())
    print(f"[ElevenLabs 25 VO Builder] Synthesizing {len(items)} distinct 10.0s narratives (50 clauses)...")

    results = []
    # Use 3 threads so we respect ElevenLabs concurrency limits while finishing quickly
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:
        futs = {ex.submit(build_one_style_10s_elevenlabs_vo, sid, spec, key): sid for sid, spec in items}
        for idx, fut in enumerate(concurrent.futures.as_completed(futs), start=1):
            sid = futs[fut]
            res = fut.result()
            results.append(res)
            c1, c2 = res["clauses"][0], res["clauses"][1]
            print(
                f"  [{idx:02d}/25] {sid}.wav ({res['voice_name']}) -> "
                f"B1={c1['spoken_dur']:.2f}s ('{c1['label']}') | B2={c2['spoken_dur']:.2f}s ('{c2['label']}')"
            )

    manifest_path = VO_DIR / "manifest_25_elevenlabs_vo.json"
    manifest_path.write_text(json.dumps(results, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[Done] All 25 ElevenLabs 10.0s Voice Overs synthesized & mastered to -14.0 LUFS in {time.time() - t0:.1f}s.")


if __name__ == "__main__":
    main()
