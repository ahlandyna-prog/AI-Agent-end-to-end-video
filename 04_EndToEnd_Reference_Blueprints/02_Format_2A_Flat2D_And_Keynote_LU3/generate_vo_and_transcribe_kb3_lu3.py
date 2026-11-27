#!/usr/bin/env python3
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

WORK_DIR = Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC002_L3_KB3_LU3")
VO_DIR = WORK_DIR / "vo"
TR_DIR = WORK_DIR / "transcripts"
VO_DIR.mkdir(parents=True, exist_ok=True)
TR_DIR.mkdir(parents=True, exist_ok=True)

EXT_VO_DIR = Path("/Users/macbookpro/Downloads/TC-002/Level 3/KB 3/LU 3/Voice Over")
EXT_VO_DIR.mkdir(parents=True, exist_ok=True)

FFMPEG = "/opt/homebrew/bin/ffmpeg"
FFPROBE = "/opt/homebrew/bin/ffprobe"
WHISPER = "/opt/homebrew/bin/whisper-cli"
WHISPER_MODEL = "/Users/macbookpro/.nurropro/cache/whisper/ggml-large-v3-turbo.bin"

MODEL = "gemini-3.1-flash-tts-preview"
VOICE = "Sadaltager"

STYLE_HEADER = (
    "Read aloud in Indonesian with a knowledgeable, authoritative, warm corporate presenter tone "
    "(Sadaltager - Knowledgeable - Middle pitch) at a steady, brisk, clear tempo of 160 to 175 words per minute (WPM). "
    "Maintain crisp Indonesian articulation (pronounce 'NusaNet' clearly as 'nu-sa-net', 'AI' clearly as 'e-ai') "
    "and natural brief pauses between sentences:\n\n"
)

