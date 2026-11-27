#!/usr/bin/env python3
"""Generate & Polish 100% Native Gemini 3.1 Flash TTS Preview Voice Over (Zero 2.5 Fallback!)
for TC-271 Level 3 KB 3 LU 3: 'Merumuskan Rekomendasi Penutupan Kesenjangan Fitur CRM'
Voice Profile: Sadaltager — Pria Indonesia, profesional, analitis, edukatif, dan berwibawa.
Includes Natural Studio Breathing Pause Shaper (Neither Rushed Nor Slow, 0 Hot-Cuts).
"""
import base64
import json
import math
import os
import random
import re
import shutil
import sqlite3
import struct
import subprocess
import time
import urllib.error
import urllib.request
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent
VO_DIR = ROOT / "vo"
TR_DIR = ROOT / "transcripts"
VO_DIR.mkdir(parents=True, exist_ok=True)
TR_DIR.mkdir(parents=True, exist_ok=True)

EXT_LU3_VO_DIR = Path("/Volumes/Crayon_2/CORPU_SOGTM/Bahan Edit_HPL/Prioritas 3/TC-271/Level 3/KB 3/LU 3/Voice Over")
ARTIFACT_DIR = Path("/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9")

FFMPEG = "/opt/homebrew/bin/ffmpeg"
FFPROBE = "/opt/homebrew/bin/ffprobe"
WHISPER = "/opt/homebrew/bin/whisper-cli"
WHISPER_MODEL = "/Users/macbookpro/.nurropro/cache/whisper/ggml-large-v3-turbo.bin"

MODEL_PRIMARY = "gemini-3.1-flash-tts-preview"
VOICE = "Sadaltager"

ACT1_STYLE = (
    "Audio Profile: Sadaltager — Pria Indonesia, profesional, analitis, edukatif, dan berwibawa. "
    "Style: Premium edukatif. Tone is polished, persuasive, and inviting — natural human studio delivery, never robotic or monotonous. "
    "Pacing: Dynamic, brisk, engaging tempo at 160 to 175 words per minute (150-180 WPM) with smooth connected phrasing. "
    "Arc for this opening & first act: Start intrigued and sharp on 'Kesenjangan sudah ditemukan, prioritasnya sudah ditentukan. Tapi analisis saja tidak cukup', "
    "pivot warmly and invitingly on 'Itu yang akan kita bahas di video ini', then flow clearly into the 3 concrete gap-closure options and proportional process adjustment. "
    "Read the Indonesian transcript below verbatim without adding or omitting any words:\n\n"
)

ACT2_STYLE = (
    "Audio Profile: Sadaltager — Pria Indonesia, profesional, analitis, edukatif, dan berwibawa. "
    "Style: Premium edukatif. Tone is polished, persuasive, and inviting — natural human studio delivery, never robotic or monotonous. "
    "Pacing: Dynamic, brisk, engaging tempo at 160 to 175 words per minute (150-180 WPM) with smooth connected phrasing. "
    "Arc for this middle act: Analytical and insightful — explaining the feasibility assessment (cost, time, human resource readiness, blueprint alignment) "
    "and contrasting technical ease with real customer experience impact. "
    "Read the Indonesian transcript below verbatim without adding or omitting any words:\n\n"
)

ACT3_STYLE = (
    "Audio Profile: Sadaltager — Pria Indonesia, profesional, analitis, edukatif, dan berwibawa. "
    "Style: Premium edukatif. Tone is polished, persuasive, and inviting — natural human studio delivery, never robotic or monotonous. "
    "Pacing: Dynamic, brisk, decisive tempo at 160 to 175 words per minute (150-180 WPM) with smooth connected phrasing. "
    "Arc for this closing act: Confident executive synthesis of the final gap-closure recommendation report with full accountability, "
    "ending crisp, warm, and punchy on 'Sampai jumpa di video lainnya.' "
    "Read the Indonesian transcript below verbatim without adding or omitting any words:\n\n"
)

