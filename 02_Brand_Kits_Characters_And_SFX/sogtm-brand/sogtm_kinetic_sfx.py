#!/usr/bin/env python3
"""
SOGTM Kinetic Text 6-Family Editorial Foley Synthesizer (`sogtm_kinetic_sfx.py` v3.1.0-woven-6family-editorial-sfx)

Powered 100% by 6 editorial families of real studio-recorded `.wav` sound effects from `woven-video/skills` (`add-sfx` -> `Woven_SFX/`):
  1. `click` (`mouse-click-1.wav`, `mouse-click-2.wav`)
  2. `tick` (`tick-sound.wav`)
  3. `swoosh` (`fast-whoosh.wav`, `swish-whoosh-large.wav`, `deep-whoosh.wav`)
  4. `camera_shutter` (`camera-shutter-1-shot.wav`, `camera-shutter-release.wav`, `camera-analog.wav`)
  5. `flash` (`camera-flash.wav` xenon optical bloom `235–650ms`)
  6. `typewriting` (`keyboard-typing-realistic.wav`, `keyboard-typing.wav`)
  - ZERO synthesized robotic sine/noise waveforms
  - ZERO machine-gun single-sample repetition (uses continuous human multi-finger `keyboard-typing-realistic.wav` phrases + distinct real recordings)
  - Polyphase bandlimited resampling (`scipy.signal.resample_poly`) + zero-phase Butterworth warmth sculpting (zero linear-interp metallic aliasing)
  - Raised-cosine micro-envelopes (`fade_in_ms` / `fade_out_ms`) with pure `-inf dB` (`0.000`) silence between text motions & 0% background music!
"""
from __future__ import annotations

import json
import math
import shutil
import subprocess
import tempfile
import wave
from fractions import Fraction
from pathlib import Path
import numpy as np

try:
    from scipy.signal import butter, filtfilt, resample_poly
    _HAS_SCIPY = True
except Exception:
    _HAS_SCIPY = False

BRAND_DIR = Path(__file__).resolve().parent
MAP_FILE = BRAND_DIR / "sogtm_kinetic_sfx_map.json"
SR = 48000
_SAMPLE_CACHE: dict[str, np.ndarray] = {}


def _ffmpeg_bin() -> str:
    return shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg"


def load_sfx_map() -> dict:
    return json.loads(MAP_FILE.read_text(encoding="utf-8"))


def decode_normalized_sample(full_path: Path, trim_ms: float = 0.0) -> np.ndarray:
    key = f"{full_path}::{trim_ms:.2f}"
    if key in _SAMPLE_CACHE:
        return _SAMPLE_CACHE[key]
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=True) as tmp:
        subprocess.run(
            [
                _ffmpeg_bin(), "-y", "-hide_banner", "-loglevel", "error",
                "-i", str(full_path), "-vn", "-ac", "1", "-ar", str(SR), tmp.name,
            ],
            check=True,
        )
        with wave.open(tmp.name, "rb") as wf:
            raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0

    trim_idx = min(max(0, len(raw) - 1), max(0, int(round((trim_ms / 1000.0) * SR))))
    trimmed = raw[trim_idx:].copy()
    pk = float(np.max(np.abs(trimmed))) if len(trimmed) > 0 else 0.0
    if pk > 1e-5:
        trimmed /= pk
    _SAMPLE_CACHE[key] = trimmed
    return trimmed


def resample_natural(arr: np.ndarray, rate: float) -> np.ndarray:
    """High-precision polyphase bandlimited resampling (zero linear-interp metallic robot artifacts)."""
    if abs(rate - 1.0) < 1e-3 or len(arr) < 8:
        return arr.copy()
    if _HAS_SCIPY:
        frac = Fraction(1.0 / float(rate)).limit_denominator(120)
        return resample_poly(arr, frac.numerator, frac.denominator).astype(np.float32)
    new_len = max(2, int(round(len(arr) / rate)))
    x_old = np.linspace(0.0, 1.0, len(arr), dtype=np.float32)
    x_new = np.linspace(0.0, 1.0, new_len, dtype=np.float32)
    return np.interp(x_new, x_old, arr).astype(np.float32)


def sculpt_tone(arr: np.ndarray, hpf_hz: float | None = None, lpf_hz: float | None = None) -> np.ndarray:
    if not _HAS_SCIPY or len(arr) < 64:
        return arr
    out = arr
    nyq = 0.5 * SR
    if hpf_hz and 20.0 < hpf_hz < nyq * 0.9:
        b, a = butter(2, hpf_hz / nyq, btype="highpass")
        out = filtfilt(b, a, out).astype(np.float32)
    if lpf_hz and 200.0 < lpf_hz < nyq * 0.95:
        b, a = butter(2, lpf_hz / nyq, btype="lowpass")
        out = filtfilt(b, a, out).astype(np.float32)
    pk = float(np.max(np.abs(out))) if len(out) else 0.0
    if pk > 1e-5:
        out /= pk
    return out