PARTS = [
    (
        "VO 1.wav",
        STYLE_HEADER
        + """[thoughtful] Gambar rumah yang indah belum dapat dibangun sebelum ada denah, ukuran, dan anggaran. [short pause] Di video ini, kita membahas enam langkah mengubah peluang menjadi kebutuhan yang terukur dan dirangkum dalam satu halaman. [long pause]

Kita lanjutkan kasus NusaNet, sebuah perusahaan layanan internet fiktif. [short pause] Perbaikan alur aktivasi dan pelatihan petugas menempati urutan teratas. [short pause] Rancanganmu akan dibahas bersama Penjualan, Operasi, dan Keuangan sebelum anggaran diajukan. [long pause]

Langkah pertama, tulis pernyataan kebutuhan dengan lima unsur, yaitu pihak, kebutuhan, tujuan, waktu, serta indikator, garis dasar, dan target. [short pause] Misalnya, waktu aktivasi enam hari kerja menjadi tiga dalam dua kuartal. [short pause] Hindari solusi terselubung: tulis hasil yang dibutuhkan, bukan alat.""",
        """Gambar rumah yang indah belum dapat dibangun sebelum ada denah, ukuran, dan anggaran. [[slnc 320]] Di video ini, kita membahas enam langkah mengubah peluang menjadi kebutuhan yang terukur dan dirangkum dalam satu halaman. [[slnc 480]] Kita lanjutkan kasus NusaNet, sebuah perusahaan layanan internet fiktif. [[slnc 300]] Perbaikan alur aktivasi dan pelatihan petugas menempati urutan teratas. [[slnc 320]] Rancanganmu akan dibahas bersama Penjualan, Operasi, dan Keuangan sebelum anggaran diajukan. [[slnc 480]] Langkah pertama, tulis pernyataan kebutuhan dengan lima unsur, yaitu pihak, kebutuhan, tujuan, waktu, serta indikator, garis dasar, dan target. [[slnc 320]] Misalnya, waktu aktivasi enam hari kerja menjadi tiga dalam dua kuartal. [[slnc 320]] Hindari solusi terselubung: tulis hasil yang dibutuhkan, bukan alat.""",
        118,
    ),
    (
        "VO 2.wav",
        STYLE_HEADER
        + """[thoughtful] Langkah kedua, tetapkan target bersama. [short pause] Siapkan usulan dari garis dasar dan tren, bahas dengan pelaksana, selaraskan dengan fungsi lain, lalu tinjau bersama atasan. [short pause] Catat pula alasan di balik tiap target. [long pause]

Langkah ketiga, timbang lima hal, yaitu manfaat, biaya dan sumber daya, risiko, dampak jangka panjang dan etika, serta batas wewenang. [short pause] Tulis manfaat dengan angka yang dapat diuji dan jangan melampaui bukti. [short pause] Sebagai gambaran, hanya 39 persen responden survei global yang melihat dampak AI pada laba operasional. [short pause] Catat juga biaya tersembunyi, seperti waktu pimpinan petugas. [long pause]

Langkah keempat, rencanakan uji coba dengan cakupan, pembanding, ukuran, dan syarat lanjut. [short pause] Pada kasus ini: dua kota selama enam minggu, dibanding enam minggu sebelumnya, diukur dengan waktu aktivasi dan kepuasan, serta diperluas bila aktivasi paling lama empat hari kerja. [short pause] Tulis ambangnya sebelum uji coba dimulai. [short pause] Libatkan pihak terkait menurut pengaruh dan minatnya: atasan sejak awal, Pengadaan dan Operasi secara berkala, petugas lapangan didengar masukannya, dan Keuangan cukup diberi ringkasan.""",
        """Langkah kedua, tetapkan target bersama. [[slnc 280]] Siapkan usulan dari garis dasar dan tren, bahas dengan pelaksana, selaraskan dengan fungsi lain, lalu tinjau bersama atasan. [[slnc 300]] Catat pula alasan di balik tiap target. [[slnc 480]] Langkah ketiga, timbang lima hal, yaitu manfaat, biaya dan sumber daya, risiko, dampak jangka panjang dan etika, serta batas wewenang. [[slnc 320]] Tulis manfaat dengan angka yang dapat diuji dan jangan melampaui bukti. [[slnc 300]] Sebagai gambaran, hanya tiga puluh sembilan persen responden survei global yang melihat dampak AI pada laba operasional. [[slnc 300]] Catat juga biaya tersembunyi, seperti waktu pimpinan petugas. [[slnc 480]] Langkah keempat, rencanakan uji coba dengan cakupan, pembanding, ukuran, dan syarat lanjut. [[slnc 300]] Pada kasus ini: dua kota selama enam minggu, dibanding enam minggu sebelumnya, diukur dengan waktu aktivasi dan kepuasan, serta diperluas bila aktivasi paling lama empat hari kerja. [[slnc 300]] Tulis ambangnya sebelum uji coba dimulai. [[slnc 320]] Libatkan pihak terkait menurut pengaruh dan minatnya: atasan sejak awal, Pengadaan dan Operasi secara berkala, petugas lapangan didengar masukannya, dan Keuangan cukup diberi ringkasan.""",
        178,
    ),
    (
        "VO 3.wav",
        STYLE_HEADER
        + """Langkah kelima, rangkum dalam satu halaman dengan delapan bagian: [short pause] tren dan alasan, kesenjangan, kebutuhan, indikator dan target, uji coba, risiko dan pihak terlibat, keputusan sendiri, serta yang perlu persetujuan atasan. [short pause] Pada kasus ini, urutan pelatihan dan jadwal uji coba kamu putuskan sendiri, sedangkan anggaran asisten virtual dan tambahan jam pelatihan perlu persetujuan. [short pause] Tulis dalam kalimat lengkap, dan buka dengan keputusan yang diminta. [long pause]

Langkah keenam, tinjau berkala. [short pause] Mingguan atau dua mingguan, baca arah indikator. [short pause] Kuartalan, perbarui tren, garis dasar, dan target. [short pause] Tahunan, tinjau seluruh rancangan: lanjutkan, ubah, atau hentikan. [short pause] Tetapkan pemicu perubahan di luar jadwal, seperti indikator menurun tiga periode berturut-turut. [long pause]

Kebiasaan yang paling sering terlewat ialah menetapkan syarat lanjut sebelum uji coba dimulai. [short pause] Lakukan hal berikut: tulis kebutuhan sebagai hasil, tetapkan target bersama pelaksana, dan pisahkan keputusan sendiri dari yang dikonsultasikan. [short pause] Hindari: menetapkan target sepihak, menjanjikan manfaat melampaui bukti, dan menyesuaikan standar setelah melihat hasil. [long pause]

Enam kendala umum. [short pause] Kebutuhan terdengar seperti pembelian alat: tulis sebagai hasil. [short pause] Target ditolak: libatkan pelaksana. [short pause] Target bertentangan antarfungsi: adakan penyelarasan. [short pause] Manfaat dianggap berlebihan: pakai angka teruji. [short pause] Uji coba gagal saat diperluas: pilih area beragam. [short pause] Rancangan melebihi satu halaman: pindahkan rincian ke lampiran. [long pause]

[thoughtful] Tulis kebutuhan sebagai hasil, sepakati target, timbang dengan jujur, uji, rangkum dalam satu halaman, lalu tinjau berkala. [short pause] Sampai jumpa di video lainnya.""",
        """Langkah kelima, rangkum dalam satu halaman dengan delapan bagian: tren dan alasan, kesenjangan, kebutuhan, indikator dan target, uji coba, risiko dan pihak terlibat, keputusan sendiri, serta yang perlu persetujuan atasan. [[slnc 320]] Pada kasus ini, urutan pelatihan dan jadwal uji coba kamu putuskan sendiri, sedangkan anggaran asisten virtual dan tambahan jam pelatihan perlu persetujuan. [[slnc 300]] Tulis dalam kalimat lengkap, dan buka dengan keputusan yang diminta. [[slnc 460]] Langkah keenam, tinjau berkala. [[slnc 260]] Mingguan atau dua mingguan, baca arah indikator. [[slnc 260]] Kuartalan, perbarui tren, garis dasar, dan target. [[slnc 260]] Tahunan, tinjau seluruh rancangan: lanjutkan, ubah, atau hentikan. [[slnc 280]] Tetapkan pemicu perubahan di luar jadwal, seperti indikator menurun tiga periode berturut-turut. [[slnc 460]] Kebiasaan yang paling sering terlewat ialah menetapkan syarat lanjut sebelum uji coba dimulai. [[slnc 280]] Lakukan hal berikut: tulis kebutuhan sebagai hasil, tetapkan target bersama pelaksana, dan pisahkan keputusan sendiri dari yang dikonsultasikan. [[slnc 280]] Hindari: menetapkan target sepihak, menjanjikan manfaat melampaui bukti, dan menyesuaikan standar setelah melihat hasil. [[slnc 460]] Enam kendala umum. [[slnc 250]] Kebutuhan terdengar seperti pembelian alat: tulis sebagai hasil. [[slnc 250]] Target ditolak: libatkan pelaksana. [[slnc 250]] Target bertentangan antarfungsi: adakan penyelarasan. [[slnc 250]] Manfaat dianggap berlebihan: pakai angka teruji. [[slnc 250]] Uji coba gagal saat diperluas: pilih area beragam. [[slnc 250]] Rancangan melebihi satu halaman: pindahkan rincian ke lampiran. [[slnc 460]] Tulis kebutuhan sebagai hasil, sepakati target, timbang dengan jujur, uji, rangkum dalam satu halaman, lalu tinjau berkala. [[slnc 320]] Sampai jumpa di video lainnya.""",
        238,
    ),
]


