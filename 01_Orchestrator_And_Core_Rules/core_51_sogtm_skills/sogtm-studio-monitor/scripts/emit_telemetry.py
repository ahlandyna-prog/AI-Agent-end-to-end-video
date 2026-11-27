#!/usr/bin/env python3
"""
Zero-dependency CLI telemetry emitter for SOGTM Studio Control Room.
Safely writes to isolated session namespaces under SOGTM_Studio_Control_Room/sessions/<session_key>/
and notifies the live SSE server on http://127.0.0.1:4788/api/telemetry if running.
NEVER modifies any project folder outside SOGTM_Studio_Control_Room/sessions/.
"""

import argparse
import datetime as dt
import json
import os
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

WORKSPACE = Path("/Users/macbookpro/Downloads/Programatic Video - SOGTM")
SESSIONS_DIR = WORKSPACE / "SOGTM_Studio_Control_Room" / "sessions"
DEFAULT_SERVER = "http://127.0.0.1:4877"

DEFAULT_AGENTS = [
    {
        "id": "agent-intake-script",
        "name": "1 · Intake, Script & VO Analyst",
        "phase": "pre",
        "status": "waiting",
        "progress": 0,
        "owned_files": ["vo/*.wav", "transcripts/VO_*.json"],
        "skills": ["openmontage", "tts-script-enhancer", "onetake"],
        "last_message": "Menunggu penugasan analisis referensi & transkrip kata VO",
    },
    {
        "id": "agent-storyboard-director",
        "name": "2 · Storyboard & Metaphor Director",
        "phase": "pre",
        "status": "waiting",
        "progress": 0,
        "owned_files": ["Storyboard_Master_Sheet.jpg", "MASTER_BLOCKS.json"],
        "skills": ["video-shotcraft", "motionmaxxing", "onetake", "openmontage"],
        "last_message": "Menunggu peta waktu VO untuk merancang MASTER_BLOCKS & 4 Strategi Metafora",
    },
    {
        "id": "agent-talkinghead-stage",
        "name": "3 · Talking Head & Lip-Sync Stage (V1)",
        "phase": "production",
        "status": "waiting",
        "progress": 0,
        "owned_files": ["build_tahap1_sync.mjs", "concat_tahap3_clean_th.txt"],
        "skills": ["talking-head-b-roll", "openmontage"],
        "last_message": "Siap menyelaraskan V1 CleanTH 1.000x, 2.0s intro handle, & cut-scale 1.24x",
    },
    {
        "id": "agent-broll-animator",
        "name": "4 · B-Roll Motion, UI 4x & Collage (V2/V3)",
        "phase": "production",
        "status": "waiting",
        "progress": 0,
        "owned_files": ["_scenes_part1.js", "_scenes_part2.js"],
        "skills": ["gsap-timeline", "motionmaxxing", "video-shotcraft", "onetake", "collage-broll"],
        "last_message": "Siap merender slot 1:1 (15.0s), camNull linear, scale(U) zero-skew",
    },
    {
        "id": "agent-audio-foley",
        "name": "5 · Broadcast Audio & 1:1 Foley (A1–A3)",
        "phase": "production",
        "status": "waiting",
        "progress": 0,
        "owned_files": ["vo/audio_master_14lufs.wav"],
        "skills": ["video-sound", "video-shotcraft"],
        "last_message": "Siap merakit Continuous VO, 1:1 UI Pop (-18..-15 dB FS) & -14.0 LUFS",
    },
    {
        "id": "agent-caption-assembler",
        "name": "6 · CapCut #057A7C Caption & NLE Assembler (C1)",
        "phase": "post",
        "status": "waiting",
        "progress": 0,
        "owned_files": ["Video_Final_1080p.mp4", "timeline.otio", "timeline.xml"],
        "skills": ["sogtm-studio-monitor", "remotion-captions"],
        "last_message": "Siap memasang kapsul Poppins SemiBold #057A7C 55% & ekspor < 250 MB",
    },
    {
        "id": "agent-qc-verifier",
        "name": "7 · Independent Read-Only QC Verifier",
        "phase": "post",
        "status": "waiting",
        "progress": 0,
        "owned_files": ["READ-ONLY VERIFIER (0 file writes)"],
        "skills": ["motionmaxxing", "onetake", "review-konten-pembelajaran-tcuc"],
        "last_message": "Siap memverifikasi Frame QC, G0-G5, Carry >= 0.50, & EBU R128 -14.0 LUFS",
    },
]


