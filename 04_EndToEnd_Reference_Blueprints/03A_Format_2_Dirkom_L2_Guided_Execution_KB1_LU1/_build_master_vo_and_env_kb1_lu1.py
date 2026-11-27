#!/usr/bin/env python3
"""Build 10-Block / 21-Sub-Scene Manifest, Unbroken 48kHz Master VO Stem,
and 60Hz Lip-Sync Envelope for TC002_L2/KB1_LU1 (Merumuskan Kebutuhan Spesifik Suatu Fungsi)
in the exact TC-002 Level 3 (TC002_L3_KB3_LU3) Golden Standard format:
  - Female Gemini TTS Voice: Leda (Protagonist Lip-Sync: Nadia)
  - 3.50s Intro Visual Pad on B01 & 3.50s Outro Visual Pad on B10
  - 2.80s Narrative Breathing Pause before "Sampai jumpa di video selanjutnya." on B10 (for Medium Shot Tukang Bakso -> Track-Out)
  - Exact 1:1 word-level local timestamps (lt_s, lt_e) for animation & [CC] studio captions
"""
import json
import math
import shutil
import subprocess
import wave
from pathlib import Path
import numpy as np

DIR = Path(__file__).resolve().parent
VO_DIR = DIR / "vo"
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


def find_quietest_cut(stereo_arr: np.ndarray, approx_sec: float, radius_sec: float = 0.25) -> tuple[float, float]:
    n = len(stereo_arr)
    win = int(SR * 0.014)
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


