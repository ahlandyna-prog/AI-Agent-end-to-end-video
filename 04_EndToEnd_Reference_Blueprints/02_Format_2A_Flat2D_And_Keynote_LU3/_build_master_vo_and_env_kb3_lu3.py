#!/usr/bin/env python3
"""Build 12-Block / 26-Sub-Scene Manifest, Unbroken 48kHz Master VO Stem,
and 60Hz Lip-Sync Envelope for TC002_L3_KB3_LU3 (Merancang Kebutuhan Perbaikan yang Terukur)
using the newly generated consistent baritone Sadaltager VO 1.wav, VO 2.wav, VO 3.wav:
  - Automatic quietest-point snapping inside inter-sentence pauses (0% hot-cuts!)
  - 3.50s Intro Visual Pad on B01 & 3.50s Outro Visual Pad on B12
  - Exact 1:1 word-level local timestamps (lt_s, lt_e) for animation & [CC] studio captions
"""
import json
import math
import subprocess
import wave
from pathlib import Path
import numpy as np

DIR = Path(__file__).resolve().parent
VO_DIR = DIR / "vo"
TR_DIR = DIR / "transcripts"
FFMPEG = "/opt/homebrew/bin/ffmpeg"
SR = 48000
FPS = 30
SLOT_STRIDE = 45.0


def load_wav_48k_stereo(wav_path: Path) -> np.ndarray:
    raw = subprocess.check_output(
        [FFMPEG, "-v", "error", "-i", str(wav_path), "-f", "s16le", "-ac", "2", "-ar", str(SR), "-"],
        stderr=subprocess.DEVNULL,
    )
    arr = np.frombuffer(raw, dtype=np.int16).reshape(-1, 2).astype(np.float32) / 32768.0
    return arr


def find_quietest_cut(stereo_arr: np.ndarray, approx_sec: float, radius_sec: float = 0.22) -> tuple[float, float]:
    n = len(stereo_arr)
    win = int(SR * 0.012)
    hop = int(SR * 0.003)
    i_min = max(0, int((approx_sec - radius_sec) * SR))
    i_max = min(n - win, int((approx_sec + radius_sec) * SR))
    if i_max <= i_min:
        return approx_sec, -90.0
    best_i = int(approx_sec * SR)
    best_rms = 1e9
    for i in range(i_min, i_max, hop):
        mono = 0.5 * (stereo_arr[i : i + win, 0] + stereo_arr[i : i + win, 1])
        rms = float(np.sqrt(np.mean(mono * mono)) + 1e-12)
        if rms < best_rms:
            best_rms = rms
            best_i = i + win // 2
    return round(best_i / SR, 3), round(20.0 * math.log10(best_rms), 1)


def load_words(idx: int):
    j = json.loads((TR_DIR / f"VO_{idx}_parsed.json").read_text(encoding="utf-8"))
    words = []
    for w in j["words"]:
        words.append({
            "w": w["w"].strip(),
            "s": round(float(w["s"]), 3),
            "e": round(float(w["e"]), 3),
        })
    fixes = {
        "Nusanet,": "NusaNet,",
        "Nusanet": "NusaNet",
        "aktifasi": "aktivasi",
        "Aktifasi": "Aktivasi",
        "wawenang.": "wewenang.",
        "wawenang,": "wewenang,",
        "wawenang": "wewenang",
        "wawonang.": "wewenang.",
        "wawonang,": "wewenang,",
        "wawonang": "wewenang",
        "dibalik": "di balik",
        "respanden": "responden",
        "pelaksanaan.": "pelaksana.",
        "pelaksanaan": "pelaksana",
    }
    for w in words:
        if w["w"] in fixes:
            w["w"] = fixes[w["w"]]
    return words


