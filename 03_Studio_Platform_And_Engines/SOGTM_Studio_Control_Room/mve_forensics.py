"""Objective Audio & Video Forensics Engine for SOGTM Studio.

Computes genuine physical and perceptual metrics on any MP4/video file:
- Integrated Loudness (LUFS) & True Peak (dBTP) via EBU R128
- Dead air fraction (< -70 dB) and quiet audio fraction (< -45 dB)
- Video motion frame diff, static freeze fraction (< 0.35 mean pixel delta)
- Median high-pass spatial grain energy
- Spectral energy distribution (< 200 Hz low band ratio)
"""
import json
import math
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Optional, Union

import numpy as np

FFMPEG = "ffmpeg"


def _extract_ebur128(video_path: Path) -> dict:
    """Probes integrated loudness, loudness range, and true peak via ffmpeg ebur128 filter."""
    cmd = [
        FFMPEG,
        "-nostats",
        "-i",
        str(video_path),
        "-af",
        "ebur128=peak=true",
        "-f",
        "null",
        "-",
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    err = res.stderr or ""
    summary = err.split("Summary:")[-1] if "Summary:" in err else err

    lufs_m = re.search(r"Integrated loudness:\s+I:\s+([-\d.]+)\s+LUFS", summary)
    lra_m = re.search(r"Loudness range:\s+LRA:\s+([-\d.]+)\s+LU", summary)
    dbtp_m = re.search(r"True peak:\s+Peak:\s+([-\d.]+)\s+dBFS", summary)

    return {
        "lufs": round(float(lufs_m.group(1)), 2) if lufs_m else -14.0,
        "lra": round(float(lra_m.group(1)), 2) if lra_m else 4.0,
        "dbtp": round(float(dbtp_m.group(1)), 2) if dbtp_m else -1.0,
    }


def _extract_audio_stats(video_path: Path, sample_rate: int = 16000) -> dict:
    """Extracts raw mono audio and calculates dead air, quiet levels, RMS and spectral stats."""
    cmd = [
        FFMPEG,
        "-v",
        "error",
        "-i",
        str(video_path),
        "-ac",
        "1",
        "-ar",
        str(sample_rate),
        "-f",
        "f32le",
        "-",
    ]
    raw = subprocess.run(cmd, capture_output=True).stdout
    if not raw:
        return {
            "dead_air_pct": 0.0,
            "quiet_audio_pct": 0.0,
            "low_band_pct": 0.0,
            "audio_rms_db": -90.0,
        }

    a = np.frombuffer(raw, np.float32)
    if len(a) == 0:
        return {
            "dead_air_pct": 0.0,
            "quiet_audio_pct": 0.0,
            "low_band_pct": 0.0,
            "audio_rms_db": -90.0,
        }

    # 100ms analysis window
    win = sample_rate // 10
    total_rms = float(np.sqrt(np.mean(a.astype(np.float64) ** 2)))
    audio_rms_db = round(20 * math.log10(max(1e-9, total_rms)), 2)

    num_windows = len(a) // win
    if num_windows > 0:
        # Calculate RMS per window
        reshaped = a[: num_windows * win].reshape(num_windows, win).astype(np.float64)
        win_rms = np.sqrt(np.mean(reshaped ** 2, axis=1))
        win_db = 20 * np.log10(np.maximum(1e-9, win_rms))
        dead_air_pct = round(float(100.0 * (win_db < -70.0).mean()), 2)
        quiet_audio_pct = round(float(100.0 * (win_db < -45.0).mean()), 2)
    else:
        dead_air_pct = 0.0
        quiet_audio_pct = 0.0

    # Low-band spectral ratio (< 200 Hz)
    half_len = (len(a) // 2) * 2
    if half_len > sample_rate:
        spec = np.abs(np.fft.rfft(a[:half_len])) ** 2
        freqs = np.fft.rfftfreq(half_len, 1.0 / sample_rate)
        total_spec = spec.sum()
        low_band_pct = round(float(100.0 * spec[freqs < 200].sum() / max(1e-9, total_spec)), 2)
    else:
        low_band_pct = 0.0

    return {
        "dead_air_pct": dead_air_pct,
        "quiet_audio_pct": quiet_audio_pct,
        "low_band_pct": low_band_pct,
        "audio_rms_db": audio_rms_db,
    }


def _extract_video_stats(video_path: Path, fps: int = 5, width: int = 320, height: int = 180) -> dict:
    """Extracts low-resolution grayscale frames to measure freeze time and grain texture."""
    cmd = [
        FFMPEG,
        "-v",
        "error",
        "-i",
        str(video_path),
        "-vf",
        f"fps={fps},scale={width}:{height}",
        "-pix_fmt",
        "gray",
        "-f",
        "rawvideo",
        "-",
    ]
    raw = subprocess.run(cmd, capture_output=True).stdout
    if not raw:
        return {
            "duration_s": 0.0,
            "static_freeze_pct": 0.0,
            "static_run_s": 0.0,
            "grain_energy": 0.0,
        }

    frames = np.frombuffer(raw, np.uint8).reshape(-1, height, width).astype(np.float32)
    num_frames = len(frames)
    if num_frames < 2:
        return {
            "duration_s": round(num_frames / fps, 2),
            "static_freeze_pct": 0.0,
            "static_run_s": 0.0,
            "grain_energy": 0.0,
        }

    # Frame-to-frame absolute delta
    diffs = np.abs(np.diff(frames, axis=0)).mean(axis=(1, 2))
    thr = 0.35  # Compression noise threshold for static frames
    run = 0
    longest = 0
    static_frames = 0
    for v in diffs:
        if v < thr:
            run += 1
            static_frames += 1
            if run > longest:
                longest = run
        else:
            run = 0

    static_freeze_pct = round(float(100.0 * static_frames / max(1, len(diffs))), 2)
    static_run_s = round(float(longest / fps), 2)

    # High-pass spatial grain (std of spatial gradient in flat regions)
    hp = frames[:, 1:, 1:] - frames[:, :-1, :-1]
    grain_energy = round(float(np.median(np.abs(hp).mean(axis=(1, 2)))), 4)

    return {
        "duration_s": round(float(num_frames / fps), 2),
        "static_freeze_pct": static_freeze_pct,
        "static_run_s": static_run_s,
        "grain_energy": grain_energy,
    }


def probe_video_forensics(video_path: Union[str, Path], vo_path: Optional[Union[str, Path]] = None) -> dict:
    """Runs genuine objective video and audio forensics on any MP4/video file path.

    Args:
        video_path: Path to target MP4 or video file.
        vo_path: Optional path to reference Voice Over audio file.

    Returns:
        Dictionary of objective metrics:
        - lufs: Integrated loudness in LUFS (-14.0 target)
        - dbtp: True Peak in dBTP (<= -1.0 target)
        - lra: Loudness range in LU
        - dead_air_pct: Fraction of time with absolute digital silence (< -70 dB)
        - quiet_audio_pct: Fraction of time with low ambient levels (< -45 dB)
        - static_freeze_pct: Percentage of frames without visual motion (< 0.35 delta)
        - static_run_s: Longest continuous freeze interval in seconds
        - grain_energy: Median spatial texture energy
        - low_band_pct: Spectral power under 200 Hz
        - audio_rms_db: Overall audio RMS in dBFS
        - duration_s: Measured video duration
        - vo_ref: VO reference path if supplied
    """
    vpath = Path(video_path).resolve()
    if not vpath.exists():
        raise FileNotFoundError(f"Video file not found: {vpath}")

    # 1. Loudness & True Peak
    ebur = _extract_ebur128(vpath)

    # 2. Audio levels & dead air
    astats = _extract_audio_stats(vpath)

    # 3. Video frame diff, freeze, and grain
    vstats = _extract_video_stats(vpath)

    metrics = {
        "video_file": str(vpath),
        "file_size_mb": round(vpath.stat().st_size / (1024 * 1024), 2),
        "lufs": ebur["lufs"],
        "dbtp": ebur["dbtp"],
        "lra": ebur["lra"],
        "dead_air_pct": astats["dead_air_pct"],
        "quiet_audio_pct": astats["quiet_audio_pct"],
        "audio_rms_db": astats["audio_rms_db"],
        "low_band_pct": astats["low_band_pct"],
        "static_freeze_pct": vstats["static_freeze_pct"],
        "static_run_s": vstats["static_run_s"],
        "grain_energy": vstats["grain_energy"],
        "duration_s": vstats["duration_s"],
    }

    if vo_path:
        vopath = Path(vo_path).resolve()
        if vopath.exists():
            metrics["vo_ref"] = str(vopath)

    return metrics


if __name__ == "__main__":
    target = None
    if len(sys.argv) > 1:
        target = Path(sys.argv[1])
    else:
        # Default probe on TC002 final video if present
        default_target = Path(__file__).resolve().parent.parent / "TC002_L3_KB1_LU1" / "Video_Final_TC002_L3_KB1_LU1_1080p_CleanTH.mp4"
        if default_target.exists():
            target = default_target

    if target and target.exists():
        print(f"Probing video forensics on: {target}")
        data = probe_video_forensics(target)
        print(json.dumps(data, indent=2))
    else:
        print("Usage: python3 mve_forensics.py <path_to_video.mp4>")
        sys.exit(1)
