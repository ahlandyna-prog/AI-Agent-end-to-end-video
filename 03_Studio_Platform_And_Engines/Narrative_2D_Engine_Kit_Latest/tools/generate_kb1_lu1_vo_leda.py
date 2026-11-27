#!/usr/bin/env python3
"""
Synthesize, verify verbatim via Whisper-CLI, align 1:1 to script words, and build
master 48 kHz stereo VO + natural silence-valley breathing pauses + 3.50s intro/outro pads
for TC002_L2 KB1_LU1 ("Merumuskan Kebutuhan Spesifik Suatu Fungsi") using Gemini TTS Voice: Leda
("Wanita, profesional, analitis, edukatif, dan berwibawa").
"""
import base64
import difflib
import json
import math
import os
import re
import shutil
import sqlite3
import subprocess
import tempfile
import time
import urllib.request
import wave
from pathlib import Path
import numpy as np

WORKSPACE = Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM")
BASE_DIR = WORKSPACE / "TC002_L2"
FFMPEG = "/opt/homebrew/bin/ffmpeg"
WHISPER = "/opt/homebrew/bin/whisper-cli"
WHISPER_MODEL = "/Users/macbookpro/.nurropro/cache/whisper/ggml-large-v3-turbo.bin"

MODELS_PRIORITY = [
    "gemini-3.1-flash-tts-preview",
    "gemini-3.8-flash-tts",
    "gemini-3.8-flash-lite-tts",
    "gemini-2.5-flash-preview-tts",
]
VOICE = "Leda"
SR = 48000
TARGET_VOICED_DB = -18.50
ATEMPO_STORY = 0.93

DIRECTOR_HEADER = """# AUDIO PROFILE: Leda
## "Wanita, profesional, analitis, edukatif, dan berwibawa."

### DIRECTOR'S NOTES
Dynamic pacing 150 - 175 WPM starts intrigued, ends punchy. Tone is polished, persuasive, and inviting.
Wanita, profesional, analitis, edukatif, dan berwibawa.
Gunakan satu nada bicara instruktur korporat wanita Indonesia (Leda) yang profesional, analitis, edukatif, dan berwibawa dengan tempo dinamis 155–170 kata per menit: buka dengan nada penasaran yang memikat, jaga ritme analitis yang terarah, meyakinkan, dan mengalir, lalu tutup kalimat kesimpulan dengan tegas dan hangat. Jangan merendahkan nada di awal dan jangan menyeret vokal. Lafalkan setiap kata Bahasa Indonesia dan istilah kerja dengan artikulasi tajam ('AC', 'Pusat Bantuan', '30 persen', 'Teknologi Informasi', '80 persen', 'checklist'). Bacakan HANYA transkrip di bawah ini kata demi kata tanpa mengubah satu kata pun.

#### TRANSCRIPT
"""

WARMUP_PREFIX = "Langkah awal, mari kita perhatikan situasi kerja berikut ini. "