def get_api_key():
    for var in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        if os.environ.get(var):
            return os.environ[var].strip()
    db_path = Path("/Users/macbookpro/Documents/Hermes/video-production/tools/9router-audit/sandbox-data/db/data.sqlite")
    if db_path.exists():
        conn = sqlite3.connect(str(db_path))
        row = conn.execute("SELECT data FROM providerConnections WHERE provider='gemini'").fetchone()
        if row:
            return json.loads(row[0])["apiKey"]
    return ""


def synthesize_fallback_say(plain_text: str, out_wav: Path):
    raw_aiff = out_wav.with_suffix(".aiff")
    subprocess.run(
        ["/usr/bin/say", "-v", "Damayanti", "-r", "168", "-o", str(raw_aiff), plain_text],
        check=True,
    )
    subprocess.run(
        [
            FFMPEG, "-y", "-i", str(raw_aiff),
            "-af", "highpass=f=80,equalizer=f=240:width_type=q:width=1.2:g=2.0,equalizer=f=3600:width_type=q:width=1.4:g=1.8,acompressor=threshold=-18dB:ratio=2.2:attack=12:release=140,loudnorm=I=-16.0:TP=-1.5:LRA=9",
            "-ar", "24000", "-ac", "1", "-c:a", "pcm_s16le",
            str(out_wav),
        ],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    try:
        raw_aiff.unlink()
    except Exception:
        pass


def synthesize_gemini_or_fallback(prompt_text: str, fallback_text: str, out_wav: Path, api_key: str):
    if not api_key:
        print(f"  [Fallback] No API key, using macOS Damayanti broadcast TTS for {out_wav.name}", flush=True)
        synthesize_fallback_say(fallback_text, out_wav)
        return
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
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
    for attempt in range(1, 3):
        try:
            req = urllib.request.Request(
                url,
                data=json.dumps(body).encode("utf-8"),
                headers={"Content-Type": "application/json", "x-goog-api-key": api_key},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=180) as r:
                res = json.loads(r.read().decode("utf-8"))
            part = res["candidates"][0]["content"]["parts"][0]["inlineData"]
            pcm = base64.b64decode(part["data"])
            mime = part.get("mimeType", "audio/l16; rate=24000; channels=1")
            m_rate = re.search(r"rate=(\d+)", mime)
            rate = int(m_rate.group(1)) if m_rate else 24000
            with wave.open(str(out_wav), "wb") as w:
                w.setnchannels(1)
                w.setsampwidth(2)
                w.setframerate(rate)
                w.writeframes(pcm)
            return
        except urllib.error.HTTPError as e:
            err_txt = e.read().decode("utf-8", errors="replace")[:220]
            print(f"  [Attempt {attempt}/2] HTTP {e.code}: {err_txt}", flush=True)
            if e.code == 429 and attempt == 2:
                print(f"  -> Switching to broadcast fallback `say -v Damayanti -r 168` for {out_wav.name}...", flush=True)
                synthesize_fallback_say(fallback_text, out_wav)
                return
            time.sleep(5 * attempt)
        except Exception as e:
            print(f"  [Attempt {attempt}/2] Error: {e}", flush=True)
            if attempt == 2:
                print(f"  -> Switching to broadcast fallback `say -v Damayanti -r 168` for {out_wav.name}...", flush=True)
                synthesize_fallback_say(fallback_text, out_wav)
                return
            time.sleep(4 * attempt)


def dur(path: Path) -> float:
    out = subprocess.check_output(
        [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        text=True,
    ).strip()
    return float(out)


def find_silence_valleys(wav_path: Path, win_ms=25, thresh_db=-46.0, min_dur_ms=70):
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
            "min_db": round(min_db, 1),
        })
    return valleys


