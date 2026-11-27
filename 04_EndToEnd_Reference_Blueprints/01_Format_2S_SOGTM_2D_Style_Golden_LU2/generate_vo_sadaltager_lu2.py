#!/usr/bin/env python3
"""Generate 100% Genuine Google Gemini 3.1 Flash TTS Preview Voice Over
Voice Profile: Sadaltager (Pria Indonesia, profesional, analitis, edukatif, hangat, dan berwibawa)
for TC-002 Level 3 KB 1 LU 2: 'Menilai Daya Saing dan Tren Fungsi'
Zero fallback to Damayanti — verifies male F0 (~115-160 Hz) on every chunk & extracts Whisper word timestamps!
"""
import base64
import json
import math
import os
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
import numpy as np

WORK_DIR = Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC002_L3_KB1_LU2")
VO_DIR = WORK_DIR / "vo"
TR_DIR = WORK_DIR / "transcripts"
VO_DIR.mkdir(parents=True, exist_ok=True)
TR_DIR.mkdir(parents=True, exist_ok=True)

EXT_VO_DIR = Path("/Users/macbookpro/Downloads/TC-002/Level 3/KB 1/LU 2/Voice Over")
EXT_VO_DIR.mkdir(parents=True, exist_ok=True)
ART_DIR = Path("/Users/macbookpro/.gemini/antigravity/brain/c364a2ae-1b2c-4c02-b044-506d5982c8c9")

FFMPEG = "/opt/homebrew/bin/ffmpeg"
FFPROBE = "/opt/homebrew/bin/ffprobe"
WHISPER = "/opt/homebrew/bin/whisper-cli"
WHISPER_MODEL = "/Users/macbookpro/.nurropro/cache/whisper/ggml-large-v3-turbo.bin"

MODEL = "gemini-3.1-flash-tts-preview"
VOICE = "Sadaltager"

STYLE_PROMPT = (
    "Audio Profile: Sadaltager — Pria Indonesia, profesional, analitis, edukatif, dan berwibawa. "
    "Style: Premium edukatif. Tone is polished, warm, persuasive, and inviting — natural human studio delivery, never robotic or monotonous. "
    "Pacing: Dynamic, brisk, engaging tempo at 160 to 175 words per minute with smooth connected phrasing and crisp Indonesian articulation "
    "(pronounce 'UKM' as 'u-ka-em', 'VRIO' as 'vi-ar-ai-o', 'SWOT' as 'swot', 'NusaNet' as 'nu-sa-net', and 'template' naturally). "
    "Read the Indonesian transcript below verbatim without adding or omitting any words:\n\n"
)