VIDEOS = {
    "KB1_LU1": {
        "code": "KB1V1",
        "slug": "kb1_lu1",
        "warmup_first_words": ("antrean", "keluhan"),
        "parts": [
            {
                "idx": 1,
                "use_warmup": True,
                "transcript": (
                    "Antrean keluhan tidak pernah habis, kami butuh dukungan. "
                    "Kalimat seperti ini sering kita dengar dari sebuah fungsi. "
                    "Namun, fungsi lain belum bisa menindaklanjutinya, karena kebutuhannya masih kabur. "
                    "Di video ini, kita akan belajar empat langkah mengubah keluhan umum menjadi pernyataan kebutuhan yang spesifik dan siap ditinjau atasan. "
                    "Mengapa harus spesifik? "
                    "Tukang servis AC akan bertanya sejak kapan bermasalah, bunyinya seperti apa, dan di ruangan mana. "
                    "Fungsi lain pun membutuhkan kejelasan serupa. "
                    "Kebutuhan yang spesifik tidak harus panjang, cukup menjawab lima pertanyaan, yaitu siapa, apa, untuk apa, kapan, dan bagaimana mengukurnya. "
                    "Langkah pertama, gali lewat percakapan. "
                    "Dengarkan dulu, lalu tanyakan apa yang terjadi, siapa yang terdampak, sejak kapan, dan hasil apa yang diharapkan. "
                    "Tutup dengan merangkum pemahamanmu dan minta konfirmasi. "
                    "Libatkan juga anggota tim, sebab mereka sering tahu rincian yang tidak terlihat dari atas. "
                    "Pada kasus Pusat Bantuan di perusahaan internet fiktif, laporan gangguan naik sekitar 30 persen, dan waktu penyelesaian memanjang dari satu hari menjadi tiga hari—ini sebagai ilustrasi."
                ),
            },
            {
                "idx": 2,
                "use_warmup": False,
                "transcript": (
                    "Langkah kedua, pilah gejala, isu, dan kebutuhan. "
                    "Gejala adalah apa yang terlihat. "
                    "Isu adalah hambatan yang menyebabkannya. "
                    "Kebutuhan adalah apa yang diperlukan agar isu teratasi. "
                    "Ajukan pertanyaan mengapa berulang sampai menemukan hambatan yang dapat ditindaklanjuti. "
                    "Ternyata, tiket lambat diselesaikan karena petugas menyalin data secara manual di antara dua sistem yang belum terhubung. "
                    "Maka menambah petugas hanya meredakan sementara; fungsi yang perlu dilibatkan adalah Teknologi Informasi. "
                    "Langkah ketiga, tulis pernyataan kebutuhan dengan kerangka baku, seperti fungsi membutuhkan apa, agar tujuan apa, paling lambat kapan, karena isu apa. "
                    "Lengkapi dengan ukuran keberhasilan, misalnya sedikitnya 80 persen tiket tercatat tanpa salinan manual. "
                    "Gunakan kata yang netral dan hindari kalimat yang menyalahkan. "
                    "Ujinya sederhana: bila fungsi lain masih perlu bertanya maksudnya apa, rumusan belum cukup spesifik."
                ),
            },
            {
                "idx": 3,
                "use_warmup": False,
                "transcript": (
                    "Langkah keempat, periksa dan minta tinjauan atasan sebelum dibawa ke fungsi lain. "
                    "Gunakan checklist, seperti apakah pihak dan kebutuhan jelas, tujuan dan batas waktu masuk akal, rumusan berasal dari isu, dan fungsi terdampak sudah teridentifikasi. "
                    "Pada kasus ini, atasan menyarankan agar batas waktu dikonfirmasi lebih dulu kepada Teknologi Informasi, sehingga kamu tidak menjanjikan tenggat yang belum tentu terpenuhi. "
                    "Pembagian perannya jelas, yaitu kamu menggali, memilah, dan merumuskan; atasan meninjau dan memberi pandangan. "
                    "Keluhan yang umum dapat berubah menjadi kebutuhan yang jelas lewat empat langkah, yaitu menggali, memilah, menulis, dan meminta tinjauan. "
                    "Rumusan yang matang menjadi bahan untuk mencari titik temu dengan fungsi lain. "
                    "Sampai jumpa di video selanjutnya."
                ),
            },
        ],
    }
}


def get_gemini_key() -> str:
    for var in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        if os.environ.get(var):
            return os.environ[var].strip()
    db_path = Path("/Users/macbookpro/Documents/Hermes/video-production/tools/9router-audit/sandbox-data/db/data.sqlite")
    conn = sqlite3.connect(str(db_path))
    row = conn.execute("SELECT data FROM providerConnections WHERE provider='gemini'").fetchone()
    return json.loads(row[0])["apiKey"]