PARTS = [
    (
        "VO 1.wav",
        ACT1_STYLE
        + """Kesenjangan sudah ditemukan, prioritasnya sudah ditentukan. Tapi analisis saja tidak cukup — tanpa opsi tindak lanjut yang konkret, semua temuan itu tidak memberikan nilai apa pun bagi organisasi. Bagaimana merumuskan rekomendasi yang benar-benar bisa dijalankan? Itu yang akan kita bahas di video ini. [short pause]

Kesenjangan yang sudah diprioritaskan perlu diterjemahkan menjadi opsi-opsi konkret untuk menutupnya. Opsi ini bisa berupa penambahan atau peningkatan fitur pada solusi CRM yang sudah ada, integrasi antar-sistem agar data bisa mengalir lintas instrumen komunikasi, atau penyesuaian proses kerja dan pelatihan pengguna tanpa harus mengubah sistem itu sendiri. Menutup kesenjangan lewat kustomisasi sistem perlu mempertimbangkan risiko kompleksitas pemeliharaan di masa depan — pada banyak kasus, penyesuaian proses kerja atau pelatihan justru menjadi opsi yang lebih proporsional dibandingkan menambah kustomisasi pada sistem, terutama untuk kesenjangan yang sifatnya bukan kesenjangan fungsional murni.""",
    ),
    (
        "VO 2.wav",
        ACT2_STYLE
        + """Setiap opsi yang sudah disusun perlu dinilai kelayakannya sebelum diajukan sebagai rekomendasi akhir. Penilaian ini mencakup estimasi biaya dan waktu implementasi, kesiapan sumber daya manusia yang akan menjalankannya, serta keselarasan opsi tersebut dengan rancangan solusi CRM yang sudah ditetapkan sebelumnya. Namun, rekomendasi yang baik tidak berhenti pada aspek teknologi semata — penilaian dampak juga perlu dilakukan dari sudut pandang pelanggan, bukan hanya dari sudut pandang kemudahan teknis penerapannya. Sebuah opsi yang murah dan cepat diterapkan tetap perlu dinilai dulu bagaimana pengaruhnya terhadap pengalaman pelanggan setelah diterapkan, sebelum benar-benar diajukan.""",
    ),
    (
        "VO 3.wav",
        ACT3_STYLE
        + """Seluruh proses ini — mulai dari identifikasi jenis kesenjangan, analisis lintas instrumen komunikasi dan tatap muka, hingga penilaian kelayakan opsi — pada akhirnya dituangkan dalam satu laporan rekomendasi yang merangkum kesenjangan yang ditemukan, prioritasnya, opsi penutupan yang diajukan, serta penilaian kelayakan dan dampaknya. Laporan ini disusun dengan tanggung jawab penuh atas simpulan dan rekomendasi yang diajukan, siap disampaikan langsung kepada pelanggan atau organisasi sebagai keluaran akhir dari keseluruhan proses analisis. [short pause]

Rekomendasi penutupan kesenjangan yang baik menerjemahkan temuan menjadi opsi konkret, dinilai kelayakannya dari sisi biaya, kesiapan, dan dampak terhadap pelanggan, lalu dirangkum dalam laporan yang siap ditindaklanjuti. Sampai jumpa di video lainnya.""",
    ),
]


def get_api_keys() -> list[str]:
    keys = []
    for var in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        if os.environ.get(var):
            keys.append(os.environ[var].strip())
    db_path = Path("/Users/macbookpro/Documents/Hermes/video-production/tools/9router-audit/sandbox-data/db/data.sqlite")
    if db_path.exists():
        conn = sqlite3.connect(str(db_path))
        rows = conn.execute("SELECT data FROM providerConnections WHERE provider='gemini'").fetchall()
        for row in rows:
            try:
                k = json.loads(row[0]).get("apiKey", "").strip()
                if k and k not in keys:
                    keys.append(k)
            except Exception:
                pass
    if not keys:
        raise RuntimeError("No Gemini API key found")
    return keys