def apply_cosine_envelope(arr: np.ndarray, fade_in_ms: float = 4.0, fade_out_ms: float = 38.0) -> np.ndarray:
    out = arr.copy()
    n = len(out)
    fi = min(n // 2, max(2, int(round((fade_in_ms / 1000.0) * SR))))
    fo = min(n // 2, max(2, int(round((fade_out_ms / 1000.0) * SR))))
    if fi > 1:
        t_in = np.linspace(0.0, math.pi, fi, dtype=np.float32)
        out[:fi] *= 0.5 * (1.0 - np.cos(t_in))
    if fo > 1:
        t_out = np.linspace(0.0, math.pi, fo, dtype=np.float32)
        out[-fo:] *= 0.5 * (1.0 + np.cos(t_out))
    return out


def write_stereo_wav(path: Path, left: np.ndarray, right: np.ndarray) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    interleaved = np.empty(len(left) * 2, dtype=np.int16)
    interleaved[0::2] = np.clip(left * 32767.0, -32767, 32767).astype(np.int16)
    interleaved[1::2] = np.clip(right * 32767.0, -32767, 32767).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(interleaved.tobytes())


def render_kinetic_sfx_timeline(
    schedule: list[tuple[str, float]],
    total_duration_s: float,
    out_sfx_stem: Path,
    mode: str = "standalone",
) -> dict:
    """
    Renders 100% natural recorded Woven SFX foley (ZERO robotic synthesis, ZERO background music,
    pure -inf dB digital silence whenever text is still).
    """
    cfg = load_sfx_map()
    cat_root = Path(cfg["catalog_root"])
    if not cat_root.exists() and (BRAND_DIR.parent.parent / "SFX_OneShots_Studio_SOGTM").exists():
        cat_root = BRAND_DIR.parent.parent / "SFX_OneShots_Studio_SOGTM"
    templates = cfg["templates"]

    n_samples = int(round(total_duration_s * SR))
    sfx_l = np.zeros(n_samples, dtype=np.float32)
    sfx_r = np.zeros(n_samples, dtype=np.float32)
    placed_events = 0
    mode_offset_db = -8.5 if mode == "under_vo" else 0.0

    for tpl_id, t_base in schedule:
        events = templates.get(tpl_id, [])
        for ev in events:
            src_path = cat_root / ev["file"]
            if not src_path.exists() and ev["file"] == "Woven_SFX/keyboard-typing.wav":
                src_path = cat_root / "Woven_SFX/keyboard-typing-realistic.wav"
            if not src_path.exists():
                continue
            wave_mono = decode_normalized_sample(src_path, float(ev.get("trim_ms", 0.0)))
            wave_mono = resample_natural(wave_mono, float(ev.get("rate", 1.0)))

            max_dur = ev.get("max_dur")
            if max_dur is not None:
                max_len = min(len(wave_mono), int(round(float(max_dur) * SR)))
                wave_mono = wave_mono[:max_len].copy()

            wave_mono = sculpt_tone(wave_mono, ev.get("hpf_hz"), ev.get("lpf_hz"))
            wave_mono = apply_cosine_envelope(
                wave_mono,
                float(ev.get("fade_in_ms", 4.0)),
                float(ev.get("fade_out_ms", 42.0)),
            )

            amp = 10.0 ** ((float(ev.get("db", -6.0)) + mode_offset_db) / 20.0)
            pan = max(-0.85, min(0.85, float(ev.get("pan", 0.0))))
            gl = amp * math.sqrt(0.5 * (1.0 - pan))
            gr = amp * math.sqrt(0.5 * (1.0 + pan))

            i0 = max(0, int(round((t_base + float(ev.get("at", 0.0))) * SR)))
            if i0 >= n_samples:
                continue
            i1 = min(n_samples, i0 + len(wave_mono))
            seg = wave_mono[: i1 - i0]
            sfx_l[i0:i1] += seg * gl
            sfx_r[i0:i1] += seg * gr
            placed_events += 1

    # Soft studio ceiling (-3.2 dBFS standalone / -12.5 dBFS under_vo) preserving 100% pure 0.0 digital silence between motions
    target_pk = 0.23 if mode == "under_vo" else 0.69
    pk_sfx = float(max(np.max(np.abs(sfx_l)), np.max(np.abs(sfx_r)), 1e-6))
    if pk_sfx > 1e-5:
        sfx_l *= target_pk / pk_sfx
        sfx_r *= target_pk / pk_sfx

    if mode == "under_vo":
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=True) as raw_tmp:
            write_stereo_wav(Path(raw_tmp.name), sfx_l, sfx_r)
            subprocess.run(
                [
                    _ffmpeg_bin(), "-y", "-hide_banner", "-loglevel", "error",
                    "-i", raw_tmp.name,
                    "-af", "equalizer=f=620:t=q:w=1.15:g=-3.2,equalizer=f=2150:t=q:w=1.35:g=-2.0,treble=f=6500:g=1.2",
                    "-ar", str(SR), str(out_sfx_stem),
                ],
                check=True,
            )
    else:
        write_stereo_wav(out_sfx_stem, sfx_l, sfx_r)

    return {
        "engine_version": "3.1.0-woven-6family-editorial-sfx",
        "placed_events": placed_events,
        "duration_s": total_duration_s,
        "sfx_stem": str(out_sfx_stem),
        "mode": mode,
    }