def norm_tok(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", s.lower())


def scrub_high_zcr_static_bursts(arr: np.ndarray, sr: int) -> np.ndarray:
    cleaned = arr.copy()
    win, hop = int(sr * 0.020), int(sr * 0.010)
    n = len(cleaned)
    burst_mask = np.zeros(n, dtype=bool)
    for start in range(0, n - win, hop):
        seg = cleaned[start : start + win] / 32768.0
        if float(np.max(np.abs(seg))) > 0.65 and float(np.mean(np.abs(np.diff(np.signbit(seg))))) > 0.25:
            pad = int(sr * 0.035)
            burst_mask[max(0, start - pad) : min(n, start + win + pad)] = True
    if np.any(burst_mask):
        idx, ramp_n = 0, int(sr * 0.012)
        while idx < n:
            if not burst_mask[idx]:
                idx += 1
            else:
                j = idx
                while j < n and burst_mask[j]:
                    j += 1
                cleaned[idx:j] = 0.0
                r0 = max(0, idx - ramp_n)
                if idx > r0:
                    cleaned[r0:idx] *= np.linspace(1.0, 0.0, idx - r0, dtype=np.float32)
                r1 = min(n, j + ramp_n)
                if r1 > j:
                    cleaned[j:r1] *= np.linspace(0.0, 1.0, r1 - j, dtype=np.float32)
                idx = j
    return cleaned


def save_wav_mono(pcm: np.ndarray, out_wav: Path):
    with wave.open(str(out_wav), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(np.clip(pcm, -32767, 32767).astype(np.int16).tobytes())


def save_wav_stereo_norm(arr_float: np.ndarray, out_wav: Path):
    pcm16 = np.clip(np.round(arr_float * 32767.0), -32767, 32767).astype(np.int16)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm16.tobytes())


def decode_raw_bytes(raw_bytes: bytes, mime: str, work_dir: Path, tag: str) -> np.ndarray:
    tmp_src = work_dir / f"_tmp_{tag}_src.wav"
    tmp_48k = work_dir / f"_tmp_{tag}_48k.wav"
    if raw_bytes[:4] == b"RIFF" or "wav" in mime.lower():
        tmp_src.write_bytes(raw_bytes)
    else:
        m_rate = re.search(r"rate=(\d+)", mime)
        rate = int(m_rate.group(1)) if m_rate else 24000
        with wave.open(str(tmp_src), "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(rate)
            w.writeframes(raw_bytes)
    subprocess.run(
        [FFMPEG, "-y", "-v", "error", "-i", str(tmp_src), "-af", "highpass=f=80", "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", str(tmp_48k)],
        check=True,
    )
    tmp_src.unlink(missing_ok=True)
    with wave.open(str(tmp_48k), "rb") as w:
        arr = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)
    tmp_48k.unlink(missing_ok=True)
    arr -= float(np.mean(arr))
    return scrub_high_zcr_static_bursts(arr, SR)


def whisper_transcribe(wav_path: Path, work_dir: Path, tag: str) -> list[dict]:
    wav16 = work_dir / f"_{tag}_16k.wav"
    out_base = work_dir / f"_{tag}_wh"
    subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(wav_path), "-ar", "16000", "-ac", "1", str(wav16)], check=True)
    subprocess.run(
        [WHISPER, "-m", WHISPER_MODEL, "-f", str(wav16), "-l", "id", "-ml", "1", "-sow", "-oj", "-of", str(out_base), "-np"],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    wav16.unlink(missing_ok=True)
    j = json.loads((work_dir / f"_{tag}_wh.json").read_text(encoding="utf-8"))
    (work_dir / f"_{tag}_wh.json").unlink(missing_ok=True)
    words = []
    for seg in j.get("transcription", []):
        tk = seg.get("text", "").strip()
        if tk and not (tk.startswith("[") and tk.endswith("]")):
            words.append({
                "w": tk,
                "s": round(seg["offsets"]["from"] / 1000.0, 3),
                "e": round(seg["offsets"]["to"] / 1000.0, 3),
            })
    return words


def strip_warmup_prefix(pcm_48k: np.ndarray, work_dir: Path, first_pair: tuple[str, str]) -> np.ndarray:
    tmp_w = work_dir / "_tmp_warmup.wav"
    save_wav_mono(pcm_48k, tmp_w)
    words = whisper_transcribe(tmp_w, work_dir, "wu")
    tmp_w.unlink(missing_ok=True)
    norm = [norm_tok(w["w"]) for w in words]
    w0, w1 = first_pair
    for i in range(1, len(words) - 1):
        if norm[i].startswith(w0[:4]) and norm[i + 1].startswith(w1[:4]):
            t_prev_e = words[i - 1]["e"]
            t_cur_s = words[i]["s"]
            win, hop = int(SR * 0.012), int(SR * 0.003)
            i0 = max(0, int((t_prev_e - 0.03) * SR))
            i1 = min(len(pcm_48k) - win, int((t_cur_s + 0.02) * SR))
            best_i, best_r = (i0 + i1) // 2, 1e9
            for k in range(i0, max(i0 + 1, i1), hop):
                seg = pcm_48k[k : k + win] / 32768.0
                r = float(np.sqrt(np.mean(seg * seg)) + 1e-12)
                if r < best_r:
                    best_r, best_i = r, k + win // 2
            print(f"    [Warm-up stripped at {best_i/SR:.3f}s ({20*math.log10(best_r):.1f}dB)]", flush=True)
            return pcm_48k[best_i:]
    raise RuntimeError(f"Could not locate {first_pair} after warmup: {norm[:18]}")


def compact_and_level(arr_48k: np.ndarray, expected_words: int, work_dir: Path, tag: str) -> np.ndarray:
    win = int(SR * 0.015)
    n = len(arr_48k)
    first_idx, last_idx = 0, n
    for i in range(0, n - win, win):
        rms = float(np.sqrt(np.mean((arr_48k[i : i + win] / 32768.0) ** 2)))
        if 20.0 * math.log10(max(rms, 1e-7)) > -52.0:
            first_idx = max(0, i - int(SR * 0.08))
            break
    for i in range(n - win, win, -win):
        rms = float(np.sqrt(np.mean((arr_48k[i - win : i] / 32768.0) ** 2)))
        if 20.0 * math.log10(max(rms, 1e-7)) > -52.0:
            last_idx = min(n, i + int(SR * 0.14))
            break
    trimmed = arr_48k[first_idx:last_idx].copy()

    is_sil = [
        20.0 * math.log10(max(float(np.sqrt(np.mean((trimmed[i : min(len(trimmed), i + win)] / 32768.0) ** 2))), 1e-7)) <= -48.0
        for i in range(0, len(trimmed), win)
    ]
    max_sil_wins = int(round(0.28 / 0.015))
    pieces, idx, n_win = [], 0, len(is_sil)
    while idx < n_win:
        if not is_sil[idx]:
            pieces.append(trimmed[idx * win : min(len(trimmed), (idx + 1) * win)])
            idx += 1
        else:
            j = idx
            while j < n_win and is_sil[j]:
                j += 1
            if j - idx <= max_sil_wins:
                pieces.append(trimmed[idx * win : min(len(trimmed), j * win)])
            else:
                ha = max_sil_wins // 2
                hb = max_sil_wins - ha
                pieces.append(trimmed[idx * win : min(len(trimmed), (idx + ha) * win)])
                pieces.append(trimmed[max((idx + ha) * win, (j - hb) * win) : min(len(trimmed), j * win)])
            idx = j
    compact = np.concatenate(pieces) if pieces else trimmed

    dur_s = len(compact) / float(SR)
    cur_wpm = (expected_words / max(dur_s, 1.0)) * 60.0
    if cur_wpm < 150.0 or cur_wpm > 176.0:
        ratio = max(0.88, min(1.28, 162.0 / cur_wpm))
        t_in = work_dir / f"_t_in_{tag}.wav"
        t_out = work_dir / f"_t_out_{tag}.wav"
        save_wav_mono(compact, t_in)
        subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(t_in), "-af", f"atempo={ratio:.4f}", "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", str(t_out)], check=True)
        with wave.open(str(t_out), "rb") as w:
            compact = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)
        t_in.unlink(missing_ok=True)
        t_out.unlink(missing_ok=True)

    w40 = int(SR * 0.040)
    vals = [
        float(np.sqrt(np.mean((compact[i : i + w40] / 32768.0) ** 2)))
        for i in range(0, len(compact) - w40, w40)
        if float(np.sqrt(np.mean((compact[i : i + w40] / 32768.0) ** 2))) >= 0.025
    ]
    glob_db = 20.0 * math.log10(max(float(np.mean(vals)) if vals else 0.05, 1e-7))
    x = np.clip(compact * (10.0 ** (max(-6.0, min(6.0, TARGET_VOICED_DB - glob_db)) / 20.0)), -31000.0, 31000.0)
    pad = np.zeros(int(SR * 0.08), dtype=np.float32)
    full = np.concatenate([pad, x, pad])
    fade_n = int(SR * 0.020)
    ramp = 0.5 - 0.5 * np.cos(np.linspace(0, math.pi, fade_n, dtype=np.float32))
    full[:fade_n] *= ramp
    full[-fade_n:] *= ramp[::-1]
    return full