PART_SUBCHUNKS = {
    "VO 1.wav": [
        """Pendaki yang sudah membaca ramalan cuaca dan peta jalur masih harus memeriksa ranselnya: cukupkah bekal, dan kuatkah sepatunya? Di video ini, kita menoleh ke dalam untuk menilai daya saing sebuah fungsi, lalu menoleh ke depan untuk membaca tren, dalam enam langkah yang kamu kerjakan secara mandiri.

Kita lanjutkan kasus NusaNet, perusahaan internet fiktif. Atasan meminta penilaian daya saing Layanan Pelanggan dan tiga tren prioritas. Datamu, sebagai angka ilustrasi: 80 agen berpengalaman, riwayat pelanggan terpusat, pusat bantuan 24 jam, penyelesaian pada kontak pertama 62 persen, dan hanya 18 persen agen yang mampu melayani percakapan daring.

Langkah pertama, daftarkan sumber daya dan kapabilitas. Sumber daya adalah hal yang dimiliki fungsi, seperti karyawan, peralatan, dan kas. Kapabilitas adalah hal yang mampu dilakukan fungsi, seperti melayani pelanggan. Daftarkan sekitar lima butir, lengkap dengan angka dan sumber datanya."""
    ],
    "VO 2.wav": [
        """Langkah kedua, uji dengan VRIO, yaitu empat pertanyaan: apakah bernilai, jarang dimiliki pesaing, sulit ditiru, dan apakah organisasi siap menangkap nilainya. Bila keempatnya ya, itu dapat menjadi dasar keunggulan. Pada kasus ini, agen berpengalaman lulus. Riwayat pelanggan dan pusat bantuan 24 jam hanya setara pesaing. Penyelesaian pada kontak pertama bernilai, langka, dan sulit ditiru, tetapi sistem pencatatan belum mendukung, sehingga yang perlu dirancang adalah perbaikan organisasi, bukan perekrutan.

Langkah ketiga, cek rantai nilai. Mulailah dari aktivitas tempat pelanggan menilai lebih baik atau lebih buruk daripada pesaing, lalu lihat aktivitas pendukungnya dan hubungan antaraktivitas. Pada kasus ini, penyelesaian pada kontak pertama rendah bukan karena agen kurang mampu, melainkan karena tiket yang diteruskan ke Operasi menunggu rata-rata tiga hari. Telusuri satu kasus nyata dari awal sampai akhir untuk melihat hambatan seperti ini.""",
        """Langkah keempat, rangkum dengan SWOT: kekuatan dan kelemahan dari dalam, serta peluang dan ancaman dari luar. Isilah dari hasil analisis, bukan kesan. Kekuatannya 80 agen berpengalaman. Kelemahannya hanya 18 persen agen menguasai percakapan daring. Peluangnya UKM makin terbiasa memakai aplikasi pesan, dan ancamannya layanan mandiri pesaing. Kelemahan berupa kesenjangan kapabilitas belum tentu kesalahan."""
    ],
    "VO 3.wav": [
        """Langkah kelima, kenali sinyal dan kelompokkan menjadi tren. Sinyal adalah satu kejadian yang diamati, sedangkan tren adalah pola dari beberapa sinyal yang searah. Tahapannya: tetapkan ruang lingkup, pindai secara luas, saring dan maknai, lalu prioritaskan. Tiga sinyal digital menjadi satu tren pergeseran saluran, dan kenaikan pertanyaan tagihan menjadi tren sensitivitas biaya. Tren global tidak boleh disalin; timbang dulu relevansinya bagi fungsimu.

Langkah keenam, prioritaskan tren dengan matriks dampak dan kemungkinan. Dampak dan kemungkinan tinggi: rancang kebutuhan sekarang, seperti pergeseran ke saluran digital. Dampak tinggi tetapi kemungkinan rendah: siapkan rencana cadangan dan pantau. Dampak rendah tetapi kemungkinan tinggi: tangani sebagai pekerjaan rutin. Keduanya rendah: catat dan tinjau berkala. Tulis alasan penempatan, dan tinjau setiap kuartal.""",
        """Periksa juga masalah umum sebelum menyerahkan hasil. Bila semua sumber daya lulus VRIO, bandingkan dengan pesaing nyata. Bila SWOT berisi pernyataan umum, rujuk tiap butir ke temuan sebelumnya. Bila sinyal terlalu sedikit, cari sumber lain atau catat sebagai sinyal lemah. Bila tren global tidak cocok, ubah menjadi pertanyaan bagi fungsi atau singkirkan. Bila semua tren berdampak tinggi, urutkan dan batasi tiga prioritas.

Rangkum semuanya dalam template satu lembar: uji VRIO untuk lima sumber daya, hambatan rantai nilai, SWOT ringkas satu sampai dua butir per kuadran, maksimal tiga tren prioritas beserta alasannya, dan kelemahan serta ancaman yang paling menekan untuk dibawa ke rancangan, misalnya keterampilan percakapan daring dan alur tiket.

Daya saing dinilai dari analisis, bukan kesan, dan tren diprioritaskan menurut dampak dan kemungkinan. Kelemahan serta ancaman yang paling menekan menjadi bahan untuk menemukan kesenjangan. Sampai jumpa di video selanjutnya."""
    ],
}


def get_api_key() -> str:
    for var in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        if os.environ.get(var):
            return os.environ[var].strip()
    db_path = Path("/Users/macbookpro/Documents/Hermes/video-production/tools/9router-audit/sandbox-data/db/data.sqlite")
    if db_path.exists():
        conn = sqlite3.connect(str(db_path))
        row = conn.execute("SELECT data FROM providerConnections WHERE provider='gemini'").fetchone()
        if row:
            return json.loads(row[0])["apiKey"]
    raise RuntimeError("No Gemini API key found!")