def main():
    api_key = get_api_key()
    generated_files = []
    for fname, prompt_text, fallback_text, word_count in PARTS:
        out_wav = VO_DIR / fname
        if not out_wav.exists() or out_wav.stat().st_size < 10000:
            print(f"Generating {fname} ({word_count} words)...", flush=True)
            synthesize_gemini_or_fallback(prompt_text, fallback_text, out_wav, api_key)
        d = dur(out_wav)
        print(f"  -> {fname}: {d:.2f}s", flush=True)
        generated_files.append(out_wav)

    for idx in (1, 2, 3):
        wav_in = VO_DIR / f"VO {idx}.wav"
        wav16 = TR_DIR / f"VO_{idx}_16k.wav"
        subprocess.run(
            [FFMPEG, "-y", "-i", str(wav_in), "-ar", "16000", "-ac", "1", str(wav16)],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )
        out_base = TR_DIR / f"VO_{idx}"
        subprocess.run(
            [
                WHISPER, "-m", WHISPER_MODEL, "-f", str(wav16),
                "-l", "id", "-ml", "1", "-sow", "-oj", "-of", str(out_base), "-np"
            ],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )
        j = json.loads((TR_DIR / f"VO_{idx}.json").read_text(encoding="utf-8"))
        words = []
        for seg in j.get("transcription", []):
            tk = seg.get("text", "").strip()
            if tk and not (tk.startswith("[") and tk.endswith("]")):
                words.append({
                    "w": tk,
                    "s": round(seg["offsets"]["from"] / 1000.0, 3),
                    "e": round(seg["offsets"]["to"] / 1000.0, 3),
                })
        valleys = find_silence_valleys(wav_in)
        summary = {
            "file": wav_in.name,
            "duration": round(dur(wav_in), 3),
            "word_count": len(words),
            "text": " ".join(w["w"] for w in words),
            "words": words,
            "valleys": valleys,
        }
        (TR_DIR / f"VO_{idx}_parsed.json").write_text(
            json.dumps(summary, indent=2, ensure_ascii=False), encoding="utf-8"
        )
        print(f"=== Transcribed VO {idx}.wav ({summary['duration']}s, {len(words)} words, {len(valleys)} valleys) ===", flush=True)

    preview_full = VO_DIR / "VO_Full_Sadaltager_TC002_L3_KB3_LU3.wav"
    subprocess.run(
        [
            FFMPEG, "-y",
            "-i", str(generated_files[0]),
            "-i", str(generated_files[1]),
            "-i", str(generated_files[2]),
            "-filter_complex",
            "[0:a]aresample=48000,apad=pad_dur=0.50[a0];"
            "[1:a]aresample=48000,apad=pad_dur=0.50[a1];"
            "[2:a]aresample=48000[a2];"
            "[a0][a1][a2]concat=n=3:v=0:a=1[out]",
            "-map", "[out]", "-c:a", "pcm_s16le", str(preview_full),
        ],
        check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    for f in generated_files + [preview_full]:
        shutil.copy2(str(f), str(EXT_VO_DIR / f.name))
    print(f"Done! Full VO duration: {dur(preview_full):.2f}s", flush=True)


if __name__ == "__main__":
    main()
