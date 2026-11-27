#!/usr/bin/env python3
"""
MotionClone Reference DNA Extractor & Video Slicer for /sogtm-orchestrator-learning-video.

Reads reconstructed or in-progress jobs from MotionClone/data/<job_id>/ and translates
raw pixel/keyframe measurements into actionable SOGTM Studio parameters:
  1. Cut cadence, visual jump timestamps, and high-motion burst windows (temporal.json)
  2. Camera trajectories mapped directly to SOGTM `camNull` (z, cx, cy @ 1920x1080)
  3. 2.5D multiplane parallax speed ratios across concurrent moving groups
  4. Act colour story & relative luminance (lightness contrast check)
  5. Typography scale normalized to 1080p & layer hierarchy summary

Commands:
  python3 extract_motionclone_dna.py list
  python3 extract_motionclone_dna.py extract [job_id|latest] [--json] [--out FILE]
  python3 extract_motionclone_dna.py slice <input_video> [--chunk-sec 115] [--out-dir DIR]
"""
from __future__ import annotations

import argparse
import json
import math
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path

WORKSPACE_ROOT = Path(__file__).resolve().parents[4]
DEFAULT_MC_DATA = WORKSPACE_ROOT / "MotionClone" / "data"
HEX_RE = re.compile(r"#[0-9a-fA-F]{6}\b")
PX_RE = re.compile(r"(-?\d+(?:\.\d+)?)px")


def srgb_luminance(hex_color: str) -> float:
    h = hex_color.lstrip("#")
    if len(h) != 6:
        return 0.0
    vals = []
    for i in (0, 2, 4):
        c = int(h[i : i + 2], 16) / 255.0
        vals.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return round(0.2126 * vals[0] + 0.7152 * vals[1] + 0.0722 * vals[2], 3)


def list_jobs(data_dir: Path) -> list[dict]:
    if not data_dir.exists():
        return []
    items = []
    for job_file in data_dir.glob("*/job.json"):
        try:
            folder = job_file.parent
            job = json.loads(job_file.read_text(encoding="utf-8"))
            checkpoints = sorted(folder.glob("scene-work/scene-*/checkpoint.json"))
            ver_file = folder / "verification.json"
            ver = json.loads(ver_file.read_text(encoding="utf-8")) if ver_file.exists() else {}
            media = job.get("media") or (
                json.loads((folder / "media.json").read_text(encoding="utf-8"))
                if (folder / "media.json").exists()
                else {}
            )
            items.append(
                {
                    "id": job.get("id", folder.name),
                    "name": job.get("name", "Untitled"),
                    "status": job.get("status", "unknown"),
                    "created": job.get("created", 0),
                    "mode": (job.get("brief") or {}).get("mode", "unknown"),
                    "duration_s": round(float(media.get("duration", 0)), 2) if media else None,
                    "dimensions": [media.get("width"), media.get("height")] if media else None,
                    "completed_scene_checkpoints": len(checkpoints),
                    "has_full_rebuild": (folder / "rebuild" / "project.json").exists(),
                    "has_remotion_plan": (folder / "plan.json").exists(),
                    "ssim_mean": round(float(ver["ssim_mean"]), 4) if "ssim_mean" in ver else None,
                    "folder": str(folder),
                }
            )
        except Exception:
            continue
    return sorted(items, key=lambda x: (x["completed_scene_checkpoints"] > 0 or x["has_full_rebuild"], x["created"]), reverse=True)