def dur(path: Path) -> float:
    out = subprocess.check_output(
        [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        text=True,
    ).strip()
    return float(out)


def estimate_f0_hz(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as w:
        sr = w.getframerate()
        ch = w.getnchannels()
        raw = np.frombuffer(w.readframes(min(w.getnframes(), sr * 30)), dtype=np.int16).astype(np.float32)
        if ch > 1:
            raw = raw[::ch]
    win = int(sr * 0.04)
    f0s = []
    for i in range(0, len(raw) - win, win):
        seg = raw[i : i + win] / 32768.0
        if np.sqrt(np.mean(seg ** 2)) < 0.03:
            continue
        ac = np.correlate(seg, seg, mode="full")[win - 1 :]
        lo, hi = int(sr / 320), int(sr / 75)
        pk = lo + int(np.argmax(ac[lo:hi]))
        if ac[pk] > 0.35 * ac[0]:
            f0s.append(sr / pk)
    return float(np.median(f0s)) if f0s else 0.0


def trim_and_eq_chunk(raw_wav: Path, out_wav: Path, thresh_db=-48.0):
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
            last_idx = min(n, i + int(sr * 0.08))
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
        "equalizer=f=365:t=q:w=1.5:g=-1.5,"
        "equalizer=f=6800:t=q:w=1.2:g=1.0,"
        "acompressor=threshold=-20dB:ratio=1.8:attack=18:release=180:makeup=1.0,"
        "afade=t=in:st=0:d=0.03"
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


def synthesize_chunk(raw_text: str, out_wav: Path, api_key: str):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
    body = {
        "contents": [{"parts": [{"text": STYLE_PROMPT + raw_text}]}],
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
    for attempt in range(1, 8):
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
                raise RuntimeError(f"Empty candidate content (finishReason={cand.get('finishReason')})")
            part = cand["content"]["parts"][0]["inlineData"]
            pcm = base64.b64decode(part["data"])
            mime = part.get("mimeType", "audio/l16; rate=24000; channels=1")
            m_rate = re.search(r"rate=(\d+)", mime)
            rate = int(m_rate.group(1)) if m_rate else 24000
            tmp_raw = out_wav.with_name(out_wav.stem + "_raw.wav")
            with wave.open(str(tmp_raw), "wb") as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(rate)
                w.writeframes(pcm)
            trim_and_eq_chunk(tmp_raw, out_wav)
            tmp_raw.unlink(missing_ok=True)
            f0 = estimate_f0_hz(out_wav)
            if f0 > 175.0 or f0 < 85.0:
                raise RuntimeError(f"Unexpected F0={f0:.1f}Hz")
            print(f"    -> Synthesized {out_wav.name}: {dur(out_wav):.2f}s | F0={f0:.1f}Hz (Male Sadaltager ✓)", flush=True)
            return
        except urllib.error.HTTPError as e:
            err_txt = e.read().decode("utf-8", errors="replace")[:220]
            wait_s = 18 * attempt if e.code == 429 else 6 * attempt
            print(f"    [Attempt {attempt}/7] HTTP {e.code}: {err_txt} -> wait {wait_s}s", flush=True)
            if attempt == 7:
                raise
            time.sleep(wait_s)
        except Exception as e:
            wait_s = 6 * attempt
            print(f"    [Attempt {attempt}/7] {e} -> wait {wait_s}s", flush=True)
            if attempt == 7:
                raise
            time.sleep(wait_s)


def find_silence_valleys(wav_path: Path, win_ms=20, thresh_db=-48.0, min_dur_ms=65):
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
    return valleys


def transcribe_part(idx: int, wav_path: Path):
    wav_16k = TR_DIR / f"VO_{idx}_16k.wav"
    out_prefix = TR_DIR / f"VO_{idx}"
    subprocess.run(
        [FFMPEG, "-y", "-i", str(wav_path), "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", str(wav_16k)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    subprocess.run(
        [WHISPER, "-m", WHISPER_MODEL, "-l", "id", "-ojf", "-ml", "1", "-f", str(wav_16k), "-of", str(out_prefix)],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    raw = json.loads((TR_DIR / f"VO_{idx}.json").read_text(encoding="utf-8"))
    words = []
    for seg in raw.get("transcription", []):
        txt = seg.get("text", "").strip()
        if not txt:
            continue
        t0 = seg["offsets"]["from"] / 1000.0
        t1 = seg["offsets"]["to"] / 1000.0
        words.append({"word": txt, "start": round(t0, 3), "end": round(t1, 3)})
    valleys = find_silence_valleys(wav_path)
    parsed = {
        "duration": round(dur(wav_path), 3),
        "f0_hz": round(estimate_f0_hz(wav_path), 1),
        "word_count": len(words),
        "words": words,
        "valleys": valleys,
    }
    (TR_DIR / f"VO_{idx}_parsed.json").write_text(json.dumps(parsed, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"  -> Transcribed VO_{idx}: {parsed['duration']}s | F0={parsed['f0_hz']}Hz | {len(words)} tokens | {len(valleys)} silence valleys", flush=True)


def main():
    api_key = get_api_key()
    final_parts = []
    for p_idx, (fname, chunks) in enumerate(PART_SUBCHUNKS.items(), start=1):
        out_wav = VO_DIR / fname
        # If VO 1.wav was already synthesized as Male Sadaltager (F0 < 165 Hz), polish & keep it!
        if p_idx == 1 and out_wav.exists() and estimate_f0_hz(out_wav) < 165.0:
            tmp_copy = VO_DIR / "_vo1_existing_sadaltager.wav"
            shutil.copy2(str(out_wav), str(tmp_copy))
            trim_and_eq_chunk(tmp_copy, out_wav)
            tmp_copy.unlink(missing_ok=True)
            print(f"[1/3] Reused & studio-leveled existing Sadaltager {fname}: {dur(out_wav):.2f}s | F0={estimate_f0_hz(out_wav):.1f}Hz", flush=True)
            final_parts.append(out_wav)
            continue

        print(f"[{p_idx}/3] Synthesizing {fname} ({len(chunks)} sub-chunks) via {MODEL} ({VOICE})...", flush=True)
        sub_wavs = []
        for c_idx, c_txt in enumerate(chunks):
            sub_w = VO_DIR / f"_sub_p{p_idx}_c{c_idx}.wav"
            synthesize_chunk(c_txt, sub_w, api_key)
            sub_wavs.append(sub_w)
            time.sleep(5)

        if len(sub_wavs) == 1:
            shutil.move(str(sub_wavs[0]), str(out_wav))
        else:
            subprocess.check_call([
                FFMPEG, "-nostdin", "-v", "error", "-y",
                "-i", str(sub_wavs[0]),
                "-i", str(sub_wavs[1]),
                "-filter_complex",
                "[0:a]apad=pad_dur=0.52[a0];[a0][1:a]concat=n=2:v=0:a=1[out]",
                "-map", "[out]", "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le",
                str(out_wav)
            ])
            for sw in sub_wavs:
                sw.unlink(missing_ok=True)
        print(f"  -> Assembled {fname}: {dur(out_wav):.2f}s | F0={estimate_f0_hz(out_wav):.1f}Hz", flush=True)
        final_parts.append(out_wav)

    for idx, wav_path in enumerate(final_parts, start=1):
        transcribe_part(idx, wav_path)

    full_vo_local = VO_DIR / "VO_Full_TC002_L3_KB1_LU2.wav"
    full_vo_art = ART_DIR / "VO_Full_Sadaltager_TC002_L3_KB1_LU2.wav"
    subprocess.check_call([
        FFMPEG, "-nostdin", "-v", "error", "-y",
        "-i", str(final_parts[0]),
        "-i", str(final_parts[1]),
        "-i", str(final_parts[2]),
        "-filter_complex",
        "[0:a]aresample=48000,apad=pad_dur=0.65[a0];"
        "[1:a]aresample=48000,apad=pad_dur=0.65[a1];"
        "[2:a]aresample=48000[a2];"
        "[a0][a1][a2]concat=n=3:v=0:a=1,highpass=f=75,loudnorm=I=-16.0:TP=-1.5:LRA=11[out]",
        "-map", "[out]", "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le",
        str(full_vo_local),
    ])
    shutil.copy2(str(full_vo_local), str(full_vo_art))
    for f in final_parts + [full_vo_local]:
        shutil.copy2(str(f), str(EXT_VO_DIR / f.name))

    print(f"\nALL 3 SADALTAGER VO PARTS + WHISPER TRANSCRIPTS READY! Total preview: {dur(full_vo_local):.2f}s", flush=True)


if __name__ == "__main__":
    main()