def safe_slug(val: str) -> str:
    return re.sub(r"[^A-Za-z0-9_.-]+", "_", val.strip())[:80]


def now_iso() -> str:
    return dt.datetime.now(dt.timezone.utc).astimezone().isoformat(timespec="seconds")


def post_to_server(payload: dict, server_url: str = DEFAULT_SERVER) -> bool:
    req = urllib.request.Request(
        f"{server_url.rstrip('/')}/api/telemetry",
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=1.5) as resp:
            return resp.status == 200
    except Exception:
        return False


def update_local_fallback(payload: dict) -> Path:
    session_key = safe_slug(payload["session"])
    sdir = SESSIONS_DIR / session_key
    sdir.mkdir(parents=True, exist_ok=True)
    sfile = sdir / "session.json"
    if sfile.exists():
        data = json.loads(sfile.read_text(encoding="utf-8"))
    else:
        data = {
            "session_key": session_key,
            "project": payload.get("project") or session_key.split("__")[-1],
            "conversation_id": payload.get("conversation_id", session_key.split("__")[0]),
            "isolation_mode": "ISOLATED_OWNED_SESSION",
            "format": payload.get("format", "Hybrid Talking Head + B-Roll"),
            "fps": 30,
            "duration": payload.get("duration", 148.6),
            "updated_at": now_iso(),
            "agents": [dict(a) for a in DEFAULT_AGENTS],
            "tracks": {"C1": [], "V3": [], "V2": [], "V1": [], "A1": [], "A2": [], "A3": []},
            "markers": [],
            "qc": {
                "lufs": -14.0,
                "dbtp": -1.0,
                "sfx_peak_db": -16.4,
                "carry_score": 0.68,
                "hot_cuts": 0,
                "skew_violations": 0,
                "zoom_sfx_count": 0,
                "status": "PENDING",
            },
            "command_log": [],
        }

    kind = payload.get("kind")
    data["updated_at"] = now_iso()
    if kind == "init":
        for k in ("project", "conversation_id", "format", "duration"):
            if payload.get(k) is not None:
                data[k] = payload[k]
        data["command_log"].append({"ts": now_iso(), "cmd": "session.init", "detail": f"Initialized isolated session {session_key}"})
    elif kind == "agent":
        aid = payload["agent"]
        found = False
        for ag in data["agents"]:
            if ag["id"] == aid:
                found = True
                for fld, src in (("status", "status"), ("progress", "progress"), ("phase", "phase"), ("last_message", "message")):
                    if payload.get(src) is not None:
                        ag[fld] = payload[src]
                if payload.get("owned_files"):
                    ag["owned_files"] = payload["owned_files"]
                if payload.get("skills"):
                    ag["skills"] = payload["skills"]
        if not found:
            data["agents"].append({
                "id": aid,
                "name": aid,
                "phase": payload.get("phase", "production"),
                "status": payload.get("status", "working"),
                "progress": payload.get("progress", 0),
                "owned_files": payload.get("owned_files", []),
                "skills": payload.get("skills", []),
                "last_message": payload.get("message", ""),
            })
        data["command_log"].append({"ts": now_iso(), "cmd": f"agent.{payload.get('status', 'update')}", "detail": f"{aid}: {payload.get('message', '')}"})
    elif kind == "clip":
        tr = payload["track"]
        data["tracks"].setdefault(tr, [])
        clip_obj = {
            "id": payload["id"],
            "label": payload["label"],
            "start": float(payload["start"]),
            "end": float(payload["end"]),
            "agent": payload.get("agent", "agent-broll-animator"),
            "skill": payload.get("skill", "sogtm-orchestrator"),
        }
        data["tracks"][tr] = [c for c in data["tracks"][tr] if c["id"] != clip_obj["id"]] + [clip_obj]
        data["tracks"][tr].sort(key=lambda x: x["start"])
        data["duration"] = max(float(data.get("duration", 0)), clip_obj["end"])
        data["command_log"].append({"ts": now_iso(), "cmd": "timeline.place", "detail": f"[{tr}] {clip_obj['label']} ({clip_obj['start']:.2f}s–{clip_obj['end']:.2f}s)"})
    elif kind == "qc":
        for k in ("lufs", "dbtp", "sfx_peak_db", "carry_score", "hot_cuts", "skew_violations", "status"):
            if payload.get(k) is not None:
                data["qc"][k] = payload[k]
        data["command_log"].append({"ts": now_iso(), "cmd": "qc.verify", "detail": f"QC {data['qc']['status']} · {data['qc']['lufs']} LUFS · Carry {data['qc']['carry_score']}"})

    data["command_log"] = data["command_log"][-80:]
    tmp = sdir / "session.json.tmp"
    tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, sfile)
    return sfile


