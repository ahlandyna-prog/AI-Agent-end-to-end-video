#!/usr/bin/env python3
"""
generate_real_style_gallery_videos.py
Renders all 25 bespoke 10.0-second (300 frames @ 30fps, 2 Babak x 5.0s) playable MP4 preview videos
for every style in Galeri Style Video Learning (/sogtm-orchestrator-learning-video gold standard)
using the 25 distinct ElevenLabs Voice Overs (`ui/style_previews/vo_eleven_25/<style_id>.wav`) and
the 25 distinct narrative segments from "Membaca Tren Kinerja Sebelum Merancang Perbaikan (Kasus NusaNet)"
defined in `nusanet_25_catalog.py`.

Also updates `ui/style_previews/learning/<style_id>.jpg`, copies all 25 MP4s to the Artifact directory,
and builds the featured 10-second sample project `NusaNet_Membaca_Tren_Kinerja_10s` inside
`SOGTM_Studio_Control_Room/projects/NusaNet_Membaca_Tren_Kinerja_10s/`.
"""
from __future__ import annotations

import concurrent.futures
import json
import shutil
import subprocess
import sys
import time
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
WS = HERE.parent
sys.path.insert(0, str(HERE))

import nusanet_25_catalog as nc
import studio_builder as sb
import style_engine as se

ENGINE_OUT_DIR = HERE / "ui" / "style_previews" / "engine"
LEARNING_OUT_DIR = HERE / "ui" / "style_previews" / "learning"
VO_ELEVEN_DIR = HERE / "ui" / "style_previews" / "vo_eleven_25"
ENGINE_OUT_DIR.mkdir(parents=True, exist_ok=True)
LEARNING_OUT_DIR.mkdir(parents=True, exist_ok=True)

ART_DIR = Path("/Users/macbookpro/.gemini/antigravity/brain/c1a6fc02-6543-42e3-9ec4-f4216ff04d92")
FFMPEG = sb.FFMPEG_BIN