def classify_easing(frames: list[dict]) -> str:
    if len(frames) < 3:
        return "linear_or_2pt"
    speeds = []
    for a, b in zip(frames, frames[1:]):
        dt = max(1e-4, float(b["t"]) - float(a["t"]))
        dist = math.hypot(float(b["x"]) - float(a["x"]), float(b["y"]) - float(a["y"])) + abs(
            float(b["w"]) - float(a["w"])
        )
        speeds.append(dist / dt)
    if not any(s > 1.0 for s in speeds):
        return "hold"
    n = len(speeds)
    head = sum(speeds[: max(1, n // 3)]) / max(1, n // 3)
    mid = sum(speeds[n // 3 : max(n // 3 + 1, 2 * n // 3)]) / max(1, len(speeds[n // 3 : max(n // 3 + 1, 2 * n // 3)]))
    tail = sum(speeds[max(0, 2 * n // 3) :]) / max(1, len(speeds[max(0, 2 * n // 3) :]))
    if head > tail * 1.45:
        return "easeOut (expo/cubic.out — arrive slow)"
    if tail > head * 1.45:
        return "easeIn (poly4.in — accelerate/exit/portal)"
    if mid > head * 1.25 and mid > tail * 1.25:
        return "easeInOut (cubic.inOut — smooth camera)"
    return "linear_steady"


def frame_to_camnull(pose: dict, ref_w: float, ref_h: float) -> dict:
    """Convert a root-group bounding box (x, y, w, h) on ref_w x ref_h into SOGTM 1920x1080 camNull (z, cx, cy)."""
    z = max(0.05, float(pose["w"]) / max(1.0, ref_w))
    cx_norm = (0.5 * ref_w - float(pose["x"])) / max(1.0, float(pose["w"]))
    cy_norm = (0.5 * ref_h - float(pose["y"])) / max(1.0, float(pose["h"]))
    return {
        "t": round(float(pose["t"]), 3),
        "z": round(z, 3),
        "cx": round(cx_norm * 1920.0),
        "cy": round(cy_norm * 1080.0),
    }


def analyze_camera_and_layers(scenes: list[dict], ref_w: float, ref_h: float) -> dict:
    camera_moves = []
    parallax_pairs = []
    palette_counter: Counter[str] = Counter()
    bg_sequence = []
    font_sizes_1080: list[float] = []
    kind_counter: Counter[str] = Counter()
    reveal_layers = 0

    for sc in scenes:
        bg = sc.get("background")
        if bg and HEX_RE.fullmatch(bg):
            bg_norm = bg.upper()
            palette_counter[bg_norm] += 3
            if not bg_sequence or bg_sequence[-1]["hex"] != bg_norm:
                bg_sequence.append({"scene": sc.get("scene_id"), "hex": bg_norm, "luminance": srgb_luminance(bg_norm)})

        layers = sc.get("layers", [])
        moving_groups = []
        for lyr in layers:
            kind = lyr.get("kind", "unknown")
            kind_counter[kind] += 1
            style = lyr.get("style") or {}
            for val in style.values():
                for hx in HEX_RE.findall(str(val)):
                    palette_counter[hx.upper()] += 1
            if "fontSize" in style:
                m = PX_RE.search(str(style["fontSize"]))
                if m:
                    font_sizes_1080.append(round(float(m.group(1)) * (1080.0 / max(1.0, ref_h)), 1))

            frames = lyr.get("frames") or []
            if any(float(f.get("reveal", 1.0)) < 0.99 for f in frames):
                reveal_layers += 1

            if kind == "group" and not lyr.get("parent") and len(frames) >= 2:
                f0, f1 = frames[0], frames[-1]
                dt = max(0.001, float(f1["t"]) - float(f0["t"]))
                w_ratio = float(f1["w"]) / max(1.0, float(f0["w"]))
                dx = float(f1["x"]) - float(f0["x"])
                dy = float(f1["y"]) - float(f0["y"])
                coverage = max(float(f0["w"]), float(f1["w"])) / max(1.0, ref_w)
                speed_px_s = math.hypot(dx, dy) / dt
                moving_groups.append(
                    {
                        "id": lyr.get("id"),
                        "start": round(float(lyr.get("start", f0["t"])), 3),
                        "end": round(float(lyr.get("end", f1["t"])), 3),
                        "speed_px_s": round(speed_px_s, 1),
                        "w_ratio": round(w_ratio, 3),
                    }
                )
                if coverage >= 0.65 and (abs(w_ratio - 1.0) >= 0.06 or abs(dx) >= ref_w * 0.06 or abs(dy) >= ref_h * 0.06):
                    if w_ratio >= 1.85:
                        move_type = "PORTAL_ZOOM_IN"
                    elif w_ratio > 1.06:
                        move_type = "DOLLY_IN"
                    elif w_ratio < 0.60:
                        move_type = "MACRO_TO_WIDE_PULL_OUT"
                    elif w_ratio < 0.94:
                        move_type = "DOLLY_OUT"
                    elif abs(dx) >= abs(dy):
                        move_type = "TRUCK_HORIZONTAL"
                    else:
                        move_type = "TILT_VERTICAL"

                    mid_f = frames[len(frames) // 2]
                    cam_keys = [
                        frame_to_camnull(f0, ref_w, ref_h),
                        frame_to_camnull(mid_f, ref_w, ref_h),
                        frame_to_camnull(f1, ref_w, ref_h),
                    ]
                    dedup_keys = []
                    for ck in cam_keys:
                        if not dedup_keys or ck["t"] != dedup_keys[-1]["t"]:
                            dedup_keys.append(ck)
                    camera_moves.append(
                        {
                            "scene": sc.get("scene_id"),
                            "layer_id": lyr.get("id"),
                            "window_s": [round(float(f0["t"]), 2), round(float(f1["t"]), 2)],
                            "move_type": move_type,
                            "scale_ratio": round(w_ratio, 3),
                            "easing_signature": classify_easing(frames),
                            "sogtm_camNull_3key": dedup_keys,
                        }
                    )

        if len(moving_groups) >= 2:
            ranked = sorted([g for g in moving_groups if g["speed_px_s"] > 5.0], key=lambda g: g["speed_px_s"], reverse=True)
            if len(ranked) >= 2 and ranked[-1]["speed_px_s"] > 0:
                parallax_pairs.append(
                    {
                        "scene": sc.get("scene_id"),
                        "fast_layer": ranked[0]["id"],
                        "slow_layer": ranked[-1]["id"],
                        "parallax_speed_ratio": round(ranked[0]["speed_px_s"] / ranked[-1]["speed_px_s"], 2),
                    }
                )

    top_colors = [
        {"hex": hx, "count": cnt, "luminance": srgb_luminance(hx)} for hx, cnt in palette_counter.most_common(10)
    ]
    unique_sizes = sorted(set(font_sizes_1080), reverse=True)[:8]
    return {
        "camera_moves": camera_moves,
        "parallax_ratios": parallax_pairs,
        "act_background_fields": bg_sequence,
        "top_palette": top_colors,
        "typography_steps_1080p_px": unique_sizes,
        "layer_primitives": dict(kind_counter),
        "typewriter_or_wipe_reveal_layers": reveal_layers,
    }


def analyze_temporal(folder: Path) -> dict:
    t_path = folder / "temporal.json"
    if not t_path.exists():
        return {}
    t_data = json.loads(t_path.read_text(encoding="utf-8"))
    fps = float(t_data.get("fps", 30.0))
    total_frames = int(t_data.get("decoded_frames", 0))
    dur_s = round(total_frames / max(1.0, fps), 2)
    jumps = [int(f) for f in t_data.get("visual_jump_frames", [])]
    cut_points = [0] + sorted(j for j in jumps if 0 < j < total_frames) + [total_frames]
    dedup_cuts = [cut_points[0]]
    for cp in cut_points[1:]:
        if cp - dedup_cuts[-1] >= 4:
            dedup_cuts.append(cp)
    shot_lengths_s = [round((b - a) / fps, 2) for a, b in zip(dedup_cuts, dedup_cuts[1:])]
    samples = [int(f) for f in t_data.get("sample_frames", [])]
    bursts = []
    cur_burst: list[int] = []
    for a, b in zip(samples, samples[1:]):
        if b - a <= 5:
            if not cur_burst:
                cur_burst = [a, b]
            else:
                cur_burst.append(b)
        else:
            if len(cur_burst) >= 4:
                bursts.append([round(cur_burst[0] / fps, 2), round(cur_burst[-1] / fps, 2)])
            cur_burst = []
    if len(cur_burst) >= 4:
        bursts.append([round(cur_burst[0] / fps, 2), round(cur_burst[-1] / fps, 2)])

    return {
        "fps": round(fps, 3),
        "duration_s": dur_s,
        "detected_hard_cuts_s": [round(c / fps, 2) for c in dedup_cuts[1:-1]],
        "segment_lengths_s": shot_lengths_s,
        "avg_segment_s": round(sum(shot_lengths_s) / len(shot_lengths_s), 2) if shot_lengths_s else dur_s,
        "high_motion_burst_windows_s": bursts[:15],
    }


def extract_dna(folder: Path) -> dict:
    job = json.loads((folder / "job.json").read_text(encoding="utf-8"))
    media = job.get("media") or (
        json.loads((folder / "media.json").read_text(encoding="utf-8")) if (folder / "media.json").exists() else {}
    )
    ref_w = float(media.get("width", 1920))
    ref_h = float(media.get("height", 1080))

    scenes = []
    full_proj = folder / "rebuild" / "project.json"
    if full_proj.exists():
        pdata = json.loads(full_proj.read_text(encoding="utf-8"))
        scenes.append(
            {
                "scene_id": "full_rebuild",
                "title": pdata.get("title", ""),
                "background": pdata.get("background"),
                "layers": pdata.get("layers", []),
                "notes": pdata.get("notes", []),
            }
        )
    else:
        for cp in sorted(folder.glob("scene-work/scene-*/checkpoint.json")):
            cdata = json.loads(cp.read_text(encoding="utf-8"))
            proj = cdata.get("project") or {}
            if proj:
                scenes.append(
                    {
                        "scene_id": cp.parent.name,
                        "title": proj.get("title", ""),
                        "background": proj.get("background"),
                        "layers": proj.get("layers", []),
                        "notes": proj.get("notes", []),
                    }
                )

    ver_file = folder / "verification.json"
    ver = json.loads(ver_file.read_text(encoding="utf-8")) if ver_file.exists() else {}

    return {
        "job_id": job.get("id", folder.name),
        "reference_name": job.get("name", folder.name),
        "status": job.get("status"),
        "source_dimensions": [int(ref_w), int(ref_h)],
        "scenes_analyzed": len(scenes),
        "scene_summaries": [{"scene": s["scene_id"], "title": s["title"], "background": s["background"], "layer_count": len(s["layers"])} for s in scenes],
        "temporal_rhythm": analyze_temporal(folder),
        "motion_and_style_dna": analyze_camera_and_layers(scenes, ref_w, ref_h) if scenes else {},
        "verification": {"ssim_mean": ver.get("ssim_mean"), "visual_check": ver.get("visual_check")} if ver else None,
    }


def format_markdown(dna: dict) -> str:
    lines = [
        f"# MotionClone Reference DNA — `{dna['reference_name']}` (`{dna['job_id']}`)",
        "",
        f"- **Status Job**: `{dna['status']}` | **Resolusi Asli**: `{dna['source_dimensions'][0]}x{dna['source_dimensions'][1]}` | **Scene Terbaca**: `{dna['scenes_analyzed']}`",
    ]
    tr = dna.get("temporal_rhythm") or {}
    if tr:
        lines += [
            f"- **Durasi & FPS**: `{tr['duration_s']}s` @ `{tr['fps']} fps`",
            f"- **Titik Hard-Cut / Lonjakan Visual (detik)**: `{tr['detected_hard_cuts_s']}`",
            f"- **Jendela Aksi/Transisi Cepat (detik)**: `{tr['high_motion_burst_windows_s']}`",
        ]
    ms = dna.get("motion_and_style_dna") or {}
    if ms:
        lines.append("\n## 1. Rumus Kamera Terukur -> Konversi `camNull` SOGTM (`1920x1080`)")
        if ms.get("camera_moves"):
            for cm in ms["camera_moves"]:
                lines.append(
                    f"- **`{cm['scene']}` (`{cm['layer_id']}`, `{cm['window_s'][0]}s–{cm['window_s'][1]}s`)**: "
                    f"**{cm['move_type']}** (`scale={cm['scale_ratio']}x`, kurva `{cm['easing_signature']}`) "
                    f"-> `KEYS`: `{json.dumps(cm['sogtm_camNull_3key'])}`"
                )
        else:
            lines.append("- *(Belum ada grup kamera skala penuh pada checkpoint saat ini)*")

        if ms.get("parallax_ratios"):
            lines.append("\n## 2. Rasio Kedalaman Parallax 2.5D")
            for pr in ms["parallax_ratios"]:
                lines.append(
                    f"- **`{pr['scene']}`**: Layer cepat `{pr['fast_layer']}` vs latar `{pr['slow_layer']}` = **`{pr['parallax_speed_ratio']}x`**"
                )

        lines.append("\n## 3. Palet Warna, Lightness Babak, & Skala Tipografi (`1080p`)")
        lines.append(f"- **Urutan Latar Babak (Luminance)**: `{ms.get('act_background_fields')}`")
        lines.append(f"- **Top Palet Warna**: `{[(c['hex'], c['luminance']) for c in ms.get('top_palette', [])[:6]]}`")
        lines.append(f"- **Ukuran Font Setara 1080p (px)**: `{ms.get('typography_steps_1080p_px')}`")
        lines.append(f"- **Komposisi Layer Primitif**: `{ms.get('layer_primitives')}`")
    return "\n".join(lines) + "\n"


def slice_video(video_path: Path, chunk_sec: int, out_dir: Path) -> list[Path]:
    out_dir.mkdir(parents=True, exist_ok=True)
    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(video_path)],
        capture_output=True,
        text=True,
        check=True,
    )
    total_dur = float(probe.stdout.strip())
    parts = math.ceil(total_dur / chunk_sec)
    outputs = []
    stem = re.sub(r"[^a-zA-Z0-9_-]+", "_", video_path.stem).strip("_")
    for idx in range(parts):
        start = idx * chunk_sec
        dest = out_dir / f"{stem}_part{idx + 1:02d}.mp4"
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-ss",
                str(start),
                "-t",
                str(chunk_sec),
                "-i",
                str(video_path),
                "-c:v",
                "libx264",
                "-preset",
                "veryfast",
                "-crf",
                "18",
                "-c:a",
                "aac",
                "-movflags",
                "+faststart",
                str(dest),
            ],
            check=True,
        )
        outputs.append(dest)
    return outputs


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--data-dir", type=Path, default=DEFAULT_MC_DATA)
    sub = ap.add_subparsers(dest="cmd", required=True)

    sub.add_parser("list", help="List available MotionClone reference jobs")

    p_ext = sub.add_parser("extract", help="Extract camera, pacing, parallax, and style DNA from a MotionClone job")
    p_ext.add_argument("target", nargs="?", default="latest", help="Job ID or 'latest'")
    p_ext.add_argument("--json", action="store_true", help="Output raw JSON")
    p_ext.add_argument("--out", type=Path, help="Optional file path to save the extracted report")

    p_slc = sub.add_parser("slice", help="Slice a >120s reference video into <=115s parts for MotionClone")
    p_slc.add_argument("video", type=Path)
    p_slc.add_argument("--chunk-sec", type=int, default=115)
    p_slc.add_argument("--out-dir", type=Path, required=True)

    args = ap.parse_args()
    if args.cmd == "list":
        print(json.dumps(list_jobs(args.data_dir), indent=2))
        return 0

    if args.cmd == "extract":
        jobs = list_jobs(args.data_dir)
        if not jobs:
            print("No MotionClone jobs found.", file=sys.stderr)
            return 1
        if args.target == "latest":
            folder = Path(jobs[0]["folder"])
        else:
            folder = args.data_dir / args.target
            if not (folder / "job.json").exists():
                print(f"Job not found: {folder}", file=sys.stderr)
                return 1
        dna = extract_dna(folder)
        text = json.dumps(dna, indent=2) if args.json else format_markdown(dna)
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(text, encoding="utf-8")
        print(text)
        return 0

    if args.cmd == "slice":
        files = slice_video(args.video, args.chunk_sec, args.out_dir)
        print(json.dumps([str(p) for p in files], indent=2))
        return 0

    return 0


if __name__ == "__main__":
    sys.exit(main())