def main():
    p = argparse.ArgumentParser(description="Emit isolated telemetry to SOGTM Studio Control Room")
    sub = p.add_subparsers(dest="kind", required=True)

    p_init = sub.add_parser("init")
    p_init.add_argument("--session", required=True)
    p_init.add_argument("--project", required=True)
    p_init.add_argument("--conversation-id", default="")
    p_init.add_argument("--format", default="Hybrid Talking Head + B-Roll")
    p_init.add_argument("--duration", type=float, default=148.6)

    p_ag = sub.add_parser("agent")
    p_ag.add_argument("--session", required=True)
    p_ag.add_argument("--agent", required=True)
    p_ag.add_argument("--phase", default="production")
    p_ag.add_argument("--status", required=True)
    p_ag.add_argument("--progress", type=int, default=0)
    p_ag.add_argument("--owned-files", default="")
    p_ag.add_argument("--skills", default="")
    p_ag.add_argument("--message", default="")

    p_cl = sub.add_parser("clip")
    p_cl.add_argument("--session", required=True)
    p_cl.add_argument("--track", required=True)
    p_cl.add_argument("--id", required=True)
    p_cl.add_argument("--label", required=True)
    p_cl.add_argument("--start", type=float, required=True)
    p_cl.add_argument("--end", type=float, required=True)
    p_cl.add_argument("--agent", default="agent-broll-animator")
    p_cl.add_argument("--skill", default="sogtm-orchestrator")

    p_qc = sub.add_parser("qc")
    p_qc.add_argument("--session", required=True)
    p_qc.add_argument("--lufs", type=float, default=-14.0)
    p_qc.add_argument("--dbtp", type=float, default=-1.0)
    p_qc.add_argument("--sfx-peak", dest="sfx_peak_db", type=float, default=-16.4)
    p_qc.add_argument("--carry", dest="carry_score", type=float, default=0.68)
    p_qc.add_argument("--hot-cuts", type=int, default=0)
    p_qc.add_argument("--skew-violations", type=int, default=0)
    p_qc.add_argument("--status", default="PASS")

    args = p.parse_args()
    payload = vars(args)
    if "owned_files" in payload and isinstance(payload["owned_files"], str):
        payload["owned_files"] = [x.strip() for x in payload["owned_files"].split(",") if x.strip()]
    if "skills" in payload and isinstance(payload["skills"], str):
        payload["skills"] = [x.strip() for x in payload["skills"].split(",") if x.strip()]

    sent = post_to_server(payload)
    if not sent:
        sfile = update_local_fallback(payload)
        print(f"[offline-saved] {sfile}")
    else:
        print(f"[live-streamed] {payload['session']} ({payload['kind']})")


if __name__ == "__main__":
    main()