def dur(path: Path) -> float:
    out = subprocess.check_output(
        [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        text=True,
    ).strip()
    return float(out)


def synthesize_gemini_31_wav(prompt_text: str, out_wav: Path, api_keys: list[str]):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL_PRIMARY}:generateContent"
    body = {
        "contents": [{"parts": [{"text": prompt_text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {
                "voiceConfig": {
                    "prebuiltVoiceConfig": {
                        "voiceName": VOICE
                    }
                }
            },
        },
    }
    last_err = None
    for attempt in range(1, 8):
        api_key = api_keys[(attempt - 1) % len(api_keys)]
        try:
            req = urllib.request.Request(
                url,
                data=json.dumps(body).encode("utf-8"),
                headers={"Content-Type": "application/json", "x-goog-api-key": api_key},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=240) as r:
                res = json.loads(r.read().decode("utf-8"))
            cand = res.get("candidates", [{}])[0]
            if "content" not in cand:
                raise RuntimeError(f"No content in candidate (finishReason={cand.get('finishReason')})")
            part = cand["content"]["parts"][0]["inlineData"]
            pcm = base64.b64decode(part["data"])
            mime = part.get("mimeType", "audio/l16; rate=24000; channels=1")
            m_rate = re.search(r"rate=(\d+)", mime)
            rate = int(m_rate.group(1)) if m_rate else 24000
            with wave.open(str(out_wav), "wb") as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(rate)
                w.writeframes(pcm)
            print(f"  -> Synthesized 100% natively via {MODEL_PRIMARY} (voice={VOICE}, rate={rate}Hz, raw_dur={dur(out_wav):.2f}s)", flush=True)
            return
        except urllib.error.HTTPError as e:
            full_err = e.read().decode("utf-8", errors="replace")
            last_err = e
            print(f"  [{MODEL_PRIMARY} Attempt {attempt}/7] HTTP {e.code}: {full_err[:240]}", flush=True)
            time.sleep(10 if e.code == 429 else 6)
        except Exception as e:
            last_err = e
            print(f"  [{MODEL_PRIMARY} Attempt {attempt}/7] Error: {e}", flush=True)
            time.sleep(6)
    raise RuntimeError(f"Failed to synthesize on {MODEL_PRIMARY}: {last_err}")


def trim_and_match_part(raw_wav: Path, out_wav: Path, thresh_db=-48.0):
    with wave.open(str(raw_wav), "rb") as w:
        sr = w.getframerate()
        n = w.getnframes()
        raw = w.readframes(n)
    samples = struct.unpack(f"<{n}h", raw)
    win = int(sr * 0.015)
    first_idx = 0
    last_idx = n
    for i in range(0, n - win, win):
        chunk = samples[i : i + win]
        rms = math.sqrt(sum(s * s for s in chunk) / len(chunk)) / 32768.0
        if 20.0 * math.log10(max(rms, 1e-7)) > thresh_db:
            first_idx = max(0, i - int(sr * 0.05))
            break
    for i in range(n - win, win, -win):
        chunk = samples[i - win : i]
        rms = math.sqrt(sum(s * s for s in chunk) / len(chunk)) / 32768.0
        if 20.0 * math.log10(max(rms, 1e-7)) > thresh_db:
            last_idx = min(n, i + int(sr * 0.07))
            break
    tmp_trim = raw_wav.with_name(raw_wav.stem + "_trim.wav")
    trimmed = struct.pack(f"<{last_idx - first_idx}h", *samples[first_idx:last_idx])
    with wave.open(str(tmp_trim), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(trimmed)

    eq_chain = (
        "aresample=48000,"
        "highpass=f=80,"
        "equalizer=f=135:t=q:w=1.1:g=1.2,"
        "equalizer=f=365:t=q:w=1.5:g=-1.6,"
        "equalizer=f=6800:t=q:w=1.2:g=1.0,"
        "acompressor=threshold=-20dB:ratio=1.85:attack=18:release=180:makeup=1.0,"
        "afade=t=in:st=0:d=0.035"
    )
    tmp_eq = raw_wav.with_name(raw_wav.stem + "_eq.wav")
    subprocess.check_call([
        FFMPEG, "-nostdin", "-v", "error", "-y",
        "-i", str(tmp_trim), "-af", eq_chain,
        "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", str(tmp_eq)
    ])

    lf = "loudnorm=I=-16:TP=-2.0:LRA=11"
    m = subprocess.run(
        [FFMPEG, "-nostdin", "-i", str(tmp_eq), "-af", lf + ":print_format=json", "-f", "null", "-"],
        capture_output=True, text=True
    ).stderr
    j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
    lf2 = (
        f"{lf}:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
        f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
    )
    subprocess.check_call([
        FFMPEG, "-nostdin", "-v", "error", "-y",
        "-i", str(tmp_eq), "-af", lf2,
        "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", str(out_wav)
    ])
    tmp_trim.unlink(missing_ok=True)
    tmp_eq.unlink(missing_ok=True)


# Natural pause targets (in seconds on raw 48kHz act audio before 1.02x tempo)
# Each entry is (approx_min_t_sec, search_radius_sec, target_pause_sec, label)
ACT_PAUSE_TARGETS = {
    1: [
        (1.82,  0.25, 0.34, "after ditemukan,"),
        (4.13,  0.35, 0.48, "after ditentukan."),
        (6.56,  0.38, 0.52, "after tidak cukup — (Blok 01 -> 02)"),
        (9.00,  0.25, 0.34, "after konkret,"),
        (12.92, 0.40, 0.54, "after bagi organisasi. (Blok 02 -> 03)"),
        (16.77, 0.40, 0.48, "after bisa dijalankan?"),
        (19.42, 0.45, 0.72, "after di video ini. (Blok 03 -> 04 Chapter 1)"),
        (25.81, 0.40, 0.52, "after untuk menutupnya. (Blok 04 -> 05)"),
        (31.38, 0.35, 0.44, "after sudah ada,"),
        (36.30, 0.38, 0.50, "after instrumen komunikasi, (Blok 05 -> 06)"),
        (41.60, 0.45, 0.55, "after sistem itu sendiri. (Blok 06 -> 07)"),
        (48.20, 0.35, 0.50, "after di masa depan — (Blok 07 -> 08)"),
        (49.49, 0.25, 0.32, "after pada banyak kasus,"),
        (56.73, 0.30, 0.40, "after kustomisasi pada sistem,"),
    ],
    2: [
        (5.80,  0.28, 0.52, "after rekomendasi akhir. (Blok 09 -> 10)"),
        (9.97,  0.22, 0.35, "after waktu implementasi,"),
        (13.02, 0.22, 0.35, "after menjalankannya,"),
        (18.83, 0.38, 0.54, "after ditetapkan sebelumnya. (Blok 10 -> 11)"),
        (21.19, 0.22, 0.24, "after Namun,"),
        (23.57, 0.28, 0.44, "after teknologi semata —"),
        (27.76, 0.22, 0.34, "after sudut pandang pelanggan,"),
        (31.19, 0.38, 0.54, "after teknis penerapannya. (Blok 11 -> 12)"),
        (39.56, 0.22, 0.40, "after setelah diterapkan, (Blok 12 -> 13)"),
    ],
    3: [
        (1.42,  0.22, 0.32, "after Seluruh proses ini —"),
        (4.48,  0.22, 0.30, "after jenis kesenjangan,"),
        (7.88,  0.22, 0.30, "after dan tatap muka,"),
        (10.06, 0.22, 0.35, "after kelayakan opsi — (Blok 13 -> 14)"),
        (15.68, 0.22, 0.32, "after yang ditemukan,"),
        (16.82, 0.20, 0.30, "after prioritasnya,"),
        (18.98, 0.22, 0.32, "after yang diajukan,"),
        (21.22, 0.30, 0.54, "after dan dampaknya. (Blok 14 -> 15)"),
        (26.56, 0.22, 0.40, "after rekomendasi yang diajukan, (Blok 15 -> 16)"),
        (33.95, 0.35, 0.68, "after proses analisis. (Blok 16 -> 17)"),
        (38.76, 0.22, 0.32, "after opsi konkret,"),
        (43.63, 0.22, 0.32, "after terhadap pelanggan,"),
        (47.02, 0.30, 0.56, "after siap ditindaklanjuti. (Blok 17 -> 18)"),
    ],
}


def shape_natural_pauses_pcm(in_wav: Path, out_wav: Path, act_num: int, thresh_db=-45.0):
    """Shapes silence valleys at exact sentence/clause boundaries so VO feels natural,
    composed, and unhurried (neither rushed nor slow), with 0 hot-cuts."""
    with wave.open(str(in_wav), "rb") as w:
        sr = w.getframerate()
        n = w.getnframes()
        raw = w.readframes(n)
    samples = list(struct.unpack(f"<{n}h", raw))
    win = int(sr * 0.010)

    # Compute RMS dB per 10ms frame
    n_win = n // win
    win_db = []
    for w_i in range(n_win):
        s0 = w_i * win
        chunk = samples[s0 : s0 + win]
        rms = math.sqrt(sum(s * s for s in chunk) / max(1, len(chunk))) / 32768.0
        win_db.append(20.0 * math.log10(max(rms, 1e-7)))

    targets = ACT_PAUSE_TARGETS.get(act_num, [])
    edits = []  # list of (v_start_sample, v_end_sample, min_sample, target_samples, label)

    for approx_t, radius_t, target_dur, label in targets:
        w_min = max(0, int((approx_t - radius_t) / 0.010))
        w_max = min(n_win - 1, int((approx_t + radius_t) / 0.010))
        best_w = min(range(w_min, w_max + 1), key=lambda k: win_db[k])
        best_db = win_db[best_w]
        # Expand left and right while <= thresh_db
        wl = best_w
        while wl > 0 and win_db[wl - 1] <= thresh_db:
            wl -= 1
        wr = best_w
        while wr + 1 < n_win and win_db[wr + 1] <= thresh_db:
            wr += 1
        v_start_s = wl * win
        v_end_s = (wr + 1) * win
        min_s = best_w * win + win // 2
        target_s = int(round(target_dur * sr))
        edits.append((v_start_s, v_end_s, min_s, target_s, best_db, label))

    # Sort edits by sample position and build output stream
    edits.sort(key=lambda x: x[2])
    out_samples = []
    cur_s = 0
    for v_start_s, v_end_s, min_s, target_s, best_db, label in edits:
        if v_start_s < cur_s:
            continue
        cur_dur_s = v_end_s - v_start_s
        diff_s = target_s - cur_dur_s
        if diff_s >= 0:
            # Copy up to min_s, insert diff_s of silence, then continue from min_s
            out_samples.extend(samples[cur_s:min_s])
            out_samples.extend([0] * diff_s)
            cur_s = min_s
        else:
            # Valley is longer than target_s: keep target_s/2 on each side of min_s
            trim_s = -diff_s
            cut_l = max(v_start_s, min_s - trim_s // 2)
            cut_r = min(v_end_s, cut_l + trim_s)
            out_samples.extend(samples[cur_s:cut_l])
            cur_s = cut_r

    out_samples.extend(samples[cur_s:])
    packed = struct.pack(f"<{len(out_samples)}h", *out_samples)
    with wave.open(str(out_wav), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(packed)


def add_subtle_studio_room_floor(in_wav: Path, out_wav: Path, floor_db=-59.5):
    with wave.open(str(in_wav), "rb") as w:
        sr = w.getframerate()
        n = w.getnframes()
        raw = w.readframes(n)
    samples = list(struct.unpack(f"<{n}h", raw))
    amp = (10.0 ** (floor_db / 20.0)) * 32767.0
    rng = random.Random(27133)
    lp = 0.0
    for i in range(n):
        wn = rng.uniform(-1.0, 1.0)
        lp = lp * 0.94 + wn * 0.06
        v = int(round(samples[i] + lp * amp * 2.4))
        samples[i] = max(-32767, min(32767, v))
    packed = struct.pack(f"<{n}h", *samples)
    with wave.open(str(out_wav), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(packed)


def find_silence_valleys(wav_path: Path, win_ms=15, thresh_db=-50.0, min_dur_ms=65):
    with wave.open(str(wav_path), "rb") as w:
        sr = w.getframerate()
        n = w.getnframes()
        raw = w.readframes(n)
    samples = struct.unpack(f"<{n}h", raw)
    step = int(sr * (win_ms / 1000.0))
    valleys = []
    cur_start = None
    min_db = 0.0
    min_t = 0.0
    for i in range(0, n - step, step):
        chunk = samples[i : i + step]
        rms = math.sqrt(sum(s * s for s in chunk) / len(chunk)) / 32768.0
        db = 20.0 * math.log10(max(rms, 1e-7))
        t = i / sr
        if db <= thresh_db:
            if cur_start is None:
                cur_start = t
                min_db = db
                min_t = t + (win_ms / 2000.0)
            elif db < min_db:
                min_db = db
                min_t = t + (win_ms / 2000.0)
        else:
            if cur_start is not None:
                t_end = t
                if (t_end - cur_start) * 1000.0 >= min_dur_ms:
                    valleys.append({
                        "start": round(cur_start, 3),
                        "end": round(t_end, 3),
                        "dur": round(t_end - cur_start, 3),
                        "mid": round((cur_start + t_end) / 2.0, 3),
                        "min_t": round(min_t, 3),
                        "min_db": round(min_db, 1),
                    })
                cur_start = None
    if cur_start is not None:
        t_end = n / sr
        valleys.append({
            "start": round(cur_start, 3),
            "end": round(t_end, 3),
            "dur": round(t_end - cur_start, 3),
            "mid": round((cur_start + t_end) / 2.0, 3),
            "min_t": round(min_t, 3),
            "min_db": round(min_db, 1),
        })
    return valleys


def transcribe_part_at_deep_valleys(wav_path: Path, part_tag: str, global_offset: float) -> list[dict]:
    total_d = dur(wav_path)
    deep_valleys = find_silence_valleys(wav_path, win_ms=15, thresh_db=-50.0, min_dur_ms=175)
    cuts = [0.0]
    cur = 0.0
    while cur + 24.0 < total_d:
        target = cur + 18.0
        cands = [v for v in deep_valleys if cur + 8.0 <= v["mid"] <= cur + 24.5]
        if not cands:
            any_v = find_silence_valleys(wav_path, win_ms=15, thresh_db=-48.0, min_dur_ms=110)
            cands = [v for v in any_v if cur + 8.0 <= v["mid"] <= cur + 24.5]
        nxt = max(cands, key=lambda v: v["dur"] - abs(v["mid"] - target) * 0.015)["mid"] if cands else min(total_d, cur + 19.0)
        cuts.append(nxt)
        cur = nxt
    cuts.append(total_d)

    words = []
    for idx in range(len(cuts) - 1):
        t0, t1 = cuts[idx], cuts[idx + 1]
        if t1 - t0 < 0.20:
            continue
        sub_tag = f"{part_tag}_s{idx}"
        w16 = TR_DIR / f"{sub_tag}_16k.wav"
        subprocess.check_call([
            FFMPEG, "-nostdin", "-v", "error", "-y",
            "-ss", f"{t0:.3f}", "-to", f"{t1:.3f}",
            "-i", str(wav_path), "-ar", "16000", "-ac", "1", str(w16)
        ])
        out_base = TR_DIR / sub_tag
        subprocess.check_call([
            WHISPER, "-m", WHISPER_MODEL, "-f", str(w16),
            "-l", "id", "-ml", "1", "-sow", "-oj", "-of", str(out_base), "-np"
        ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        wj = json.loads((TR_DIR / f"{sub_tag}.json").read_text(encoding="utf-8"))
        for seg in wj.get("transcription", []):
            tk = seg.get("text", "").strip()
            if tk and not (tk.startswith("[") and tk.endswith("]")):
                ls = t0 + seg["offsets"]["from"] / 1000.0
                le = t0 + seg["offsets"]["to"] / 1000.0
                words.append({
                    "word": tk,
                    "part": part_tag,
                    "local_start": round(ls, 3),
                    "local_end": round(le, 3),
                    "start": round(global_offset + ls, 3),
                    "end": round(global_offset + le, 3),
                })
    return words


def build_60hz_lip_sync_js(wav_path: Path, out_js: Path):
    lut = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    with wave.open(str(wav_path), "rb") as w:
        sr = w.getframerate()
        n = w.getnframes()
        raw = w.readframes(n)
    samples = struct.unpack(f"<{n}h", raw)
    total_sec = n / sr
    n_bins = int(math.ceil(total_sec * 60.0)) + 2
    rms_vals = []
    for b in range(n_bins):
        t0 = b / 60.0
        i0 = max(0, min(n - 1, int(t0 * sr)))
        i1 = max(i0 + 1, min(n, int((t0 + 1.0 / 60.0) * sr)))
        chunk = samples[i0:i1]
        rms = math.sqrt(sum(s * s for s in chunk) / len(chunk)) / 32768.0
        rms_vals.append(rms)
    peak = max(0.05, max(rms_vals) * 0.85)
    chars = []
    for r in rms_vals:
        u = max(0.0, min(1.0, (r / peak) ** 0.72))
        idx = max(0, min(61, int(round(u * 61))))
        chars.append(lut[idx])
    s_enc = "".join(chars)
    out_js.write_text(f"const VO_ENV_60HZ = '{s_enc}';\nconst VO_MASTER_DUR = {total_sec:.3f};\n", encoding="utf-8")


def main():
    api_keys = get_api_keys()
    print(f"[1/3] Preparing 3 Sadaltager VO parts with Natural Studio Breathing Pauses ({len(api_keys)} keys)...", flush=True)
    polished_parts = []
    for idx, (fname, prompt) in enumerate(PARTS):
        act_num = idx + 1
        bkp = VO_DIR / f"_native_g31_act{act_num}.wav"
        if not bkp.exists():
            raw_tmp = VO_DIR / f"_raw_act{act_num}.wav"
            synthesize_gemini_31_wav(prompt, raw_tmp, api_keys)
            trim_and_match_part(raw_tmp, bkp)
            raw_tmp.unlink(missing_ok=True)
        out_part = VO_DIR / fname
        t_shaped = VO_DIR / f"_shaped_{act_num}.wav"
        shape_natural_pauses_pcm(bkp, t_shaped, act_num=act_num, thresh_db=-45.0)
        subprocess.check_call([
            FFMPEG, "-nostdin", "-v", "error", "-y",
            "-i", str(t_shaped),
            "-af", "atempo=1.02,aresample=48000",
            "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le",
            str(out_part)
        ])
        t_shaped.unlink(missing_ok=True)
        polished_parts.append(out_part)
        print(f"  Polished {fname} (Natural Pauses + 1.02x): {dur(bkp):.2f}s -> {dur(out_part):.2f}s", flush=True)

    lead_in_sec = 2.00
    pad_1_sec = 0.70
    pad_2_sec = 0.72
    tail_sec = 3.10

    d0 = dur(polished_parts[0])
    d1 = dur(polished_parts[1])
    d2 = dur(polished_parts[2])

    off0 = lead_in_sec
    off1 = lead_in_sec + d0 + pad_1_sec
    off2 = off1 + d1 + pad_2_sec

    raw_join = VO_DIR / "vo_raw_joined.wav"
    subprocess.check_call([
        FFMPEG, "-nostdin", "-v", "error", "-y",
        "-i", str(polished_parts[0]),
        "-i", str(polished_parts[1]),
        "-i", str(polished_parts[2]),
        "-filter_complex",
        f"[0:a]adelay={int(lead_in_sec*1000)}|{int(lead_in_sec*1000)},apad=pad_dur={pad_1_sec}[a0];"
        f"[1:a]apad=pad_dur={pad_2_sec}[a1];"
        f"[2:a]apad=pad_dur={tail_sec}[a2];"
        "[a0][a1][a2]concat=n=3:v=0:a=1[out]",
        "-map", "[out]", "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le",
        str(raw_join)
    ])

    lf = "loudnorm=I=-16:TP=-2.0:LRA=11"
    m = subprocess.run(
        [FFMPEG, "-nostdin", "-i", str(raw_join), "-af", lf + ":print_format=json", "-f", "null", "-"],
        capture_output=True, text=True
    ).stderr
    j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
    lf2 = (
        f"{lf}:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
        f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
    )
    leveled_vo = VO_DIR / "_vo_leveled.wav"
    master_vo = VO_DIR / "vo.wav"
    preview_vo = VO_DIR / "VO_Full_Sadaltager_TC271_L3_KB3_LU3.wav"
    preview_mp3 = VO_DIR / "VO_Full_Sadaltager_TC271_L3_KB3_LU3.mp3"
    subprocess.check_call([
        FFMPEG, "-nostdin", "-v", "error", "-y",
        "-i", str(raw_join), "-af", lf2,
        "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", str(leveled_vo)
    ])
    add_subtle_studio_room_floor(leveled_vo, master_vo, floor_db=-59.5)
    leveled_vo.unlink(missing_ok=True)
    raw_join.unlink(missing_ok=True)
    shutil.copy2(str(master_vo), str(preview_vo))
    subprocess.check_call([
        FFMPEG, "-nostdin", "-v", "error", "-y",
        "-i", str(master_vo), "-c:a", "libmp3lame", "-b:a", "192k", str(preview_mp3)
    ])

    total_d = dur(master_vo)
    active_speech = d0 + d1 + d2

    print("[2/3] Extracting word-level Whisper timestamps & silence valleys...", flush=True)
    words = []
    words.extend(transcribe_part_at_deep_valleys(polished_parts[0], "VO_1", off0))
    words.extend(transcribe_part_at_deep_valleys(polished_parts[1], "VO_2", off1))
    words.extend(transcribe_part_at_deep_valleys(polished_parts[2], "VO_3", off2))
    (TR_DIR / "VO_words.json").write_text(json.dumps(words, indent=2, ensure_ascii=False), encoding="utf-8")

    valleys = find_silence_valleys(master_vo, win_ms=15, thresh_db=-50.0, min_dur_ms=65)
    (TR_DIR / "VO_valleys.json").write_text(json.dumps(valleys, indent=2), encoding="utf-8")
    build_60hz_lip_sync_js(master_vo, ROOT / "vo_env_data.js")

    wpm = (len(words) / active_speech) * 60.0
    print(f"[3/3] FINAL POLISHED VO: total={total_d:.3f}s | active_speech={active_speech:.2f}s | words={len(words)} | pace={wpm:.1f} WPM", flush=True)
    print(f"Act Offsets: VO_1={off0:.3f}s (dur={d0:.3f}s), VO_2={off1:.3f}s (dur={d1:.3f}s), VO_3={off2:.3f}s (dur={d2:.3f}s)", flush=True)

    ARTIFACT_DIR.mkdir(parents=True, exist_ok=True)
    shutil.copy2(str(preview_vo), str(ARTIFACT_DIR / preview_vo.name))
    shutil.copy2(str(preview_mp3), str(ARTIFACT_DIR / preview_mp3.name))
    if EXT_LU3_VO_DIR.parent.exists():
        try:
            EXT_LU3_VO_DIR.mkdir(parents=True, exist_ok=True)
            for f in polished_parts + [master_vo, preview_vo, preview_mp3]:
                shutil.copy2(str(f), str(EXT_LU3_VO_DIR / f.name))
            print(f"Mirrored VO files to: {EXT_LU3_VO_DIR}", flush=True)
        except Exception as e:
            print(f"Warning mirroring VO: {e}", flush=True)


if __name__ == "__main__":
    main()
