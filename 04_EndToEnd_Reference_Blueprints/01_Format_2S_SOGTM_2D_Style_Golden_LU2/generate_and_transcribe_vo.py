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

FFMPEG = "/opt/homebrew/bin/ffmpeg"
FFPROBE = "/opt/homebrew/bin/ffprobe"
WHISPER = "/opt/homebrew/bin/whisper-cli"
WHISPER_MODEL = "/Users/macbookpro/.nurropro/cache/whisper/ggml-large-v3-turbo.bin"

MODEL = "gemini-3.1-flash-tts-preview"
VOICE = "Sadaltager"

STYLE_HEADER = (
    "Read aloud in Indonesian with a knowledgeable, authoritative, warm corporate presenter tone "
    "(Sadaltager - Knowledgeable - Middle pitch) at a steady, brisk, clear tempo of 155 to 175 words per minute (WPM). "
    "Maintain crisp Indonesian articulation (pronounce 'UKM' clearly as 'u-ka-em', 'VRIO' clearly as 'vi-ar-ai-o', 'SWOT' as 'swot', 'NusaNet' as 'nu-sa-net', and 'template' naturally) "
    "and natural brief pauses between sentences:\n\n"
)

LU2_PARTS = [
    (
        "VO 1.wav",
        """Pendaki yang sudah membaca ramalan cuaca dan peta jalur masih harus memeriksa ranselnya: cukupkah bekal, dan kuatkah sepatunya? Di video ini, kita menoleh ke dalam untuk menilai daya saing sebuah fungsi, lalu menoleh ke depan untuk membaca tren, dalam enam langkah yang kamu kerjakan secara mandiri.

Kita lanjutkan kasus NusaNet, perusahaan internet fiktif. Atasan meminta penilaian daya saing Layanan Pelanggan dan tiga tren prioritas. Datamu, sebagai angka ilustrasi: 80 agen berpengalaman, riwayat pelanggan terpusat, pusat bantuan 24 jam, penyelesaian pada kontak pertama 62 persen, dan hanya 18 persen agen yang mampu melayani percakapan daring.

Langkah pertama, daftarkan sumber daya dan kapabilitas. Sumber daya adalah hal yang dimiliki fungsi, seperti karyawan, peralatan, dan kas. Kapabilitas adalah hal yang mampu dilakukan fungsi, seperti melayani pelanggan. Daftarkan sekitar lima butir, lengkap dengan angka dan sumber datanya.""",
    ),
    (
        "VO 2.wav",
        """Langkah kedua, uji dengan VRIO, yaitu empat pertanyaan: apakah bernilai, jarang dimiliki pesaing, sulit ditiru, dan apakah organisasi siap menangkap nilainya. Bila keempatnya ya, itu dapat menjadi dasar keunggulan. Pada kasus ini, agen berpengalaman lulus. Riwayat pelanggan dan pusat bantuan 24 jam hanya setara pesaing. Penyelesaian pada kontak pertama bernilai, langka, dan sulit ditiru, tetapi sistem pencatatan belum mendukung, sehingga yang perlu dirancang adalah perbaikan organisasi, bukan perekrutan.

Langkah ketiga, cek rantai nilai. Mulailah dari aktivitas tempat pelanggan menilai lebih baik atau lebih buruk daripada pesaing, lalu lihat aktivitas pendukungnya dan hubungan antaraktivitas. Pada kasus ini, penyelesaian pada kontak pertama rendah bukan karena agen kurang mampu, melainkan karena tiket yang diteruskan ke Operasi menunggu rata-rata tiga hari. Telusuri satu kasus nyata dari awal sampai akhir untuk melihat hambatan seperti ini.

Langkah keempat, rangkum dengan SWOT: kekuatan dan kelemahan dari dalam, serta peluang dan ancaman dari luar. Isilah dari hasil analisis, bukan kesan. Kekuatannya 80 agen berpengalaman. Kelemahannya hanya 18 persen agen menguasai percakapan daring. Peluangnya UKM makin terbiasa memakai aplikasi pesan, dan ancamannya layanan mandiri pesaing. Kelemahan berupa kesenjangan kapabilitas belum tentu kesalahan.""",
    ),
    (
        "VO 3.wav",
        """Langkah kelima, kenali sinyal dan kelompokkan menjadi tren. Sinyal adalah satu kejadian yang diamati, sedangkan tren adalah pola dari beberapa sinyal yang searah. Tahapannya: tetapkan ruang lingkup, pindai secara luas, saring dan maknai, lalu prioritaskan. Tiga sinyal digital menjadi satu tren pergeseran saluran, dan kenaikan pertanyaan tagihan menjadi tren sensitivitas biaya. Tren global tidak boleh disalin; timbang dulu relevansinya bagi fungsimu.

Langkah keenam, prioritaskan tren dengan matriks dampak dan kemungkinan. Dampak dan kemungkinan tinggi: rancang kebutuhan sekarang, seperti pergeseran ke saluran digital. Dampak tinggi tetapi kemungkinan rendah: siapkan rencana cadangan dan pantau. Dampak rendah tetapi kemungkinan tinggi: tangani sebagai pekerjaan rutin. Keduanya rendah: catat dan tinjau berkala. Tulis alasan penempatan, dan tinjau setiap kuartal.

Periksa juga masalah umum sebelum menyerahkan hasil. Bila semua sumber daya lulus VRIO, bandingkan dengan pesaing nyata. Bila SWOT berisi pernyataan umum, rujuk tiap butir ke temuan sebelumnya. Bila sinyal terlalu sedikit, cari sumber lain atau catat sebagai sinyal lemah. Bila tren global tidak cocok, ubah menjadi pertanyaan bagi fungsi atau singkirkan. Bila semua tren berdampak tinggi, urutkan dan batasi tiga prioritas.

Rangkum semuanya dalam template satu lembar: uji VRIO untuk lima sumber daya, hambatan rantai nilai, SWOT ringkas satu sampai dua butir per kuadran, maksimal tiga tren prioritas beserta alasannya, dan kelemahan serta ancaman yang paling menekan untuk dibawa ke rancangan, misalnya keterampilan percakapan daring dan alur tiket.

Daya saing dinilai dari analisis, bukan kesan, dan tren diprioritaskan menurut dampak dan kemungkinan. Kelemahan serta ancaman yang paling menekan menjadi bahan untuk menemukan kesenjangan. Sampai jumpa di video selanjutnya.""",
    ),
]