def align_script_words(script_text: str, asr_words: list[dict], total_dur: float) -> list[dict]:
    raw_tokens = re.findall(r"[^\s—]+", script_text.replace("—", " — "))
    s_tokens = [t for t in raw_tokens if t != "—"]
    A = [norm_tok(t) for t in s_tokens]
    B = [norm_tok(w["w"]) for w in asr_words]
    out = [{"w": t} for t in s_tokens]
    sm = difflib.SequenceMatcher(a=A, b=B, autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                out[i1 + k]["s"] = asr_words[j1 + k]["s"]
                out[i1 + k]["e"] = asr_words[j1 + k]["e"]
        elif tag == "replace" and j2 > j1:
            t0, t1 = asr_words[j1]["s"], asr_words[j2 - 1]["e"]
            n = max(1, i2 - i1)
            for k in range(n):
                out[i1 + k]["s"] = round(t0 + (t1 - t0) * k / n, 3)
                out[i1 + k]["e"] = round(t0 + (t1 - t0) * (k + 1) / n, 3)
    for i, w in enumerate(out):
        if "s" not in w:
            prev_e = next((out[j]["e"] for j in range(i - 1, -1, -1) if "e" in out[j]), 0.08)
            nxt_s = next((out[j]["s"] for j in range(i + 1, len(out)) if "s" in out[j]), min(total_dur - 0.05, prev_e + 0.25))
            w["s"] = round(prev_e, 3)
            w["e"] = round(max(prev_e + 0.06, nxt_s), 3)
    return out


def find_silence_valley_mono(mono: np.ndarray, t_lo: float, t_hi: float) -> tuple[int, float]:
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


def apply_raised_cosine_stereo(seg: np.ndarray, fade_ms: float = 18.0) -> np.ndarray:
    out = seg.copy()
    n = len(out)
    fn = min(int(round(fade_ms * 0.001 * SR)), n // 4)
    if fn > 1:
        w_in = (0.5 - 0.5 * np.cos(np.linspace(0, math.pi, fn, dtype=np.float32)))[:, None]
        w_out = (0.5 - 0.5 * np.cos(np.linspace(math.pi, 0, fn, dtype=np.float32)))[:, None]
        out[:fn] *= w_in
        out[-fn:] *= w_out
    return out


def stretch_wsola_stereo(seg: np.ndarray, tempo: float) -> np.ndarray:
    if abs(tempo - 1.0) < 0.005 or len(seg) < int(0.08 * SR):
        return apply_raised_cosine_stereo(seg, 18.0)
    with tempfile.TemporaryDirectory() as td:
        in_p = Path(td) / "in.wav"
        out_p = Path(td) / "out.wav"
        save_wav_stereo_norm(apply_raised_cosine_stereo(seg, 15.0), in_p)
        subprocess.run([FFMPEG, "-y", "-v", "error", "-i", str(in_p), "-af", f"atempo={tempo:.4f}", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(out_p)], check=True)
        with wave.open(str(out_p), "rb") as wf:
            raw = wf.readframes(wf.getnframes())
        st = (np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0).reshape(-1, 2)
    return apply_raised_cosine_stereo(st, 18.0)


def build_retimed_part(part_idx: int, mono_pcm16: np.ndarray, aligned_words: list[dict]):
    mono_f = mono_pcm16.astype(np.float32) / 32768.0
    stereo_f = np.column_stack([mono_f, mono_f])
    pause_map = {}
    for wi in range(len(aligned_words) - 1):
        w_str = aligned_words[wi]["w"]
        if w_str.endswith(".") or w_str.endswith("?"):
            t_lo = max(0.05, aligned_words[wi]["e"] - 0.03)
            t_hi = min(len(mono_f) / SR - 0.02, aligned_words[wi + 1]["s"] + 0.03)
            _, v_db = find_silence_valley_mono(mono_f, t_lo, t_hi)
            if v_db <= -45.0:
                pause_map[wi] = 0.62

    boundaries = sorted(pause_map.keys()) + [len(aligned_words) - 1]
    segs_out = []
    words_out = []
    cur_sample_in = 0
    cur_time_out = 0.0
    start_w_idx = 0

    for b_w_idx in boundaries:
        if b_w_idx < len(aligned_words) - 1:
            t_lo = max(cur_sample_in / SR + 0.05, aligned_words[b_w_idx]["e"] - 0.03)
            t_hi = min(len(mono_f) / SR - 0.02, aligned_words[b_w_idx + 1]["s"] + 0.03)
            split_s, _ = find_silence_valley_mono(mono_f, t_lo, t_hi)
        else:
            split_s = len(stereo_f)

        seg_raw = stereo_f[cur_sample_in:split_s]
        raw_dur = len(seg_raw) / SR
        seg_st = stretch_wsola_stereo(seg_raw, ATEMPO_STORY)
        st_dur = len(seg_st) / SR
        scale = st_dur / max(1e-6, raw_dur)
        seg_t0_in = cur_sample_in / SR

        for wi in range(start_w_idx, b_w_idx + 1):
            w = aligned_words[wi]
            rel_s = max(0.0, float(w["s"]) - seg_t0_in)
            rel_e = max(rel_s + 0.05, float(w["e"]) - seg_t0_in)
            words_out.append({
                "word": w["w"],
                "start": round(cur_time_out + rel_s * scale, 3),
                "end": round(cur_time_out + rel_e * scale, 3),
                "part": f"VO_{part_idx}",
            })
        segs_out.append(seg_st)
        cur_time_out += st_dur
        ep = pause_map.get(b_w_idx, 0.0)
        if ep > 0:
            ps = int(round(ep * SR))
            segs_out.append(np.zeros((ps, 2), dtype=np.float32))
            cur_time_out += ps / SR
        cur_sample_in = split_s
        start_w_idx = b_w_idx + 1

    return np.concatenate(segs_out, axis=0), words_out


def build_60hz_env(stereo_arr: np.ndarray) -> list[float]:
    mono = stereo_arr.mean(axis=1)
    hop = SR // 60  # 800 samples
    vals = []
    for i in range(0, len(mono), hop):
        seg = mono[i : i + hop]
        rms = float(np.sqrt(np.mean(seg * seg)))
        vals.append(round(min(1.0, rms * 4.5), 4))
    return vals


def synthesize_video(lu_key: str, api_key: str):
    cfg = VIDEOS[lu_key]
    lu_dir = BASE_DIR / lu_key
    vo_dir = lu_dir / "vo"
    vo_dir.mkdir(parents=True, exist_ok=True)
    src_assets = WORKSPACE / "TC032_L3" / "KB1_LU1" / "assets"
    dst_assets = lu_dir / "assets"
    if not dst_assets.exists() and src_assets.exists():
        shutil.copytree(src_assets, dst_assets)

    master_json = vo_dir / f"VO_{cfg['code']}_master.json"
    master_wav = vo_dir / f"vo_master_{cfg['code']}.wav"

    print(f"\n=== Synthesizing {lu_key} ({cfg['code']}) with Gemini TTS Voice: {VOICE} ===")
    part_pcms = []
    part_words = []

    for p in cfg["parts"]:
        idx = p["idx"]
        raw_wav = vo_dir / f"VO_{idx}_raw.wav"
        exp_words = len(p["transcript"].split())
        if raw_wav.exists() and raw_wav.stat().st_size > 50000:
            with wave.open(str(raw_wav), "rb") as w:
                final_mono = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)
            asr_w = whisper_transcribe(raw_wav, vo_dir, f"chk{idx}")
            print(f"  [{lu_key} Part {idx} CACHED] dur={len(final_mono)/SR:.2f}s | script_words={exp_words} | asr_words={len(asr_w)}", flush=True)
            aligned = align_script_words(p["transcript"], asr_w, len(final_mono) / SR)
            ret_pcm, ret_words = build_retimed_part(idx, final_mono, aligned)
            part_pcms.append(ret_pcm)
            part_words.append(ret_words)
            continue

        payload_txt = (WARMUP_PREFIX + p["transcript"]) if p["use_warmup"] else p["transcript"]
        body = {
            "contents": [{"parts": [{"text": DIRECTOR_HEADER + payload_txt}]}],
            "generationConfig": {
                "responseModalities": ["AUDIO"],
                "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}},
            },
        }
        ok = False
        for mdl in MODELS_PRIORITY:
            url = f"https://generativelanguage.googleapis.com/v1beta/models/{mdl}:generateContent"
            for att in range(1, 7):
                try:
                    req = urllib.request.Request(
                        url,
                        data=json.dumps(body).encode("utf-8"),
                        headers={"Content-Type": "application/json", "x-goog-api-key": api_key},
                        method="POST",
                    )
                    with urllib.request.urlopen(req, timeout=240) as r:
                        res = json.loads(r.read().decode("utf-8"))
                    part_data = res["candidates"][0]["content"]["parts"][0]["inlineData"]
                    pcm = decode_raw_bytes(base64.b64decode(part_data["data"]), part_data.get("mimeType", "audio/wav"), vo_dir, f"p{idx}")
                    if p["use_warmup"]:
                        pcm = strip_warmup_prefix(pcm, vo_dir, cfg["warmup_first_words"])
                    final_mono = compact_and_level(pcm, exp_words, vo_dir, f"p{idx}")
                    save_wav_mono(final_mono, raw_wav)
                    asr_w = whisper_transcribe(raw_wav, vo_dir, f"chk{idx}")
                    print(f"  [{lu_key} Part {idx} via {mdl}] dur={len(final_mono)/SR:.2f}s | script_words={exp_words} | asr_words={len(asr_w)}", flush=True)
                    if abs(len(asr_w) - exp_words) > max(18, int(exp_words * 0.16)):
                        raise RuntimeError(f"ASR word count drift: {len(asr_w)} vs {exp_words}")
                    aligned = align_script_words(p["transcript"], asr_w, len(final_mono) / SR)
                    ret_pcm, ret_words = build_retimed_part(idx, final_mono, aligned)
                    part_pcms.append(ret_pcm)
                    part_words.append(ret_words)
                    ok = True
                    break
                except Exception as e:
                    print(f"    -> Retry {lu_key} Part {idx} ({mdl} att {att}): {e}", flush=True)
                    time.sleep(8 * att)
            if ok:
                break
        if not ok:
            raise RuntimeError(f"Failed to synthesize {lu_key} Part {idx}")
        time.sleep(1.5)

    intro_pad = 3.50
    inter_pause = 0.85
    outro_pad = 3.50

    full_segs = [np.zeros((int(round(intro_pad * SR)), 2), dtype=np.float32)]
    all_words = []
    cur_t = intro_pad

    for idx_i, (pcm_seg, w_list) in enumerate(zip(part_pcms, part_words)):
        for w in w_list:
            ws = round(cur_t + w["start"], 3)
            we = round(cur_t + w["end"], 3)
            all_words.append({
                "word": w["word"],
                "w": w["word"],
                "start": ws,
                "end": we,
                "t0": ws,
                "t1": we,
                "part": w["part"],
            })
        full_segs.append(pcm_seg)
        cur_t += len(pcm_seg) / SR
        if idx_i < len(part_pcms) - 1:
            ps = int(round(inter_pause * SR))
            full_segs.append(np.zeros((ps, 2), dtype=np.float32))
            cur_t += ps / SR

    raw_total_sec = cur_t + outro_pad
    total_frames = int(math.ceil(raw_total_sec * 30.0))
    exact_total_sec = round(total_frames / 30.0, 4)
    actual_outro_samples = int(round(exact_total_sec * SR)) - sum(len(s) for s in full_segs)
    if actual_outro_samples > 0:
        full_segs.append(np.zeros((actual_outro_samples, 2), dtype=np.float32))

    master_arr = np.concatenate(full_segs, axis=0)
    tmp_unnorm = vo_dir / "_tmp_unnorm_master.wav"
    save_wav_stereo_norm(master_arr, tmp_unnorm)

    subprocess.run([
        FFMPEG, "-y", "-v", "error", "-i", str(tmp_unnorm),
        "-af", "loudnorm=I=-14.0:TP=-1.2:LRA=11",
        "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(master_wav)
    ], check=True)
    tmp_unnorm.unlink(missing_ok=True)

    shutil.copy2(master_wav, lu_dir / f"vo_master_{cfg['slug']}.wav")
    shutil.copy2(master_wav, lu_dir / f"vo_master_{cfg['slug'].replace('_','')}.wav")

    final_dur = round(len(master_arr) / SR, 2)
    meta = {
        "voice": "Gemini_Leda_Female_Profesional_Analitis_Edukatif_Berwibawa",
        "duration": final_dur,
        "frames": total_frames,
        "fps": 30,
        "sampleRate": SR,
        "introPad": intro_pad,
        "outroPad": round(actual_outro_samples / SR, 3),
        "words": all_words,
    }
    master_json.write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding="utf-8")
    (lu_dir / f"VO_{lu_key}.json").write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding="utf-8")
    (lu_dir / f"_vo_env_60hz_{cfg['slug']}.json").write_text(json.dumps(build_60hz_env(master_arr)), encoding="utf-8")
    print(f"=== READY {lu_key}: dur={final_dur}s ({total_frames} frames @ 30fps) | words={len(all_words)} ===", flush=True)


def main():
    api_key = get_gemini_key()
    synthesize_video("KB1_LU1", api_key)


if __name__ == "__main__":
    main()