def render_one_style_10s_worker(st: dict) -> tuple[str, str, int, str]:
    sid = st["id"]
    spec = nc.NUSANET_25_STYLES.get(sid) or nc.NUSANET_25_STYLES["sogtm_level3"]
    babaks = spec["babak"]
    vo_wav = VO_ELEVEN_DIR / f"{sid}.wav"
    if not vo_wav.is_file():
        raise FileNotFoundError(f"Missing ElevenLabs WAV for {sid}: {vo_wav}")

    out_mp4 = ENGINE_OUT_DIR / f"{sid}.mp4"
    is_vert = (st.get("ratios") or ["16:9"])[0] == "9:16" or sid == "vertical_shorts"
    w, h = (360, 640) if is_vert else (640, 360)
    fps = 30
    pal = st.get("palette") or se.DEFAULT_PALETTES.get(sid)

    bases = [
        se.render_scene(
            sid,
            pal,
            "",
            b["sub"],
            shot_idx=i,
            total_shots=len(babaks),
            width=w,
            height=h,
            stage="after",
        )
        for i, b in enumerate(babaks, start=1)
    ]

    # Save crisp static learning poster (960x540) for Babak 1 so thumbnails match the exact NusaNet narrative
    poster_im = se.render_scene(
        sid,
        pal,
        babaks[0]["label"],
        babaks[0]["sub"],
        shot_idx=1,
        total_shots=len(babaks),
        width=960,
        height=540,
        stage="after",
    )
    poster_im = sb.burn_capcut_subtitle_on_image(poster_im, babaks[0]["sub"], readable_boost=False)
    poster_im.save(LEARNING_OUT_DIR / f"{sid}.jpg", "JPEG", quality=90)

    cmd = [
        FFMPEG, "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-",
        "-i", str(vo_wav),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
        str(out_mp4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    assert proc.stdin is not None
    try:
        prev_last: Image.Image | None = None
        for shot_i, (base_im, b) in enumerate(zip(bases, babaks), start=1):
            dur_s = 5.0
            n_f = int(round(dur_s * fps))
            lbl = b["label"]
            sub_clean = b["sub"].lower().rstrip(".")
            if len(sub_clean) > 46:
                sub_clean = sub_clean[:44].rsplit(" ", 1)[0]
            for fi in range(n_f):
                u = fi / max(1, n_f - 1)
                t_local = fi / fps
                fr = se.apply_frame_fx(sid, base_im, u, t_local, w, h, label=lbl, palette=pal, shot_idx=shot_i)
                if shot_i > 1 and fi < 6 and prev_last is not None:
                    alpha = (fi + 1) / 7.0
                    ease_a = 4 * alpha * alpha * alpha if alpha < 0.5 else 1 - ((-2 * alpha + 2) ** 3) / 2
                    fr = Image.blend(prev_last, fr, ease_a)
                if fi == n_f - 1:
                    prev_last = fr.copy()
                fr = sb.burn_capcut_subtitle_on_image(fr, sub_clean, readable_boost=False)
                proc.stdin.write(fr.tobytes())
    finally:
        proc.stdin.close()
        proc.wait(timeout=90)

    shutil.copy2(out_mp4, ART_DIR / f"Style_Video_{sid}.mp4")
    kb = out_mp4.stat().st_size // 1024 if out_mp4.is_file() else 0
    return sid, spec["voice_name"], kb, spec["example_topic"]


def build_featured_nusanet_10s_session() -> None:
    """Creates the featured 10-second NusaNet sample project in SOGTM_Studio_Control_Room/projects/ using ElevenLabs VO."""
    slug = "NusaNet_Membaca_Tren_Kinerja_10s"
    proj_dir = sb.PROJECTS_DIR / slug
    for sub in ("vo", "snapshots", "transcripts", "storyboard_preview"):
        (proj_dir / sub).mkdir(parents=True, exist_ok=True)

    spec = nc.NUSANET_25_STYLES["sogtm_level3"]
    babaks = spec["babak"]
    master_wav = VO_ELEVEN_DIR / "sogtm_level3.wav"
    shutil.copy2(master_wav, proj_dir / "vo" / "Full_VoiceOver.wav")

    style = sb.get_style_by_id("sogtm_level3")
    pal = list(style["palette"])
    w, h, fps = 1280, 720, 30

    shots = []
    t_cur = 0.0
    for idx, b in enumerate(babaks, start=1):
        code = f"B0{idx}"
        dur_s = 5.0
        v_start = round(t_cur, 2)
        v_end = round(t_cur + dur_s, 2)
        t_cur = v_end
        lbl = b["label"]
        cap_sub = b["sub"]
        bef = se.render_scene("sogtm_level3", pal, lbl, cap_sub, shot_idx=idx, total_shots=len(babaks), width=w, height=h, stage="before")
        aft = se.render_scene("sogtm_level3", pal, lbl, cap_sub, shot_idx=idx, total_shots=len(babaks), width=w, height=h, stage="after")
        bef = sb.burn_capcut_subtitle_on_image(bef, cap_sub.lower().rstrip("."))
        aft = sb.burn_capcut_subtitle_on_image(aft, cap_sub.lower().rstrip("."))
        bef.save(proj_dir / "snapshots" / f"{code}_before.jpg", "JPEG", quality=90)
        aft.save(proj_dir / "snapshots" / f"{code}_after.jpg", "JPEG", quality=90)
        aft.save(proj_dir / "storyboard_preview" / f"{code.lower()}.jpg", "JPEG", quality=90)
        shots.append({
            "idx": idx,
            "code": code,
            "kind": "broll_anim",
            "type": "B-Roll Animasi Metafora (V2)",
            "vStart": v_start,
            "vEnd": v_end,
            "dur": dur_s,
            "envName": f"Babak {idx} · {lbl}",
            "label": lbl,
            "camDesc": "camNull Linear + easeInOutCubic (Zero-Skew scale(U))",
            "vo": b["tts"],
            "visual": f"[Sample 10 Detik ElevenLabs · {spec['voice_name']}] {lbl} — {b['tts']}",
            "before_thumb": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/snapshots/{code}_before.jpg",
            "after_thumb": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/snapshots/{code}_after.jpg",
            "thumb": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/snapshots/{code}_after.jpg",
        })

    out_mp4 = proj_dir / f"Video_Final_{slug}_Master.mp4"
    cmd = [
        FFMPEG, "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-",
        "-i", str(master_wav),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart",
        str(out_mp4),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    assert proc.stdin is not None
    try:
        prev_last = None
        for idx, (sh, b) in enumerate(zip(shots, babaks), start=1):
            base_im = se.render_scene("sogtm_level3", pal, "", b["sub"], shot_idx=idx, total_shots=len(babaks), width=w, height=h, stage="after")
            n_f = int(round(sh["dur"] * fps))
            sub_clean = b["sub"].lower().rstrip(".")
            for fi in range(n_f):
                u = fi / max(1, n_f - 1)
                t_local = fi / fps
                fr = se.apply_frame_fx("sogtm_level3", base_im, u, t_local, w, h, label=sh["label"], palette=pal, shot_idx=idx)
                if idx > 1 and fi < 6 and prev_last is not None:
                    alpha = (fi + 1) / 7.0
                    fr = Image.blend(prev_last, fr, alpha)
                if fi == n_f - 1:
                    prev_last = fr.copy()
                fr = sb.burn_capcut_subtitle_on_image(fr, sub_clean, readable_boost=False)
                proc.stdin.write(fr.tobytes())
    finally:
        proc.stdin.close()
        proc.wait(timeout=90)

    shutil.copy2(out_mp4, ART_DIR / "Sample_10s_NusaNet_Membaca_Tren_Kinerja.mp4")

    state = {
        "slug": slug,
        "session_key": f"studio__{slug}",
        "project": slug,
        "title": "Membaca Tren Kinerja Sebelum Merancang Perbaikan (Kasus NusaNet · Sample 10d ElevenLabs)",
        "style_id": "sogtm_level3",
        "style_name": style["name"],
        "aspect_ratio": "16:9",
        "format": f"Sample 10 Detik · ElevenLabs ({spec['voice_name']}) · -14.0 LUFS · CapCut #057A7C",
        "palette": pal,
        "burn_subtitles": True,
        "readable_boost": False,
        "duration": 10.0,
        "status": "done",
        "progress_pct": 100,
        "current_step": f"Sample 10 Detik Kasus NusaNet siap diputar (ElevenLabs {spec['voice_name']} · 10.0s · -14.0 LUFS).",
        "blocks": shots,
        "video_url": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/Video_Final_{slug}_Master.mp4",
        "storyboard_url": shots[0]["after_thumb"],
        "hero_thumb": shots[0]["after_thumb"],
        "vo_wav_url": f"/api/media/SOGTM_Studio_Control_Room/projects/{slug}/vo/Full_VoiceOver.wav",
        "updated_at": time.strftime("%Y-%m-%dT%H:%M:%S+07:00"),
    }
    try:
        import hf_remotion_bridge
        state["tri_engine_audit"] = hf_remotion_bridge.generate_tri_engine_bundle(proj_dir, state)
    except Exception:
        pass
    (proj_dir / "state.json").write_text(json.dumps(state, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[Featured 10s ElevenLabs Sample Project] {slug} -> {out_mp4.name} ({out_mp4.stat().st_size // 1024} KB)")


def main() -> None:
    t0 = time.time()
    styles = list(sb.STYLES_CATALOG)
    print(f"[Render 25 Styles x 10.0s @ 30fps] Rendering with 25 distinct ElevenLabs WAVs...")
    with concurrent.futures.ProcessPoolExecutor(max_workers=6) as ex:
        for idx, (sid, vname, kb, topic) in enumerate(ex.map(render_one_style_10s_worker, styles), start=1):
            print(f"[{idx:02d}/{len(styles)}] {sid:22s} | Voice: {vname:8s} | {kb:4d} KB | {topic}")

    build_featured_nusanet_10s_session()
    print(f"[Done] All 25 bespoke 10.0s ElevenLabs Style Gallery MP4s + Featured Project built in {time.time() - t0:.1f}s.")


if __name__ == "__main__":
    main()