def main():
    vo_pcm = {
        "VO_1": load_wav_48k_stereo(VO_DIR / "VO 1.wav"),
        "VO_2": load_wav_48k_stereo(VO_DIR / "VO 2.wav"),
        "VO_3": load_wav_48k_stereo(VO_DIR / "VO 3.wav"),
    }
    vo_words = {
        "VO_1": load_words(1),
        "VO_2": load_words(2),
        "VO_3": load_words(3),
    }

    dur1 = round(len(vo_pcm["VO_1"]) / SR, 3)
    dur2 = round(len(vo_pcm["VO_2"]) / SR, 3)
    dur3 = round(len(vo_pcm["VO_3"]) / SR, 3)

    c1_b1, db1_1 = find_quietest_cut(vo_pcm["VO_1"], 13.240, 0.25)
    c1_b2, db1_2 = find_quietest_cut(vo_pcm["VO_1"], 28.160, 0.16)

    c2_b4, db2_1 = find_quietest_cut(vo_pcm["VO_2"], 14.370, 0.24)
    c2_b5, db2_2 = find_quietest_cut(vo_pcm["VO_2"], 40.970, 0.28)

    c3_b7, db3_1 = find_quietest_cut(vo_pcm["VO_3"], 15.430, 0.18)
    c3_b8, db3_2 = find_quietest_cut(vo_pcm["VO_3"], 28.885, 0.14)
    c3_b9, db3_3 = find_quietest_cut(vo_pcm["VO_3"], 49.450, 0.16)
    c3_b10, db3_4 = find_quietest_cut(vo_pcm["VO_3"], 71.110, 0.20)
    c3_b11, db3_5 = find_quietest_cut(vo_pcm["VO_3"], 93.570, 0.20)
    c3_b12_split, db3_6 = find_quietest_cut(vo_pcm["VO_3"], 101.420, 0.16)

    print("Snapped block boundaries & valley RMS:")
    print(f"  VO_1: {c1_b1}s ({db1_1}dB), {c1_b2}s ({db1_2}dB), end={dur1}s")
    print(f"  VO_2: {c2_b4}s ({db2_1}dB), {c2_b5}s ({db2_2}dB), end={dur2}s")
    print(f"  VO_3: {c3_b7}s ({db3_1}dB), {c3_b8}s ({db3_2}dB), {c3_b9}s ({db3_3}dB), {c3_b10}s ({db3_4}dB), {c3_b11}s ({db3_5}dB), b12_split={c3_b12_split}s ({db3_6}dB), end={dur3}s")

    BLOCK_SPECS = [
        {
            "idx": 1, "code": "B01", "voPart": "VO_1", "voSlice": [0.000, c1_b1],
            "prePadSec": 3.50, "postPadSec": 0.65,
            "envName": "B01 · Cold Open Studio Arsitek: Gambar Rumah vs Denah, Ukuran, Anggaran & 6 Pilar (1a–1c)",
            "label": "Gambar rumah butuh denah, ukuran & anggaran · 6 langkah kebutuhan terukur 1 halaman",
            "sub_splits": [
                ("1a", "OTS", 0.000, 0.100, "Intro Visual: Arsitek mengamati lukisan rumah indah vs lahan kosong"),
                ("1b", "MS", 0.100, 5.640, "Gambar rumah yang indah belum dapat dibangun sebelum ada denah, ukuran, dan anggaran."),
                ("1c", "WS", 5.640, c1_b1, "Di video ini, kita membahas enam langkah mengubah peluang menjadi kebutuhan yang terukur dalam satu halaman."),
            ],
        },
        {
            "idx": 2, "code": "B02", "voPart": "VO_1", "voSlice": [c1_b1, c1_b2],
            "prePadSec": 0.55, "postPadSec": 0.65,
            "envName": "B02 · Kasus NusaNet: Prioritas Teratas & Penyelarasan Penjualan, Operasi, Keuangan (2a–2b)",
            "label": "#1 Alur Aktivasi & #2 Pelatihan Petugas · Dibahas bersama Penjualan, Operasi & Keuangan",
            "sub_splits": [
                ("2a", "MWS", c1_b1, 22.220, "Kasus NusaNet: Perbaikan alur aktivasi dan pelatihan petugas menempati urutan teratas."),
                ("2b", "MS", 22.220, c1_b2, "Rancanganmu akan dibahas bersama Penjualan, Operasi, dan Keuangan sebelum anggaran diajukan."),
            ],
        },
        {
            "idx": 3, "code": "B03", "voPart": "VO_1", "voSlice": [c1_b2, dur1],
            "prePadSec": 0.55, "postPadSec": 0.65,
            "envName": "B03 · Langkah 1: Pernyataan Kebutuhan 5 Unsur & Hindari Solusi Terselubung (3a–3c)",
            "label": "5 unsur kebutuhan · Aktivasi 6->3 hari dalam 2 kuartal · Hasil bukan pembelian alat",
            "sub_splits": [
                ("3a", "TOP", c1_b2, 39.620, "Langkah pertama: tulis pernyataan kebutuhan dengan 5 unsur (pihak, kebutuhan, tujuan, waktu, indikator/target)."),
                ("3b", "CU", 39.620, 44.560, "Misalnya, waktu aktivasi enam hari kerja menjadi tiga dalam dua kuartal."),
                ("3c", "MS", 44.560, dur1, "Hindari solusi terselubung: tulis hasil yang dibutuhkan, bukan alat."),
            ],
        },
        {
            "idx": 4, "code": "B04", "voPart": "VO_2", "voSlice": [0.000, c2_b4],
            "prePadSec": 0.55, "postPadSec": 0.65,
            "envName": "B04 · Langkah 2: Tetapkan Target Bersama 4 Tahap & Catat Alasan (4a–4b)",
            "label": "Usulan garis dasar -> Pelaksana -> Lintas fungsi -> Atasan · Catat alasan tiap target",
            "sub_splits": [
                ("4a", "MWS", 0.000, 11.770, "Langkah kedua, tetapkan target bersama: usulan, pelaksana, fungsi lain, lalu tinjau bersama atasan."),
                ("4b", "CU", 11.770, c2_b4, "Catat pula alasan di balik tiap target."),
            ],
        },
        {
            "idx": 5, "code": "B05", "voPart": "VO_2", "voSlice": [c2_b4, c2_b5],
            "prePadSec": 0.55, "postPadSec": 0.65,
            "envName": "B05 · Langkah 3: Timbang 5 Hal, Bukti 39% AI Global, & Biaya Tersembunyi (5a–5c)",
            "label": "Timbang 5 hal · Survei global 39% dampak AI · Catat biaya tersembunyi waktu pimpinan",
            "sub_splits": [
                ("5a", "MS", c2_b4, 29.505, "Langkah ketiga, timbang 5 hal & tulis manfaat dengan angka teruji tanpa melampaui bukti."),
                ("5b", "CU", 29.505, 37.050, "Sebagai gambaran, hanya 39% responden survei global melihat dampak AI pada laba operasional."),
                ("5c", "MS", 37.050, c2_b5, "Catat juga biaya tersembunyi, seperti waktu pimpinan petugas."),
            ],
        },
        {
            "idx": 6, "code": "B06", "voPart": "VO_2", "voSlice": [c2_b5, dur2],
            "prePadSec": 0.55, "postPadSec": 0.65,
            "envName": "B06 · Langkah 4: Rencana Uji Coba 2 Kota (Ambang <= 4 Hari) & Peta Pemangku Kepentingan (6a–6b)",
            "label": "Uji coba 2 kota 6 minggu (ambang <= 4 hari sebelum mulai) · Peta pengaruh & minat 4 pihak",
            "sub_splits": [
                ("6a", "MWS", c2_b5, 62.100, "Langkah keempat: uji coba 2 kota 6 minggu vs 6 minggu sebelumnya, ambang <= 4 hari kerja ditulis di awal."),
                ("6b", "ISO", 62.100, dur2, "Libatkan pihak terkait menurut pengaruh & minat: atasan, Pengadaan/Operasi, petugas lapangan, Keuangan."),
            ],
        },
        {
            "idx": 7, "code": "B07", "voPart": "VO_3", "voSlice": [0.000, c3_b7],
            "prePadSec": 0.55, "postPadSec": 0.65,
            "envName": "B07 · Langkah 5a: Denah Satu Halaman dengan Delapan Bagian (7a)",
            "label": "Ringkasan 1 halaman 8 bagian: Tren, Kesenjangan, Kebutuhan, Target, Uji Coba, Risiko, Wewenang, Persetujuan",
            "sub_splits": [
                ("7a", "TOP", 0.000, c3_b7, "Langkah kelima, rangkum dalam satu halaman dengan delapan bagian terstruktur."),
            ],
        },
        {
            "idx": 8, "code": "B08", "voPart": "VO_3", "voSlice": [c3_b7, c3_b8],
            "prePadSec": 0.55, "postPadSec": 0.65,
            "envName": "B08 · Langkah 5b: Pemisahan Wewenang NusaNet & Buka dengan Keputusan yang Diminta (8a–8b)",
            "label": "Putuskan sendiri urutan & jadwal · Persetujuan anggaran AI & jam latih · Buka dengan keputusan",
            "sub_splits": [
                ("8a", "MWS", c3_b7, 25.210, "Urutan pelatihan & jadwal uji coba diputuskan sendiri; anggaran asisten virtual & jam pelatihan perlu persetujuan."),
                ("8b", "CU", 25.210, c3_b8, "Tulis dalam kalimat lengkap, dan buka dengan keputusan yang diminta."),
            ],
        },
        {
            "idx": 9, "code": "B09", "voPart": "VO_3", "voSlice": [c3_b8, c3_b9],
            "prePadSec": 0.55, "postPadSec": 0.65,
            "envName": "B09 · Langkah 6: Irama Tinjauan Berkala (Mingguan, Kuartalan, Tahunan) & Pemicu 3 Periode (9a–9b)",
            "label": "Mingguan baca arah · Kuartalan perbarui target · Tahunan lanjut/ubah/henti · Pemicu turun 3 periode",
            "sub_splits": [
                ("9a", "MWS", c3_b8, 43.710, "Langkah keenam, tinjau berkala: mingguan/2-mingguan, kuartalan, dan tahunan (lanjutkan, ubah, atau hentikan)."),
                ("9b", "CU", 43.710, c3_b9, "Tetapkan pemicu perubahan di luar jadwal, seperti indikator menurun tiga periode berturut-turut."),
            ],
        },
        {
            "idx": 10, "code": "B10", "voPart": "VO_3", "voSlice": [c3_b9, c3_b10],
            "prePadSec": 0.55, "postPadSec": 0.65,
            "envName": "B10 · Kebiasaan Kunci: Kunci Syarat Sebelum Uji Coba, 3 Lakukan, & 3 Hindari (10a–10c)",
            "label": "Syarat lanjut sebelum mulai · 3 Lakukan vs 3 Hindari",
            "sub_splits": [
                ("10a", "CU", c3_b9, 54.420, "Kebiasaan paling sering terlewat: menetapkan syarat lanjut sebelum uji coba dimulai."),
                ("10b", "MWS", 54.420, 63.420, "Lakukan: tulis kebutuhan sebagai hasil, target bersama pelaksana, pisahkan keputusan sendiri vs konsultasi."),
                ("10c", "MWS", 63.420, c3_b10, "Hindari: target sepihak, manfaat melampaui bukti, dan menggeser standar setelah melihat hasil."),
            ],
        },
        {
            "idx": 11, "code": "B11", "voPart": "VO_3", "voSlice": [c3_b10, c3_b11],
            "prePadSec": 0.55, "postPadSec": 0.65,
            "envName": "B11 · Enam Kendala Umum Merancang Kebutuhan & Solusi Praktis (11a · 1/6–6/6)",
            "label": "6 kendala umum -> tulis hasil, libatkan pelaksana, selaraskan, angka teruji, area beragam, lampiran",
            "sub_splits": [
                ("11a", "WS", c3_b10, c3_b11, "Enam kendala umum merancang kebutuhan beserta solusi praktisnya hingga memindahkan rincian ke lampiran."),
            ],
        },
        {
            "idx": 12, "code": "B12", "voPart": "VO_3", "voSlice": [c3_b11, dur3],
            "prePadSec": 0.55, "postPadSec": 3.50,
            "midPauseAtVoSec": c3_b12_split, "midPauseDurSec": 3.10,
            "envName": "B12 · Sintesis 6 Layer Membangun 1 Rumah Utuh & Penutup Area Perumahan Jadi (12a–12b)",
            "label": "Hasil -> Sepakati -> Timbang jujur -> Uji -> 1 Halaman -> Tinjau berkala · Sampai Jumpa!",
            "sub_splits": [
                ("12a", "MWS", c3_b11, c3_b12_split, "Tulis kebutuhan sebagai hasil, sepakati target, timbang dengan jujur, uji, rangkum satu halaman, tinjau berkala."),
                ("12b", "MS", c3_b12_split, dur3, "Jeda narasi Medium Shot Tukang Bakso -> Track-Out & Rack Focus ke Tim berjalan pelan sambil melambaikan tangan -> Sampai jumpa di video lainnya."),
            ],
        },
    ]

    cur_vstart = 0.0
    manifest = []

    for sp in BLOCK_SPECS:
        s0, s1 = sp["voSlice"]
        mid_at = sp.get("midPauseAtVoSec")
        mid_dur = float(sp.get("midPauseDurSec", 0.0))
        vo_span = round((s1 - s0) + mid_dur, 4)
        raw_dur = sp["prePadSec"] + vo_span + sp["postPadSec"]
        frames = int(round(raw_dur * FPS))
        real_dur = round(frames / FPS, 3)
        vend = round(cur_vstart + real_dur, 3)

        p_words = [
            w for w in vo_words[sp["voPart"]]
            if w["e"] > s0 + 0.01 and w["s"] < s1 - 0.01
        ]

        sub_scenes = []
        for k, (sid, shot, sub0, sub1, cue) in enumerate(sp["sub_splits"]):
            lt_start = 0.0 if k == 0 else round(sp["prePadSec"] + (sub0 - s0), 3)
            lt_end = real_dur if k == len(sp["sub_splits"]) - 1 else round(sp["prePadSec"] + (sub1 - s0), 3)

            sw = []
            for w in p_words:
                mid = 0.5 * (w["s"] + w["e"])
                if sub0 - 0.02 <= mid <= sub1 + 0.02:
                    extra_shift = mid_dur if (mid_at is not None and mid >= mid_at - 0.01) else 0.0
                    lts = round(sp["prePadSec"] + (w["s"] - s0) + extra_shift, 3)
                    lte = round(sp["prePadSec"] + (w["e"] - s0) + extra_shift, 3)
                    sw.append({
                        "word": w["w"],
                        "w": w["w"],
                        "ltStart": lts,
                        "ltEnd": lte,
                        "lt_s": lts,
                        "lt_e": lte,
                        "start": lts,
                        "end": lte,
                        "t0": lts,
                        "t1": lte,
                        "vo_s": w["s"],
                        "vo_e": w["e"],
                    })

            sub_scenes.append({
                "id": sid,
                "shot": shot,
                "cue": cue,
                "tStart": lt_start,
                "tEnd": lt_end,
                "dur": round(lt_end - lt_start, 3),
                "voFirstLt": sw[0]["lt_s"] if sw else lt_start,
                "voLastLt": sw[-1]["lt_e"] if sw else lt_end,
                "spoken": " ".join(x["w"] for x in sw),
                "words": sw,
                "vStart": round(cur_vstart + lt_start, 3),
                "vEnd": round(cur_vstart + lt_end, 3),
            })

        all_blk_words = [w for sc in sub_scenes for w in sc["words"]]
        blk_entry = {
            "idx": sp["idx"],
            "code": sp["code"],
            "slotIdx": sp["idx"] - 1,
            "slotStride": SLOT_STRIDE,
            "engine": "sogtm_2d_animation_v8",
            "type": "2D Animation SOGTM Style (Merancang Kebutuhan Perbaikan yang Terukur)",
            "voPart": sp["voPart"],
            "voSlice": sp["voSlice"],
            "prePadSec": sp["prePadSec"],
            "postPadSec": sp["postPadSec"],
            "voStartLocal": sp["prePadSec"],
            "voEndLocal": round(sp["prePadSec"] + vo_span, 3),
            "vStart": round(cur_vstart, 3),
            "vEnd": vend,
            "dur": real_dur,
            "frames": frames,
            "envName": sp["envName"],
            "label": sp["label"],
            "vo": " ".join(w["w"] for w in all_blk_words),
            "words": all_blk_words,
            "sub_scenes": sub_scenes,
        }
        if mid_at is not None and mid_dur > 0:
            blk_entry["midPauseAtVoSec"] = mid_at
            blk_entry["midPauseDurSec"] = mid_dur
        manifest.append(blk_entry)
        cur_vstart = vend

    manifest_path = DIR / "timeline_tc002_kb3_lu3_manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    total_frames = sum(b["frames"] for b in manifest)
    total_dur = round(total_frames / FPS, 3)
    print(f"Wrote {manifest_path.name}: {len(manifest)} blocks, {sum(len(b['sub_scenes']) for b in manifest)} sub-scenes, {total_dur:.3f}s ({total_frames} frames)")

    total_samples = int(math.ceil(total_dur * SR))
    out = np.zeros((total_samples, 2), dtype=np.float32)
    fade_n = int(0.018 * SR)

    def copy_vo_segment(src: np.ndarray, a_sec: float, b_sec: float, dst_start_sec: float):
        i0 = max(0, int(round(a_sec * SR)))
        i1 = min(len(src), int(round(b_sec * SR)))
        seg = src[i0:i1].copy()
        if len(seg) > 2 * fade_n:
            ramp = (0.5 - 0.5 * np.cos(np.linspace(0, math.pi, fade_n, dtype=np.float32)))[:, None]
            seg[:fade_n] *= ramp
            seg[-fade_n:] *= ramp[::-1]
        dst0 = int(round(dst_start_sec * SR))
        n_copy = min(len(seg), total_samples - dst0)
        if n_copy > 0:
            out[dst0 : dst0 + n_copy] += seg[:n_copy]

    for blk in manifest:
        src = vo_pcm[blk["voPart"]]
        s0, s1 = blk["voSlice"]
        mid_at = blk.get("midPauseAtVoSec")
        mid_dur = float(blk.get("midPauseDurSec", 0.0))
        if mid_at is not None and mid_dur > 0:
            copy_vo_segment(src, s0, mid_at, blk["vStart"] + blk["prePadSec"])
            copy_vo_segment(src, mid_at, s1, blk["vStart"] + blk["prePadSec"] + (mid_at - s0) + mid_dur)
        else:
            copy_vo_segment(src, s0, s1, blk["vStart"] + blk["prePadSec"])

    tmp_raw = DIR / "_tmp_vo_raw_kb3_lu3.wav"
    master_vo = DIR / "vo_master_unbroken.wav"
    pcm16 = np.clip(np.round(out * 32767.0), -32767, 32767).astype(np.int16)
    with wave.open(str(tmp_raw), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm16.tobytes())

    subprocess.run(
        [
            FFMPEG, "-y", "-v", "error", "-i", str(tmp_raw),
            "-af", f"highpass=f=75,loudnorm=I=-14.0:TP=-1.5:LRA=11,apad=whole_dur={total_dur:.3f}",
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(master_vo),
        ],
        check=True,
    )
    tmp_raw.unlink(missing_ok=True)

    norm_arr = load_wav_48k_stereo(master_vo)
    env_hz = 60
    n_steps = int(math.ceil(total_dur * env_hz))
    win_s = SR // env_hz
    lut = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    rms_arr = np.zeros(n_steps, dtype=np.float32)
    for s in range(n_steps):
        a = s * win_s
        b = min(len(norm_arr), a + win_s)
        if b > a:
            mono = 0.5 * (norm_arr[a:b, 0] + norm_arr[a:b, 1])
            rms_arr[s] = float(np.sqrt(np.mean(mono * mono)))
    ref = max(0.08, float(np.max(rms_arr)) * 0.82)
    env_str = "".join(
        lut[max(0, min(61, int(round((min(1.0, r / ref) ** 0.78) * 61))))]
        for r in rms_arr
    )
    env_json = {
        "durSec": total_dur,
        "hz": env_hz,
        "slotStride": SLOT_STRIDE,
        "slotVStart": [b["vStart"] for b in manifest],
        "slotPrePad": [b["prePadSec"] for b in manifest],
        "slotVoDur": [b["dur"] for b in manifest],
        "envStr": env_str,
    }
    (DIR / "_vo_env_60hz_kb3_lu3.json").write_text(json.dumps(env_json, indent=2) + "\n", encoding="utf-8")
    print(f"Generated {master_vo.name} & _vo_env_60hz_kb3_lu3.json ({len(env_str)} steps @ 60Hz)")


if __name__ == "__main__":
    main()