def main():
    src_vo_json = VO_DIR / "VO_KB1V1_master.json"
    src_vo_wav = VO_DIR / "vo_master_KB1V1.wav"
    if not src_vo_json.exists() or not src_vo_wav.exists():
        raise RuntimeError(f"Missing {src_vo_json} or {src_vo_wav}")

    meta_in = json.loads(src_vo_json.read_text(encoding="utf-8"))
    words_in = meta_in["words"]
    full_pcm = load_wav_48k_stereo(src_vo_wav)
    full_dur = round(len(full_pcm) / SR, 3)

    # Locate exact silence-valley cut points between the 10 narrative blocks in full_pcm
    c_b1_b2, db1  = find_quietest_cut(full_pcm, 24.05, 0.35)
    c_b2_b3, db2  = find_quietest_cut(full_pcm, 44.90, 0.35)
    c_b3_b4, db3  = find_quietest_cut(full_pcm, 64.03, 0.35)
    c_b4_b5, db4  = find_quietest_cut(full_pcm, 74.74, 0.35)
    c_b5_b6, db5  = find_quietest_cut(full_pcm, 92.85, 0.35)
    c_b6_b7, db6  = find_quietest_cut(full_pcm, 105.49, 0.35)
    c_b7_b8, db7  = find_quietest_cut(full_pcm, 130.26, 0.35)
    c_b8_b9, db8  = find_quietest_cut(full_pcm, 146.12, 0.35)
    c_b9_b10, db9 = find_quietest_cut(full_pcm, 162.48, 0.35)
    c_b10_mid, db10 = find_quietest_cut(full_pcm, 175.43, 0.30)
    c_b10_end = 177.45

    print("Snapped block boundaries & valley RMS:")
    print(f"  B01|B02={c_b1_b2}s ({db1}dB), B02|B03={c_b2_b3}s ({db2}dB), B03|B04={c_b3_b4}s ({db3}dB), B04|B05={c_b4_b5}s ({db4}dB)")
    print(f"  B05|B06={c_b5_b6}s ({db5}dB), B06|B07={c_b6_b7}s ({db6}dB), B07|B08={c_b7_b8}s ({db7}dB), B08|B09={c_b8_b9}s ({db8}dB)")
    print(f"  B09|B10={c_b9_b10}s ({db9}dB), B10_mid={c_b10_mid}s ({db10}dB)")

    BLOCK_SPECS = [
        {
            "idx": 1, "code": "B01", "voSlice": [3.500, c_b1_b2],
            "prePadSec": 3.50, "postPadSec": 0.55,
            "envName": "B01 · Cold Open Studio Layanan: Antrean Keluhan Kabur vs 4 Langkah Rumusan Spesifik (1a–1c)",
            "label": "Antrean keluhan butuh dukungan · Kebutuhan masih kabur · 4 langkah rumusan spesifik",
            "sub_splits": [
                ("1a", "MS",  3.500, 7.120,  "Intro Visual & Keluhan: Antrean keluhan tidak pernah habis, kami butuh dukungan."),
                ("1b", "MWS", 7.120, 15.900, "Kalimat seperti ini sering kita dengar, namun fungsi lain belum bisa menindaklanjuti karena masih kabur."),
                ("1c", "WS",  15.900, c_b1_b2, "Di video ini kita belajar 4 langkah mengubah keluhan umum menjadi pernyataan kebutuhan spesifik."),
            ],
        },
        {
            "idx": 2, "code": "B02", "voSlice": [c_b1_b2, c_b2_b3],
            "prePadSec": 0.55, "postPadSec": 0.55,
            "envName": "B02 · Analogi Teknisi Servis AC & Meja Arsitek 90° Lima Pertanyaan Kunci (2a–2b)",
            "label": "Analogi tukang servis AC (sejak kapan, bunyi, ruangan) · 5 pertanyaan: siapa, apa, untuk apa, kapan, ukurannya",
            "sub_splits": [
                ("2a", "MWS", c_b1_b2, 35.200, "Mengapa harus spesifik? Tukang servis AC bertanya sejak kapan, bunyinya, dan di ruangan mana."),
                ("2b", "TOP", 35.200, c_b2_b3, "Cukup menjawab 5 pertanyaan: siapa, apa, untuk apa, kapan, dan bagaimana mengukurnya."),
            ],
        },
        {
            "idx": 3, "code": "B03", "voSlice": [c_b2_b3, c_b3_b4],
            "prePadSec": 0.55, "postPadSec": 0.55,
            "envName": "B03 · Langkah 1: Gali Lewat Percakapan, Rangkum Konfirmasi, & Libatkan Anggota Tim (3a–3b)",
            "label": "Langkah 1 gali percakapan & konfirmasi · Libatkan anggota tim yang tahu rincian lapangan",
            "sub_splits": [
                ("3a", "MS",  c_b2_b3, 58.720, "Langkah 1: gali lewat percakapan, dengarkan dulu, tanyakan 4 hal, rangkum dan minta konfirmasi."),
                ("3b", "MWS", 58.720, c_b3_b4, "Libatkan juga anggota tim, sebab mereka sering tahu rincian yang tidak terlihat dari atas."),
            ],
        },
        {
            "idx": 4, "code": "B04", "voSlice": [c_b3_b4, c_b4_b5],
            "prePadSec": 0.55, "postPadSec": 0.55,
            "envName": "B04 · Kasus Pusat Bantuan NusaNet: Gedung Eksterior -> Lobby & Monitor Gangguan +30% / 1->3 Hari (4a–4b)",
            "label": "Kasus Pusat Bantuan NusaNet · Laporan gangguan naik 30% & penyelesaian memanjang 1->3 hari",
            "sub_splits": [
                ("4a", "WS",  c_b3_b4, 66.850, "Establishing Gedung & Ruang Pusat Bantuan perusahaan internet fiktif NusaNet."),
                ("4b", "MWS", 66.850, c_b4_b5, "Laporan gangguan naik 30 persen dan waktu penyelesaian memanjang dari 1 hari menjadi 3 hari."),
            ],
        },
        {
            "idx": 5, "code": "B05", "voSlice": [c_b4_b5, c_b5_b6],
            "prePadSec": 0.55, "postPadSec": 0.55,
            "envName": "B05 · Langkah 2: Pilah Gejala, Isu, dan Kebutuhan + Tangga Pertanyaan Mengapa Berulang (5a–5b)",
            "label": "Langkah 2 pilah gejala, isu, kebutuhan · Pertanyaan mengapa berulang hingga hambatan tertindaklanjuti",
            "sub_splits": [
                ("5a", "MWS", c_b4_b5, 87.980, "Langkah 2: pilah gejala (yang terlihat), isu (hambatan penyebab), dan kebutuhan (pengatasi isu)."),
                ("5b", "CU",  87.980, c_b5_b6, "Ajukan pertanyaan mengapa berulang sampai menemukan hambatan yang dapat ditindaklanjuti."),
            ],
        },
        {
            "idx": 6, "code": "B06", "voSlice": [c_b5_b6, c_b6_b7],
            "prePadSec": 0.55, "postPadSec": 0.55,
            "envName": "B06 · Temuan Lapangan: Salin Data Manual di Antara 2 Sistem vs Libatkan Teknologi Informasi (6a–6b)",
            "label": "Petugas menyalin manual di antara 2 sistem belum terhubung · Menambah petugas vs libatkan TI",
            "sub_splits": [
                ("6a", "MS",  c_b5_b6, 99.390, "Tiket lambat karena petugas menyalin data secara manual di antara dua sistem yang belum terhubung."),
                ("6b", "MWS", 99.390, c_b6_b7, "Menambah petugas hanya meredakan sementara; fungsi yang perlu dilibatkan adalah Teknologi Informasi."),
            ],
        },
        {
            "idx": 7, "code": "B07", "voSlice": [c_b6_b7, c_b7_b8],
            "prePadSec": 0.55, "postPadSec": 0.55,
            "envName": "B07 · Langkah 3: Meja Arsitek 90° Kerangka Baku, Target >=80% Tanpa Salin Manual, & Lup Kata Netral (7a–7b)",
            "label": "Langkah 3 kerangka baku & target >=80% tanpa salin manual · Kata netral & uji kejelasan fungsi lain",
            "sub_splits": [
                ("7a", "TOP", c_b6_b7, 120.940, "Langkah 3: tulis pernyataan kebutuhan dengan kerangka baku + ukuran keberhasilan >=80% tanpa salin manual."),
                ("7b", "CU",  120.940, c_b7_b8, "Gunakan kata netral tanpa menyalahkan; bila fungsi lain masih bertanya maksudnya apa, belum cukup spesifik."),
            ],
        },
        {
            "idx": 8, "code": "B08", "voSlice": [c_b7_b8, c_b8_b9],
            "prePadSec": 0.55, "postPadSec": 0.55,
            "envName": "B08 · Langkah 4: Periksa dengan Daftar Periksa (Checklist 4 Butir) Sebelum Dibawa ke Fungsi Lain (8a)",
            "label": "Langkah 4 periksa dengan checklist 4 butir (pihak/kebutuhan, tujuan/waktu, berbasis isu, fungsi terdampak)",
            "sub_splits": [
                ("8a", "MWS", c_b7_b8, c_b8_b9, "Langkah 4: periksa dengan checklist 4 butir dan minta tinjauan atasan sebelum dibawa ke fungsi lain."),
            ],
        },
        {
            "idx": 9, "code": "B09", "voSlice": [c_b8_b9, c_b9_b10],
            "prePadSec": 0.55, "postPadSec": 0.55,
            "envName": "B09 · Saran Atasan (Konfirmasi Tenggat ke TI) & Koridor 2 Ruang Pembagian Peran Level 2 (9a–9b)",
            "label": "Konfirmasi batas waktu ke TI lebih dulu · Pembagian peran: kamu menggali/memilah/merumuskan vs atasan meninjau",
            "sub_splits": [
                ("9a", "MS",  c_b8_b9, 155.480, "Atasan menyarankan batas waktu dikonfirmasi dulu ke TI agar tidak menjanjikan tenggat sepihak."),
                ("9b", "MWS", 155.480, c_b9_b10, "Pembagian peran jelas: kamu menggali, memilah, dan merumuskan; atasan meninjau dan memberi pandangan."),
            ],
        },
        {
            "idx": 10, "code": "B10", "voSlice": [c_b9_b10, c_b10_end],
            "prePadSec": 0.55, "postPadSec": 3.50,
            "midPauseAtVoSec": c_b10_mid, "midPauseDurSec": 2.95,
            "envName": "B10 · Sintesis 4 Layer Membangun Rumah Kebutuhan Utuh & Penutup Area Perumahan Jadi (10a–10b)",
            "label": "4 langkah: menggali, memilah, menulis, meminta tinjauan -> bahan titik temu fungsi lain · Sampai Jumpa!",
            "sub_splits": [
                ("10a", "MWS", c_b9_b10, c_b10_mid, "Empat langkah mengubah keluhan menjadi kebutuhan jelas & bahan mencari titik temu dengan fungsi lain."),
                ("10b", "MS",  c_b10_mid, c_b10_end, "Jeda narasi Medium Shot Tukang Bakso -> Track-Out & Rack Focus ke Tim berjalan sambil melambaikan tangan -> Sampai jumpa di video selanjutnya."),
            ],
        },
    ]

    cur_vstart = 0.0
    manifest = []
    global_words_out = []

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
            w for w in words_in
            if w["end"] > s0 + 0.01 and w["start"] < s1 - 0.01
        ]

        sub_scenes = []
        for k, (sid, shot, sub0, sub1, cue) in enumerate(sp["sub_splits"]):
            extra_sub0 = mid_dur if (mid_at is not None and sub0 >= mid_at - 0.01) else 0.0
            lt_start = 0.0 if k == 0 else round(sp["prePadSec"] + (sub0 - s0) + extra_sub0, 3)
            lt_end = real_dur if k == len(sp["sub_splits"]) - 1 else round(sp["prePadSec"] + (sub1 - s0), 3)

            sw = []
            for w in p_words:
                mid = 0.5 * (w["start"] + w["end"])
                if sub0 - 0.02 <= mid <= sub1 + 0.02:
                    extra_shift = mid_dur if (mid_at is not None and mid >= mid_at - 0.01) else 0.0
                    lts = round(sp["prePadSec"] + (w["start"] - s0) + extra_shift, 3)
                    lte = round(sp["prePadSec"] + (w["end"] - s0) + extra_shift, 3)
                    g_s = round(cur_vstart + lts, 3)
                    g_e = round(cur_vstart + lte, 3)
                    w_obj = {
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
                        "vo_s": w["start"],
                        "vo_e": w["end"],
                    }
                    sw.append(w_obj)
                    global_words_out.append({
                        "word": w["w"],
                        "w": w["w"],
                        "start": g_s,
                        "end": g_e,
                        "t0": g_s,
                        "t1": g_e,
                        "block": sp["code"],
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
            "type": "2D Animation SOGTM Style (Merumuskan Kebutuhan Spesifik Suatu Fungsi)",
            "voPart": "VO_MASTER",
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

    manifest_path = DIR / "timeline_tc002_l2_kb1_lu1_manifest.json"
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
        s0, s1 = blk["voSlice"]
        mid_at = blk.get("midPauseAtVoSec")
        mid_dur = float(blk.get("midPauseDurSec", 0.0))
        if mid_at is not None and mid_dur > 0:
            copy_vo_segment(full_pcm, s0, mid_at, blk["vStart"] + blk["prePadSec"])
            copy_vo_segment(full_pcm, mid_at, s1, blk["vStart"] + blk["prePadSec"] + (mid_at - s0) + mid_dur)
        else:
            copy_vo_segment(full_pcm, s0, s1, blk["vStart"] + blk["prePadSec"])

    tmp_raw = DIR / "_tmp_vo_raw_kb1_lu1.wav"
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
    shutil.copy2(master_vo, DIR / "vo_master_kb1_lu1.wav")
    shutil.copy2(master_vo, DIR / "vo_master_kb1lu1.wav")

    # Update VO_KB1_LU1.json for Studio :4173 native [CC] captions
    vo_studio_meta = {
        "voice": "Gemini_Leda_Female_Profesional_Analitis_Edukatif_Berwibawa",
        "duration": total_dur,
        "frames": total_frames,
        "fps": FPS,
        "sampleRate": SR,
        "introPad": 3.50,
        "outroPad": 3.50,
        "words": global_words_out,
    }
    (DIR / "VO_KB1_LU1.json").write_text(json.dumps(vo_studio_meta, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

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
    (DIR / "_vo_env_60hz_kb1_lu1.json").write_text(json.dumps(env_json, indent=2) + "\n", encoding="utf-8")
    print(f"Generated {master_vo.name}, VO_KB1_LU1.json & _vo_env_60hz_kb1_lu1.json ({len(env_str)} steps @ 60Hz)")


if __name__ == "__main__":
    main()