LU3_PARTS = [
    (
        "VO 1.wav",
        """Dokter yang menerima hasil laboratorium belum selesai bekerja; ia masih harus menerjemahkannya menjadi rencana perawatan. Begitu pula kamu: peta lingkungan, penilaian daya saing, dan tren prioritas sudah ada, tetapi belum menjadi kebutuhan yang dapat dikerjakan. Di video ini, kita akan mengubahnya menjadi rancangan satu halaman dalam enam langkah.

Kita tiba di akhir kasus NusaNet, perusahaan internet fiktif. Temuanmu, sebagai angka ilustrasi: pesaing menawarkan layanan mandiri, hanya 18 persen agen menguasai percakapan daring, penyelesaian pada kontak pertama 62 persen, dan tiket antarfungsi menunggu rata-rata tiga hari. Atasan menunggu rancangan satu halaman tanpa mendampingimu, sehingga kejelasan logikanya menjadi tanggung jawabmu.

Langkah pertama, temukan kesenjangan, yaitu selisih antara kondisi yang dibutuhkan, berdasarkan lingkungan industri dan tren, dan kondisi saat ini, berdasarkan daya saing internal. Tulis sebagai selisih yang dapat diperiksa, misalnya hanya 18 persen agen menguasai percakapan daring, bukan keluhan seperti pelatihan belum memadai. Untuk setiap kesenjangan, pilih salah satu: menghindari, memperbaiki, atau mengisinya bersama mitra luar.""",
    ),
    (
        "VO 2.wav",
        """Langkah kedua, rumuskan kebutuhan dengan lima unsur, yaitu pihak, kebutuhan, tujuan, waktu, dan ukuran keberhasilan. Misalnya, pada sisi karyawan: Layanan Pelanggan membutuhkan 50 persen agen terlatih saluran percakapan sebelum kuartal ketiga. Pada sisi operasional: alur eskalasi tiket dengan batas satu hari kerja agar penantian turun dari tiga hari menjadi satu. Pada sisi organisasi: prosedur keluhan yang selaras dengan batas waktu aturan baru. Bila pernyataan tidak dapat diukur, kembalilah ke kesenjangan.

Langkah ketiga, tetapkan tujuan dan ukuran: tujuan objektif, indikator, target, batas waktu, dan sumber data. Pilih indikator yang datanya benar-benar tersedia, dan cukup dua sampai tiga per kebutuhan: satu indikator hasil, seperti waktu tunggu, dan satu indikator proses, seperti persentase agen terlatih.

Langkah keempat, timbang sumber daya dan kelayakan dari lima aspek: orang, anggaran, teknologi, waktu, dan pihak lain. Pelatih internal hanya dua orang, sehingga pelatihan dipecah menjadi dua gelombang. Anggaran di luar wewenangmu, jadi dicatat sebagai hal yang diminta dari atasan.""",
    ),
    (
        "VO 3.wav",
        """Langkah kelima, prioritaskan dan uji. Nilai tiap kebutuhan dari dampak, urgensi, dan kelayakan; pada kasus ini, alur eskalasi tiket menjadi prioritas pertama. Lalu uji: petakan pemangku kepentingan, uji asumsi utama dengan data kedua, dengarkan keberatan, perbaiki, dan catat hasilnya. Operasi keberatan dengan batas satu hari, sehingga diubah menjadi satu hari untuk tiket prioritas dan dua hari untuk tiket biasa. Waspadai bias konfirmasi dengan meminta seseorang menjadi penantang rancanganmu.

Langkah keenam, rangkum dalam satu halaman: latar wawasan, kebutuhan prioritas, tujuan dan ukuran, sumber daya, risiko, pemangku kepentingan, dan keputusan yang diminta. Kamu memutuskan sendiri rumusan kebutuhan, urutan prioritas, pilihan data dan sumber, serta perubahan setelah pengujian. Kamu berkonsultasi dengan atasan untuk anggaran, pertentangan antarfungsi yang belum selesai, dan implikasi hukum atau reputasi. Pada kasus ini, kebutuhan prioritas maksimal tiga dan berurutan, risikonya kapasitas Operasi yang terbatas, dan keputusan yang diminta adalah persetujuan anggaran serta jadwal dua gelombang pelatihan. Saat mengajukannya, bawa rekomendasi, bukan hanya pertanyaan.

Sebelum menyerahkan, periksa masalah umum. Bila kebutuhan terdengar seperti daftar keinginan, hubungkan tiap kebutuhan ke satu temuan analisis. Bila target tidak masuk akal, mulai dari kondisi saat ini dan kemampuan sumber daya. Bila semua kebutuhan berprioritas satu, pakai tiga kriteria dan batasi prioritas utama maksimal tiga. Bila pimpinan fungsi menolak, dengarkan keberatan dan ubah bagian yang lemah. Bila rancangan lebih dari satu halaman, pindahkan analisis ke lampiran. Terakhir, bacalah rancanganmu dari belakang, mulai dari keputusan yang diminta.

Rancangan yang baik dapat ditelusuri dari temuan analisis hingga keputusan yang diminta. Dengan menyusunnya secara mandiri dan menghormati batas wewenang, kamu menunjukkan kemandirian sekaligus menjaga kepercayaan. Sampai jumpa di video lainnya.""",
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
    return None


def synthesize_fallback_damayanti(raw_text: str, out_wav: Path):
    # Clean pauses and pronounceable acronyms for Damayanti
    clean_txt = raw_text.replace("VRIO", "V R I O").replace("UKM", "U K M")
    tmp_aiff = out_wav.with_suffix(".aiff")
    subprocess.run(
        ["/usr/bin/say", "-v", "Damayanti", "-r", "168", "-o", str(tmp_aiff), clean_txt],
        check=True,
    )
    subprocess.run(
        [
            FFMPEG,
            "-y",
            "-i",
            str(tmp_aiff),
            "-af",
            "aresample=24000,highpass=f=80,equalizer=f=240:width_type=q:width=1.2:g=2.2,equalizer=f=3400:width_type=q:width=1.4:g=1.8,apad=pad_dur=0.25,loudnorm=I=-16.0:TP=-1.5:LRA=11",
            "-ar",
            "24000",
            "-ac",
            "1",
            "-c:a",
            "pcm_s16le",
            str(out_wav),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    try:
        tmp_aiff.unlink()
    except Exception:
        pass


def synthesize_vo_wav(raw_text: str, out_wav: Path, api_key: str):
    if api_key:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
        prompt_text = STYLE_HEADER + raw_text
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
                with urllib.request.urlopen(req, timeout=90) as r:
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
                print(f"  [Gemini TTS {VOICE}] Generated {out_wav.name}", flush=True)
                return "gemini"
            except urllib.error.HTTPError as e:
                err_txt = e.read().decode("utf-8", errors="replace")[:200]
                print(f"  [Gemini TTS HTTP {e.code}] {err_txt} -> falling back to Damayanti broadcast voice", flush=True)
                if e.code == 429:
                    break
                time.sleep(3)
            except Exception as e:
                print(f"  [Gemini TTS Error] {e} -> falling back to Damayanti", flush=True)
                break

    synthesize_fallback_damayanti(raw_text, out_wav)
    print(f"  [Fallback say -v Damayanti -r 168 + EQ] Generated {out_wav.name}", flush=True)
    return "damayanti"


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


def process_unit(work_dir: Path, ext_vo_dir: Path, parts, full_name: str):
    vo_dir = work_dir / "vo"
    tr_dir = work_dir / "transcripts"
    vo_dir.mkdir(parents=True, exist_ok=True)
    tr_dir.mkdir(parents=True, exist_ok=True)
    ext_vo_dir.mkdir(parents=True, exist_ok=True)

    api_key = get_api_key()
    generated_files = []
    for idx, (fname, text) in enumerate(parts, start=1):
        out_wav = vo_dir / fname
        if not out_wav.exists() or out_wav.stat().st_size < 10000:
            mode = synthesize_vo_wav(text, out_wav, api_key)
            if mode == "damayanti":
                api_key = None  # Keep consistent voice across all 3 parts of the video!
            else:
                time.sleep(2.5)
        d = dur(out_wav)
        generated_files.append(out_wav)
        print(f"  {work_dir.name}/{fname}: {d:.2f}s", flush=True)

        # Transcribe with whisper-cli
        wav16 = tr_dir / f"VO_{idx}_16k.wav"
        subprocess.run(
            [FFMPEG, "-y", "-i", str(out_wav), "-ar", "16000", "-ac", "1", str(wav16)],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )
        out_base = tr_dir / f"VO_{idx}"
        subprocess.run(
            [
                WHISPER, "-m", WHISPER_MODEL, "-f", str(wav16),
                "-l", "id", "-ml", "1", "-sow", "-oj", "-of", str(out_base), "-np"
            ],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
        )
        j = json.loads((tr_dir / f"VO_{idx}.json").read_text(encoding="utf-8"))
        words = []
        for seg in j.get("transcription", []):
            tk = seg.get("text", "").strip()
            if tk and not (tk.startswith("[") and tk.endswith("]")):
                words.append({
                    "w": tk,
                    "s": round(seg["offsets"]["from"] / 1000.0, 3),
                    "e": round(seg["offsets"]["to"] / 1000.0, 3),
                })
        valleys = find_silence_valleys(out_wav)
        summary = {
            "file": out_wav.name,
            "duration": round(d, 3),
            "word_count": len(words),
            "text": " ".join(w["w"] for w in words),
            "words": words,
            "valleys": valleys,
        }
        (tr_dir / f"VO_{idx}_parsed.json").write_text(
            json.dumps(summary, indent=2, ensure_ascii=False), encoding="utf-8"
        )
        print(f"  Transcribed {work_dir.name} VO_{idx}: {len(words)} words, {len(valleys)} silence valleys", flush=True)

    preview_full = vo_dir / full_name
    subprocess.run(
        [
            FFMPEG,
            "-y",
            "-i", str(generated_files[0]),
            "-i", str(generated_files[1]),
            "-i", str(generated_files[2]),
            "-filter_complex",
            "[0:a]aresample=48000,apad=pad_dur=0.45[a0];"
            "[1:a]aresample=48000,apad=pad_dur=0.45[a1];"
            "[2:a]aresample=48000[a2];"
            "[a0][a1][a2]concat=n=3:v=0:a=1[out]",
            "-map", "[out]",
            "-c:a", "pcm_s16le",
            str(preview_full),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    for f in generated_files + [preview_full]:
        shutil.copy2(str(f), str(ext_vo_dir / f.name))


if __name__ == "__main__":
    print("Waiting 6 seconds before calling TTS API to avoid collision...", flush=True)
    time.sleep(6.0)
    process_unit(
        Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC002_L3_KB1_LU2"),
        Path("/Users/macbookpro/Downloads/TC-002/Level 3/KB 1/LU 2/Voice Over"),
        LU2_PARTS,
        "VO_Full_TC002_L3_KB1_LU2.wav",
    )
    process_unit(
        Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM/TC002_L3_KB1_LU3"),
        Path("/Users/macbookpro/Downloads/TC-002/Level 3/KB 1/LU 3/Voice Over"),
        LU3_PARTS,
        "VO_Full_TC002_L3_KB1_LU3.wav",
    )
    print("ALL VO GENERATION & WHISPER TRANSCRIPTION COMPLETE!", flush=True)
